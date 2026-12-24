/**
 * Source folder scanning: walking, change detection and hash bookkeeping.
 * The source folder is only read here; organising (moving/copying) lives in
 * lib/organize.js and runs after a document has been analysed.
 */

import { readdir, stat } from 'node:fs/promises'
import path from 'node:path'

import { STATE_DIR, fileExt, matchGlob, newId, normalizeRel, nowIso, sanitizeFolderName, sha256File, toPosix } from './util.js'

const GRACE_MS = 10_000

function excluded(relPath, rules) {
  if (!relPath) return false
  if (relPath === STATE_DIR || relPath.startsWith(`${STATE_DIR}/`)) return true
  const recycle = sanitizeFolderName(rules.organize?.recycleFolder, '回收站')
  if (relPath === recycle || relPath.startsWith(`${recycle}/`)) return true
  const importFolder = sanitizeFolderName(rules.organize?.importFolder, '导入')
  if (relPath === importFolder || relPath.startsWith(`${importFolder}/`)) return true
  const patterns = rules.scan && Array.isArray(rules.scan.exclude) ? rules.scan.exclude : []
  return patterns.some((pattern) => matchGlob(relPath, pattern))
}

export async function collectFiles(rootAbs, rules) {
  const include = new Set((rules.scan?.include || []).map((ext) => String(ext).toLowerCase()))
  const maxDepth = Math.max(1, Math.min(10, Number(rules.scan?.maxDepth) || 5))
  const files = []
  const errors = []

  async function walk(dirAbs, relDir, depth) {
    let entries
    try {
      entries = await readdir(dirAbs, { withFileTypes: true })
    } catch (error) {
      errors.push({ path: relDir || '.', error: String(error.message || error) })
      return
    }
    for (const entry of entries) {
      const relPath = normalizeRel(relDir ? `${relDir}/${entry.name}` : entry.name)
      if (!relPath) continue
      if (entry.isSymbolicLink()) continue
      if (entry.isDirectory()) {
        if (excluded(relPath, rules)) continue
        if (depth >= maxDepth) continue
        await walk(path.join(dirAbs, entry.name), relPath, depth + 1)
        continue
      }
      if (!entry.isFile()) continue
      if (excluded(relPath, rules)) continue
      const ext = fileExt(entry.name)
      if (!include.has(`.${ext}`)) continue
      let info
      try {
        info = await stat(path.join(dirAbs, entry.name))
      } catch {
        continue
      }
      files.push({ relPath, name: entry.name, ext, size: info.size, mtime: info.mtimeMs })
    }
  }

  await walk(rootAbs, '', 0)
  return { files, errors }
}

export function upsertScannedFiles(db, files) {
  const now = nowIso()
  const existing = new Map()
  for (const row of db.all('SELECT id, rel_path, size, mtime, status, updated_at FROM documents')) {
    existing.set(row.rel_path, row)
  }
  const added = []
  const changed = []
  let unchanged = 0
  const distributedLocations = new Set(
    db.all("SELECT rel_path FROM document_locations WHERE kind = 'distributed'").map((row) => row.rel_path),
  )
  const reportDocumentIds = new Set(
    db.all("SELECT DISTINCT document_id FROM document_links WHERE role = 'report'").map((row) => row.document_id),
  )
  for (const file of files) {
    const current = existing.get(file.relPath)
    if (!current) {
      if (distributedLocations.has(file.relPath)) continue
      added.push(file)
      continue
    }
    if (Number(current.size) !== file.size || Math.abs(Number(current.mtime) - file.mtime) > 1) {
      if (reportDocumentIds.has(current.id)) {
        // Generated reports are output artifacts, not user inputs. A copied
        // report can legitimately share the original resume's hash, and file
        // mtime may change when a backup is restored. Refresh its metadata in
        // place instead of queueing it for parsing or duplicate-file cleanup.
        db.run(
          'UPDATE documents SET size = ?, mtime = ?, updated_at = ? WHERE id = ?',
          file.size,
          file.mtime,
          now,
          current.id,
        )
        unchanged += 1
        continue
      }
      changed.push(file)
      continue
    }
    unchanged += 1
  }
  for (const file of added) {
    db.run(
      `INSERT INTO documents (id, rel_path, name, ext, size, mtime, hash, status, error, text_chars, organized, analyzed_at, created_at, updated_at)
       VALUES (?, ?, ?, ?, ?, ?, NULL, 'new', NULL, NULL, 0, NULL, ?, ?)`,
      newId('doc'),
      file.relPath,
      file.name,
      file.ext,
      file.size,
      file.mtime,
      now,
      now,
    )
  }
  for (const file of changed) {
    db.run(
      'UPDATE documents SET size = ?, mtime = ?, hash = NULL, status = ?, error = NULL, updated_at = ? WHERE rel_path = ?',
      file.size,
      file.mtime,
      'pending',
      now,
      file.relPath,
    )
  }
  const seen = new Set(files.map((file) => file.relPath))
  const missing = []
  const graceBoundary = Date.now() - GRACE_MS
  for (const row of existing.values()) {
    if (seen.has(row.rel_path)) continue
    if (row.status === 'missing') continue
    if (Date.parse(row.updated_at || '') > graceBoundary) continue
    missing.push(row)
  }
  for (const row of missing) {
    db.run("UPDATE documents SET status = 'missing', updated_at = ? WHERE id = ?", now, row.id)
  }
  db.run(
    "INSERT INTO meta (key, value) VALUES ('lastScanAt', ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value",
    now,
  )
  return { added: added.length, changed: changed.length, unchanged, missing: missing.length, missingRows: missing }
}

/**
 * Compute hashes for documents that need one. Contents below `maxBytes` are
 * hashed; larger files are marked skipped with a reason instead of buffered.
 */
export async function hashDocuments(db, rootAbs, { maxFileSizeMB = 25, limit = 200 } = {}) {
  const maxBytes = Math.max(1, Number(maxFileSizeMB) || 25) * 1024 * 1024
  const rows = db.all(
    "SELECT id, rel_path, size, hash FROM documents WHERE status IN ('new','pending') AND hash IS NULL ORDER BY updated_at ASC LIMIT ?",
    limit,
  )
  const hashed = []
  const duplicates = []
  for (const row of rows) {
    if (Number(row.size) > maxBytes) {
      db.run("UPDATE documents SET status = 'skipped', error = ?, updated_at = ? WHERE id = ?", '文件超过大小上限', nowIso(), row.id)
      continue
    }
    const abs = path.join(rootAbs, row.rel_path)
    try {
      const hash = await sha256File(abs)
      const duplicate = db.get(
        `SELECT d.id, d.status FROM documents d
         WHERE d.hash = ? AND d.id <> ? AND d.status NOT IN ('missing', 'skipped')
           AND (
             d.status IN ('pending', 'extracting', 'analyzing')
             OR EXISTS (
               SELECT 1 FROM document_links dl JOIN entities e ON e.id = dl.scope_id
               WHERE dl.document_id = d.id AND dl.scope_type = 'entity' AND e.deleted_at IS NULL
             )
           )
         ORDER BY CASE d.status WHEN 'ready' THEN 0 WHEN 'pending' THEN 1 WHEN 'new' THEN 2 ELSE 3 END, d.created_at ASC
         LIMIT 1`,
        hash,
        row.id,
      )
      if (duplicate) {
        const knownLocation = db.get('SELECT id FROM document_locations WHERE rel_path = ?', row.rel_path)
        if (knownLocation) {
          // A distributed copy that the organizer already recorded: the file
          // is a location of the original document, not a new document.
          db.run('DELETE FROM documents WHERE id = ?', row.id)
        } else {
          db.run(
            "UPDATE documents SET hash = ?, status = 'skipped', error = ?, updated_at = ? WHERE id = ?",
            hash,
            `与已有文档内容相同（${duplicate.id}）`,
            nowIso(),
            row.id,
          )
          duplicates.push({ id: row.id, relPath: row.rel_path, existing: duplicate })
        }
        continue
      }
      db.run(
        'UPDATE documents SET hash = ?, status = ?, error = NULL, updated_at = ? WHERE id = ?',
        hash,
        'pending',
        nowIso(),
        row.id,
      )
      hashed.push({ ...row, hash })
    } catch (error) {
      db.run("UPDATE documents SET status = 'failed', error = ?, updated_at = ? WHERE id = ?", String(error.message || error), nowIso(), row.id)
    }
  }
  return { hashed, duplicates }
}

/**
 * A file moved by hand shows up as "missing old path + new path with the same
 * hash". Re-point the existing document instead of creating a duplicate.
 */
export function reconcileMoves(db) {
  const moved = db.all(
    `SELECT n.id AS new_id, n.rel_path AS new_path, n.mtime AS new_mtime, n.size AS new_size,
            o.id AS old_id, o.rel_path AS old_path
     FROM documents n
     JOIN documents o ON o.hash = n.hash AND o.status = 'missing' AND o.id <> n.id
     WHERE n.status IN ('new', 'pending') AND n.hash IS NOT NULL
     LIMIT 20`,
  )
  for (const pair of moved) {
    db.transaction(() => {
      db.run('DELETE FROM documents WHERE id = ?', pair.new_id)
      db.run(
        'UPDATE documents SET rel_path = ?, mtime = ?, size = ?, status = ?, updated_at = ? WHERE id = ?',
        pair.new_path,
        pair.new_mtime,
        pair.new_size,
        'pending',
        nowIso(),
        pair.old_id,
      )
      db.run('UPDATE document_locations SET rel_path = ? WHERE document_id = ? AND rel_path = ?', pair.new_path, pair.old_id, pair.old_path)
    })
  }
  return moved.length
}

/**
 * New files outside the inbox must never enter the parse queue. A file that
 * sits inside a registered entity folder is linked to that entity as an
 * attachment (status `unparsed`) so it can be previewed and set as default;
 * anything else outside the inbox is left untouched.
 */
export function classifyOutOfInboxDocuments(db, { inbox = '收件箱' } = {}) {
  const now = nowIso()
  const inboxPrefix = `${inbox}/`
  const folders = db.all(
    `SELECT ef.entity_id, ef.rel_dir, e.type
     FROM entity_folders ef JOIN entities e ON e.id = ef.entity_id
     WHERE e.deleted_at IS NULL AND ef.rel_dir <> ''
     ORDER BY length(ef.rel_dir) DESC`,
  )
  const documents = db.all("SELECT id, rel_path FROM documents WHERE status IN ('new','pending')")
  let attached = 0
  let ignored = 0
  for (const document of documents) {
    const rel = toPosix(document.rel_path)
    if (rel === inbox || rel.startsWith(inboxPrefix)) continue
    const folder = folders.find((entry) => rel === entry.rel_dir || rel.startsWith(`${entry.rel_dir}/`))
    if (folder) {
      db.run(
        "UPDATE documents SET status = 'unparsed', error = NULL, organized = 1, updated_at = ? WHERE id = ?",
        now,
        document.id,
      )
      db.run(
        `INSERT INTO document_links (document_id, scope_type, scope_id, role)
         VALUES (?, 'entity', ?, 'attachment')
         ON CONFLICT(document_id, scope_type, scope_id) DO NOTHING`,
        document.id,
        folder.entity_id,
      )
      attached += 1
      continue
    }
    db.run(
      "UPDATE documents SET status = 'skipped', error = ?, updated_at = ? WHERE id = ?",
      '仅收件箱会自动解析',
      now,
      document.id,
    )
    ignored += 1
  }
  return { attached, ignored }
}

export function pendingDocuments(db, limit = 20) {
  return db.all(
    "SELECT id, rel_path, name, ext, size, mtime, hash, status FROM documents WHERE status IN ('pending','new') AND hash IS NOT NULL ORDER BY updated_at ASC LIMIT ?",
    limit,
  )
}

export function documentByRel(db, relPath) {
  return db.get('SELECT * FROM documents WHERE rel_path = ?', toPosix(relPath))
}
