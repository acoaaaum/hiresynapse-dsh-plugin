import assert from 'node:assert/strict'
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import test from 'node:test'

import { createEntity } from '../lib/entities.js'
import { listRecycleBatches, purgeRecycleBatch, recycleEntity, recyclePreview, restoreRecycleBatch } from '../lib/recycle.js'
import { cleanup, freshDb, rules, tempDir } from './helpers.mjs'

async function seedTalent(dir, db, r) {
  const talent = createEntity(db, r, { type: 'talent', data: { name: '回收测试', phone: '13800000099' } })
  db.run(
    'INSERT INTO entity_folders (entity_id, type, rel_dir, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
    talent.id, 'talent', '人才/回收测试', '2026-12-01T00:00:00.000Z', '2026-12-01T00:00:00.000Z',
  )
  const docPath = '人才/回收测试/回收测试.pdf'
  await mkdir(path.join(dir, '人才', '回收测试'), { recursive: true })
  await writeFile(path.join(dir, docPath), 'recycle-file-content')
  const now = '2026-12-01T00:00:00.000Z'
  db.run(
    `INSERT INTO documents (id, rel_path, name, ext, size, mtime, hash, status, error, text_chars, organized, analyzed_at, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, 'ready', NULL, 12, 1, ?, ?, ?)`,
    'doc_recycle', docPath, '回收测试.pdf', 'pdf', 20, 1, 'hash-recycle', now, now, now,
  )
  db.run(
    "INSERT INTO document_links (document_id, scope_type, scope_id, role) VALUES ('doc_recycle', 'entity', ?, 'source')",
    talent.id,
  )
  db.run(
    'INSERT INTO document_locations (id, document_id, rel_path, scope_type, scope_id, kind, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
    'loc_recycle', 'doc_recycle', docPath, 'entity', talent.id, 'primary', 'organize', now,
  )
  db.run(
    "INSERT INTO notes (id, scope_type, scope_id, kind, body, author, created_at, updated_at) VALUES (?, 'entity', ?, 'communication', '回收备注', 'me', ?, ?)",
    'note_recycle', talent.id, now, now,
  )
  return { talent, docPath }
}

test('recycle moves files and restores entity data', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const { talent, docPath } = await seedTalent(dir, db, r)
    const preview = recyclePreview(db, talent.id)
    assert.equal(preview.counts.documents, 1)
    const result = await recycleEntity(db, dir, r, talent.id)
    assert.ok(result.batchId)
    assert.ok(db.get('SELECT deleted_at FROM entities WHERE id = ?', talent.id).deleted_at)
    assert.equal(db.get('SELECT id FROM documents WHERE id = ?', 'doc_recycle'), undefined)
    assert.equal(await stat(path.join(dir, docPath)).catch(() => null), null)
    assert.equal(await readFile(path.join(dir, '回收站', result.batchId, 'files', docPath), 'utf8'), 'recycle-file-content')
    assert.equal(listRecycleBatches(db).length, 1)
    const restored = await restoreRecycleBatch(db, dir, result.batchId)
    assert.equal(restored.ok, true)
    assert.equal(db.get('SELECT deleted_at FROM entities WHERE id = ?', talent.id).deleted_at, null)
    assert.equal(db.get("SELECT COUNT(*) AS n FROM document_links WHERE document_id = 'doc_recycle'").n, 1)
    assert.equal(await readFile(path.join(dir, docPath), 'utf8'), 'recycle-file-content')
    assert.equal(listRecycleBatches(db).length, 0)
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('client cascade requires a choice, then purge removes files', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const client = createEntity(db, r, { type: 'client', data: { name: '回收客户' } })
    const job = createEntity(db, r, { type: 'job', data: { title: '回收职位', client: { id: client.id, label: '回收客户' } } })
    const preview = recyclePreview(db, client.id)
    assert.equal(preview.requiresCascade, true)
    await assert.rejects(() => recycleEntity(db, dir, r, client.id, { cascade: false }))
    const result = await recycleEntity(db, dir, r, client.id, { cascade: true })
    assert.ok(db.get('SELECT deleted_at FROM entities WHERE id = ?', client.id).deleted_at)
    assert.ok(db.get('SELECT deleted_at FROM entities WHERE id = ?', job.id).deleted_at)
    await purgeRecycleBatch(db, dir, r, result.batchId)
    assert.equal(db.get('SELECT id FROM entities WHERE id = ?', client.id), undefined)
    assert.equal(db.get('SELECT id FROM entities WHERE id = ?', job.id), undefined)
    assert.equal(db.get('SELECT id FROM recycle_batches WHERE id = ?', result.batchId), undefined)
  } finally {
    db.close()
    await cleanup(dir)
  }
})
