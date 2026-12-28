/**
 * Pure helpers for the model's structured analysis payload.
 */

import { parseJsonLoose } from './util.js'

export const DOC_TYPES = ['talent', 'job', 'client', 'pipeline', 'mixed', 'other']
export const ENTITY_TYPES = ['talent', 'job', 'client']
export const PIPELINE_STAGES = ['待沟通', '已沟通', '已推荐', '客户筛选', '面试中', 'Offer', '已入职', '已过保', '已淘汰', '已放弃']

export function parseModelJson(text) {
  const value = parseJsonLoose(text)
  return value && typeof value === 'object' && !Array.isArray(value) ? value : null
}

export function analysisContract(rules, schemaTextFor) {
  const describe = (sections) => (sections || []).map((section) => `${section.title}${section.instruction ? `（${section.instruction}）` : ''}`).filter((value) => value && value !== '（undefined）').join('；')
  const companySections = describe(rules.contentTemplates?.company || rules.companyWiki?.sections || [])
  const talentSections = describe(rules.contentTemplates?.talent || [])
  const jobSections = describe(rules.contentTemplates?.job || [])
  const lines = [
    '请严格输出一个 JSON 对象，不要 Markdown 代码围栏、不要任何解释文字：',
    '{',
    '  "document": { "type": "talent|job|client|pipeline|mixed|other", "primary": "e1", "summary": "一句话说明这份文档是什么" },',
    '  "entities": [',
    '    { "tempId": "e1", "type": "talent", "match": { "name": "张三" },',
    '      "archive": [ { "title": "自我评价", "content": "Markdown 内容" } ],',
    '      "wiki": [ { "title": "核心业务和商业模式", "content": "Markdown 内容" } ],',
    '      "fields": [ { "field": "name", "value": "张三", "quote": "原文片段", "confidence": 0.95 } ] }',
    '  ],',
    '  "pipelines": [ { "talent": "e1", "job": "e2", "stage": "已推荐", "note": "" } ],',
    '  "warnings": []',
    '}',
    '',
    '规则：',
    '- 一次解析同时输出结构化字段 fields 和详情档案 archive/wiki，两者来自同一份材料，不要分两次分析。',
    '- entities[].type 只能是 talent / job / client；同一份文档可以输出多个实体。',
    '- fields[].field 只能使用下面按类型列出的字段 id；值必须是类型和选项允许的值；不要输出 derived 字段。',
    '- 领域和标签字段只能使用附带的 taxonomy 目录中的 id；没有把握就留空。',
    '- 引用其他实体时（例如职位的 client），value 填对方实体的 tempId。',
    '- document.primary 填文档主体对应的实体 tempId；没有实体时留空。',
    '- pipelines 只在文档本身是推荐/流程记录时输出；stage 使用流程阶段：' + rules.stages.map((stage) => stage.label || stage.id).join(' / ') + '。',
    '- 日期用 YYYY-MM-DD；ref 字段填原文中的名称（如“深圳市”），系统会做字典归一。',
    `- type=talent 的实体只输出 archive：章节为 ${talentSections || '自我评价、教育背景、工作经历、项目经历、其他信息'}。基本信息直接由结构化字段展示，不要再输出 basic_info 或重复的“基本信息”。`,
    `- type=client 的实体输出 wiki：按以下章节组织：${companySections || '核心业务和商业模式、发展演进与融资时间线、职级和薪酬体系、工作地址'}。`,
    `- type=job 的实体输出 archive：按以下章节组织：${jobSections || '职位背景、岗位职责、任职要求、人才画像、薪资与预算、面试流程、部门与团队、补充说明'}。`,
    '',
    ...ENTITY_TYPES.map((type) => schemaTextFor(rules, type)),
  ]
  return lines.join('\n')
}

export function normalizeConfidence(value) {
  const number = Number(value)
  if (!Number.isFinite(number)) return 0.8
  if (number > 1) return Math.min(1, number / 100)
  return Math.max(0, Math.min(1, number))
}

function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

/**
 * Normalise the raw model payload against the current rules. Unknown fields
 * are dropped; unknown entities are kept as warnings so the queue can show
 * what the model tried to create.
 */
export function normalizeAnalysis(payload, rules, { fieldIdsFor } = {}) {
  const warnings = []
  if (!isPlainObject(payload)) throw new Error('模型没有返回 JSON 对象')
  const document = isPlainObject(payload.document) ? payload.document : {}
  const type = DOC_TYPES.includes(document.type) ? document.type : 'other'
  const primary = typeof document.primary === 'string' ? document.primary : ''
  const summary = typeof document.summary === 'string' ? document.summary.trim() : ''

  const entities = []
  const rawEntities = Array.isArray(payload.entities) ? payload.entities : []
  for (const raw of rawEntities.slice(0, 12)) {
    if (!isPlainObject(raw)) continue
    if (!ENTITY_TYPES.includes(raw.type)) {
      warnings.push(`忽略了未知实体类型：${raw.type || '(空)'}`)
      continue
    }
    const allowed = fieldIdsFor ? fieldIdsFor(raw.type) : null
    const fields = []
    for (const item of Array.isArray(raw.fields) ? raw.fields : []) {
      if (!isPlainObject(item)) continue
      const fieldId = String(item.field || '').trim()
      if (!fieldId) continue
      if (allowed && !allowed.has(fieldId)) {
        warnings.push(`忽略了 ${raw.type}.${fieldId}：字段未在当前规则中定义`)
        continue
      }
      if (item.value === undefined || item.value === null || item.value === '') continue
      fields.push({
        field: fieldId,
        value: item.value,
        quote: typeof item.quote === 'string' ? item.quote.slice(0, 300) : '',
        confidence: normalizeConfidence(item.confidence),
      })
    }
    const match = isPlainObject(raw.match)
      ? Object.fromEntries(Object.entries(raw.match).filter(([, value]) => typeof value === 'string' && value.trim()))
      : {}
    const basicInfo = typeof raw.basic_info === 'string' ? raw.basic_info.trim().slice(0, 12000) : ''
    const readSections = (value) => {
      const result = []
      for (const section of Array.isArray(value) ? value.slice(0, 20) : []) {
        if (!isPlainObject(section)) continue
        const title = typeof section.title === 'string' ? section.title.trim().slice(0, 120) : ''
        const content = typeof section.content === 'string' ? section.content.trim().slice(0, 12000) : ''
        if (title) result.push({ title, content })
      }
      return result
    }
    entities.push({
      tempId: String(raw.tempId || `e${entities.length + 1}`),
      type: raw.type,
      match,
      fields,
      basicInfo,
      wiki: readSections(raw.wiki),
      archive: readSections(raw.archive),
    })
  }

  const pipelines = []
  for (const raw of Array.isArray(payload.pipelines) ? payload.pipelines : []) {
    if (!isPlainObject(raw)) continue
    const talent = typeof raw.talent === 'string' ? raw.talent : ''
    const job = typeof raw.job === 'string' ? raw.job : ''
    if (!talent || !job) continue
    pipelines.push({
      talent,
      job,
      stage: typeof raw.stage === 'string' && raw.stage.trim() ? raw.stage.trim() : '待沟通',
      note: typeof raw.note === 'string' ? raw.note.slice(0, 500) : '',
    })
  }

  if (Array.isArray(payload.warnings)) {
    for (const warning of payload.warnings.slice(0, 10)) {
      if (typeof warning === 'string' && warning.trim()) warnings.push(warning.trim())
    }
  }

  return { document: { type, primary, summary }, entities, pipelines, warnings }
}

export function retryInstruction() {
  return '上一次输出不是合法的 JSON。请只输出一个 JSON 对象，不要代码围栏、不要解释、不要前后缀。'
}

export function slimInstruction() {
  return [
    '上一次输出不完整（被截断）或不是合法 JSON。请重做，并压缩低价值内容，但仍保证 JSON 完整闭合：',
    '- 优先保留主体实体、核心结构化字段和最关键的经历、职责、要求与成果。',
    '- 删除重复表述、示例和次要章节的细节；不要为了缩短输出而丢掉关键职责、成果、数字和日期。',
    '- document.summary 保持简洁；合并重复实体，保留最重要的实体，并在 warnings 中说明有内容被省略。',
    '- 只输出一个 JSON 对象，不要代码围栏、解释或前后缀。',
  ].join('\n')
}

/** True when the text looks like a JSON object that was cut off mid-way. */
export function looksTruncated(text) {
  const value = String(text || '').trim()
  if (!value) return false
  let inString = false
  let escape = false
  let depth = 0
  for (const character of value) {
    if (inString) {
      if (escape) escape = false
      else if (character === '\\') escape = true
      else if (character === '"') inString = false
      continue
    }
    if (character === '"') inString = true
    else if (character === '{') depth += 1
    else if (character === '}') depth -= 1
  }
  return inString || depth > 0
}
