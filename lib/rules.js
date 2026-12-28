/**
 * Rules loading, validation and prompt rendering.
 */

import { DEFAULT_RULES, ENTITY_TYPES, LEGACY_PARSE_GUIDANCE, PARSE_GUIDANCE, cloneDefaults, fieldsFor, skillVariablesFor, stagesFor } from './defaults.js'
import { validateTaxonomy } from './taxonomy.js'
import { deepMerge, isPlainObject, readJsonFile, writeJsonAtomic } from './util.js'

const FIELD_ID = /^[a-z][a-z0-9_]*$/
const TEMPLATE_VAR_SCAN = /\{\{\s*([^{}]+?)\s*\}\}/g
const TEMPLATE_VAR_NAME = /^[a-z][a-z0-9_]*$/

export function templateVariables(template) {
  return [...String(template || '').matchAll(TEMPLATE_VAR_SCAN)].map((match) => match[1])
}

export function normalizeTemplateVariables(template) {
  return String(template || '').replace(/\{\{\s*([a-z][a-z0-9_]*)\s*\}\}/g, '{{$1}}')
}

function migrateRules(merged, base, previousSchemaVersion = Number(merged.schemaVersion || 0), stored = null) {
  if (!merged.taxonomy || !Array.isArray(merged.taxonomy.domains)) merged.taxonomy = base.taxonomy
  merged.fields = merged.fields || {}
  for (const type of ['talent', 'job', 'client']) {
    const fields = Array.isArray(merged.fields[type]) ? merged.fields[type] : base.fields[type]
    merged.fields[type] = fields.filter((field) => {
      if (!field) return false
      if (type === 'job' && ['function', 'channel'].includes(field.id)) return false
      return true
    })
  }
  if (Array.isArray(merged.fields.pipeline)) {
    const retired = new Set(['round', 'next_action_at', 'first_contact_at', 'recommended_at', 'interview_at', 'offer_at', 'onboard_at', 'fail_reason', 'salary_compare', 'competitor_offer', 'motivation', 'note'])
    merged.fields.pipeline = merged.fields.pipeline.filter((field) => field && !retired.has(field.id))
  }
  const legacySchema = previousSchemaVersion < 5
  if (legacySchema && Array.isArray(merged.stages)) {
    const labels = { screening: '待推荐', recommended: '已推荐', interview: '面试中', offer: 'Offer', onboarding: '入职' }
    const sub = {
      interview: ['一面', '二面', '三面', '交叉面', '终面', 'HR面'],
      offer: ['谈薪', '已发offer', '已签offer', 'TD'],
      onboarding: ['入职', '过保'],
    }
    merged.stages = merged.stages.map((stage) => {
      if (!stage || !labels[stage.id]) return stage
      return { ...stage, label: labels[stage.id], ...(sub[stage.id] ? { substages: sub[stage.id] } : {}) }
    })
  }
  if (merged.pipelines && !Array.isArray(merged.pipelines.referenceFields)) merged.pipelines.referenceFields = base.pipelines.referenceFields

  for (const type of ['talent', 'job']) {
    const fields = merged.fields[type]
    if (legacySchema) {
      const missingTaxonomy = base.fields[type].filter((field) => ['domain', 'tags'].includes(field.id))
      for (const field of missingTaxonomy) {
        if (!fields.some((entry) => entry.id === field.id)) fields.push(JSON.parse(JSON.stringify(field)))
      }
    }
    const internalIds = ['profile_cards', ...(type === 'talent' ? ['default_resume'] : [])]
    for (const id of internalIds) {
      if (!fields.some((entry) => entry.id === id)) fields.push(JSON.parse(JSON.stringify(base.fields[type].find((entry) => entry.id === id))))
    }
    if (type === 'job' && legacySchema) {
      for (const field of base.fields.job) {
        if (!fields.some((entry) => entry.id === field.id)) fields.push(JSON.parse(JSON.stringify(field)))
      }
      const location = fields.find((field) => field.id === 'location')
      if (location) location.multiple = true
      const archiveIds = new Set(['background', 'talent_profile', 'original_jd', 'salary_note', 'interview', 'base_location', 'department'])
      for (const field of fields) {
        if (archiveIds.has(field.id)) field.archiveOnly = true
      }
    }
  }
  merged.headerFields = merged.headerFields || {}
  if (legacySchema) {
    for (const field of base.fields.client) {
      if (!merged.fields.client.some((entry) => entry.id === field.id)) merged.fields.client.push(JSON.parse(JSON.stringify(field)))
    }
    const industryField = merged.fields.client.find((field) => field.id === 'industry')
    if (industryField && industryField.type !== 'text') {
      Object.assign(industryField, JSON.parse(JSON.stringify(base.fields.client.find((field) => field.id === 'industry'))))
    }
    const companyJobField = merged.fields.job.find((field) => field.id === 'client')
    if (companyJobField) companyJobField.label = '公司'
    const companyStatusField = merged.fields.client.find((field) => field.id === 'status')
    if (companyStatusField) companyStatusField.label = '客户关系'
  }
  if (!merged.fields.client.some((entry) => entry.id === 'profile_cards')) {
    merged.fields.client.push(JSON.parse(JSON.stringify(base.fields.client.find((field) => field.id === 'profile_cards'))))
  }
  if (!Array.isArray(merged.headerFields.client)) merged.headerFields.client = base.headerFields.client
  merged.fields.pipeline = (Array.isArray(merged.fields.pipeline) ? merged.fields.pipeline : base.fields.pipeline)
    .filter((field) => field && field.id !== 'channel')
  for (const field of base.fields.pipeline) {
    if (!merged.fields.pipeline.some((entry) => entry.id === field.id)) merged.fields.pipeline.push({ ...field })
  }
  for (const stage of merged.stages || []) {
    if (stage.id === 'onboarding' && !Array.isArray(stage.substages)) stage.substages = ['交接离职', '入职', '过保']
  }
  if (legacySchema && Array.isArray(merged.stages) && !merged.stages.some((stage) => stage.id === 'recommended') && merged.stages.some((stage) => stage.id === 'screening')) {
    const index = merged.stages.findIndex((stage) => stage.id === 'screening')
    merged.stages.splice(index + 1, 0, { id: 'recommended', label: '已推荐', kind: 'active' })
  }
  if (!Array.isArray(merged.stages) || merged.stages.some((stage) => ['待沟通', '已沟通', '客户筛选', '面试中', '已入职', '已过保', '已淘汰', '已放弃'].includes(stage.id))) {
    merged.stages = base.stages
  }
  merged.dictionaries = base.dictionaries
  delete merged.dictionaries.industries
  delete merged.dictionaries.functions
  if (merged.prompts && merged.prompts.profile_talent && typeof merged.prompts.profile_talent.text === 'string') {
    const text = merged.prompts.profile_talent.text
    const selfPosition = text.indexOf('## 自我评价')
    const educationPosition = text.indexOf('## 教育背景')
    if (
      text.includes('## 联系方式') ||
      (text.includes('## 技能与证书') && !text.includes('## 自我评价')) ||
      selfPosition < 0 ||
      (educationPosition >= 0 && selfPosition > educationPosition)
    ) {
      merged.prompts.profile_talent = { ...base.prompts.profile_talent }
    }
  }
  merged.contentTemplates = merged.contentTemplates || {}
  for (const type of ['talent', 'job', 'company']) {
    if (!Array.isArray(merged.contentTemplates[type]) || merged.contentTemplates[type].length === 0) {
      merged.contentTemplates[type] = base.contentTemplates[type]
    }
  }
  merged.companyWiki = merged.companyWiki || {}
  if (!Array.isArray(merged.companyWiki.sections) || merged.companyWiki.sections.length === 0) {
    merged.companyWiki.sections = base.companyWiki.sections
  }
  merged.headerSubtitles = { ...(base.headerSubtitles || {}), ...(merged.headerSubtitles || {}) }
  for (const type of ['talent', 'job', 'client']) {
    if (!Array.isArray(merged.headerSubtitles[type])) merged.headerSubtitles[type] = base.headerSubtitles[type]
  }
  merged.headerFields = { ...(base.headerFields || {}), ...(merged.headerFields || {}) }
  if (!Array.isArray(merged.headerFields.job)) merged.headerFields.job = base.headerFields.job
  if (!Array.isArray(merged.headerFields.talent)) merged.headerFields.talent = base.headerFields.talent
  if (merged.prompts) {
    delete merged.prompts.summary_talent
    delete merged.prompts.summary_job
    delete merged.prompts.summary_client
  }
  if (merged.prompts && merged.prompts.import && typeof merged.prompts.import.text === 'string') {
    merged.prompts.import.text = merged.prompts.import.text.replace(
      '（核心业务与商业模式、融资与财务状态、核心团队、核心竞品、人才流向）',
      '（{{company_wiki}}）',
    )
    if (merged.prompts.import.text.includes('职位：填写职位名称') && !merged.prompts.import.text.includes('{{job_archive}}')) {
      merged.prompts.import = { ...base.prompts.import }
    }
  }
  if (merged.prompts && merged.prompts.profile_talent && typeof merged.prompts.profile_talent.text === 'string' && !merged.prompts.profile_talent.text.includes('{{talent_sections}}')) {
    merged.prompts.profile_talent = { ...base.prompts.profile_talent }
  }
  if (merged.prompts && merged.prompts.import && typeof merged.prompts.import.text === 'string' && !merged.prompts.import.text.includes('核心业务与商业模式')) {
    merged.prompts.import = { ...base.prompts.import }
  }
  if (previousSchemaVersion < 8 && merged.prompts && merged.prompts.parse && typeof merged.prompts.parse.text === 'string') {
    // Replace only the old two-line "control the output size" block, so
    // custom edits elsewhere in the parsing prompt survive the upgrade.
    if (merged.prompts.parse.text.includes(LEGACY_PARSE_GUIDANCE)) {
      merged.prompts.parse = {
        ...merged.prompts.parse,
        text: merged.prompts.parse.text.replace(LEGACY_PARSE_GUIDANCE, PARSE_GUIDANCE.join('\n')),
      }
    }
  }
  const rawSkills = Array.isArray(merged.skills) ? merged.skills : base.skills
  merged.skills = rawSkills.filter((skill) => skill && typeof skill === 'object').map((skill) => {
    let category = ['common', 'talent', 'job', 'client', 'pipeline'].includes(skill.category) ? skill.category : ''
    if (!category) {
      const targets = Array.isArray(skill.targets) ? skill.targets.filter((type) => ['talent', 'job', 'client'].includes(type)) : []
      if (!targets.length || ['talent', 'job', 'client'].every((type) => targets.includes(type))) category = 'common'
      else category = targets[0]
    }
    const next = { ...skill, category }
    delete next.targets
    return next
  })
  if (previousSchemaVersion < 7) {
    const legacyPipelineIds = ['match', 'recommend', 'outreach', 'interview']
    const takenSkillIds = new Set(merged.skills.map((skill) => skill.id))
    const storedSkillsProvided = Array.isArray(stored && stored.skills)
    for (const id of legacyPipelineIds) {
      const legacy = merged.prompts && merged.prompts[id]
      const fallback = base.skills.find((skill) => skill.id === id)
      if (!fallback) continue
      if (!legacy) continue
      const existingIndex = merged.skills.findIndex((skill) => skill.id === id)
      const existing = existingIndex >= 0 ? merged.skills[existingIndex] : null
      const migrated = {
        ...fallback,
        id,
        title: legacy && legacy.title ? legacy.title : fallback.title,
        prompt: legacy && typeof legacy.text === 'string' && legacy.text.trim() ? legacy.text : fallback.prompt,
        category: 'pipeline',
      }
      if (existing && !storedSkillsProvided) {
        // The old rules had no skills array, so deepMerge filled in the new
        // base defaults. The legacy prompt is the user's customization and
        // must replace that freshly added default.
        merged.skills[existingIndex] = migrated
        continue
      }
      if (existing) {
        // A user-created skill already owns the legacy id. Keep it intact and
        // preserve the old prompt under a unique id instead of deleting it.
        let nextId = `${id}_legacy`
        let suffix = 2
        while (takenSkillIds.has(nextId)) nextId = `${id}_legacy_${suffix++}`
        takenSkillIds.add(nextId)
        merged.skills.push({
          ...migrated,
          id: nextId,
          description: [fallback.description, '由旧版内置提示词迁移'].filter(Boolean).join('；'),
        })
        continue
      }
      takenSkillIds.add(id)
      merged.skills.push(migrated)
    }
    if (merged.prompts) {
      for (const id of legacyPipelineIds) {
        if (base.skills.some((skill) => skill.id === id)) delete merged.prompts[id]
      }
    }
  }
  merged.pipelines = { ...(base.pipelines || {}), ...(merged.pipelines || {}) }
  merged.reports = { ...(base.reports || {}), ...(merged.reports || {}) }
  if (!Array.isArray(merged.reports.templates) || merged.reports.templates.length === 0) merged.reports.templates = base.reports.templates
  if (!Array.isArray(merged.reports.nameTemplates) || merged.reports.nameTemplates.length === 0) {
    merged.reports.nameTemplates = [{ id: 'default', title: '默认命名', template: merged.reports.nameTemplate || base.reports.nameTemplate }]
  } else {
    merged.reports.nameTemplates = merged.reports.nameTemplates.filter(Boolean).map((entry, index) => ({
      id: String(entry.id || `name_${index + 1}`),
      title: String(entry.title || `命名模板 ${index + 1}`),
      template: String(entry.template || entry.nameTemplate || entry.value || ''),
    })).filter((entry) => entry.template)
    if (!merged.reports.nameTemplates.length) merged.reports.nameTemplates = [{ id: 'default', title: '默认命名', template: merged.reports.nameTemplate || base.reports.nameTemplate }]
  }
  merged.reports.nameTemplate = merged.reports.nameTemplates[0].template || merged.reports.nameTemplate || base.reports.nameTemplate
  merged.organize = merged.organize || {}
  merged.organize.templates = merged.organize.templates || {}
  if (merged.organize.templates.talent === '{title}') merged.organize.templates.talent = '{name}-{company}-{domain}'
  if (previousSchemaVersion < 4) {
    for (const type of ['talent', 'job', 'client']) merged.fields[type] = JSON.parse(JSON.stringify(base.fields[type]))
    merged.contentTemplates = JSON.parse(JSON.stringify(base.contentTemplates))
    merged.headerFields = JSON.parse(JSON.stringify(base.headerFields))
    merged.headerSubtitles = JSON.parse(JSON.stringify(base.headerSubtitles))
    merged.pipelines = { ...(merged.pipelines || {}), referenceFields: [...base.pipelines.referenceFields] }
    if (merged.prompts && merged.prompts.import) merged.prompts.import = JSON.parse(JSON.stringify(base.prompts.import))
  }
  if (previousSchemaVersion < 5) merged.contentTemplates.job = JSON.parse(JSON.stringify(base.contentTemplates.job))
  delete merged.summarize
  merged.schemaVersion = base.schemaVersion
  return merged
}

export function mergeRules(stored) {
  const base = cloneDefaults()
  if (!isPlainObject(stored)) return base
  const storedVersion = Number(stored.schemaVersion)
  return migrateRules(deepMerge(base, stored), base, Number.isFinite(storedVersion) ? storedVersion : 0, stored)
}

export async function loadRules(file) {
  const stored = await readJsonFile(file, null)
  return mergeRules(stored)
}

export function normalizeRules(rules) {
  const next = mergeRules(rules)
  for (const prompt of Object.values(next.prompts || {})) {
    if (prompt && typeof prompt.text === 'string') prompt.text = normalizeTemplateVariables(prompt.text)
  }
  for (const skill of next.skills || []) {
    if (skill && typeof skill.prompt === 'string') skill.prompt = normalizeTemplateVariables(skill.prompt)
  }
  next.updatedAt = new Date().toISOString()
  return next
}

export async function saveRules(file, candidate) {
  const result = validateRules(candidate)
  if (!result.ok) return { ok: false, errors: result.errors }
  const normalized = normalizeRules(candidate)
  await writeJsonAtomic(file, normalized)
  return { ok: true, rules: normalized }
}

function validTemplate(template) {
  const text = String(template || '')
  if (!text.trim() || text.includes('..')) return false
  const stripped = text.replace(/\{[^{}]*\}/g, '')
  if (stripped.includes('{') || stripped.includes('}')) return false
  for (const token of text.match(/\{[^{}]*\}/g) || []) {
    if (!['{title}', '{client}', '{name}', '{company}', '{domain}', '{tags}', '{city}', '{school}', '{current_title}', '{shortId}'].includes(token)) return false
  }
  return true
}

export function validateRules(candidate) {
  const errors = []
  const rules = mergeRules(candidate)
  const dicts = rules.dictionaries || {}

  for (const type of ['talent', 'job', 'client', 'pipeline']) {
    const fields = fieldsFor(rules, type)
    if (!Array.isArray(fields) || fields.length === 0) {
      errors.push(`fields.${type} 不能为空`)
      continue
    }
    const seen = new Set()
    for (const field of fields) {
      if (!field || typeof field !== 'object') {
        errors.push(`fields.${type} 存在非法字段项`)
        continue
      }
      if (!FIELD_ID.test(String(field.id || ''))) {
        errors.push(`fields.${type}.${field.id || '?'} 的 id 必须以小写字母开头，仅含小写字母、数字与下划线`)
      }
      if (seen.has(field.id)) errors.push(`fields.${type} 字段 id 重复：${field.id}`)
      seen.add(field.id)
      if (!field.label) errors.push(`fields.${type}.${field.id} 缺少标签`)
      if (field.type === 'ref') {
        if (!field.dict) errors.push(`fields.${type}.${field.id} 需要指定字典`)
        else if (!dicts[field.dict]) errors.push(`fields.${type}.${field.id} 引用了未定义的字典：${field.dict}`)
      }
      if (field.type === 'entity' && !ENTITY_TYPES.includes(field.entity)) {
        errors.push(`fields.${type}.${field.id} 的 entity 必须是 talent/job/client`)
      }
      if (field.type === 'taxonomy' && Number(field.max || 3) > 3) {
        errors.push(`fields.${type}.${field.id} 的方向标签最多允许 3 个`)
      }
    }
  }

  const stageIds = new Set()
  for (const stage of Array.isArray(rules.stages) ? rules.stages : []) {
    if (!stage || !stage.id) errors.push('stages 存在缺少 id 的阶段')
    else if (stageIds.has(stage.id)) errors.push(`stages 阶段重复：${stage.id}`)
    else stageIds.add(stage.id)
    if (stage && stage.kind && !['active', 'won', 'lost'].includes(stage.kind)) {
      errors.push(`stages.${stage.id} 的 kind 必须是 active/won/lost`)
    }
  }
  if (stageIds.size === 0) errors.push('stages 不能为空')

  for (const error of validateTaxonomy(rules.taxonomy)) errors.push(error)

  for (const [id, prompt] of Object.entries(rules.prompts || {})) {
    if (!prompt || typeof prompt.text !== 'string') errors.push(`prompts.${id} 缺少提示词文本`)
    else if (!prompt.text.trim()) errors.push(`prompts.${id} 不能为空`)
    else if (prompt.text.length > 20000) errors.push(`prompts.${id} 超过 20000 字`)
  }

  const skillIds = new Set()
  for (const skill of Array.isArray(rules.skills) ? rules.skills : []) {
    if (!skill || !skill.id) {
      errors.push('skills 存在缺少 id 的项')
      continue
    }
    if (skillIds.has(skill.id)) errors.push(`skills id 重复：${skill.id}`)
    skillIds.add(skill.id)
    if (!String(skill.title || '').trim()) errors.push(`skills.${skill.id} 缺少标题`)
    if (!String(skill.prompt || '').trim()) errors.push(`skills.${skill.id} 缺少提示词`)
    else if (String(skill.prompt).length > 20000) errors.push(`skills.${skill.id} 超过 20000 字`)
    else {
      const category = ['common', 'talent', 'job', 'client', 'pipeline'].includes(skill.category) ? skill.category : 'common'
      const allowed = new Set(skillVariablesFor(category))
      for (const name of new Set(templateVariables(skill.prompt))) {
        if (!TEMPLATE_VAR_NAME.test(name)) errors.push(`skills.${skill.id} 使用了无效的变量格式：{{${name}}}`)
        else if (!allowed.has(name)) errors.push(`skills.${skill.id} 的「${category}」分类不支持变量：${name}`)
      }
    }
  }

  for (const [type, groups] of Object.entries(rules.identity || {})) {
    const fields = new Set(fieldsFor(rules, type).map((field) => field.id))
    for (const group of Array.isArray(groups) ? groups : []) {
      if (!Array.isArray(group) || group.length === 0) errors.push(`identity.${type} 存在空的身份组`)
      for (const fieldId of Array.isArray(group) ? group : []) {
        if (!fields.has(fieldId)) errors.push(`identity.${type} 引用了不存在的字段：${fieldId}`)
      }
    }
  }

  for (const [type, template] of Object.entries(rules.organize?.templates || {})) {
    if (!validTemplate(template)) errors.push(`organize.templates.${type} 使用了不支持的目录变量`)
  }
  const safeFolder = (value) => {
    const text = String(value || '').trim()
    return Boolean(text) && text !== '.' && text !== '..' && text.toLowerCase() !== '.hiresynapse' && !/[\\/]/.test(text) && text === text.replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().replace(/^\.+/, '').trim()
  }
  for (const key of ['talent', 'job', 'client', 'other']) {
    const root = rules.organize?.roots?.[key]
    if (typeof root !== 'string' || !root.trim()) errors.push(`organize.roots.${key} 不能为空`)
    else if (!safeFolder(root)) errors.push(`organize.roots.${key} 必须是安全的单层目录名`)
  }
  for (const key of ['inbox', 'duplicateFolder', 'recycleFolder', 'importFolder']) {
    const value = rules.organize?.[key]
    if (value !== undefined && !safeFolder(value)) errors.push(`organize.${key} 必须是安全的单层目录名`)
  }
  const fileNameTokens = new Set(['{original}', '{title}', '{name}', '{company}', '{domain}', '{tags}'])
  for (const type of ['talent', 'job', 'client']) {
    const template = rules.organize?.fileNames?.[type]
    if (template === undefined || template === '') continue
    const text = String(template)
    const stripped = text.replace(/\{[^{}]*\}/g, '')
    const tokens = text.match(/\{[^{}]*\}/g) || []
    if (!text.trim() || text.includes('..') || /[\\/]/.test(text) || /[{}]/.test(stripped) || tokens.some((token) => !fileNameTokens.has(token))) {
      errors.push(`organize.fileNames.${type} 只能使用安全文件名和允许的变量`)
    }
  }

  if (rules.organize && !['copy', 'primary'].includes(rules.organize.distribute)) {
    errors.push('organize.distribute 必须是 copy 或 primary')
  }
  for (const entry of rules.scan?.include || []) {
    if (!String(entry).startsWith('.')) errors.push(`scan.include 只接受扩展名（如 .pdf）：${entry}`)
  }

  return { ok: errors.length === 0, errors, rules }
}

export function fieldSchemaAppendix(rules, type) {
  const fields = fieldsFor(rules, type)
  const lines = [`实体类型 ${type} 的可写字段（field 只能使用以下 id）：`]
  for (const field of fields) {
    if ((field.hidden && !field.extract) || field.derived) continue
    const parts = [`- ${field.id}（${field.label}，${field.type}`]
    if (field.type === 'ref' && field.dict) parts.push(`，字典 ${field.dict}`)
    if (field.type === 'entity' && field.entity) parts.push(`，引用 ${field.entity} 的 tempId 或 id`)
    if (field.type === 'select' && Array.isArray(field.options)) parts.push(`，取值 ${field.options.join('/')}`)
    if (field.type === 'taxonomy_domain') parts.push('，领域 id，单选，见 taxonomy 目录')
    if (field.type === 'taxonomy') parts.push('，方向标签 id 数组，可多值，见 taxonomy 目录')
    if (field.multiple) parts.push('，可多值数组')
    if (field.hint) parts.push(`，说明：${field.hint}`)
    parts.push('）')
    lines.push(parts.join(''))
  }
  return lines.join('\n')
}

export function dictionaryAppendix(rules) {
  const lines = ['可用字典（ref 字段填字典中的名称，系统会归一）：']
  for (const [name, def] of Object.entries(rules.dictionaries || {})) {
    const sample = Array.isArray(def.seed) && def.seed.length ? `，例如 ${def.seed.slice(0, 8).join('、')}` : ''
    lines.push(`- ${name}（${def.label || name}${def.multiple ? '，可多值' : ''}${sample}）`)
  }
  return lines.join('\n')
}

export function renderTemplate(template, variables = {}) {
  return String(template || '').replace(/\{\{\s*([a-z][a-z0-9_]*)\s*\}\}/g, (_, name) => {
    const value = variables[name]
    return value === undefined || value === null ? '' : String(value)
  })
}

export function renderPrompt(rules, promptId, variables = {}) {
  const prompt = rules.prompts?.[promptId]
  const template = prompt && typeof prompt.text === 'string' ? prompt.text : ''
  return renderTemplate(template, variables)
}

export function resolvePathHint(rules, relPath) {
  const name = String(relPath || '').split('/').pop() || ''
  for (const hint of (rules.paths && rules.paths.hints) || []) {
    if (!hint || !hint.match) continue
    let regex
    try {
      regex = new RegExp(hint.match, hint.flags || 'i')
    } catch {
      continue
    }
    const target = hint.where === 'name' ? name : hint.where === 'path' ? String(relPath || '') : `${relPath} ${name}`
    if (regex.test(target)) return { type: hint.type, pattern: hint.match }
  }
  return null
}

export function stageOptions(rules) {
  return stagesFor(rules).map((stage) => stage.label || stage.id)
}

export function defaultViews(rules) {
  const columnFor = (type) =>
    fieldsFor(rules, type)
      .filter((field) => field.list && !field.hidden)
      .map((field) => field.id)
  return [
    { type: 'talent', name: '全部人才', config: { columns: columnFor('talent'), filters: [], sort: { field: 'updated_at', dir: 'desc' } } },
    { type: 'job', name: '全部职位', config: { columns: columnFor('job'), filters: [], sort: { field: 'updated_at', dir: 'desc' } } },
    { type: 'client', name: '全部公司', config: { columns: columnFor('client'), filters: [], sort: { field: 'updated_at', dir: 'desc' } } },
    { type: 'pipeline', name: '全部流程', config: { columns: columnFor('pipeline'), filters: [], sort: { field: 'updated_at', dir: 'desc' } } },
  ]
}

export { DEFAULT_RULES }
