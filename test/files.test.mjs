import assert from 'node:assert/strict'
import { mkdir, readFile, rename, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import test from 'node:test'

import { createEntity } from '../lib/entities.js'
import { Organizer } from '../lib/organize.js'
import { classifyOutOfInboxDocuments, collectFiles, hashDocuments, pendingDocuments, reconcileMoves, upsertScannedFiles } from '../lib/scan.js'
import { cleanup, freshDb, rules, tempDir } from './helpers.mjs'

test('scan walks the folder, honours excludes and detects changes', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    await mkdir(path.join(dir, '收件箱'), { recursive: true })
    await mkdir(path.join(dir, '人才', '张三'), { recursive: true })
    await mkdir(path.join(dir, '.hiresynapse'), { recursive: true })
    await mkdir(path.join(dir, 'node_modules'), { recursive: true })
    await writeFile(path.join(dir, '收件箱', 'a.txt'), 'hello')
    await writeFile(path.join(dir, '人才', '张三', 'b.md'), '# resume')
    await writeFile(path.join(dir, '.hiresynapse', 'x.txt'), 'skip')
    await writeFile(path.join(dir, 'node_modules', 'y.txt'), 'skip')
    await writeFile(path.join(dir, '.hidden.txt'), 'skip')

    const { files } = await collectFiles(dir, r)
    assert.deepEqual(files.map((file) => file.relPath).sort(), ['人才/张三/b.md', '收件箱/a.txt'])

    const first = upsertScannedFiles(db, files)
    assert.equal(first.added, 2)
    const hashed = await hashDocuments(db, dir)
    assert.equal(hashed.hashed.length, 2)
    assert.equal(hashed.duplicates.length, 0)
    assert.equal(pendingDocuments(db).length, 2)

    await rename(path.join(dir, '收件箱', 'a.txt'), path.join(dir, '收件箱', 'renamed.txt'))
    db.run("UPDATE documents SET updated_at = '2020-01-01T00:00:00.000Z' WHERE rel_path = '收件箱/a.txt'")
    const { files: secondFiles } = await collectFiles(dir, r)
    const second = upsertScannedFiles(db, secondFiles)
    assert.equal(second.added, 1)
    assert.equal(second.missing, 1)
    await hashDocuments(db, dir)
    const moved = reconcileMoves(db)
    assert.equal(moved, 1)
    assert.equal(db.get('SELECT rel_path FROM documents WHERE rel_path = ?', '收件箱/renamed.txt').rel_path, '收件箱/renamed.txt')
    assert.equal(db.get("SELECT COUNT(*) AS n FROM documents WHERE rel_path = '收件箱/a.txt'").n, 0)
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('organizer keeps one physical file and links related records by default', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  r.organize.fileNames = { talent: '{original}', job: '{original}', client: '{original}' }
  try {
    await mkdir(path.join(dir, '收件箱'), { recursive: true })
    await writeFile(path.join(dir, '收件箱', '简历.pdf'), 'resume-bytes')
    const now = new Date().toISOString()
    db.run(
      `INSERT INTO documents (id, rel_path, name, ext, size, mtime, hash, status, error, text_chars, organized, analyzed_at, created_at, updated_at)
       VALUES ('doc_1', '收件箱/简历.pdf', '简历.pdf', 'pdf', 12, 1, 'hash1', 'ready', NULL, 12, 0, NULL, ?, ?)`,
      now,
      now,
    )
    const client = createEntity(db, r, { type: 'client', data: { name: '太乙机器人' } })
    const talent = createEntity(db, r, { type: 'talent', data: { name: '张三' } })
    const job = createEntity(db, r, {
      type: 'job',
      data: { title: '感知算法工程师', client: { entity: 'client', id: client.id, label: client.title } },
    })
    const organizer = new Organizer({ rootAbs: dir, db, rules: r })
    const document = db.get("SELECT * FROM documents WHERE id = 'doc_1'")
    const result = await organizer.organizeDocument({
      document,
      assignments: [{ entity: talent }, { entity: job }],
      primaryId: talent.id,
    })
    assert.equal(result.organized, true)
    assert.equal(await readFile(path.join(dir, '人才/张三/简历.pdf'), 'utf8'), 'resume-bytes')
    await assert.rejects(stat(path.join(dir, '职位/太乙机器人/感知算法工程师/简历.pdf')))
    const doc = db.get("SELECT * FROM documents WHERE id = 'doc_1'")
    assert.equal(doc.rel_path, '人才/张三/简历.pdf')
    assert.equal(doc.organized, 1)
    assert.equal(db.get("SELECT COUNT(*) AS n FROM document_locations WHERE document_id = 'doc_1'").n, 1)
    assert.equal(db.get("SELECT COUNT(*) AS n FROM document_locations WHERE kind = 'distributed'").n, 0)
    assert.equal(db.get("SELECT COUNT(*) AS n FROM document_links WHERE document_id = 'doc_1'").n, 2)

    const undo = await organizer.undoDocument('doc_1')
    assert.equal(undo.ok, true)
    assert.equal(await readFile(path.join(dir, '收件箱/简历.pdf'), 'utf8'), 'resume-bytes')
    await assert.rejects(stat(path.join(dir, '人才/张三/简历.pdf')))
    await assert.rejects(stat(path.join(dir, '职位/太乙机器人/感知算法工程师/简历.pdf')))
    const restored = db.get("SELECT * FROM documents WHERE id = 'doc_1'")
    assert.equal(restored.rel_path, '收件箱/简历.pdf')
    assert.equal(restored.organized, 0)
    assert.equal(db.get("SELECT COUNT(*) AS n FROM document_locations WHERE document_id = 'doc_1'").n, 0)
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('organizer still supports explicit copy distribution', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  r.organize.distribute = 'copy'
  r.organize.fileNames = { talent: '{original}', job: '{original}', client: '{original}' }
  try {
    await mkdir(path.join(dir, '收件箱'), { recursive: true })
    await writeFile(path.join(dir, '收件箱', '简历.pdf'), 'resume-bytes')
    const now = new Date().toISOString()
    db.run(
      `INSERT INTO documents (id, rel_path, name, ext, size, mtime, hash, status, error, text_chars, organized, analyzed_at, created_at, updated_at)
       VALUES ('doc_copy', '收件箱/简历.pdf', '简历.pdf', 'pdf', 12, 1, 'hash-copy', 'ready', NULL, 12, 0, NULL, ?, ?)`,
      now, now,
    )
    const talent = createEntity(db, r, { type: 'talent', data: { name: '张三' } })
    const client = createEntity(db, r, { type: 'client', data: { name: '太乙机器人' } })
    const job = createEntity(db, r, {
      type: 'job',
      data: { title: '感知算法工程师', client: { entity: 'client', id: client.id, label: client.title } },
    })
    const organizer = new Organizer({ rootAbs: dir, db, rules: r })
    const document = db.get("SELECT * FROM documents WHERE id = 'doc_copy'")
    const result = await organizer.organizeDocument({ document, assignments: [{ entity: talent }, { entity: job }], primaryId: talent.id })
    assert.equal(result.organized, true)
    assert.equal(await readFile(path.join(dir, '人才/张三/简历.pdf'), 'utf8'), 'resume-bytes')
    assert.equal(await readFile(path.join(dir, '职位/太乙机器人/感知算法工程师/简历.pdf'), 'utf8'), 'resume-bytes')
    assert.equal(db.get("SELECT COUNT(*) AS n FROM document_locations WHERE document_id = 'doc_copy'").n, 2)
    assert.equal(db.get("SELECT COUNT(*) AS n FROM document_locations WHERE document_id = 'doc_copy' AND kind = 'distributed'").n, 1)
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('organizer keeps files outside the inbox in place', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    await mkdir(path.join(dir, '资料'), { recursive: true })
    await writeFile(path.join(dir, '资料', 'x.pdf'), 'bytes')
    const now = new Date().toISOString()
    db.run(
      `INSERT INTO documents (id, rel_path, name, ext, size, mtime, hash, status, error, text_chars, organized, analyzed_at, created_at, updated_at)
       VALUES ('doc_2', '资料/x.pdf', 'x.pdf', 'pdf', 5, 1, 'hash2', 'ready', NULL, 5, 0, NULL, ?, ?)`,
      now,
      now,
    )
    const talent = createEntity(db, r, { type: 'talent', data: { name: '李四' } })
    const organizer = new Organizer({ rootAbs: dir, db, rules: r })
    const document = db.get("SELECT * FROM documents WHERE id = 'doc_2'")
    const result = await organizer.organizeDocument({ document, assignments: [{ entity: talent }], primaryId: talent.id })
    assert.equal(result.organized, false)
    assert.equal(await readFile(path.join(dir, '资料/x.pdf'), 'utf8'), 'bytes')
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('organizer uniquifies duplicate names', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  r.organize.fileNames = { talent: '{original}', job: '{original}', client: '{original}' }
  try {
    await mkdir(path.join(dir, '收件箱'), { recursive: true })
    await mkdir(path.join(dir, '人才', '王五'), { recursive: true })
    await writeFile(path.join(dir, '收件箱', '简历.pdf'), 'second')
    await writeFile(path.join(dir, '人才/王五/简历.pdf'), 'first')
    const now = new Date().toISOString()
    db.run(
      `INSERT INTO documents (id, rel_path, name, ext, size, mtime, hash, status, error, text_chars, organized, analyzed_at, created_at, updated_at)
       VALUES ('doc_3', '收件箱/简历.pdf', '简历.pdf', 'pdf', 6, 1, 'hash3', 'ready', NULL, 6, 0, NULL, ?, ?)`,
      now,
      now,
    )
    const talent = createEntity(db, r, { type: 'talent', data: { name: '王五' } })
    const organizer = new Organizer({ rootAbs: dir, db, rules: r })
    const result = await organizer.organizeDocument({
      document: db.get("SELECT * FROM documents WHERE id = 'doc_3'"),
      assignments: [{ entity: talent }],
      primaryId: talent.id,
    })
    assert.equal(result.organized, true)
    assert.equal(await readFile(path.join(dir, '人才/王五/简历 (2).pdf'), 'utf8'), 'second')
  } finally {
    db.close()
    await cleanup(dir)
  }
})


test('organizer renames resume files using the configured template', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    await mkdir(path.join(dir, '收件箱'), { recursive: true })
    await writeFile(path.join(dir, '收件箱', '简历.pdf'), 'resume-bytes')
    const now = new Date().toISOString()
    db.run(
      `INSERT INTO documents (id, rel_path, name, ext, size, mtime, hash, status, error, text_chars, organized, analyzed_at, created_at, updated_at)
       VALUES ('doc_4', '收件箱/简历.pdf', '简历.pdf', 'pdf', 12, 1, 'hash4', 'ready', NULL, 12, 0, NULL, ?, ?)`,
      now,
      now,
    )
    const domain = r.taxonomy.domains[0]
    const tag = domain.children[0]
    const talent = createEntity(db, r, {
      type: 'talent',
      data: {
        name: '张三',
        current_company: { dict: 'companies', id: '', label: '太乙机器人' },
        domain: domain.id,
        tags: [{ id: tag.id, label: tag.label }],
      },
    })
    const organizer = new Organizer({ rootAbs: dir, db, rules: r })
    const result = await organizer.organizeDocument({
      document: db.get("SELECT * FROM documents WHERE id = 'doc_4'"),
      assignments: [{ entity: talent }],
      primaryId: talent.id,
    })
    assert.equal(result.organized, true)
    const doc = db.get("SELECT * FROM documents WHERE id = 'doc_4'")
    assert.ok(doc.name.includes('张三'))
    assert.ok(doc.name.includes('太乙机器人'))
    assert.ok(doc.name.endsWith('.pdf'))
    assert.equal(await readFile(path.join(dir, doc.rel_path), 'utf8'), 'resume-bytes')
  } finally {
    db.close()
    await cleanup(dir)
  }
})


test('files manually placed in an entity folder are linked without parsing', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const talent = createEntity(db, r, { type: 'talent', data: { name: '附件测试', phone: '13800000001' } })
    db.run(
      'INSERT INTO entity_folders (entity_id, type, rel_dir, created_at, updated_at) VALUES (?, ?, ?, ?, ?)',
      talent.id,
      'talent',
      '人才/附件测试',
      '2026-12-01T00:00:00.000Z',
      '2026-12-01T00:00:00.000Z',
    )
    const now = '2026-12-01T00:00:00.000Z'
    db.run(
      "INSERT INTO documents (id, rel_path, name, ext, size, mtime, hash, status, error, text_chars, organized, analyzed_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, 'new', NULL, NULL, 0, NULL, ?, ?)",
      'doc_inbox',
      '收件箱/简历.pdf',
      '简历.pdf',
      'pdf',
      10,
      1,
      'hash-inbox',
      now,
      now,
    )
    db.run(
      "INSERT INTO documents (id, rel_path, name, ext, size, mtime, hash, status, error, text_chars, organized, analyzed_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, 'new', NULL, NULL, 0, NULL, ?, ?)",
      'doc_manual',
      '人才/附件测试/新简历.pdf',
      '新简历.pdf',
      'pdf',
      10,
      1,
      'hash-manual',
      now,
      now,
    )
    const result = classifyOutOfInboxDocuments(db)
    assert.equal(result.attached, 1)
    assert.equal(result.ignored, 0)
    assert.equal(db.get("SELECT status FROM documents WHERE id = 'doc_manual'").status, 'unparsed')
    assert.equal(db.get("SELECT COUNT(*) AS n FROM document_links WHERE document_id = 'doc_manual'").n, 1)
    assert.equal(pendingDocuments(db, 10).some((row) => row.id === 'doc_manual'), false)
    assert.equal(db.get("SELECT status FROM documents WHERE id = 'doc_inbox'").status, 'new')
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('skipped duplicate history does not block a fresh import', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  try {
    const { createHash } = await import('node:crypto')
    const { writeFile, mkdir } = await import('node:fs/promises')
    const body = 'fresh-import-same-content'
    const hash = createHash('sha256').update(body).digest('hex')
    await mkdir(path.join(dir, '收件箱'), { recursive: true })
    await writeFile(path.join(dir, '收件箱', '再次导入.pdf'), body)
    const now = '2026-12-01T00:00:00.000Z'
    db.run(
      "INSERT INTO documents (id, rel_path, name, ext, size, mtime, hash, status, error, text_chars, organized, analyzed_at, created_at, updated_at) VALUES ('old_skipped', '重复文件/旧文件.pdf', '旧文件.pdf', 'pdf', 1, 1, ?, 'skipped', NULL, NULL, 0, NULL, ?, ?)",
      hash, now, now,
    )
    db.run(
      "INSERT INTO documents (id, rel_path, name, ext, size, mtime, hash, status, error, text_chars, organized, analyzed_at, created_at, updated_at) VALUES ('new_import', '收件箱/再次导入.pdf', '再次导入.pdf', 'pdf', ?, 1, NULL, 'new', NULL, NULL, 0, NULL, ?, ?)",
      Buffer.byteLength(body), now, now,
    )
    const result = await hashDocuments(db, dir)
    assert.equal(result.duplicates.length, 0)
    assert.equal(db.get("SELECT status FROM documents WHERE id = 'new_import'").status, 'pending')
  } finally {
    db.close()
    await cleanup(dir)
  }
})
