/**
 * Structured company archive data: evolution/funding timeline, offices and
 * organisation nodes. Narrative sections (business / compensation) remain in
 * company_wiki with its revision trail.
 */

import { newId, nowIso } from './util.js'

const TIMELINE_TYPES = new Set(['evolution', 'funding'])

function clientEntity(db, entityId) {
  const entity = db.get("SELECT id, type, title FROM entities WHERE id = ? AND type = 'client' AND deleted_at IS NULL", entityId)
  if (!entity) throw new Error('公司不存在或已删除')
  return entity
}

function json(value) {
  return value == null ? null : JSON.stringify(value)
}

function archiveHistory(db, entityId, kind, action, summary, before, after) {
  db.run(
    'INSERT INTO company_archive_history (id, entity_id, kind, action, summary, before, after, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    newId('cah'), entityId, kind, action, summary || '', json(before), json(after), nowIso(),
  )
}

// ------------------------------------------------------------------ timeline
export function saveTimelineNode(db, payload = {}) {
  const entity = clientEntity(db, payload.entityId)
  const type = TIMELINE_TYPES.has(payload.type) ? payload.type : 'evolution'
  const date = String(payload.date || '').trim()
  const title = String(payload.title || '').trim()
  if (!date) throw new Error('请填写时间')
  if (!title) throw new Error('请填写节点标题')
  const now = nowIso()
  const existing = payload.id ? db.get('SELECT * FROM company_timeline WHERE id = ? AND entity_id = ?', payload.id, entity.id) : null
  if (payload.id && !existing) throw new Error('时间线节点不存在')
  const data = {
    date,
    type,
    title,
    category: type === 'evolution' ? (String(payload.category || '').trim() || '其他') : null,
    round: type === 'funding' ? String(payload.round || '').trim() : null,
    amount: type === 'funding' ? String(payload.amount || '').trim() : null,
    description: String(payload.description || '').trim(),
  }
  if (existing) {
    db.run(
      'UPDATE company_timeline SET date = ?, type = ?, title = ?, category = ?, round = ?, amount = ?, description = ?, updated_at = ? WHERE id = ?',
      data.date, data.type, data.title, data.category, data.round, data.amount, data.description, now, existing.id,
    )
    const saved = db.get('SELECT * FROM company_timeline WHERE id = ?', existing.id)
    archiveHistory(db, entity.id, 'timeline', 'update', `${data.type === 'funding' ? '编辑融资' : '编辑演进'}节点：${data.title}`, existing, saved)
    return saved
  }
  const id = newId('tl')
  db.run(
    'INSERT INTO company_timeline (id, entity_id, date, type, title, category, round, amount, description, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
    id, entity.id, data.date, data.type, data.title, data.category, data.round, data.amount, data.description, now, now,
  )
  const saved = db.get('SELECT * FROM company_timeline WHERE id = ?', id)
  archiveHistory(db, entity.id, 'timeline', 'create', `新增${data.type === 'funding' ? '融资' : '演进'}节点：${data.title}`, null, saved)
  return saved
}

export function deleteTimelineNode(db, { entityId, id } = {}) {
  const entity = clientEntity(db, entityId)
  const row = db.get('SELECT * FROM company_timeline WHERE id = ? AND entity_id = ?', id, entity.id)
  if (!row) return { ok: true }
  db.run('DELETE FROM company_timeline WHERE id = ?', id)
  archiveHistory(db, entity.id, 'timeline', 'delete', `删除时间线节点：${row.title}`, row, null)
  return { ok: true }
}

// ------------------------------------------------------------------- offices
export function saveOffice(db, payload = {}) {
  const entity = clientEntity(db, payload.entityId)
  const city = String(payload.city || '').trim()
  const address = String(payload.address || '').trim()
  const name = String(payload.name || '').trim()
  const floor = String(payload.floor || '').trim()
  const rawTags = Array.isArray(payload.tags) ? payload.tags : String(payload.tags || '').split(/[，,;；\n]+/)
  const tags = [...new Set(rawTags.map((item) => String(item || '').trim()).filter(Boolean))].slice(0, 20)
  if (!city && !address) throw new Error('请填写城市或地址')
  const now = nowIso()
  const note = String(payload.note || '').trim()
  const existing = payload.id ? db.get('SELECT * FROM company_offices WHERE id = ? AND entity_id = ?', payload.id, entity.id) : null
  if (payload.id && !existing) throw new Error('工作地址不存在')
  if (existing) {
    db.run('UPDATE company_offices SET city = ?, name = ?, address = ?, floor = ?, tags = ?, note = ?, updated_at = ? WHERE id = ?', city, name, address, floor, JSON.stringify(tags), note, now, existing.id)
    const saved = db.get('SELECT * FROM company_offices WHERE id = ?', existing.id)
    archiveHistory(db, entity.id, 'locations', 'update', `编辑工作地址：${name || city || address}`, existing, saved)
    return saved
  }
  const id = newId('office')
  db.run('INSERT INTO company_offices (id, entity_id, city, name, address, floor, tags, note, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)', id, entity.id, city, name, address, floor, JSON.stringify(tags), note, now, now)
  const saved = db.get('SELECT * FROM company_offices WHERE id = ?', id)
  archiveHistory(db, entity.id, 'locations', 'create', `新增工作地址：${name || city || address}`, null, saved)
  return saved
}

export function deleteOffice(db, { entityId, id } = {}) {
  const entity = clientEntity(db, entityId)
  const row = db.get('SELECT * FROM company_offices WHERE id = ? AND entity_id = ?', id, entity.id)
  if (!row) return { ok: true }
  db.run('DELETE FROM company_offices WHERE id = ?', id)
  archiveHistory(db, entity.id, 'locations', 'delete', `删除工作地址：${row.name || row.city || row.address}`, row, null)
  return { ok: true }
}

export function listArchiveHistory(db, entityId, limit = 100) {
  return db.all(
    'SELECT id, kind, action, summary, before, after, created_at FROM company_archive_history WHERE entity_id = ? ORDER BY created_at DESC LIMIT ?',
    entityId, Math.min(300, Math.max(1, Number(limit) || 100)),
  ).map((row) => {
    let before = null
    let after = null
    try { before = row.before ? JSON.parse(row.before) : null } catch {}
    try { after = row.after ? JSON.parse(row.after) : null } catch {}
    return { ...row, before, after }
  })
}
