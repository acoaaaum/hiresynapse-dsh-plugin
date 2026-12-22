/**
 * Business archive is separate from recycling. Archived records stay intact
 * and addressable by id, are hidden from active lists/search, and can be
 * restored. Deleting an archived record sends it through the recycle bin.
 */

import { getEntity } from './entities.js'
import { listPipelines, statusForStage } from './pipelines.js'
import { nowIso } from './util.js'

export function archiveEntity(db, rules, entityId) {
  const entity = getEntity(db, entityId)
  if (!entity || entity.deleted_at) throw new Error('记录不存在或已删除')
  if (!['talent', 'job', 'client'].includes(entity.type)) throw new Error('该记录不能归档')
  if (entity.archived_at) return { ok: true, entities: 0, pipelines: 0, alreadyArchived: true }
  const now = nowIso()
  const date = now.slice(0, 10)
  const entityIds = [entity.id]
  if (entity.type === 'client') {
    const jobs = db.all(
      "SELECT id FROM entities WHERE type = 'job' AND deleted_at IS NULL AND archived_at IS NULL AND json_extract(data, '$.client.id') = ?",
      entity.id,
    )
    entityIds.push(...jobs.map((row) => row.id))
  }
  const placeholders = entityIds.map(() => '?').join(',')
  const pipelineRows = db.all(
    `SELECT id, stage, data FROM pipelines
     WHERE status <> 'archived' AND (talent_id IN (${placeholders}) OR job_id IN (${placeholders}) OR client_id IN (${placeholders}))`,
    ...entityIds,
    ...entityIds,
    ...entityIds,
  )
  db.transaction(() => {
    db.run(`UPDATE entities SET archived_at = ?, updated_at = ? WHERE id IN (${placeholders}) AND archived_at IS NULL`, now, now, ...entityIds)
    for (const pipeline of pipelineRows) {
      let data = {}
      try { data = typeof pipeline.data === 'string' ? JSON.parse(pipeline.data || '{}') : (pipeline.data || {}) } catch {}
      data = { ...data, archived_at: date, close_reason: '归档' }
      db.run("UPDATE pipelines SET status = 'archived', data = ?, updated_at = ? WHERE id = ?", JSON.stringify(data), now, pipeline.id)
      db.run("UPDATE pipeline_reminders SET status = 'dismissed', updated_at = ? WHERE pipeline_id = ? AND status = 'pending'", now, pipeline.id)
      db.run('INSERT INTO pipeline_events (pipeline_id, kind, from_stage, to_stage, note, actor, at) VALUES (?, ?, ?, ?, ?, ?, ?)', pipeline.id, 'archive', pipeline.stage, pipeline.stage, '归档', 'user', now)
    }
  })
  return { ok: true, entities: entityIds.length, pipelines: pipelineRows.length }
}

export function restoreEntityArchive(db, entityId) {
  const entity = getEntity(db, entityId)
  if (!entity || entity.deleted_at) throw new Error('记录不存在或已删除')
  if (!entity.archived_at) return { ok: true, alreadyActive: true }
  const now = nowIso()
  db.run('UPDATE entities SET archived_at = NULL, updated_at = ? WHERE id = ?', now, entityId)
  return { ok: true }
}

export function restoreArchivedPipeline(db, rules, pipelineId) {
  const pipeline = db.get(
    `SELECT p.*, t.id AS talent_ok, j.id AS job_ok
     FROM pipelines p
     LEFT JOIN entities t ON t.id = p.talent_id AND t.deleted_at IS NULL
     LEFT JOIN entities j ON j.id = p.job_id AND j.deleted_at IS NULL
     WHERE p.id = ?`,
    pipelineId,
  )
  if (!pipeline || !pipeline.talent_ok || !pipeline.job_ok) throw new Error('流程不存在')
  if (pipeline.status !== 'archived') throw new Error('该流程未归档')
  let data = {}
  try { data = JSON.parse(pipeline.data || '{}') } catch {}
  delete data.archived_at
  delete data.close_reason
  const now = nowIso()
  db.run('UPDATE pipelines SET status = ?, data = ?, updated_at = ? WHERE id = ?', statusForStage(rules, pipeline.stage), JSON.stringify(data), now, pipeline.id)
  db.run('INSERT INTO pipeline_events (pipeline_id, kind, from_stage, to_stage, note, actor, at) VALUES (?, ?, ?, ?, ?, ?, ?)', pipeline.id, 'unarchive', pipeline.stage, pipeline.stage, '恢复归档', 'user', now)
  return { ok: true }
}

function textOf(value) {
  if (value === null || value === undefined) return ''
  if (typeof value === 'object') return String(value.label || value.name || value.title || '')
  return String(value)
}

export function listArchived(db, rules) {
  const entities = db.all(
    `SELECT id, type, title, data, created_at, updated_at, archived_at
     FROM entities WHERE deleted_at IS NULL AND archived_at IS NOT NULL
     ORDER BY archived_at DESC`,
  ).map((row) => {
    let data = {}
    try { data = JSON.parse(row.data || '{}') } catch {}
    const type = row.type
    let subtitle = ''
    if (type === 'talent') subtitle = [textOf(data.current_company), textOf(data.current_title), textOf(data.city)].filter(Boolean).join(' · ')
    else if (type === 'job') subtitle = [textOf(data.client), textOf(data.city), textOf(data.salary_min) && `${textOf(data.salary_min)}-${textOf(data.salary_max)}`].filter(Boolean).join(' · ')
    else if (type === 'client') subtitle = [textOf(data.industry), textOf(data.city), textOf(data.website)].filter(Boolean).join(' · ')
    return { kind: type, id: row.id, title: row.title, subtitle, archived_at: row.archived_at, updated_at: row.updated_at }
  })
  const pipelines = listPipelines(db, rules, { status: 'archived', limit: 300 }).items.map((row) => ({
    kind: 'pipeline',
    id: row.id,
    title: `${row.talent_title || '?'} × ${row.job_title || '?'}`,
    subtitle: [row.client_title, (rules.stages || []).find((stage) => stage.id === row.stage)?.label || row.stage].filter(Boolean).join(' · '),
    archived_at: row.data?.archived_at || row.updated_at,
    updated_at: row.updated_at,
  }))
  return { items: [...entities, ...pipelines].sort((a, b) => String(b.archived_at || '').localeCompare(String(a.archived_at || ''))), total: entities.length + pipelines.length }
}
