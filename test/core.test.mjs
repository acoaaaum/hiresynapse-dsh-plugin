import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import test from 'node:test'

import { analysisContract, looksTruncated, normalizeAnalysis, parseModelJson, slimInstruction } from '../lib/ai-json.js'
import { createBridgeRoute } from '../lib/bridge.js'
import { buildCompanionContext } from '../lib/context.js'
import { fieldsFor } from '../lib/defaults.js'
import { createEntity } from '../lib/entities.js'
import { extractDocument } from '../lib/extract.js'
import { addNote } from '../lib/notes.js'
import { createPipeline, getPipeline, pipelineEvents, movePipeline } from '../lib/pipelines.js'
import { loadRules, mergeRules, renderPrompt, resolvePathHint, saveRules, validateRules } from '../lib/rules.js'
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
  assert.ok(slimInstruction().includes('400'))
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
    const bounded = buildCompanionContext({ db, rules: r, page: { type: 'talent', id: talent.id }, maxChars: 120 })
    assert.ok(bounded.length <= 140)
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
  assert.equal(base.display.aiGreeting, '')
  const merged = normalizeSettings({ sidebar: { counts: { job: false, queue: false } } })
  assert.equal(merged.sidebar.counts.job, false)
  assert.equal(merged.sidebar.counts.queue, false)
  assert.equal(merged.sidebar.counts.talent, true)
  assert.equal(normalizeSettings({}).sidebar.counts.files, true)
  assert.equal(normalizeSettings({ display: { showRecordTimes: false } }).display.showRecordTimes, false)
  assert.equal(normalizeSettings({ display: { showRecordTimes: false, aiGreeting: '  今日也要加油  ' } }).display.aiGreeting, '今日也要加油')
  assert.equal(normalizeSettings({ display: { showRecordTimes: false, aiGreeting: 'x'.repeat(200) } }).display.aiGreeting.length, 80)
  assert.equal(normalizeSettings({ display: { aiGreeting: null } }).display.aiGreeting, '')
})
