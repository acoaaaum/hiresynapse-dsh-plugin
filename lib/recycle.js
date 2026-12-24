/**
 * Recycle bin: soft-delete entities, snapshot their related data, move the
 * documents' physical files into the source recycle folder, and restore or
 * permanently purge a batch later.
 */

import path from 'node:path'
import { copyFile, mkdir, rename, rm, rmdir, stat, unlink, readdir } from 'node:fs/promises'

import { ensureDir, ensureRealPathInside, newId, nowIso, sanitizeFolderName } from './util.js'
import { getPipeline } from './pipelines.js'

const RETENTION_DAYS = 30
const RECYCLE_TABLES = [
  'entity_keys',
  'entity_sources',
  'entity_folders',
  'company_wiki',
  'company_wiki_revisions',
  'company_intel',
  'company_cooperation',
  'company_timeline',
  'company_offices',
  'company_org_nodes',
  'company_org_members',
  'company_org_edges',
  'company_archive_history',
  'imports',
  'notes',
  'ai_outputs',
  'skill_records',
  'pipelines',
  'pipeline_events',
  'pipeline_reminders',
  'documents',
  'document_text',
  'analyses',
  'document_locations',
  'document_links',
]

function addDays(iso, days) {
  return new Date(Date.parse(iso) + days * 86400000).toISOString()
}

function entityRow(db, id) {
  return db.get('SELECT * FROM entities WHERE id = ? AND deleted_at IS NULL', id)
}

function placeholders(count) {
  return new Array(count).fill('?').join(',')
}

function uniqueRel(value) {
  return String(value || '').replace(/\\/g, '/').replace(/^\/+/, '')
}

async function movePath(fromAbs, toAbs) {
  await ensureDir(path.dirname(toAbs))
  try {
    await rename(fromAbs, toAbs)
    return true
  } catch (error) {
    if (error && error.code === 'EXDEV') {
      await copyFile(fromAbs, toAbs)
      await unlink(fromAbs)
      return true
    }
    if (error && error.code === 'ENOENT') return false
    throw error
  }
}

async function removeEmptyDirs(rootAbs, relDir) {
  let current = uniqueRel(relDir)
  while (current && current !== '.' && current.includes('/')) {
    const abs = path.join(rootAbs, current)
    try {
      const entries = await readdir(abs)
      if (entries.length > 0) break
      await rmdir(abs)
    } catch {
      break
    }
    current = current.includes('/') ? current.slice(0, current.lastIndexOf('/')) : ''
  }
}

function collectScopeData(db, entityIds, pipelineIds) {
  const e = placeholders(entityIds.length)
  const p = pipelineIds.length ? placeholders(pipelineIds.length) : null
  const pipelines = p
    ? db.all(`SELECT * FROM pipelines WHERE id IN (${p})`, ...pipelineIds)
    : []
  const links = [
    ...db.all(`SELECT * FROM document_links WHERE scope_type = 'entity' AND scope_id IN (${e})`, ...entityIds),
    ...(p ? db.all(`SELECT * FROM document_links WHERE scope_type = 'pipeline' AND scope_id IN (${p})`, ...pipelineIds) : []),
  ]
  const documentIds = [...new Set(links.map((link) => link.document_id))]
  return { pipelines, links, documentIds }
}

function remainingActiveLinks(db, documentId, deleteEntityIds, deletePipelineIds) {
  const links = db.all('SELECT * FROM document_links WHERE document_id = ?', documentId)
  return links.filter((link) => {
    if (link.scope_type === 'entity') {
      if (deleteEntityIds.has(link.scope_id)) return false
      const entity = db.get('SELECT deleted_at FROM entities WHERE id = ?', link.scope_id)
      return Boolean(entity && !entity.deleted_at)
    }
    if (link.scope_type === 'pipeline') {
      if (deletePipelineIds.has(link.scope_id)) return false
      const pipeline = db.get('SELECT id FROM pipelines WHERE id = ?', link.scope_id)
      return Boolean(pipeline)
    }
    return true
  })
}

export function recyclePreview(db, entityId, { cascade = false } = {}) {
  const entity = entityRow(db, entityId)
  if (!entity) throw new Error('记录不存在或已删除')
  const jobs = entity.type === 'client'
    ? db.all(
      "SELECT id, title FROM entities WHERE type = 'job' AND deleted_at IS NULL AND json_extract(data, '$.client.id') = ? ORDER BY title",
      entityId,
    )
    : []
  if (jobs.length && !cascade) {
    return {
      entity,
      jobs,
      requiresCascade: true,
      counts: { entities: 1, jobs: jobs.length, pipelines: 0, documents: 0, notes: 0, skillRecords: 0, files: 0 },
    }
  }
  const entityIds = [entity.id, ...(cascade ? jobs.map((job) => job.id) : [])]
  const p = placeholders(entityIds.length)
  const pipelines = db.all(
    `SELECT id FROM pipelines WHERE talent_id IN (${p}) OR job_id IN (${p}) OR client_id IN (${p})`,
    ...entityIds,
    ...entityIds,
    ...entityIds,
  )
  const pipelineIds = pipelines.map((pipeline) => pipeline.id)
  const { documentIds } = collectScopeData(db, entityIds, pipelineIds)
  const docIds = new Set(documentIds)
  const deleteEntityIds = new Set(entityIds)
  const deletePipelineIds = new Set(pipelineIds)
  const recycledDocs = [...docIds].filter((id) => remainingActiveLinks(db, id, deleteEntityIds, deletePipelineIds).length === 0)
  const locations = recycledDocs.length
    ? db.all(`SELECT rel_path FROM document_locations WHERE document_id IN (${placeholders(recycledDocs.length)})`, ...recycledDocs)
    : []
  const docs = recycledDocs.length
    ? db.all(`SELECT id, rel_path FROM documents WHERE id IN (${placeholders(recycledDocs.length)})`, ...recycledDocs)
    : []
  const files = new Set([...docs.map((doc) => doc.rel_path), ...locations.map((loc) => loc.rel_path)].map(uniqueRel).filter(Boolean))
  const notes = db.all(
    `SELECT id FROM notes WHERE (scope_type = 'entity' AND scope_id IN (${p}))${pipelineIds.length ? ` OR (scope_type = 'pipeline' AND scope_id IN (${placeholders(pipelineIds.length)}))` : ''}`,
    ...entityIds,
    ...pipelineIds,
  )
  const skillRecords = db.all(`SELECT id FROM skill_records WHERE entity_id IN (${p})`, ...entityIds)
  return {
    entity,
    jobs,
    counts: {
      entities: entityIds.length,
      jobs: jobs.length,
      pipelines: pipelineIds.length,
      documents: recycledDocs.length,
      notes: notes.length,
      skillRecords: skillRecords.length,
      files: files.size,
    },
    requiresCascade: false,
  }
}

export async function recycleEntity(db, rootAbs, rules, entityId, { cascade = false } = {}) {
  const preview = recyclePreview(db, entityId, { cascade })
  if (preview.requiresCascade) {
    const error = new Error(`该客户还有 ${preview.jobs.length} 个职位，请选择是否一并删除`)
    error.needsCascade = true
    throw error
  }
  const entity = preview.entity
  const jobs = preview.jobs
  const entityIds = [entity.id, ...(cascade ? jobs.map((job) => job.id) : [])]
  const entityIdSet = new Set(entityIds)
  const p = placeholders(entityIds.length)
  const pipelineRows = db.all(
    `SELECT * FROM pipelines WHERE talent_id IN (${p}) OR job_id IN (${p}) OR client_id IN (${p})`,
    ...entityIds,
    ...entityIds,
    ...entityIds,
  )
  const pipelineIds = pipelineRows.map((pipeline) => pipeline.id)
  const pipelineIdSet = new Set(pipelineIds)
  const { links, documentIds } = collectScopeData(db, entityIds, pipelineIds)
  const recycledDocs = [...new Set(documentIds)].filter((id) => remainingActiveLinks(db, id, entityIdSet, pipelineIdSet).length === 0)
  const recycledDocSet = new Set(recycledDocs)
  const docRows = recycledDocs.length
    ? db.all(`SELECT * FROM documents WHERE id IN (${placeholders(recycledDocs.length)})`, ...recycledDocs)
    : []
  const docLocations = recycledDocs.length
    ? db.all(`SELECT * FROM document_locations WHERE document_id IN (${placeholders(recycledDocs.length)})`, ...recycledDocs)
    : []
  const now = nowIso()
  const retentionDays = Number(rules.recycle?.retentionDays) > 0 ? Number(rules.recycle.retentionDays) : RETENTION_DAYS
  const batchId = newId('rec')
  const recycleFolder = sanitizeFolderName(rules.organize?.recycleFolder, '回收站')
  const batchAbs = path.join(rootAbs, recycleFolder, batchId)
  await ensureRealPathInside(rootAbs, batchAbs)
  const fileMoves = []
  const seenPaths = new Set()
  await ensureDir(batchAbs)
  for (const rel of [...docRows.map((doc) => doc.rel_path), ...docLocations.map((loc) => loc.rel_path)]) {
    const fromRel = uniqueRel(rel)
    if (!fromRel || seenPaths.has(fromRel)) continue
    seenPaths.add(fromRel)
    const sourceAbs = path.join(rootAbs, fromRel)
    const info = await stat(sourceAbs).catch(() => null)
    if (!info || !info.isFile()) continue
    const toRel = path.posix.join(recycleFolder, batchId, 'files', fromRel)
    const targetAbs = path.join(rootAbs, toRel)
    await ensureRealPathInside(rootAbs, targetAbs)
    await movePath(sourceAbs, targetAbs)
    fileMoves.push({ from: fromRel, to: toRel })
  }

  const snapshot = {
    entities: db.all(`SELECT * FROM entities WHERE id IN (${p})`, ...entityIds),
    entity_keys: db.all(`SELECT * FROM entity_keys WHERE entity_id IN (${p})`, ...entityIds),
    entity_sources: db.all(`SELECT * FROM entity_sources WHERE entity_id IN (${p})`, ...entityIds),
    entity_folders: db.all(`SELECT * FROM entity_folders WHERE entity_id IN (${p})`, ...entityIds),
    company_wiki: db.all(`SELECT * FROM company_wiki WHERE entity_id IN (${p})`, ...entityIds),
    company_wiki_revisions: db.all(`SELECT * FROM company_wiki_revisions WHERE entity_id IN (${p})`, ...entityIds),
    company_intel: db.all(`SELECT * FROM company_intel WHERE entity_id IN (${p})`, ...entityIds),
    company_cooperation: db.all(`SELECT * FROM company_cooperation WHERE entity_id IN (${p})`, ...entityIds),
    company_timeline: db.all(`SELECT * FROM company_timeline WHERE entity_id IN (${p})`, ...entityIds),
    company_offices: db.all(`SELECT * FROM company_offices WHERE entity_id IN (${p})`, ...entityIds),
    company_org_nodes: db.all(`SELECT * FROM company_org_nodes WHERE entity_id IN (${p})`, ...entityIds),
    company_org_members: db.all(`SELECT * FROM company_org_members WHERE entity_id IN (${p})`, ...entityIds),
    company_org_edges: db.all(`SELECT * FROM company_org_edges WHERE entity_id IN (${p})`, ...entityIds),
    company_archive_history: db.all(`SELECT * FROM company_archive_history WHERE entity_id IN (${p})`, ...entityIds),
    imports: db.all(`SELECT * FROM imports WHERE target_id IN (${p})`, ...entityIds),
    notes: db.all(
      `SELECT * FROM notes WHERE (scope_type = 'entity' AND scope_id IN (${p}))${pipelineIds.length ? ` OR (scope_type = 'pipeline' AND scope_id IN (${placeholders(pipelineIds.length)}))` : ''}`,
      ...entityIds,
      ...pipelineIds,
    ),
    ai_outputs: db.all(
      `SELECT * FROM ai_outputs WHERE (scope_type = 'entity' AND scope_id IN (${p}))${pipelineIds.length ? ` OR (scope_type = 'pipeline' AND scope_id IN (${placeholders(pipelineIds.length)}))` : ''}`,
      ...entityIds,
      ...pipelineIds,
    ),
    skill_records: db.all(`SELECT * FROM skill_records WHERE entity_id IN (${p})`, ...entityIds),
    pipelines: pipelineRows,
    pipeline_events: pipelineIds.length
      ? db.all(`SELECT * FROM pipeline_events WHERE pipeline_id IN (${placeholders(pipelineIds.length)})`, ...pipelineIds)
      : [],
    pipeline_reminders: pipelineIds.length
      ? db.all(`SELECT * FROM pipeline_reminders WHERE pipeline_id IN (${placeholders(pipelineIds.length)})`, ...pipelineIds)
      : [],
    documents: docRows,
    document_text: recycledDocs.length ? db.all(`SELECT * FROM document_text WHERE document_id IN (${placeholders(recycledDocs.length)})`, ...recycledDocs) : [],
    analyses: recycledDocs.length ? db.all(`SELECT * FROM analyses WHERE document_id IN (${placeholders(recycledDocs.length)})`, ...recycledDocs) : [],
    document_locations: docLocations,
    document_links: links,
    fileMoves,
  }
  const summary = preview.counts

  try {
    db.transaction(() => {
      const markDeleted = nowIso()
      for (const id of entityIds) db.run('UPDATE entities SET deleted_at = ?, updated_at = ? WHERE id = ?', markDeleted, markDeleted, id)
      db.run(`DELETE FROM entity_keys WHERE entity_id IN (${p})`, ...entityIds)
      db.run(`DELETE FROM entity_sources WHERE entity_id IN (${p})`, ...entityIds)
      db.run(`DELETE FROM entity_folders WHERE entity_id IN (${p})`, ...entityIds)
      db.run(`DELETE FROM company_wiki WHERE entity_id IN (${p})`, ...entityIds)
      db.run(`DELETE FROM company_wiki_revisions WHERE entity_id IN (${p})`, ...entityIds)
      db.run(`DELETE FROM company_intel WHERE entity_id IN (${p})`, ...entityIds)
      db.run(`DELETE FROM company_cooperation WHERE entity_id IN (${p})`, ...entityIds)
      db.run(`DELETE FROM company_timeline WHERE entity_id IN (${p})`, ...entityIds)
      db.run(`DELETE FROM company_offices WHERE entity_id IN (${p})`, ...entityIds)
      db.run(`DELETE FROM company_org_edges WHERE entity_id IN (${p})`, ...entityIds)
      db.run(`DELETE FROM company_org_members WHERE entity_id IN (${p})`, ...entityIds)
      db.run(`DELETE FROM company_org_nodes WHERE entity_id IN (${p})`, ...entityIds)
      db.run(`DELETE FROM company_archive_history WHERE entity_id IN (${p})`, ...entityIds)
      db.run(`DELETE FROM imports WHERE target_id IN (${p})`, ...entityIds)
      db.run(`DELETE FROM notes WHERE scope_type = 'entity' AND scope_id IN (${p})`, ...entityIds)
      if (pipelineIds.length) {
        db.run(`DELETE FROM notes WHERE scope_type = 'pipeline' AND scope_id IN (${placeholders(pipelineIds.length)})`, ...pipelineIds)
        db.run(`DELETE FROM ai_outputs WHERE scope_type = 'pipeline' AND scope_id IN (${placeholders(pipelineIds.length)})`, ...pipelineIds)
        db.run(`DELETE FROM pipeline_events WHERE pipeline_id IN (${placeholders(pipelineIds.length)})`, ...pipelineIds)
        db.run(`DELETE FROM pipeline_reminders WHERE pipeline_id IN (${placeholders(pipelineIds.length)})`, ...pipelineIds)
        db.run(`DELETE FROM pipelines WHERE id IN (${placeholders(pipelineIds.length)})`, ...pipelineIds)
      }
      db.run(`DELETE FROM ai_outputs WHERE scope_type = 'entity' AND scope_id IN (${p})`, ...entityIds)
      db.run(`DELETE FROM skill_records WHERE entity_id IN (${p})`, ...entityIds)
      if (recycledDocs.length) {
        const q = placeholders(recycledDocs.length)
        db.run(`DELETE FROM document_links WHERE document_id IN (${q})`, ...recycledDocs)
        db.run(`DELETE FROM document_locations WHERE document_id IN (${q})`, ...recycledDocs)
        db.run(`DELETE FROM document_text WHERE document_id IN (${q})`, ...recycledDocs)
        db.run(`DELETE FROM analyses WHERE document_id IN (${q})`, ...recycledDocs)
        db.run(`DELETE FROM documents WHERE id IN (${q})`, ...recycledDocs)
      }
      if (links.length) {
        db.run(`DELETE FROM document_links WHERE scope_type = 'entity' AND scope_id IN (${p})`, ...entityIds)
        if (pipelineIds.length) db.run(`DELETE FROM document_links WHERE scope_type = 'pipeline' AND scope_id IN (${placeholders(pipelineIds.length)})`, ...pipelineIds)
      }
      db.run(`UPDATE queue SET status = 'resolved', resolved_at = ? WHERE ref_type = 'entity' AND ref_id IN (${p})`, markDeleted, ...entityIds)
      if (recycledDocs.length) db.run(`UPDATE queue SET status = 'resolved', resolved_at = ? WHERE ref_type = 'document' AND ref_id IN (${placeholders(recycledDocs.length)})`, markDeleted, ...recycledDocs)
      db.run(
        `INSERT INTO recycle_batches
         (id, title, entity_type, root_entity_id, entity_ids, created_at, purge_at, status, summary, snapshot, file_moves)
         VALUES (?, ?, ?, ?, ?, ?, ?, 'active', ?, ?, ?)`,
        batchId,
        entity.title,
        entity.type,
        entity.id,
        JSON.stringify(entityIds),
        now,
        addDays(now, retentionDays),
        JSON.stringify(summary),
        JSON.stringify(snapshot),
        JSON.stringify(fileMoves),
      )
    })
  } catch (error) {
    for (const move of fileMoves.reverse()) {
      const fromAbs = path.join(rootAbs, move.to)
      const toAbs = path.join(rootAbs, move.from)
      await movePath(fromAbs, toAbs).catch(() => {})
    }
    await removeEmptyDirs(rootAbs, recycleFolder).catch(() => {})
    throw error
  }

  for (const folder of snapshot.entity_folders) {
    await removeEmptyDirs(rootAbs, folder.rel_dir).catch(() => {})
  }
  db.run(
    'INSERT INTO history (at, action, target, detail) VALUES (?, ?, ?, ?)',
    now,
    'entity.recycle',
    entity.id,
    JSON.stringify({ batchId, entityIds, documents: recycledDocs.length, files: fileMoves.length }),
  )
  for (const id of entityIds) {
    db.run(
      'INSERT INTO history (at, action, target, detail) VALUES (?, ?, ?, ?)',
      now,
      'entity.delete',
      id,
      JSON.stringify({ batchId }),
    )
  }
  return { batchId, entityIds, summary, fileMoves }
}

/**
 * Recycle a single pipeline without touching its talent/client records.
 * Pipeline-only batches keep the same snapshot/restore/purge lifecycle.
 */
export async function recyclePipeline(db, rootAbs, rules, pipelineId) {
  const pipeline = getPipeline(db, pipelineId)
  if (!pipeline) throw new Error('流程不存在或已删除')
  const row = db.get('SELECT * FROM pipelines WHERE id = ?', pipeline.id)
  if (!row) throw new Error('流程不存在')
  const events = db.all('SELECT * FROM pipeline_events WHERE pipeline_id = ? ORDER BY at ASC, id ASC', pipeline.id)
  const reminders = db.all('SELECT * FROM pipeline_reminders WHERE pipeline_id = ?', pipeline.id)
  const notes = db.all("SELECT * FROM notes WHERE scope_type = 'pipeline' AND scope_id = ?", pipeline.id)
  const outputs = db.all("SELECT * FROM ai_outputs WHERE scope_type = 'pipeline' AND scope_id = ?", pipeline.id)
  const links = db.all("SELECT * FROM document_links WHERE scope_type = 'pipeline' AND scope_id = ?", pipeline.id)
  const summary = { entities: 0, jobs: 0, pipelines: 1, documents: 0, notes: notes.length, skillRecords: 0, files: 0 }
  const snapshot = {
    entities: [], entity_keys: [], entity_sources: [], entity_folders: [], company_wiki: [], company_wiki_revisions: [],
    company_intel: [], company_cooperation: [], company_timeline: [], company_offices: [], company_org_nodes: [], company_org_members: [], company_org_edges: [], company_archive_history: [], imports: [], notes, ai_outputs: outputs, skill_records: [],
    pipelines: [row], pipeline_events: events, pipeline_reminders: reminders, documents: [], document_text: [], analyses: [], document_locations: [], document_links: links, fileMoves: [],
  }
  const now = nowIso()
  const retentionDays = Number(rules.recycle?.retentionDays) > 0 ? Number(rules.recycle.retentionDays) : RETENTION_DAYS
  const batchId = newId('rec')
  db.transaction(() => {
    db.run('DELETE FROM pipeline_events WHERE pipeline_id = ?', pipeline.id)
    db.run('DELETE FROM pipeline_reminders WHERE pipeline_id = ?', pipeline.id)
    db.run("DELETE FROM notes WHERE scope_type = 'pipeline' AND scope_id = ?", pipeline.id)
    db.run("DELETE FROM ai_outputs WHERE scope_type = 'pipeline' AND scope_id = ?", pipeline.id)
    db.run("DELETE FROM document_links WHERE scope_type = 'pipeline' AND scope_id = ?", pipeline.id)
    db.run('DELETE FROM pipelines WHERE id = ?', pipeline.id)
    db.run(
      `INSERT INTO recycle_batches
       (id, title, entity_type, root_entity_id, entity_ids, created_at, purge_at, status, summary, snapshot, file_moves)
       VALUES (?, ?, 'pipeline', ?, '[]', ?, ?, 'active', ?, ?, '[]')`,
      batchId, `${pipeline.talent_title || '?'} × ${pipeline.job_title || '?'}`, pipeline.id, now, addDays(now, retentionDays), JSON.stringify(summary), JSON.stringify(snapshot),
    )
  })
  db.run('INSERT INTO history (at, action, target, detail) VALUES (?, ?, ?, ?)', now, 'entity.recycle', pipeline.id, JSON.stringify({ batchId, pipelineIds: [pipeline.id] }))
  return { batchId, entityIds: [], pipelineIds: [pipeline.id], summary, fileMoves: [] }
}

async function moveFilesBack(rootAbs, moves) {
  const warnings = []
  const completed = []
  for (const move of [...moves].reverse()) {
    if (!move || typeof move.from !== 'string' || typeof move.to !== 'string') { warnings.push('回收站文件记录损坏'); break }
    const sourceAbs = path.resolve(rootAbs, move.to)
    const targetAbs = path.resolve(rootAbs, move.from)
    try { await ensureRealPathInside(rootAbs, sourceAbs); await ensureRealPathInside(rootAbs, targetAbs) } catch { warnings.push(`恢复路径不安全：${move.from}`); break }
    const info = await stat(sourceAbs).catch(() => null)
    if (!info) { warnings.push(`回收文件不存在：${move.to}`); break }
    const occupied = await stat(targetAbs).catch(() => null)
    if (occupied) { warnings.push(`原位置已有文件，未覆盖：${move.from}`); break }
    try {
      await movePath(sourceAbs, targetAbs)
      completed.push({ sourceAbs, targetAbs })
    } catch (error) {
      warnings.push(`恢复文件失败：${move.from}（${error.message}）`)
      break
    }
  }
  if (warnings.length) {
    for (const item of completed.reverse()) await movePath(item.targetAbs, item.sourceAbs).catch(() => {})
  }
  return warnings
}

export async function recycleOrgEntity(db, rootAbs, rules, { entityId, id, kind = 'node' } = {}) {
  const entity = db.get("SELECT id, title FROM entities WHERE id = ? AND type = 'client' AND deleted_at IS NULL", entityId)
  if (!entity) throw new Error('公司不存在或已删除')
  if (kind === 'member') {
    const member = db.get('SELECT * FROM company_org_members WHERE id = ? AND entity_id = ?', id, entity.id)
    if (!member) throw new Error('成员不存在')
    const edges = db.all("SELECT * FROM company_org_edges WHERE entity_id = ? AND ((from_type = 'person' AND from_id = ?) OR (to_type = 'person' AND to_id = ?))", entity.id, id, id)
    const snapshot = blankOrgSnapshot(entity.id)
    snapshot.company_org_members = [member]
    snapshot.company_org_edges = edges
    return insertOrgBatch(db, rules, { entity, kind: 'member', title: member.name, id, snapshot, counts: { orgMembers: 1, orgEdges: edges.length } })
  }
  const node = db.get('SELECT * FROM company_org_nodes WHERE id = ? AND entity_id = ?', id, entity.id)
  if (!node) throw new Error('节点不存在')
  const ids = new Set([id]); let changed = true
  while (changed) {
    changed = false
    for (const row of db.all('SELECT id, parent_id FROM company_org_nodes WHERE entity_id = ?', entity.id)) {
      if (row.parent_id && ids.has(row.parent_id) && !ids.has(row.id)) { ids.add(row.id); changed = true }
    }
  }
  const nodeIds = [...ids]
  const ph = nodeIds.map(() => '?').join(',')
  const nodes = db.all(`SELECT * FROM company_org_nodes WHERE entity_id = ? AND id IN (${ph})`, entity.id, ...nodeIds)
  const members = db.all(`SELECT * FROM company_org_members WHERE entity_id = ? AND node_id IN (${ph})`, entity.id, ...nodeIds)
  const memberIds = new Set(members.map((row) => row.id))
  const edges = db.all('SELECT * FROM company_org_edges WHERE entity_id = ?', entity.id).filter((edge) => (edge.from_type === 'node' && ids.has(edge.from_id)) || (edge.to_type === 'node' && ids.has(edge.to_id)) || (edge.from_type === 'person' && memberIds.has(edge.from_id)) || (edge.to_type === 'person' && memberIds.has(edge.to_id)))
  const snapshot = blankOrgSnapshot(entity.id)
  snapshot.company_org_nodes = nodes
  snapshot.company_org_members = members
  snapshot.company_org_edges = edges
  return insertOrgBatch(db, rules, { entity, kind: 'node', title: node.name, id, snapshot, counts: { orgNodes: nodes.length, orgMembers: members.length, orgEdges: edges.length } })
}

function blankOrgSnapshot(entityId) {
  const snapshot = {}
  for (const table of RECYCLE_TABLES) snapshot[table] = []
  snapshot.fileMoves = []
  snapshot._entityId = entityId
  return snapshot
}

function insertOrgBatch(db, rules, { entity, kind, title, id, snapshot, counts }) {
  const now = nowIso()
  const retentionDays = Number(rules.recycle?.retentionDays) > 0 ? Number(rules.recycle.retentionDays) : RETENTION_DAYS
  const batchId = newId('rec')
  const nodeIds = (snapshot.company_org_nodes || []).map((row) => row.id)
  const memberIds = (snapshot.company_org_members || []).map((row) => row.id)
  const edgeIds = (snapshot.company_org_edges || []).map((row) => row.id)
  const summary = { entities: 0, jobs: 0, pipelines: 0, documents: 0, notes: counts.orgMembers || 0, skillRecords: 0, files: 0, ...counts }
  db.transaction(() => {
    if (edgeIds.length) db.run(`DELETE FROM company_org_edges WHERE id IN (${edgeIds.map(() => '?').join(',')})`, ...edgeIds)
    if (memberIds.length) db.run(`DELETE FROM company_org_members WHERE id IN (${memberIds.map(() => '?').join(',')})`, ...memberIds)
    if (nodeIds.length) db.run(`DELETE FROM company_org_nodes WHERE id IN (${nodeIds.map(() => '?').join(',')})`, ...nodeIds)
    db.run(
      `INSERT INTO recycle_batches (id, title, entity_type, root_entity_id, entity_ids, created_at, purge_at, status, summary, snapshot, file_moves)
       VALUES (?, ?, ?, ?, '[]', ?, ?, 'active', ?, ?, '[]')`,
      batchId, title, kind === 'member' ? 'org_member' : 'org', id, now, addDays(now, retentionDays), JSON.stringify(summary), JSON.stringify(snapshot),
    )
  })
  db.run('INSERT INTO history (at, action, target, detail) VALUES (?, ?, ?, ?)', now, 'entity.recycle', id, JSON.stringify({ batchId, orgNodeIds: nodeIds, orgMemberIds: memberIds }))
  return { batchId, entityIds: [], orgNodeIds: nodeIds, orgMemberIds: memberIds, summary, fileMoves: [] }
}

export async function restoreRecycleBatch(db, rootAbs, batchId) {
  const batch = db.get("SELECT * FROM recycle_batches WHERE id = ? AND status = 'active'", batchId)
  if (!batch) throw new Error('回收站记录不存在或已处理')
  let snapshot
  try {
    snapshot = JSON.parse(batch.snapshot || '{}')
  } catch {
    throw new Error('回收站快照损坏，无法恢复')
  }
  const entities = Array.isArray(snapshot.entities) ? snapshot.entities : []
  const entityIds = entities.map((entity) => entity.id)
  if (entityIds.length) {
    const existing = db.all(`SELECT id, deleted_at FROM entities WHERE id IN (${placeholders(entityIds.length)})`, ...entityIds)
    if (existing.length !== entityIds.length || existing.some((row) => !row.deleted_at)) {
      throw new Error('部分记录已不存在或已被恢复；请检查后处理')
    }
  }
  const moves = Array.isArray(snapshot.fileMoves) ? snapshot.fileMoves : JSON.parse(batch.file_moves || '[]')
  const warnings = await moveFilesBack(rootAbs, moves)
  if (warnings.length) throw new Error(`恢复中止，回收站记录仍保留：${warnings.join('；')}`)
  const now = nowIso()
  try {
    db.transaction(() => {
      for (const entity of entityIds) db.run('UPDATE entities SET deleted_at = NULL, updated_at = ? WHERE id = ?', now, entity)
      for (const table of RECYCLE_TABLES) {
        const rows = Array.isArray(snapshot[table]) ? snapshot[table] : []
        if (!rows.length) continue
        const allowed = new Set(db.all(`PRAGMA table_info(${table})`).map((item) => item.name))
        const columns = Object.keys(rows[0])
        if (!columns.length || columns.some((column) => !allowed.has(column))) throw new Error(`回收站快照包含非法列：${table}`)
        const sql = `INSERT OR IGNORE INTO ${table} (${columns.map((column) => `"${column}"`).join(', ')}) VALUES (${placeholders(columns.length)})`
        for (const row of rows) db.run(sql, ...columns.map((column) => row[column]))
      }
      db.run("UPDATE recycle_batches SET status = 'restored', restored_at = ?, snapshot = '{}', file_moves = '[]' WHERE id = ?", now, batchId)
    })
  } catch (error) {
    throw new Error(`恢复数据库失败：${error.message}`)
  }
  db.run(
    'INSERT INTO history (at, action, target, detail) VALUES (?, ?, ?, ?)',
    now,
    'entity.restore',
    batch.root_entity_id,
    JSON.stringify({ batchId, entityIds, warnings }),
  )
  return { ok: true, entityIds, warnings }
}

function uniqueValues(values) {
  return [...new Set((values || []).filter((value) => value !== null && value !== undefined && value !== ''))]
}

function likeText(title) {
  return String(title || '').trim()
}

/**
 * Remove every database row belonging to an entity/pipeline/document set.
 * Shared documents are intentionally not passed in documentIds: they remain
 * alive for other active records, while links to the deleted scopes are cut.
 */
export function hardDeleteData(db, { entityIds = [], pipelineIds = [], documentIds = [], documentPaths = [], titles = [], removeEntities = false } = {}) {
  const entityIdList = uniqueValues(entityIds)
  const pipelineIdList = uniqueValues(pipelineIds)
  const documentIdList = uniqueValues(documentIds)
  const pathList = uniqueValues(documentPaths)
  const titleList = uniqueValues(titles)
  const placeholdersFor = (values) => values.map(() => '?').join(',')
  const deleteIn = (table, column, values) => {
    if (!values.length) return
    db.run(`DELETE FROM ${table} WHERE ${column} IN (${placeholdersFor(values)})`, ...values)
  }
  if (entityIdList.length) {
    const ph = placeholdersFor(entityIdList)
    db.run(`DELETE FROM entity_keys WHERE entity_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM entity_sources WHERE entity_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM entity_folders WHERE entity_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM company_wiki WHERE entity_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM company_wiki_revisions WHERE entity_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM company_intel WHERE entity_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM company_cooperation WHERE entity_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM company_timeline WHERE entity_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM company_offices WHERE entity_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM company_org_edges WHERE entity_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM company_org_members WHERE entity_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM company_org_nodes WHERE entity_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM company_archive_history WHERE entity_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM imports WHERE target_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM notes WHERE scope_type = 'entity' AND scope_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM ai_outputs WHERE scope_type = 'entity' AND scope_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM skill_records WHERE entity_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM document_links WHERE scope_type = 'entity' AND scope_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM document_locations WHERE scope_type = 'entity' AND scope_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM queue WHERE ref_type = 'entity' AND ref_id IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM history WHERE target IN (${ph})`, ...entityIdList)
    db.run(`DELETE FROM activity_log WHERE ref_id IN (${ph}) AND ref_type = 'entity'`, ...entityIdList)
    if (removeEntities) db.run(`DELETE FROM entities WHERE id IN (${ph})`, ...entityIdList)
  }
  if (pipelineIdList.length) {
    const ph = placeholdersFor(pipelineIdList)
    db.run(`DELETE FROM pipeline_events WHERE pipeline_id IN (${ph})`, ...pipelineIdList)
    db.run(`DELETE FROM pipeline_reminders WHERE pipeline_id IN (${ph})`, ...pipelineIdList)
    db.run(`DELETE FROM notes WHERE scope_type = 'pipeline' AND scope_id IN (${ph})`, ...pipelineIdList)
    db.run(`DELETE FROM ai_outputs WHERE scope_type = 'pipeline' AND scope_id IN (${ph})`, ...pipelineIdList)
    db.run(`DELETE FROM document_links WHERE scope_type = 'pipeline' AND scope_id IN (${ph})`, ...pipelineIdList)
    db.run(`DELETE FROM document_locations WHERE scope_type = 'pipeline' AND scope_id IN (${ph})`, ...pipelineIdList)
    db.run(`DELETE FROM queue WHERE ref_type = 'pipeline' AND ref_id IN (${ph})`, ...pipelineIdList)
    db.run(`DELETE FROM history WHERE target IN (${ph})`, ...pipelineIdList)
    db.run(`DELETE FROM activity_log WHERE ref_id IN (${ph}) AND ref_type = 'pipeline'`, ...pipelineIdList)
    db.run(`DELETE FROM pipelines WHERE id IN (${ph})`, ...pipelineIdList)
  }
  if (documentIdList.length) {
    const ph = placeholdersFor(documentIdList)
    db.run(`DELETE FROM document_text WHERE document_id IN (${ph})`, ...documentIdList)
    db.run(`DELETE FROM analyses WHERE document_id IN (${ph})`, ...documentIdList)
    db.run(`DELETE FROM document_locations WHERE document_id IN (${ph})`, ...documentIdList)
    db.run(`DELETE FROM document_links WHERE document_id IN (${ph})`, ...documentIdList)
    db.run(`DELETE FROM file_operations WHERE document_id IN (${ph})`, ...documentIdList)
    db.run(`DELETE FROM queue WHERE ref_type = 'document' AND ref_id IN (${ph})`, ...documentIdList)
    db.run(`DELETE FROM history WHERE target IN (${ph})`, ...documentIdList)
    db.run(`DELETE FROM activity_log WHERE ref_id IN (${ph}) AND ref_type = 'document'`, ...documentIdList)
    db.run(`DELETE FROM documents WHERE id IN (${ph})`, ...documentIdList)
  }
  if (pathList.length) deleteIn('imports', 'file_rel', pathList)
  // Activity rows without a ref_id still often contain the deleted title/name.
  for (const title of titleList) {
    const needle = likeText(title)
    if (!needle) continue
    db.run('DELETE FROM activity_log WHERE instr(message, ?) > 0 OR instr(COALESCE(detail, \'\'), ?) > 0', needle, needle)
    db.run('DELETE FROM history WHERE instr(COALESCE(detail, \'\'), ?) > 0', needle)
  }
}

export async function compactWorkspaceDb(db) {
  try { db.exec('PRAGMA wal_checkpoint(TRUNCATE)') } catch {}
  try { db.exec('VACUUM') } catch {}
  try { db.exec('PRAGMA wal_checkpoint(TRUNCATE)') } catch {}
}

export async function purgeRecycleBatch(db, rootAbs, rules, batchId, { vacuum = true } = {}) {
  if (!/^rec_[a-f0-9]+$/i.test(String(batchId || ''))) throw new Error('回收站批次标识不安全')
  const batch = db.get('SELECT * FROM recycle_batches WHERE id = ?', batchId)
  if (!batch) return { ok: true, filesRemoved: true }
  const recycleFolder = sanitizeFolderName(rules.organize?.recycleFolder, '回收站')
  const batchAbs = path.join(rootAbs, recycleFolder, batchId)
  await ensureRealPathInside(rootAbs, batchAbs)
  let snapshot = {}
  try { snapshot = JSON.parse(batch.snapshot || '{}') } catch {}
  let entityIds = []
  try { entityIds = JSON.parse(batch.entity_ids || '[]') } catch {}
  entityIds.push(...(snapshot.entities || []).map((row) => row.id))
  const pipelineIds = (snapshot.pipelines || []).map((row) => row.id)
  const docs = Array.isArray(snapshot.documents) ? snapshot.documents : []
  const documentIds = docs.map((row) => row.id)
  const documentPaths = docs.flatMap((row) => [row.rel_path, ...(snapshot.document_locations || []).filter((loc) => loc.document_id === row.id).map((loc) => loc.rel_path)])
  const titles = [batch.title, ...(snapshot.entities || []).map((row) => row.title), ...docs.flatMap((row) => [row.name, row.rel_path])]
  // A failed file removal must not silently leave the original file behind.
  await rm(batchAbs, { recursive: true, force: true })
  db.transaction(() => {
    const orgEdgeIds = (snapshot.company_org_edges || []).map((row) => row.id)
    const orgMemberIds = (snapshot.company_org_members || []).map((row) => row.id)
    const orgNodeIds = (snapshot.company_org_nodes || []).map((row) => row.id)
    if (orgEdgeIds.length) db.run(`DELETE FROM company_org_edges WHERE id IN (${orgEdgeIds.map(() => '?').join(',')})`, ...orgEdgeIds)
    if (orgMemberIds.length) {
      const marks = orgMemberIds.map(() => '?').join(',')
      db.run(`UPDATE company_org_nodes SET lead_member_id = NULL WHERE lead_member_id IN (${marks})`, ...orgMemberIds)
      db.run(`UPDATE company_org_members SET manager_member_id = NULL WHERE manager_member_id IN (${marks})`, ...orgMemberIds)
      db.run(`DELETE FROM company_org_members WHERE id IN (${marks})`, ...orgMemberIds)
    }
    if (orgNodeIds.length) db.run(`DELETE FROM company_org_nodes WHERE id IN (${orgNodeIds.map(() => '?').join(',')})`, ...orgNodeIds)
    hardDeleteData(db, {
      entityIds,
      pipelineIds,
      documentIds,
      documentPaths,
      titles,
      removeEntities: true,
    })
    // The snapshot itself is the last searchable copy of the deleted data.
    db.run('DELETE FROM recycle_batches WHERE id = ?', batchId)
  })
  if (vacuum) await compactWorkspaceDb(db)
  return { ok: true, filesRemoved: true, purgedEntities: uniqueValues(entityIds).length, purgedPipelines: pipelineIds.length, purgedDocuments: documentIds.length }
}

/**
 * Repairs residue left by older recycle implementations: rows for entities
 * that were already hard-deleted without clearing their child/intel tables,
 * plus pipelines pointing at missing or deleted records. Active recycle
 * batches are never touched.
 */
export async function cleanupDeletedResidue(db, rootAbs) {
  const protectedEntities = new Set()
  const protectedPipelines = new Set()
  for (const batch of db.all("SELECT entity_ids, snapshot FROM recycle_batches WHERE status = 'active'")) {
    try {
      for (const id of JSON.parse(batch.entity_ids || '[]')) protectedEntities.add(id)
    } catch {}
    try {
      const snapshot = JSON.parse(batch.snapshot || '{}')
      for (const row of snapshot.entities || []) protectedEntities.add(row.id)
      for (const row of snapshot.pipelines || []) protectedPipelines.add(row.id)
    } catch {}
  }
  const deletedEntities = db.all('SELECT id, title FROM entities WHERE deleted_at IS NOT NULL').filter((row) => !protectedEntities.has(row.id))
  const entityIds = deletedEntities.map((row) => row.id)
  const orphanPipelines = db.all(
    `SELECT p.id FROM pipelines p
     LEFT JOIN entities t ON t.id = p.talent_id
     LEFT JOIN entities j ON j.id = p.job_id
     LEFT JOIN entities c ON c.id = p.client_id
     WHERE t.id IS NULL OR t.deleted_at IS NOT NULL
        OR j.id IS NULL OR j.deleted_at IS NOT NULL
        OR (p.client_id IS NOT NULL AND (c.id IS NULL OR c.deleted_at IS NOT NULL))`,
  ).filter((row) => !protectedPipelines.has(row.id))
  const pipelineIds = orphanPipelines.map((row) => row.id)
  const docIds = []
  const docPaths = []
  if (entityIds.length || pipelineIds.length) {
    const e = entityIds.length ? entityIds : []
    const p = pipelineIds.length ? pipelineIds : []
    const links = []
    if (e.length) links.push(...db.all(`SELECT document_id FROM document_links WHERE scope_type = 'entity' AND scope_id IN (${e.map(() => '?').join(',')})`, ...e))
    if (p.length) links.push(...db.all(`SELECT document_id FROM document_links WHERE scope_type = 'pipeline' AND scope_id IN (${p.map(() => '?').join(',')})`, ...p))
    const linkedDocIds = uniqueValues(links.map((row) => row.document_id))
    for (const id of linkedDocIds) {
      const row = db.get('SELECT id, rel_path FROM documents WHERE id = ?', id)
      if (!row) continue
      // Keep a document if another active entity/pipeline still points at it.
      const remaining = db.all('SELECT scope_type, scope_id FROM document_links WHERE document_id = ?', id).filter((link) => {
        if (link.scope_type === 'entity') return !entityIds.includes(link.scope_id) && Boolean(db.get('SELECT 1 AS ok FROM entities WHERE id = ? AND deleted_at IS NULL', link.scope_id))
        if (link.scope_type === 'pipeline') return !pipelineIds.includes(link.scope_id) && Boolean(db.get('SELECT 1 AS ok FROM pipelines WHERE id = ?', link.scope_id))
        return true
      })
      if (!remaining.length) { docIds.push(row.id); docPaths.push(row.rel_path) }
    }
  }
  const titles = deletedEntities.map((row) => row.title)
  // Clean dangling scope rows left by older deletes.
  db.run("DELETE FROM document_locations WHERE scope_type = 'entity' AND scope_id IS NOT NULL AND scope_id NOT IN (SELECT id FROM entities)")
  db.run("DELETE FROM document_locations WHERE scope_type = 'pipeline' AND scope_id IS NOT NULL AND scope_id NOT IN (SELECT id FROM pipelines)")
  db.run('DELETE FROM entity_keys WHERE entity_id NOT IN (SELECT id FROM entities)')
  db.run('DELETE FROM entity_sources WHERE entity_id NOT IN (SELECT id FROM entities)')
  db.run('DELETE FROM entity_folders WHERE entity_id NOT IN (SELECT id FROM entities)')
  db.run('DELETE FROM company_intel WHERE entity_id NOT IN (SELECT id FROM entities)')
  db.run('DELETE FROM company_cooperation WHERE entity_id NOT IN (SELECT id FROM entities)')
  db.run('DELETE FROM company_wiki WHERE entity_id NOT IN (SELECT id FROM entities)')
  db.run('DELETE FROM company_wiki_revisions WHERE entity_id NOT IN (SELECT id FROM entities)')
  db.run('DELETE FROM company_timeline WHERE entity_id NOT IN (SELECT id FROM entities)')
  db.run('DELETE FROM company_offices WHERE entity_id NOT IN (SELECT id FROM entities)')
  db.run('DELETE FROM company_org_nodes WHERE entity_id NOT IN (SELECT id FROM entities)')
  db.run('DELETE FROM company_org_members WHERE entity_id NOT IN (SELECT id FROM entities)')
  db.run('DELETE FROM company_org_edges WHERE entity_id NOT IN (SELECT id FROM entities)')
  db.run('DELETE FROM company_archive_history WHERE entity_id NOT IN (SELECT id FROM entities)')
  db.transaction(() => {
    hardDeleteData(db, { entityIds, pipelineIds, documentIds: docIds, documentPaths: docPaths, titles, removeEntities: true })
  })
  // Remove orphan relationship rows for records that no longer exist.
  if (entityIds.length) db.run(`DELETE FROM document_locations WHERE scope_type = 'entity' AND scope_id IN (${entityIds.map(() => '?').join(',')})`, ...entityIds)
  if (pipelineIds.length) db.run(`DELETE FROM document_locations WHERE scope_type = 'pipeline' AND scope_id IN (${pipelineIds.map(() => '?').join(',')})`, ...pipelineIds)
  if (entityIds.length || pipelineIds.length || docIds.length) await compactWorkspaceDb(db)
  return { entities: entityIds.length, pipelines: pipelineIds.length, documents: docIds.length }
}

export function listRecycleBatches(db) {
  return db.all(
    `SELECT id, title, entity_type, root_entity_id, entity_ids, created_at, purge_at, status, summary, restored_at
     FROM recycle_batches WHERE status = 'active' ORDER BY created_at DESC`,
  ).map((row) => {
    let summary = {}
    try { summary = JSON.parse(row.summary || '{}') } catch {}
    return { ...row, summary }
  })
}

export async function purgeExpiredRecycle(db, rootAbs, rules) {
  const rows = db.all("SELECT id FROM recycle_batches WHERE status = 'active' AND purge_at <= ?", nowIso())
  const results = []
  for (const row of rows) results.push(await purgeRecycleBatch(db, rootAbs, rules, row.id))
  return results
}

export async function emptyRecycleBin(db, rootAbs, rules) {
  const rows = db.all("SELECT id FROM recycle_batches WHERE status = 'active'")
  for (const row of rows) await purgeRecycleBatch(db, rootAbs, rules, row.id)
  return { ok: true, count: rows.length }
}
