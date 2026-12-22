/**
 * Pipelines: one talent's progress through one job.
 */

import { fieldsFor, stageKind, stagesFor } from './defaults.js'
import { getEntity } from './entities.js'
import { newId, normalizeRel, nowIso } from './util.js'

export function statusForStage(rules, stageId) {
  return stageKind(rules, stageId)
}

export function stageLabel(rules, stageId) {
  const stage = stagesFor(rules).find((entry) => entry.id === stageId || entry.label === stageId)
  return stage ? stage.label || stage.id : stageId
}

export function validateStage(rules, stage) {
  const found = stagesFor(rules).find((entry) => entry.id === stage || entry.label === stage)
  if (!found) throw new Error(`未知的流程阶段：${stage}`)
  return found.id
}

function pipelineSearchText(talentTitle, jobTitle, stage) {
  return normalizeRel(`${talentTitle || ''} ${jobTitle || ''} ${stage || ''}`).toLowerCase()
}

export function getPipeline(db, id) {
  const row = db.get(
    `SELECT p.id, p.talent_id, p.job_id, p.client_id, p.stage, p.status, p.data, p.created_at, p.updated_at,
            t.title AS talent_title, t.data AS talent_data,
            j.title AS job_title, j.data AS job_data, c.title AS client_title
     FROM pipelines p
     LEFT JOIN entities t ON t.id = p.talent_id
     LEFT JOIN entities j ON j.id = p.job_id
     LEFT JOIN entities c ON c.id = p.client_id
     WHERE p.id = ?
       AND t.id IS NOT NULL AND t.deleted_at IS NULL
       AND j.id IS NOT NULL AND j.deleted_at IS NULL
       AND (p.client_id IS NULL OR (c.id IS NOT NULL AND c.deleted_at IS NULL))`,
    id,
  )
  if (!row) return null
  let data = {}
  try {
    data = JSON.parse(row.data || '{}')
  } catch {}
  return { ...row, data }
}

export function listPipelines(db, rules, { stage = '', status = '', jobId = '', talentId = '', clientId = '', query = '', limit = 100, offset = 0 } = {}) {
  for (const row of db.all('SELECT id FROM pipelines')) refreshStageProjection(db, row.id)
  const clauses = [
    't.id IS NOT NULL', 't.deleted_at IS NULL',
    'j.id IS NOT NULL', 'j.deleted_at IS NULL',
    '(p.client_id IS NULL OR (c.id IS NOT NULL AND c.deleted_at IS NULL))',
  ]
  const params = []
  if (stage) {
    const matched = (rules.stages || []).find((entry) => entry.id === stage || entry.label === stage)
    clauses.push('p.stage = ?')
    params.push(matched ? matched.id : stage)
  }
  if (status) {
    clauses.push('p.status = ?')
    params.push(status)
  }
  if (jobId) {
    clauses.push('p.job_id = ?')
    params.push(jobId)
  }
  if (talentId) {
    clauses.push('p.talent_id = ?')
    params.push(talentId)
  }
  if (clientId) {
    clauses.push('p.client_id = ?')
    params.push(clientId)
  }
  if (query) {
    clauses.push('p.search_text LIKE ?')
    params.push(`%${String(query).toLowerCase()}%`)
  }
  const where = clauses.join(' AND ')
  const total = db.get(
    `SELECT COUNT(*) AS n FROM pipelines p
     LEFT JOIN entities t ON t.id = p.talent_id
     LEFT JOIN entities j ON j.id = p.job_id
     LEFT JOIN entities c ON c.id = p.client_id
     WHERE ${where}`,
    ...params,
  ).n
  const rows = db.all(
    `SELECT p.id, p.talent_id, p.job_id, p.client_id, p.stage, p.status, p.data, p.created_at, p.updated_at,
            t.title AS talent_title, t.data AS talent_data,
            j.title AS job_title, j.data AS job_data, c.title AS client_title
     FROM pipelines p
     LEFT JOIN entities t ON t.id = p.talent_id
     LEFT JOIN entities j ON j.id = p.job_id
     LEFT JOIN entities c ON c.id = p.client_id
     WHERE ${where}
     ORDER BY p.updated_at DESC
     LIMIT ? OFFSET ?`,
    ...params,
    Math.min(300, Math.max(1, limit)),
    Math.max(0, offset),
  )
  return {
    items: rows.map((row) => {
      let data = {}
      try {
        data = JSON.parse(row.data || '{}')
      } catch {}
      return { ...row, data }
    }),
    total: Number(total || 0),
    limit,
    offset,
  }
}

function clientIdOfJob(job) {
  const client = job && job.data ? job.data.client : null
  return client && client.id ? client.id : null
}

export function createPipeline(db, rules, { talentId, jobId, stage, data = {}, actor = 'user', note = '' }) {
  const talent = getEntity(db, talentId)
  const job = getEntity(db, jobId)
  if (!talent || talent.type !== 'talent') throw new Error('人选不存在')
  if (!job || job.type !== 'job') throw new Error('职位不存在')
  const stageId = validateStage(rules, stage || stagesFor(rules)[0]?.id || '待沟通')
  const existing = db.get('SELECT id FROM pipelines WHERE talent_id = ? AND job_id = ?', talentId, jobId)
  if (existing) return { pipeline: getPipeline(db, existing.id), created: false }
  const id = newId('pip')
  const now = nowIso()
  const status = statusForStage(rules, stageId)
  const pipelineData = { ball: '待我动作', stage_since: nowIso(), ...data }
  db.run(
    `INSERT INTO pipelines (id, talent_id, job_id, client_id, stage, status, data, search_text, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    id,
    talentId,
    jobId,
    clientIdOfJob(job),
    stageId,
    status,
    JSON.stringify(pipelineData),
    pipelineSearchText(talent.title, job.title, stageId),
    now,
    now,
  )
  db.run(
    'INSERT INTO pipeline_events (pipeline_id, kind, from_stage, to_stage, note, actor, at, occurred_at, title, meta) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    id,
    'stage',
    null,
    stageId,
    note || '创建流程',
    actor,
    now,
    now,
    '',
    '{}',
  )
  db.run(
    'INSERT INTO history (at, action, target, detail) VALUES (?, ?, ?, ?)',
    now,
    'pipeline.create',
    id,
    JSON.stringify({ talentId, jobId, stage: stageId }),
  )
  return { pipeline: getPipeline(db, id), created: true }
}

const STAGE_DATE_FIELDS = {
  recommended: 'recommended_at',
  interview: 'interview_at',
  offer: 'offer_at',
  onboarding: 'onboard_at',
}

export function movePipeline(db, rules, { id, stage, note = '', actor = 'user', occurredAt, title = '', substage } = {}) {
  const pipeline = getPipeline(db, id)
  if (!pipeline) throw new Error('流程不存在')
  const stageId = validateStage(rules, stage)
  if (stageId === pipeline.stage) {
    if (note) {
      db.run(
        'INSERT INTO pipeline_events (pipeline_id, kind, from_stage, to_stage, note, actor, at, occurred_at, title, meta) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        id,
        'note',
        pipeline.stage,
        pipeline.stage,
        note,
        actor,
        nowIso(),
        normalizeEventAt(occurredAt, nowIso()),
        title || '',
        '{}',
      )
      db.run('UPDATE pipelines SET updated_at = ? WHERE id = ?', nowIso(), id)
    }
    return getPipeline(db, id)
  }
  const now = nowIso()
  const movedAt = normalizeEventAt(occurredAt, now)
  const status = statusForStage(rules, stageId)
  const data = { ...pipeline.data, stage_since: movedAt }
  if (stageId === 'interview' && !data.interview_at) data.interview_at = movedAt.slice(0, 10)
  const nextStage = stagesFor(rules).find((entry) => entry.id === stageId)
  if (substage && nextStage && Array.isArray(nextStage.substages) && nextStage.substages.includes(substage)) data.substage = substage
  if (!data.substage && nextStage && Array.isArray(nextStage.substages) && nextStage.substages.length) data.substage = nextStage.substages[0]
  if (data.substage && !(nextStage && Array.isArray(nextStage.substages) && nextStage.substages.includes(data.substage))) delete data.substage
  const dateField = STAGE_DATE_FIELDS[stageId]
  if (dateField && !data[dateField]) data[dateField] = movedAt.slice(0, 10)
  if (status === 'lost' && !data.fail_reason) {
    // The failure reason is set by the caller on the same step when known.
  }
  db.run(
    'UPDATE pipelines SET stage = ?, status = ?, data = ?, updated_at = ? WHERE id = ?',
    stageId,
    status,
    JSON.stringify(data),
    now,
    id,
  )
  db.run(
    'INSERT INTO pipeline_events (pipeline_id, kind, from_stage, to_stage, note, actor, at, occurred_at, title, meta) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    id,
    'stage',
    pipeline.stage,
    stageId,
    note,
    actor,
    now,
    movedAt,
    title || '',
    JSON.stringify({ substage: data.substage || '' }),
  )
  db.run(
    'INSERT INTO history (at, action, target, detail) VALUES (?, ?, ?, ?)',
    now,
    'pipeline.move',
    id,
    JSON.stringify({ from: pipeline.stage, to: stageId }),
  )
  return getPipeline(db, id)
}

export function updatePipeline(db, rules, { id, data = {}, stage, actor = 'user', occurredAt }) {
  const pipeline = getPipeline(db, id)
  if (!pipeline) throw new Error('流程不存在')
  const fieldMap = new Map(fieldsFor(rules, 'pipeline').map((field) => [field.id, field]))
  const before = { stage: pipeline.stage, substage: pipeline.data.substage || '', ball: pipeline.data.ball || '' }
  const next = { ...pipeline.data }
  for (const [fieldId, value] of Object.entries(data)) {
    if (fieldId === 'stage' || fieldId === 'status') continue
    if (!fieldMap.has(fieldId)) continue
    if (value === null || value === '' || (Array.isArray(value) && value.length === 0)) delete next[fieldId]
    else next[fieldId] = value
  }
  const now = nowIso()
  const after = { stage: pipeline.stage, substage: next.substage || '', ball: next.ball || '' }
  const substageChanged = before.substage !== after.substage
  const ballChanged = before.ball !== after.ball
  const at = normalizeEventAt(occurredAt, now)
  // Entering a new sub-stage is a new stage milestone for duration purposes.
  if (substageChanged) next.stage_since = at
  if (substageChanged || ballChanged) {
    const changes = []
    if (substageChanged) changes.push(`子阶段：${before.substage || '—'} → ${after.substage || '—'}`)
    if (ballChanged) changes.push(`球权：${before.ball || '—'} → ${after.ball || '—'}`)
    db.run(
      'INSERT INTO pipeline_events (pipeline_id, kind, from_stage, to_stage, note, actor, at, occurred_at, title, meta) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      id, 'state', before.stage, after.stage, '', actor, now, at, changes.join('；'), JSON.stringify({ before, after }),
    )
  }
  db.run('UPDATE pipelines SET data = ?, updated_at = ? WHERE id = ?', JSON.stringify(next), now, id)
  db.run(
    'INSERT INTO history (at, action, target, detail) VALUES (?, ?, ?, ?)',
    now,
    'pipeline.update',
    id,
    JSON.stringify({ fields: Object.keys(data) }),
  )
  if (stage && stage !== pipeline.stage) {
    return movePipeline(db, rules, { id, stage, note: '', actor, occurredAt })
  }
  return getPipeline(db, id)
}

export function pipelineEvents(db, pipelineId) {
  return db.all(
    'SELECT id, kind, from_stage, to_stage, note, actor, at, occurred_at, title, meta FROM pipeline_events WHERE pipeline_id = ? ORDER BY COALESCE(occurred_at, at) ASC, id ASC',
    pipelineId,
  )
}

export function pipelineDetail(db, rules, id) {
  let pipeline = getPipeline(db, id)
  if (!pipeline) return null
  refreshStageProjection(db, id)
  pipeline = getPipeline(db, id)
  const talent = getEntity(db, pipeline.talent_id)
  const job = getEntity(db, pipeline.job_id)
  const client = pipeline.client_id ? getEntity(db, pipeline.client_id) : null
  const notes = db.all(
    'SELECT id, kind, body, author, created_at, updated_at FROM notes WHERE scope_type = ? AND scope_id = ? ORDER BY created_at DESC LIMIT 100',
    'pipeline',
    id,
  )
  const outputs = db.all(
    'SELECT id, kind, content, model, prompt_id, created_at FROM ai_outputs WHERE scope_type = ? AND scope_id = ? ORDER BY created_at DESC LIMIT 50',
    'pipeline',
    id,
  )
  const documents = db.all(
    `SELECT d.id, d.rel_path, d.name, d.ext, d.size, d.status, d.organized,
            (SELECT rel_path FROM document_locations l WHERE l.document_id = d.id AND l.kind = 'primary' LIMIT 1) AS primary_path
     FROM document_links dl JOIN documents d ON d.id = dl.document_id
     WHERE dl.scope_type = 'pipeline' AND dl.scope_id = ? AND d.status <> 'missing' ORDER BY d.created_at DESC`,
    id,
  )
  return {
    pipeline,
    talent,
    job,
    client,
    notes,
    outputs,
    documents,
    events: pipelineEvents(db, id),
    reminders: listPipelineReminders(db, { pipelineId: id, status: 'all' }),
    stages: stagesFor(rules),
  }
}


function normalizeEventAt(value, fallback = nowIso()) {
  const date = value ? new Date(value) : new Date(fallback)
  if (Number.isNaN(date.getTime())) throw new Error('时间格式无效')
  return date.toISOString()
}

export function addPipelineEvent(db, { pipelineId, kind = 'other', title = '', note = '', occurredAt } = {}) {
  const pipeline = getPipeline(db, pipelineId)
  if (!pipeline) throw new Error('流程不存在')
  const allowed = new Set(['contact', 'recommend', 'feedback', 'interview', 'offer', 'onboarding', 'other', 'note'])
  const eventKind = allowed.has(kind) ? kind : 'other'
  if (!String(title || '').trim() && !String(note || '').trim()) throw new Error('请填写进展内容')
  const now = nowIso()
  const at = normalizeEventAt(occurredAt, now)
  db.run(
    'INSERT INTO pipeline_events (pipeline_id, kind, from_stage, to_stage, note, actor, at, occurred_at, title, meta) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    pipeline.id, eventKind, pipeline.stage, pipeline.stage, String(note || '').trim(), 'user', now, at, String(title || '').trim(), '{}',
  )
  db.run('UPDATE pipelines SET updated_at = ? WHERE id = ?', now, pipeline.id)
  return pipelineEvents(db, pipeline.id)
}

export function updateCurrentStageTime(db, { pipelineId, occurredAt } = {}) {
  const pipeline = getPipeline(db, pipelineId)
  if (!pipeline) throw new Error('流程不存在')
  const at = normalizeEventAt(occurredAt)
  const now = nowIso()
  const latest = latestStageEntryEvent(db, pipeline.id, pipeline.stage)
  db.transaction(() => {
    if (latest) db.run('UPDATE pipeline_events SET occurred_at = ? WHERE id = ?', at, latest.id)
    else db.run(
      'INSERT INTO pipeline_events (pipeline_id, kind, from_stage, to_stage, note, actor, at, occurred_at, title, meta) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      pipeline.id, 'stage', pipeline.stage, pipeline.stage, '', 'user', now, at, '设置当前阶段时间', '{}',
    )
    const data = { ...pipeline.data, stage_since: at }
    db.run('UPDATE pipelines SET data = ?, updated_at = ? WHERE id = ?', JSON.stringify(data), now, pipeline.id)
  })
  return getPipeline(db, pipeline.id)
}

function latestStageEntryEvent(db, pipelineId, currentStage) {
  const rows = db.all('SELECT id, kind, to_stage, occurred_at, at, meta FROM pipeline_events WHERE pipeline_id = ? ORDER BY COALESCE(occurred_at, at) DESC, id DESC', pipelineId)
  for (const row of rows) {
    if (row.kind === 'stage' && row.to_stage === currentStage) return row
    if (row.kind === 'state') {
      let meta = row.meta
      if (typeof meta === 'string') { try { meta = JSON.parse(meta) } catch { meta = null } }
      const before = meta && meta.before
      const after = meta && meta.after
      if (after && after.stage === currentStage && before && after.substage !== before.substage) return row
    }
  }
  return null
}

export function refreshStageProjection(db, pipelineId) {
  const pipeline = getPipeline(db, pipelineId)
  if (!pipeline) return
  const latest = latestStageEntryEvent(db, pipelineId, pipeline.stage)
  const stageSince = latest ? (latest.occurred_at || latest.at) : (pipeline.data.stage_since || pipeline.created_at)
  if (pipeline.data.stage_since === stageSince) return
  const data = { ...pipeline.data, stage_since: stageSince }
  db.run('UPDATE pipelines SET data = ?, updated_at = ? WHERE id = ?', JSON.stringify(data), nowIso(), pipelineId)
}

export function updatePipelineEventTime(db, { pipelineId, eventId, occurredAt } = {}) {
  const pipeline = getPipeline(db, pipelineId)
  if (!pipeline) throw new Error('流程不存在')
  const event = db.get('SELECT * FROM pipeline_events WHERE id = ? AND pipeline_id = ?', eventId, pipeline.id)
  if (!event) throw new Error('阶段记录不存在')
  const at = normalizeEventAt(occurredAt)
  db.run('UPDATE pipeline_events SET occurred_at = ? WHERE id = ?', at, event.id)
  refreshStageProjection(db, pipeline.id)
  return pipelineEvents(db, pipeline.id)
}

export function deletePipelineEvent(db, { pipelineId, eventId } = {}) {
  const pipeline = getPipeline(db, pipelineId)
  if (!pipeline) throw new Error('流程不存在')
  const event = db.get('SELECT * FROM pipeline_events WHERE id = ? AND pipeline_id = ?', eventId, pipeline.id)
  if (!event) return pipelineEvents(db, pipeline.id)
  db.run('DELETE FROM pipeline_events WHERE id = ?', event.id)
  refreshStageProjection(db, pipeline.id)
  return pipelineEvents(db, pipeline.id)
}

export function listPipelineReminders(db, { pipelineId, status = 'pending', before, limit = 100 } = {}) {
  const clauses = []
  const args = []
  if (pipelineId) { clauses.push('r.pipeline_id = ?'); args.push(pipelineId) }
  if (status && status !== 'all') { clauses.push('r.status = ?'); args.push(status) }
  if (before) { clauses.push('r.due_at <= ?'); args.push(before) }
  const where = clauses.length ? `WHERE ${clauses.join(' AND ')}` : ''
  const rows = db.all(
    `SELECT r.*, p.talent_id, p.job_id, p.client_id, p.stage, t.title AS talent_title, j.title AS job_title, c.title AS client_title
     FROM pipeline_reminders r
     JOIN pipelines p ON p.id = r.pipeline_id
     LEFT JOIN entities t ON t.id = p.talent_id
     LEFT JOIN entities j ON j.id = p.job_id
     LEFT JOIN entities c ON c.id = p.client_id
     ${where}
     ORDER BY CASE WHEN r.status = 'pending' THEN 0 ELSE 1 END, r.due_at ASC, r.created_at ASC
     LIMIT ?`,
    ...args, Number(limit) || 100,
  )
  return rows
}

export function savePipelineReminder(db, { id, pipelineId, kind = 'follow_up', title = '', note = '', dueAt, remindAt, leadMinutes } = {}) {
  const pipeline = getPipeline(db, pipelineId)
  if (!pipeline) throw new Error('流程不存在')
  if (!dueAt) throw new Error('请选择提醒时间')
  const due = normalizeEventAt(dueAt)
  const lead = Number.isFinite(Number(leadMinutes)) && Number(leadMinutes) >= 0 ? Math.min(10080, Number(leadMinutes)) : (remindAt ? 0 : 5)
  const remind = remindAt ? normalizeEventAt(remindAt) : new Date(new Date(due).getTime() - lead * 60000).toISOString()
  const now = nowIso()
  const cleanTitle = String(title || '').trim() || '跟进这个流程'
  if (id) {
    const existing = db.get('SELECT id FROM pipeline_reminders WHERE id = ?', id)
    if (!existing) throw new Error('提醒不存在')
    db.run('UPDATE pipeline_reminders SET pipeline_id = ?, kind = ?, title = ?, note = ?, due_at = ?, remind_at = ?, status = ?, completed_at = NULL, updated_at = ? WHERE id = ?',
      pipeline.id, String(kind || 'follow_up'), cleanTitle, String(note || '').trim(), due, remind, 'pending', now, id)
    return db.get('SELECT * FROM pipeline_reminders WHERE id = ?', id)
  }
  const reminderId = newId('rem')
  db.run('INSERT INTO pipeline_reminders (id, pipeline_id, kind, title, note, due_at, remind_at, status, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    reminderId, pipeline.id, String(kind || 'follow_up'), cleanTitle, String(note || '').trim(), due, remind, 'pending', now, now)
  return db.get('SELECT * FROM pipeline_reminders WHERE id = ?', reminderId)
}

export function setPipelineReminderStatus(db, { id, status, until } = {}) {
  const row = db.get('SELECT * FROM pipeline_reminders WHERE id = ?', id)
  if (!row) throw new Error('提醒不存在')
  const now = nowIso()
  if (status === 'snoozed') {
    const due = normalizeEventAt(until)
    db.run("UPDATE pipeline_reminders SET due_at = ?, remind_at = NULL, status = 'pending', updated_at = ? WHERE id = ?", due, now, id)
  } else {
    const next = status === 'done' ? 'done' : status === 'dismissed' ? 'dismissed' : 'pending'
    if (next === 'done' && row.status !== 'done') {
      const eventKind = row.kind === 'interview' ? 'interview' : row.kind === 'offer' ? 'offer' : row.kind === 'onboarding' ? 'onboarding' : row.kind === 'follow_up' ? 'contact' : 'other'
      db.run(
        'INSERT INTO pipeline_events (pipeline_id, kind, from_stage, to_stage, note, actor, at, occurred_at, title, meta) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
        row.pipeline_id, eventKind, null, null, row.note || '', 'user', now, now, row.title || '提醒已完成', JSON.stringify({ reminderId: row.id }),
      )
      db.run('UPDATE pipelines SET updated_at = ? WHERE id = ?', now, row.pipeline_id)
    }
    db.run('UPDATE pipeline_reminders SET status = ?, completed_at = ?, updated_at = ? WHERE id = ?', next, next === 'done' ? now : null, now, id)
  }
  return db.get('SELECT * FROM pipeline_reminders WHERE id = ?', id)
}

export function deletePipelineReminder(db, { id } = {}) {
  db.run('DELETE FROM pipeline_reminders WHERE id = ?', id)
  return { ok: true }
}
