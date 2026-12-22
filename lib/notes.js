/**
 * Communication notes attached to entities or pipelines.
 */

import { touchRecord } from './activity.js'
import { newId, nowIso } from './util.js'

export const NOTE_KINDS = ['communication', 'other', 'note', 'call', 'wechat', 'email', 'meeting']

const SCOPES = new Set(['entity', 'pipeline'])

function assertScope(scopeType, scopeId) {
  if (!SCOPES.has(scopeType)) throw new Error('备注挂载对象不合法')
  if (!scopeId) throw new Error('缺少备注挂载对象')
}

export function listNotes(db, scopeType, scopeId) {
  assertScope(scopeType, scopeId)
  return db.all(
    'SELECT id, scope_type, scope_id, kind, body, author, created_at, updated_at FROM notes WHERE scope_type = ? AND scope_id = ? ORDER BY created_at DESC, id DESC LIMIT 200',
    scopeType,
    scopeId,
  )
}

export function addNote(db, { scopeType, scopeId, kind = 'communication', body, author = 'me' }) {
  assertScope(scopeType, scopeId)
  const text = String(body || '').trim()
  if (!text) throw new Error('备注内容不能为空')
  const id = newId('note')
  const now = nowIso()
  db.run(
    'INSERT INTO notes (id, scope_type, scope_id, kind, body, author, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    id,
    scopeType,
    scopeId,
    NOTE_KINDS.includes(kind) ? kind : 'communication',
    text,
    author,
    now,
    now,
  )
  db.run(
    'INSERT INTO history (at, action, target, detail) VALUES (?, ?, ?, ?)',
    now,
    'note.add',
    scopeId,
    JSON.stringify({ scopeType, kind, noteId: id, body: text.slice(0, 500), author }),
  )
  touchRecord(db, scopeType, scopeId, now)
  return db.get('SELECT * FROM notes WHERE id = ?', id)
}

export function updateNote(db, id, { kind, body }) {
  const note = db.get('SELECT * FROM notes WHERE id = ?', id)
  if (!note) throw new Error('备注不存在')
  const text = body === undefined ? note.body : String(body || '').trim()
  if (!text) throw new Error('备注内容不能为空')
  const now = nowIso()
  db.run(
    'UPDATE notes SET kind = ?, body = ?, updated_at = ? WHERE id = ?',
    kind && NOTE_KINDS.includes(kind) ? kind : note.kind,
    text,
    now,
    id,
  )
  db.run(
    'INSERT INTO history (at, action, target, detail) VALUES (?, ?, ?, ?)',
    now,
    'note.update',
    note.scope_id,
    JSON.stringify({
      scopeType: note.scope_type,
      noteId: id,
      kind: kind && NOTE_KINDS.includes(kind) ? kind : note.kind,
      before: String(note.body || '').slice(0, 500),
      after: text.slice(0, 500),
    }),
  )
  touchRecord(db, note.scope_type, note.scope_id, now)
  return db.get('SELECT * FROM notes WHERE id = ?', id)
}

export function deleteNote(db, id) {
  const note = db.get('SELECT * FROM notes WHERE id = ?', id)
  if (!note) return { ok: true }
  const now = nowIso()
  db.run('DELETE FROM notes WHERE id = ?', id)
  db.run(
    'INSERT INTO history (at, action, target, detail) VALUES (?, ?, ?, ?)',
    now,
    'note.delete',
    note.scope_id,
    JSON.stringify({
      scopeType: note.scope_type,
      noteId: id,
      kind: note.kind,
      body: String(note.body || '').slice(0, 500),
    }),
  )
  touchRecord(db, note.scope_type, note.scope_id, now)
  return { ok: true }
}
