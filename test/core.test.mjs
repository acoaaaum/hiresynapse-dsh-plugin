import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import test from 'node:test'

import { analysisContract, looksTruncated, normalizeAnalysis, parseModelJson, slimInstruction } from '../lib/ai-json.js'
import { createBridgeRoute } from '../lib/bridge.js'
import { buildCompanionContext, buildCompanionContextDetails } from '../lib/context.js'
import { LEGACY_PARSE_GUIDANCE, PARSE_GUIDANCE, PROMPT_USAGE, PROMPT_VARS, skillVariablesFor, fieldsFor } from '../lib/defaults.js'
import { createEntity } from '../lib/entities.js'
import { extractDocument } from '../lib/extract.js'
import { addNote } from '../lib/notes.js'
import { createPipeline, getPipeline, pipelineEvents, movePipeline } from '../lib/pipelines.js'
import { loadRules, mergeRules, normalizeRules, renderPrompt, renderTemplate, resolvePathHint, saveRules, validateRules } from '../lib/rules.js'
import { defaultSettings, normalizeSettings } from '../lib/settings.js'
import { matchGlob, parseJsonLoose, sanitizeSegment, truncate } from '../lib/util.js'
import { cleanup, freshDb, rules, tempDir } from './helpers.mjs'

test('util helpers behave', () => {
  assert.equal(matchGlob('.hiresynapse/workspace.db', '**/.hiresynapse/**'), true)
  assert.equal(matchGlob('x/.git/config', '**/.git/**'), true)
  assert.equal(matchGlob('人才/张三/简历.pdf', '**/.git/**'), false)
  assert.equal(sanitizeSegment('张/三:简历'), '张 三 简历')
  assert.equal(parseJsonLoose('```json\n{"a":1}\n```').a, 1)
  assert.ok(truncate('x'.repeat(100), 40).includes('已截断'))
})

test('talent profile prompt uses configurable sections', () => {
  const base = rules()
  const text = base.prompts.profile_talent.text
  assert.ok(text.includes('{{talent_sections}}'))
  const contract = analysisContract(base, () => '')
  for (const title of ['自我评价', '教育背景', '工作经历', '项目经历', '其他信息']) assert.ok(contract.includes(title))
  const legacy = JSON.parse(JSON.stringify(base))
  legacy.prompts.profile_talent.text = '## 联系方式\n...\n## 技能与证书\n...'
  assert.ok(mergeRules(legacy).prompts.profile_talent.text.includes('{{talent_sections}}'))
})

test('default dictionaries contain the new four dictionaries and no channels', () => {
  const base = rules()
  assert.deepEqual(Object.keys(base.dictionaries).sort(), ['cities', 'companies', 'degrees', 'schools'])
  assert.equal(base.fields.job.some((field) => field.id === 'channel'), false)
  assert.equal(base.fields.job.find((field) => field.id === 'base_location').multiple, true)
  assert.equal(base.fields.job.some((field) => field.id === 'original_jd'), false)
  assert.equal(base.fields.job.some((field) => field.id === 'background'), false)
  assert.deepEqual(base.organize.fileNames, {
    talent: '{name}-{company}-{domain}-{tags}',
    job: '{original}',
    client: '{original}',
  })
  assert.deepEqual(base.identity.talent, [['phone'], ['email']])
  assert.equal(base.prompts.summary_talent, undefined)
  assert.ok(Array.isArray(base.skills) && base.skills.length >= 2)
  assert.equal(base.fields.pipeline.some((field) => field.id === 'channel'), false)
  assert.deepEqual(base.dictionaries.degrees.seed.sort(), ['博后', '博士', '本科', '硕士'])
  assert.ok(base.dictionaries.cities.seed.includes('湾区'))
  assert.ok(base.dictionaries.cities.seed.includes('四川'))
  assert.ok(base.dictionaries.schools.seed.includes('麻省理工学院'))
  assert.ok(base.dictionaries.companies.seed.includes('Google'))
})

test('prompt catalog keeps system prompts and migrates legacy pipeline prompts into quick skills', () => {
  const base = rules()
  const ids = Object.keys(base.prompts).sort()
  assert.deepEqual(ids, ['import', 'parse', 'profile_talent', 'tagging'])
  assert.equal(base.prompts.summary_job, undefined)
  assert.equal(base.prompts.summary_client, undefined)
  assert.deepEqual(base.skills.filter((skill) => skill.category === 'pipeline').map((skill) => skill.id).sort(), ['interview', 'match', 'outreach', 'recommend'])
  assert.ok(base.prompts.profile_talent)
  assert.deepEqual(Object.keys(PROMPT_USAGE).sort(), ids)
  assert.equal(PROMPT_VARS.parse.includes('schema'), false)
  for (const [id, prompt] of Object.entries(base.prompts)) {
    const used = [...new Set([...prompt.text.matchAll(/\{\{([a-z_]+)\}\}/g)].map((match) => match[1]))]
    for (const name of used) assert.ok((PROMPT_VARS[id] || []).includes(name), `${id} uses undeclared variable ${name}`)
  }
  const legacy = JSON.parse(JSON.stringify(base))
  legacy.schemaVersion = 5
  legacy.skills = legacy.skills.filter((skill) => skill.category !== 'pipeline')
  legacy.prompts.summary_job = { title: '职位概况', kind: 'text', text: '旧提示词' }
  legacy.prompts.summary_client = { title: '公司概况', kind: 'text', text: '旧提示词' }
  legacy.prompts.match = { title: '自定义匹配分析', kind: 'text', text: '自定义 {{entity_json}} {{job_json}}' }
  legacy.prompts.recommend = { title: '推荐语', kind: 'text', text: '旧推荐语' }
  legacy.prompts.outreach = { title: '沟通话术', kind: 'text', text: '旧沟通话术' }
  legacy.prompts.interview = { title: '面试问题', kind: 'text', text: '旧面试问题' }
  const migrated = mergeRules(legacy)
  assert.equal(migrated.schemaVersion, 8)
  assert.equal(migrated.prompts.summary_job, undefined)
  assert.equal(migrated.prompts.summary_client, undefined)
  assert.equal(migrated.prompts.match, undefined)
  assert.equal(migrated.skills.find((skill) => skill.id === 'match').prompt, '自定义 {{entity_json}} {{job_json}}')
  assert.equal(migrated.skills.find((skill) => skill.id === 'match').title, '自定义匹配分析')
  assert.equal(migrated.skills.find((skill) => skill.id === 'match').category, 'pipeline')
  assert.ok(migrated.prompts.parse)
  assert.ok(migrated.prompts.profile_talent)
})

test('schema 8 migration replaces only the legacy output-size guidance in the parse prompt', () => {
  const legacy = JSON.parse(JSON.stringify(rules()))
  legacy.schemaVersion = 7
  legacy.prompts.parse.text = `${legacy.prompts.parse.text.replace(PARSE_GUIDANCE.join('\n'), LEGACY_PARSE_GUIDANCE)}\n自定义保留尾部`
  const migrated = mergeRules(legacy)
  assert.equal(migrated.schemaVersion, 8)
  assert.equal(migrated.prompts.parse.text.includes('控制体积'), false)
  assert.equal(migrated.prompts.parse.text.includes('最多 6 个实体'), false)
  assert.ok(migrated.prompts.parse.text.includes('不要机械压缩或截断内容'))
  assert.ok(migrated.prompts.parse.text.includes('系统最多接收 12 个实体'))
  assert.ok(migrated.prompts.parse.text.includes('自定义保留尾部'))
})

test('schema 7 migration keeps custom pipeline prompts when old rules had no skills', () => {
  const legacy = JSON.parse(JSON.stringify(rules()))
  legacy.schemaVersion = 5
  delete legacy.skills
  legacy.prompts.match = { title: '我的匹配标准', text: '旧版自定义匹配：{{ entity_json }} {{job_json}}' }
  const migrated = mergeRules(legacy)
  assert.equal(migrated.prompts.match, undefined)
  assert.equal(migrated.skills.find((skill) => skill.id === 'match').prompt, '旧版自定义匹配：{{ entity_json }} {{job_json}}')
  assert.equal(migrated.skills.find((skill) => skill.id === 'match').title, '我的匹配标准')
  assert.equal(migrated.skills.find((skill) => skill.id === 'match').category, 'pipeline')
  assert.ok(renderTemplate(migrated.skills.find((skill) => skill.id === 'match').prompt, { entity_json: '人才', job_json: '职位' }).includes('人才 职位'))
  assert.equal(normalizeRules(legacy).skills.find((skill) => skill.id === 'match').prompt, '旧版自定义匹配：{{entity_json}} {{job_json}}')
})

test('schema 7 migration preserves colliding custom prompts under a unique pipeline skill id', () => {
  const legacy = JSON.parse(JSON.stringify(rules()))
  legacy.schemaVersion = 6
  legacy.skills = [
    { id: 'match', title: '我的普通技能', category: 'common', destination: 'auto', prompt: '普通技能正文 {{entity_json}}' },
    { id: 'match_legacy', title: '占位技能', category: 'common', destination: 'auto', prompt: '占位 {{today}}' },
  ]
  legacy.prompts.match = { title: '我的旧匹配', text: '旧版匹配正文 {{job_json}}' }
  const migrated = mergeRules(legacy)
  assert.equal(migrated.prompts.match, undefined)
  assert.equal(migrated.skills.find((skill) => skill.id === 'match').prompt, '普通技能正文 {{entity_json}}')
  assert.equal(migrated.skills.find((skill) => skill.id === 'match').category, 'common')
  const preserved = migrated.skills.find((skill) => skill.id === 'match_legacy_2')
  assert.ok(preserved, 'the legacy prompt gets a unique id when the preferred id is also taken')
  assert.equal(preserved.title, '我的旧匹配')
  assert.equal(preserved.prompt, '旧版匹配正文 {{job_json}}')
  assert.equal(preserved.category, 'pipeline')
})

test('schema 7 loading does not delete legacy pipeline prompt keys again', () => {
  const current = JSON.parse(JSON.stringify(rules()))
  current.prompts.match = { title: '手工保留', text: '不应在加载时删除 {{entity_json}}' }
  const loaded = mergeRules(current)
  assert.equal(loaded.prompts.match.text, '不应在加载时删除 {{entity_json}}')
})

test('quick skill validation uses the category variable contract and normalizes whitespace', () => {
  assert.deepEqual(skillVariablesFor('pipeline'), ['entity_json', 'job_json', 'notes', 'today'])
  assert.ok(skillVariablesFor('common').includes('source_text'))
  const valid = rules()
  valid.skills.push({ id: 'spaced_skill', title: '带空格变量', category: 'common', destination: 'auto', prompt: '{{ entity_json }} {{today}}' })
  assert.equal(validateRules(valid).ok, true)
  assert.equal(normalizeRules(valid).skills.find((skill) => skill.id === 'spaced_skill').prompt, '{{entity_json}} {{today}}')

  const unknown = rules()
  unknown.skills.push({ id: 'bad_skill', title: '未知变量', category: 'common', destination: 'auto', prompt: '{{candidate_name}}' })
  const unknownResult = validateRules(unknown)
  assert.equal(unknownResult.ok, false)
  assert.ok(unknownResult.errors.some((error) => error.includes('candidate_name')))

  const pipelineSource = rules()
  pipelineSource.skills.find((skill) => skill.id === 'match').prompt += '\n{{source_text}}'
  const pipelineResult = validateRules(pipelineSource)
  assert.equal(pipelineResult.ok, false)
  assert.ok(pipelineResult.errors.some((error) => error.includes('pipeline') && error.includes('source_text')))
})

test('profile cards are hidden system fields', () => {
  const base = rules()
  for (const type of ['talent', 'job', 'client']) {
    const field = base.fields[type].find((entry) => entry.id === 'profile_cards')
    assert.ok(field)
    assert.equal(field.hidden, true)
    assert.equal(field.type, 'json')
  }
})

test('rules validate and round-trip', async () => {
  const dir = await tempDir()
  try {
    const base = rules()
    assert.equal(validateRules(base).ok, true)
    const bad = JSON.parse(JSON.stringify(base))
    bad.fields.talent.push({ id: 'BadId', label: 'x', type: 'text' })
    const invalid = validateRules(bad)
    assert.equal(invalid.ok, false)
    assert.ok(invalid.errors.some((error) => error.includes('BadId')))
    const file = path.join(dir, 'rules.json')
    const saved = await saveRules(file, base)
    assert.equal(saved.ok, true)
    const loaded = await loadRules(file)
    assert.equal(loaded.fields.talent.length, base.fields.talent.length)
    const rendered = renderPrompt(loaded, 'parse', { file_name: '简历.pdf', document: '正文' })
    assert.ok(rendered.includes('简历.pdf'))
    assert.ok(rendered.includes('正文'))
    assert.equal(resolvePathHint(loaded, '收件箱/张三的简历.pdf').type, 'talent')
    assert.equal(resolvePathHint(loaded, '资料/JD-感知算法.txt').type, 'job')
    assert.equal(resolvePathHint(loaded, '随便/文件.txt'), null)
  } finally {
    await cleanup(dir)
  }
})

test('extract handles text, html, office fallback and pdf', async () => {
  const dir = await tempDir()
  try {
    const textPath = path.join(dir, 'a.md')
    await writeFile(textPath, '# 张三\n算法工程师')
    const text = await extractDocument({ absPath: textPath, ext: 'md', size: 20 })
    assert.equal(text.ok, true)
    assert.ok(text.text.includes('张三'))

    const htmlPath = path.join(dir, 'b.html')
    await writeFile(htmlPath, '<p>你好<b>世界</b></p><script>bad()</script>')
    const html = await extractDocument({ absPath: htmlPath, ext: 'html', size: 10 })
    assert.equal(html.text.includes('你好'), true)
    assert.equal(html.text.includes('bad()'), false)

    let officeCalls = 0
    const office = await extractDocument(
      { absPath: path.join(dir, 'c.docx'), ext: 'docx', size: 10 },
      {
        officeToText: async () => {
          officeCalls += 1
          throw new Error('no office')
        },
        runCommand: async (command) => {
          assert.equal(command, 'textutil')
          return '从 textutil 回来的正文内容，足够长足够长足够长足够长足够长足够长足够长足够长足够长足够长足够长足够长'
        },
      },
    )
    assert.equal(officeCalls, 1)
    assert.equal(office.ok, true)
    assert.equal(office.method, 'textutil')

    const pdf = await extractDocument(
      { absPath: path.join(dir, 'd.pdf'), ext: 'pdf', size: 10 },
      { runCommand: async (command, args) => {
        assert.equal(command, 'pdftotext')
        assert.deepEqual(args.slice(0, 2), ['-raw', '-enc'])
        return '张三的简历内容。'.repeat(20)
      } },
    )
    assert.equal(pdf.ok, true)
    assert.equal(pdf.method, 'pdftotext')

    const failed = await extractDocument({ absPath: path.join(dir, 'e.pdf'), ext: 'pdf', size: 10 }, { runCommand: async () => { throw new Error('missing') } })
    assert.equal(failed.ok, false)
    const sheet = await extractDocument({ absPath: path.join(dir, 'f.xlsx'), ext: 'xlsx', size: 10 })
    assert.equal(sheet.ok, false)
    assert.match(sheet.reason, /Excel|读取/)
  } finally {
    await cleanup(dir)
  }
})

test('analysis JSON is normalised against the field schema', () => {
  const r = rules()
  const contract = analysisContract(r, (_rules, type) =>
    fieldsFor(r, type).map((field) => `- ${field.id}`).join('\n'),
  )
  assert.ok(contract.includes('"document"'))
  assert.ok(contract.includes('- name'))
  const payload = {
    document: { type: 'mixed', primary: 'e1', summary: '公司介绍' },
    entities: [
      { tempId: 'e1', type: 'client', fields: [{ field: 'name', value: '太乙机器人' }, { field: 'unknown_field', value: 'x' }] },
      { tempId: 'e2', type: 'job', fields: [{ field: 'title', value: '感知算法工程师', confidence: 95 }] },
    ],
    pipelines: [{ talent: 'e3', job: 'e2', stage: 'recommended' }],
    warnings: ['注意'],
  }
  const normalized = normalizeAnalysis(payload, r, { fieldIdsFor: (type) => new Set(fieldsFor(r, type).map((field) => field.id)) })
  assert.equal(normalized.document.type, 'mixed')
  assert.equal(normalized.entities.length, 2)
  assert.deepEqual(normalized.entities[0].fields.map((field) => field.field), ['name'])
  assert.equal(normalized.entities[1].fields[0].confidence, 0.95)
  assert.equal(normalized.pipelines.length, 1)
  assert.ok(normalized.warnings.some((warning) => warning.includes('unknown_field')))
  assert.equal(parseModelJson('not json'), null)
  assert.equal(looksTruncated('{"a": 1}'), false)
  assert.equal(looksTruncated('{"a": "未结束'), true)
  assert.equal(looksTruncated('{"a": [1, 2'), true)
  assert.equal(slimInstruction().includes('400'), false)
  assert.equal(slimInstruction().includes('最多输出 6 个实体'), false)
  assert.ok(slimInstruction().includes('JSON'))
})

test('pipeline moves record events and derive status', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const talent = createEntity(db, r, { type: 'talent', data: { name: '张三' } })
    const client = createEntity(db, r, { type: 'client', data: { name: '太乙机器人' } })
    const job = createEntity(db, r, { type: 'job', data: { title: '感知算法工程师', client: { entity: 'client', id: client.id, label: client.title } } })
    const created = createPipeline(db, r, { talentId: talent.id, jobId: job.id, stage: 'screening' })
    assert.equal(created.created, true)
    assert.equal(created.pipeline.status, 'active')
    const moved = movePipeline(db, r, { id: created.pipeline.id, stage: 'interview', note: '进入面试' })
    assert.equal(moved.stage, 'interview')
    assert.ok(moved.data.interview_at)
    const failed = movePipeline(db, r, { id: created.pipeline.id, stage: 'onboarding' })
    assert.equal(failed.status, 'won')
    const events = pipelineEvents(db, created.pipeline.id)
    assert.equal(events.length, 3)
    assert.equal(getPipeline(db, created.pipeline.id).stage, 'onboarding')
    assert.throws(() => movePipeline(db, r, { id: created.pipeline.id, stage: '不存在的阶段' }), /未知的流程阶段/)
    const duplicate = createPipeline(db, r, { talentId: talent.id, jobId: job.id })
    assert.equal(duplicate.created, false)
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('companion context includes the page and is bounded', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const talent = createEntity(db, r, { type: 'talent', data: { name: '张三', current_title: '算法工程师' } })
    addNote(db, { scopeType: 'entity', scopeId: talent.id, body: '候选人对深圳机会有兴趣' })
    const text = buildCompanionContext({ db, rules: r, page: { type: 'talent', id: talent.id } })
    assert.ok(text.startsWith('<workbench_context>'))
    assert.ok(text.includes('张三'))
    assert.ok(text.includes('候选人'))
    assert.ok(text.includes('不是用户消息'))
    const details = buildCompanionContextDetails({ db, rules: r, page: { type: 'talent', id: talent.id } })
    assert.equal(details.text, text)
    assert.equal(details.summary.pageType, 'talent')
    assert.equal(details.summary.title, '张三')
    assert.equal(details.summary.truncated, false)
    assert.ok(details.summary.chars > 0)
    const fields = details.summary.sections.find((section) => section.key === 'fields')
    assert.ok(fields && fields.count >= 2)
    assert.ok(fields.items.includes('姓名'))
    const notes = details.summary.sections.find((section) => section.key === 'notes')
    assert.equal(notes.count, 1)
    assert.ok(notes.items[0].includes('深圳'))
    const bounded = buildCompanionContext({ db, rules: r, page: { type: 'talent', id: talent.id }, maxChars: 120 })
    assert.ok(bounded.length <= 140)
    const boundedDetails = buildCompanionContextDetails({ db, rules: r, page: { type: 'talent', id: talent.id }, maxChars: 120 })
    assert.equal(boundedDetails.text, bounded)
    assert.ok(bounded.length <= 120, 'the truncation marker is included in the character budget')
    assert.equal(boundedDetails.summary.truncated, true)
    assert.ok(boundedDetails.summary.limit === 120)
    assert.deepEqual(boundedDetails.summary.sections, [], 'the summary only lists sections fully present in the truncated context')
    const mixed = buildCompanionContextDetails({ db, rules: r, page: { type: 'talent', id: talent.id }, maxChars: 180 })
    assert.ok(mixed.text.length <= 180)
    assert.ok(mixed.summary.sections.length > 0, 'earlier sections that fit are still listed')
    assert.ok(mixed.summary.sections.length < details.summary.sections.length, 'later sections cut off by truncation are omitted')
    assert.equal(mixed.summary.sections.some((section) => section.key === 'notes'), false)
    const client = createEntity(db, r, { type: 'client', data: { name: '测试客户' } })
    const job = createEntity(db, r, { type: 'job', data: { title: '算法工程师', client: { id: client.id, label: client.title } } })
    const { pipeline } = createPipeline(db, r, { talentId: talent.id, jobId: job.id })
    const pipelineDetails = buildCompanionContextDetails({ db, rules: r, page: { type: 'pipeline', id: pipeline.id } })
    assert.equal(pipelineDetails.summary.pageType, 'pipeline')
    assert.ok(pipelineDetails.summary.title.includes('张三'))
    assert.ok(pipelineDetails.summary.meta.includes('待推荐'))
    assert.ok(pipelineDetails.summary.sections.some((section) => section.key === 'talentFields'))
    assert.ok(pipelineDetails.summary.sections.some((section) => section.key === 'jobFields'))
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('adding a note updates the record activity timestamp', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const talent = createEntity(db, r, { type: 'talent', data: { name: '张三' } })
    db.run("UPDATE entities SET updated_at = '2000-01-01T00:00:00.000Z' WHERE id = ?", talent.id)
    addNote(db, { scopeType: 'entity', scopeId: talent.id, body: '电话沟通' })
    const row = db.get('SELECT updated_at FROM entities WHERE id = ?', talent.id)
    assert.notEqual(row.updated_at, '2000-01-01T00:00:00.000Z')
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('bridge validates the envelope and returns results', async () => {
  const route = createBridgeRoute({
    async handleRpc(endpoint, payload) {
      if (endpoint === 'boom') throw new Error('kaboom')
      return { endpoint, payload }
    },
  })
  assert.equal(route.path, '/api/hiresynapse/invoke')
  const post = (body) =>
    route.fetch(
      new Request('http://localhost/api/hiresynapse/invoke', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: typeof body === 'string' ? body : JSON.stringify(body),
      }),
    )
  const bad = await post({ type: 'nope' })
  assert.equal(bad.status, 400)
  const ok = await post({ type: 'client-request', rpcId: 'r1', method: 'hiresynapse/invoke', payload: { endpoint: 'ping', payload: { a: 1 } } })
  assert.equal(ok.status, 200)
  const body = await ok.json()
  assert.equal(body.rpcId, 'r1')
  assert.deepEqual(body.result, { ok: true, value: { endpoint: 'ping', payload: { a: 1 } } })
  const fail = await post({ type: 'client-request', rpcId: 'r2', method: 'hiresynapse/invoke', payload: { endpoint: 'boom' } })
  assert.equal(fail.status, 200)
  const failed = await fail.json()
  assert.equal(failed.result.ok, false)
  assert.ok(failed.result.error.message.includes('kaboom'))
  assert.equal(typeof failed.result.error.code, 'string')
})

test('sidebar count settings keep per-module toggles', () => {
  const base = defaultSettings()
  assert.equal(base.sidebar.counts.talent, true)
  assert.equal(base.display.showRecordTimes, true)
  const merged = normalizeSettings({ sidebar: { counts: { job: false, queue: false } } })
  assert.equal(merged.sidebar.counts.job, false)
  assert.equal(merged.sidebar.counts.queue, false)
  assert.equal(merged.sidebar.counts.talent, true)
  assert.equal(normalizeSettings({}).sidebar.counts.files, true)
  assert.equal(normalizeSettings({ display: { showRecordTimes: false } }).display.showRecordTimes, false)
  assert.equal('aiGreeting' in normalizeSettings({ display: { aiGreeting: '旧设置' } }).display, false)
})
