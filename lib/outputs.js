/**
 * AI generated content attached to entities or pipelines.
 */

import { touchRecord } from './activity.js'
import { newId, nowIso } from './util.js'

export function listOutputs(db, scopeType, scopeId) {
  return db.all(
    'SELECT id, scope_type, scope_id, kind, content, model, prompt_id, created_at FROM ai_outputs WHERE scope_type = ? AND scope_id = ? ORDER BY created_at DESC, id DESC LIMIT 100',
    scopeType,
    scopeId,
  )
}

export function addOutput(db, { scopeType, scopeId, kind, content, model = null, promptId = null }) {
  const text = String(content || '').trim()
  if (!text) throw new Error('AI 输出为空')
  const id = newId('out')
  const now = nowIso()
  db.run(
    'INSERT INTO ai_outputs (id, scope_type, scope_id, kind, content, model, prompt_id, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    id,
    scopeType,
    scopeId,
    kind,
    text,
    model,
    promptId,
    now,
  )
  touchRecord(db, scopeType, scopeId, now)
  return db.get('SELECT * FROM ai_outputs WHERE id = ?', id)
}

export function getOutput(db, id) {
  return db.get('SELECT * FROM ai_outputs WHERE id = ?', id)
}

export function deleteOutput(db, id) {
  const output = db.get('SELECT scope_type, scope_id FROM ai_outputs WHERE id = ?', id)
  const now = nowIso()
  db.run('DELETE FROM ai_outputs WHERE id = ?', id)
  if (output) touchRecord(db, output.scope_type, output.scope_id, now)
  return { ok: true }
}

export function latestOutput(db, scopeType, scopeId, kind) {
  return db.get(
    'SELECT * FROM ai_outputs WHERE scope_type = ? AND scope_id = ? AND kind = ? ORDER BY created_at DESC LIMIT 1',
    scopeType,
    scopeId,
    kind,
  )
}
