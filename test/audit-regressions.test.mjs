import assert from 'node:assert/strict'
import path from 'node:path'
import test from 'node:test'

import { archiveEntity } from '../lib/archive.js'
import { ensureCompanyWiki } from '../lib/company-wiki.js'
import { createEntity, mergeEntities } from '../lib/entities.js'
import { addNote } from '../lib/notes.js'
import { createPipeline, getPipeline, listPipelines } from '../lib/pipelines.js'
import { purgeRecycleBatch } from '../lib/recycle.js'
import { loadRules, mergeRules, saveRules, validateRules } from '../lib/rules.js'
import { cleanup, freshDb, rules, tempDir } from './helpers.mjs'

test('archiving an entity keeps pipeline stage metadata and dismisses reminders', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const client = createEntity(db, r, { type: 'client', data: { name: '归档客户' } })
    const job = createEntity(db, r, { type: 'job', data: { title: '归档职位', client: { id: client.id, label: client.title } } })
    const talent = createEntity(db, r, { type: 'talent', data: { name: '归档人才' } })
    const { pipeline } = createPipeline(db, r, {
      talentId: talent.id,
      jobId: job.id,
      data: { ball: '等客户反馈', substage: '一面', stage_since: '2026-01-02T00:00:00.000Z' },
    })
    db.run(
      `INSERT INTO pipeline_reminders (id, pipeline_id, kind, title, note, due_at, status, created_at, updated_at)
       VALUES ('rem_archive_test', ?, 'follow_up', '跟进', '', '2026-01-03T00:00:00.000Z', 'pending', '2026-01-02T00:00:00.000Z', '2026-01-02T00:00:00.000Z')`,
      pipeline.id,
    )
    archiveEntity(db, r, talent.id)
    const row = db.get('SELECT status, data FROM pipelines WHERE id = ?', pipeline.id)
    const data = JSON.parse(row.data)
    assert.equal(row.status, 'archived')
    assert.equal(data.ball, '等客户反馈')
    assert.equal(data.substage, '一面')
    assert.equal(data.stage_since, '2026-01-02T00:00:00.000Z')
    assert.ok(data.archived_at)
    assert.equal(db.get('SELECT status FROM pipeline_reminders WHERE id = ?', 'rem_archive_test').status, 'dismissed')
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('custom stage labels and removed fields survive save and reload', async () => {
  const dir = await tempDir()
  try {
    const custom = rules()
    const interview = custom.stages.find((stage) => stage.id === 'interview')
    interview.label = '我的面试'
    interview.substages = ['自定义一面']
    custom.fields.job = custom.fields.job.filter((field) => field.id !== 'priority')
    const file = path.join(dir, 'rules.json')
    const saved = await saveRules(file, custom)
    assert.equal(saved.ok, true)
    const loaded = await loadRules(file)
    const restored = loaded.stages.find((stage) => stage.id === 'interview')
    assert.equal(restored.label, '我的面试')
    assert.deepEqual(restored.substages, ['自定义一面'])
    assert.equal(loaded.fields.job.some((field) => field.id === 'priority'), false)
  } finally {
    await cleanup(dir)
  }
})

test('rules validation rejects path traversal in organize folders and filenames', () => {
  const r = mergeRules(null)
  r.organize.importFolder = '../../outside'
  assert.equal(validateRules(r).ok, false)
  const r2 = mergeRules(null)
  r2.organize.fileNames.talent = '../{original}'
  assert.equal(validateRules(r2).ok, false)
})

test('merging talents merges conflicting pipelines, reminders, notes and sourcing', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const client = createEntity(db, r, { type: 'client', data: { name: '合并客户' } })
    const job = createEntity(db, r, { type: 'job', data: { title: '合并职位', client: { id: client.id, label: client.title } } })
    const from = createEntity(db, r, { type: 'talent', data: { name: '待合并人才' } })
    const into = createEntity(db, r, { type: 'talent', data: { name: '目标人才' } })
    const first = createPipeline(db, r, { talentId: from.id, jobId: job.id, data: { ball: '等人选', substage: '一面' } }).pipeline
    const target = createPipeline(db, r, { talentId: into.id, jobId: job.id, data: { ball: '等客户反馈', substage: '二面' } }).pipeline
    addNote(db, { scopeType: 'pipeline', scopeId: first.id, kind: 'communication', body: '源流程备注' })
    addNote(db, { scopeType: 'pipeline', scopeId: target.id, kind: 'communication', body: '目标流程备注' })
    const sourcing = db.get('SELECT id FROM job_sourcing WHERE job_id = ? LIMIT 1', job.id)
    assert.equal(sourcing, undefined)
    db.run(
      'INSERT INTO job_sourcing (id, job_id, talent_id, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)',
      'src_from', job.id, from.id, 'pending', '2026-01-01T00:00:00.000Z', '2026-01-01T00:00:00.000Z',
    )
    db.run(
      'INSERT INTO job_sourcing (id, job_id, talent_id, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)',
      'src_into', job.id, into.id, 'contacted', '2026-01-02T00:00:00.000Z', '2026-01-02T00:00:00.000Z',
    )
    db.run(
      'INSERT INTO sourcing_notes (id, sourcing_id, contact_at, channel, body, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?)',
      'snote_from', 'src_from', '2026-01-03T00:00:00.000Z', 'phone', '源寻访备注', '2026-01-03T00:00:00.000Z', '2026-01-03T00:00:00.000Z',
    )
    const merged = mergeEntities(db, r, from.id, into.id)
    assert.equal(merged.id, into.id)
    assert.equal(db.get('SELECT id FROM entities WHERE id = ?', from.id), undefined)
    assert.equal(db.get('SELECT id FROM pipelines WHERE id = ?', first.id), undefined)
    const pipeline = getPipeline(db, target.id)
    assert.equal(pipeline.data.ball, '等客户反馈')
    assert.equal(pipeline.data.substage, '二面')
    const notes = db.all("SELECT body FROM notes WHERE scope_type = 'pipeline' AND scope_id = ?", target.id).map((row) => row.body)
    assert.deepEqual(notes.sort(), ['源流程备注', '目标流程备注'].sort())
    assert.equal(db.get('SELECT id FROM job_sourcing WHERE id = ?', 'src_from'), undefined)
    assert.equal(db.get('SELECT sourcing_id FROM sourcing_notes WHERE id = ?', 'snote_from').sourcing_id, 'src_into')
    assert.equal(db.get("SELECT COUNT(*) AS n FROM job_sourcing WHERE job_id = ? AND talent_id = ?", job.id, into.id).n, 1)
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('merging clients moves or combines wiki and cooperation records', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const from = createEntity(db, r, { type: 'client', data: { name: '源公司' } })
    const into = createEntity(db, r, { type: 'client', data: { name: '目标公司' } })
    ensureCompanyWiki(db, from.id, r.companyWiki.sections)
    ensureCompanyWiki(db, into.id, r.companyWiki.sections)
    const sourceWiki = db.get("SELECT id FROM company_wiki WHERE entity_id = ? AND slug = 'business'", from.id)
    const targetWiki = db.get("SELECT id FROM company_wiki WHERE entity_id = ? AND slug = 'business'", into.id)
    db.run('UPDATE company_wiki SET content = ? WHERE id = ?', '源业务', sourceWiki.id)
    db.run('UPDATE company_wiki SET content = ? WHERE id = ?', '目标业务', targetWiki.id)
    db.run('INSERT INTO company_cooperation (entity_id, content, updated_at) VALUES (?, ?, ?)', from.id, '源合作', '2026-01-01T00:00:00.000Z')
    db.run('INSERT INTO company_cooperation (entity_id, content, updated_at) VALUES (?, ?, ?)', into.id, '目标合作', '2026-01-02T00:00:00.000Z')
    mergeEntities(db, r, from.id, into.id)
    const mergedWiki = db.get("SELECT content FROM company_wiki WHERE entity_id = ? AND slug = 'business'", into.id)
    assert.ok(mergedWiki.content.includes('目标业务'))
    assert.ok(mergedWiki.content.includes('源业务'))
    assert.equal(db.get('SELECT COUNT(*) AS n FROM company_wiki WHERE entity_id = ?', from.id).n, 0)
    const coop = db.get('SELECT content FROM company_cooperation WHERE entity_id = ?', into.id)
    assert.ok(coop.content.includes('目标合作'))
    assert.ok(coop.content.includes('源合作'))
  } finally {
    db.close()
    await cleanup(dir)
  }
})


test('pipeline list stage filter accepts a stage label and rejects unsafe recycle batch ids', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const client = createEntity(db, r, { type: 'client', data: { name: '阶段客户' } })
    const job = createEntity(db, r, { type: 'job', data: { title: '阶段职位', client: { id: client.id, label: client.title } } })
    const talent = createEntity(db, r, { type: 'talent', data: { name: '阶段人才' } })
    createPipeline(db, r, { talentId: talent.id, jobId: job.id, stage: 'interview' })
    const page = listPipelines(db, r, { stage: '面试中' })
    assert.equal(page.total, 1)
    await assert.rejects(() => purgeRecycleBatch(db, dir, r, '../../outside'), /批次标识不安全/)
  } finally {
    db.close()
    await cleanup(dir)
  }
})
