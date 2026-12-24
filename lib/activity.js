/**
 * Record-level activity timestamps.
 *
 * `updated_at` is used as the visible "last updated" time for a record. It is
 * intentionally touched by every meaningful change to the record: fields,
 * tags, notes, attachments, AI outputs, merges and so on.
 */

import { nowIso } from './util.js'

export function touchRecord(db, scopeType, scopeId, at = nowIso()) {
  if (!db || !scopeId) return
  if (scopeType === 'entity') {
    db.run('UPDATE entities SET updated_at = ? WHERE id = ?', at, scopeId)
  } else if (scopeType === 'pipeline') {
    db.run('UPDATE pipelines SET updated_at = ? WHERE id = ?', at, scopeId)
  } else if (scopeType === 'sourcing') {
    db.run('UPDATE job_sourcing SET updated_at = ? WHERE id = ?', at, scopeId)
  }
}
