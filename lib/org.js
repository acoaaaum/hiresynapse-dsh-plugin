/** Organisation chart: nodes, independent members and cross-relation edges. */
import { newId, nowIso } from './util.js'

const TIERS = new Set(['anchor', 'core', 'long_tail'])
const STATUSES = new Set(['focus', 'connected', 'engaged', 'source', 'uncontacted', 'paused'])
const EDGE_TYPES = new Set(['dotted_report', 'collab', 'bridge'])

function company(db, entityId) {
  const row = db.get("SELECT id FROM entities WHERE id = ? AND type = 'client' AND deleted_at IS NULL", entityId)
  if (!row) throw new Error('公司不存在或已删除')
  return row
}
function arr(value) { try { const v = Array.isArray(value) ? value : JSON.parse(value || '[]'); return Array.isArray(v) ? v : [] } catch { return [] } }
function obj(value) { try { const v = typeof value === 'string' ? JSON.parse(value || 'null') : value; return v && typeof v === 'object' && !Array.isArray(v) ? v : null } catch { return null } }

export function listOrg(db, entityId) {
  const entity = db.get("SELECT id, title FROM entities WHERE id = ? AND type = 'client' AND deleted_at IS NULL", entityId)
  if (!entity) return { nodes: [], members: [], edges: [] }
  let nodes = db.all('SELECT * FROM company_org_nodes WHERE entity_id = ? ORDER BY sort_order ASC, created_at ASC', entityId)
  if (!nodes.some((node) => !node.parent_id)) {
    // If an organisation root is waiting in the recycle bin, keep the canvas
    // empty until it is restored; recreating a placeholder root would conflict.
    const pendingOrg = db.all("SELECT snapshot FROM recycle_batches WHERE status = 'active' AND entity_type = 'org'").some((batch) => {
      try {
        const snapshot = JSON.parse(batch.snapshot || '{}')
        return snapshot._entityId === entityId && (snapshot.company_org_nodes || []).some((row) => !row.parent_id)
      } catch { return false }
    })
    if (pendingOrg) return { nodes: [], members: [], edges: [] }
    const now = nowIso()
    // Organisation is anchored to its company: always provide a root node.
    db.run(
      "INSERT INTO company_org_nodes (id, entity_id, parent_id, name, lead_note, pitch_summary, internal_note, is_pod, collapsed, sort_order, created_at, updated_at) VALUES (?, ?, NULL, ?, '', '', '', 0, 0, 10, ?, ?)",
      newId('orgn'), entity.id, entity.title, now, now,
    )
    nodes = db.all('SELECT * FROM company_org_nodes WHERE entity_id = ? ORDER BY sort_order ASC, created_at ASC', entityId)
  }
  return {
    nodes,
    members: db.all('SELECT * FROM company_org_members WHERE entity_id = ? ORDER BY created_at ASC', entityId).map((row) => ({
      ...row, tags: arr(row.tags), profiles: arr(row.profiles), homepage_meta: obj(row.homepage_meta), is_public: Boolean(row.is_public),
    })),
    edges: db.all('SELECT * FROM company_org_edges WHERE entity_id = ? ORDER BY created_at ASC', entityId),
  }
}

function descendants(db, entityId, nodeId) {
  const out = new Set([nodeId])
  let changed = true
  while (changed) {
    changed = false
    for (const row of db.all('SELECT id, parent_id FROM company_org_nodes WHERE entity_id = ?', entityId)) {
      if (row.parent_id && out.has(row.parent_id) && !out.has(row.id)) { out.add(row.id); changed = true }
    }
  }
  return out
}

export function saveOrgNode(db, payload = {}) {
  const entity = company(db, payload.entityId)
  const name = String(payload.name || '').trim()
  if (!name) throw new Error('请填写节点名称')
  const parentId = payload.parentId || null
  if (parentId && !db.get('SELECT id FROM company_org_nodes WHERE id = ? AND entity_id = ?', parentId, entity.id)) throw new Error('上级节点不存在')
  const existing = payload.id ? db.get('SELECT * FROM company_org_nodes WHERE id = ? AND entity_id = ?', payload.id, entity.id) : null
  if (payload.id && !existing) throw new Error('节点不存在')
  if (existing && parentId && descendants(db, entity.id, existing.id).has(parentId)) throw new Error('不能将节点移动到自己或下级节点下')
  const now = nowIso()
  const data = [parentId, name, String(payload.leadNote || payload.lead_note || '').trim(), String(payload.pitchSummary || payload.pitch_summary || '').trim(), String(payload.internalNote || payload.internal_note || '').trim(), payload.isPod || payload.is_pod ? 1 : 0, payload.collapsed ? 1 : 0]
  if (existing) {
    db.run('UPDATE company_org_nodes SET parent_id = ?, name = ?, lead_note = ?, pitch_summary = ?, internal_note = ?, is_pod = ?, collapsed = ?, updated_at = ? WHERE id = ?', ...data, now, existing.id)
    return db.get('SELECT * FROM company_org_nodes WHERE id = ?', existing.id)
  }
  const id = newId('orgn')
  const order = db.get('SELECT COALESCE(MAX(sort_order), 0) AS n FROM company_org_nodes WHERE entity_id = ?', entity.id)?.n || 0
  db.run('INSERT INTO company_org_nodes (id, entity_id, parent_id, name, lead_note, pitch_summary, internal_note, is_pod, collapsed, sort_order, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', id, entity.id, ...data, Number(order) + 10, now, now)
  return db.get('SELECT * FROM company_org_nodes WHERE id = ?', id)
}

export function deleteOrgNode(db, { entityId, id } = {}) {
  const entity = company(db, entityId)
  const row = db.get('SELECT * FROM company_org_nodes WHERE id = ? AND entity_id = ?', id, entity.id)
  if (!row) return { ok: true }
  const ids = [...descendants(db, entity.id, id)]
  const ph = ids.map(() => '?').join(',')
  db.transaction(() => {
    db.run(`DELETE FROM company_org_members WHERE entity_id = ? AND node_id IN (${ph})`, entity.id, ...ids)
    db.run(`DELETE FROM company_org_nodes WHERE entity_id = ? AND id IN (${ph})`, entity.id, ...ids)
    db.run('DELETE FROM company_org_edges WHERE entity_id = ?', entity.id)
  })
  return { ok: true, deletedNodes: ids.length }
}

export function collapseOrgNode(db, { entityId, id, collapsed } = {}) {
  const entity = company(db, entityId)
  db.run('UPDATE company_org_nodes SET collapsed = ?, updated_at = ? WHERE id = ? AND entity_id = ?', collapsed ? 1 : 0, nowIso(), id, entity.id)
  return { ok: true }
}

export function saveOrgMember(db, payload = {}) {
  const entity = company(db, payload.entityId)
  const name = String(payload.name || '').trim()
  if (!name) throw new Error('请填写成员姓名')
  const nodeId = payload.nodeId || null
  if (!db.get('SELECT id FROM company_org_nodes WHERE id = ? AND entity_id = ?', nodeId, entity.id)) throw new Error('所属节点不存在')
  const tier = TIERS.has(payload.tier) ? payload.tier : 'core'
  const status = STATUSES.has(payload.status) ? payload.status : 'uncontacted'
  const tags = Array.isArray(payload.tags) ? payload.tags : String(payload.tags || '').split(/[,，\n]+/)
  const cleanTags = [...new Set(tags.map((tag) => String(tag || '').trim()).filter(Boolean))].slice(0, 30)
  let talentId = payload.talentId || payload.talent_id || null
  if (talentId && !db.get("SELECT id FROM entities WHERE id = ? AND type = 'talent' AND deleted_at IS NULL", talentId)) throw new Error('关联人才不存在')
  const profiles = Array.isArray(payload.profiles) ? payload.profiles : arr(payload.profiles)
  const homepageMeta = payload.homepageMeta === '' ? null : (payload.homepageMeta ?? payload.homepage_meta ?? null)
  const metaText = homepageMeta == null ? null : (typeof homepageMeta === 'string' ? homepageMeta : JSON.stringify(homepageMeta))
  if (metaText) { try { JSON.parse(metaText) } catch { throw new Error('主页数据不是有效 JSON') } }
  const now = nowIso()
  const data = [nodeId, name, String(payload.title || '').trim(), tier, status, JSON.stringify(cleanTags), payload.isPublic || payload.is_public ? 1 : 0, String(payload.internalNote || payload.internal_note || '').trim(), JSON.stringify(profiles), metaText, talentId]
  const existing = payload.id ? db.get('SELECT * FROM company_org_members WHERE id = ? AND entity_id = ?', payload.id, entity.id) : null
  if (payload.id && !existing) throw new Error('成员不存在')
  if (existing) {
    db.run('UPDATE company_org_members SET node_id = ?, name = ?, title = ?, tier = ?, status = ?, tags = ?, is_public = ?, internal_note = ?, profiles = ?, homepage_meta = ?, talent_id = ?, updated_at = ? WHERE id = ?', ...data, now, existing.id)
    return db.get('SELECT * FROM company_org_members WHERE id = ?', existing.id)
  }
  const id = newId('orgm')
  db.run('INSERT INTO company_org_members (id, entity_id, node_id, name, title, tier, status, tags, is_public, internal_note, profiles, homepage_meta, talent_id, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', id, entity.id, ...data, now, now)
  return db.get('SELECT * FROM company_org_members WHERE id = ?', id)
}

export function deleteOrgMember(db, { entityId, id } = {}) {
  const entity = company(db, entityId)
  if (!db.get('SELECT id FROM company_org_members WHERE id = ? AND entity_id = ?', id, entity.id)) return { ok: true }
  db.transaction(() => {
    db.run('DELETE FROM company_org_members WHERE id = ?', id)
    db.run("DELETE FROM company_org_edges WHERE entity_id = ? AND ((from_type = 'person' AND from_id = ?) OR (to_type = 'person' AND to_id = ?))", entity.id, id, id)
  })
  return { ok: true }
}

export function saveOrgEdge(db, payload = {}) {
  const entity = company(db, payload.entityId)
  const fromType = payload.fromType === 'person' ? 'person' : 'node'
  const toType = payload.toType === 'person' ? 'person' : 'node'
  const type = EDGE_TYPES.has(payload.type) ? payload.type : 'collab'
  const exists = (t, id) => t === 'node'
    ? db.get('SELECT id FROM company_org_nodes WHERE id = ? AND entity_id = ?', id, entity.id)
    : db.get('SELECT id FROM company_org_members WHERE id = ? AND entity_id = ?', id, entity.id)
  if (!exists(fromType, payload.fromId) || !exists(toType, payload.toId)) throw new Error('关系的两端不存在')
  if (fromType === toType && payload.fromId === payload.toId) throw new Error('不能关联节点自身')
  const now = nowIso()
  const existing = payload.id ? db.get('SELECT * FROM company_org_edges WHERE id = ? AND entity_id = ?', payload.id, entity.id) : null
  if (existing) {
    db.run('UPDATE company_org_edges SET from_type = ?, from_id = ?, to_type = ?, to_id = ?, type = ?, label = ?, updated_at = ? WHERE id = ?', fromType, payload.fromId, toType, payload.toId, type, String(payload.label || '').trim(), now, existing.id)
    return db.get('SELECT * FROM company_org_edges WHERE id = ?', existing.id)
  }
  const id = newId('orge')
  db.run('INSERT INTO company_org_edges (id, entity_id, from_type, from_id, to_type, to_id, type, label, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', id, entity.id, fromType, payload.fromId, toType, payload.toId, type, String(payload.label || '').trim(), now, now)
  return db.get('SELECT * FROM company_org_edges WHERE id = ?', id)
}

export function deleteOrgEdge(db, { entityId, id } = {}) {
  const entity = company(db, entityId)
  db.run('DELETE FROM company_org_edges WHERE id = ? AND entity_id = ?', id, entity.id)
  return { ok: true }
}
