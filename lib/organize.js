/**
 * File distribution: after analysis, the original document is moved into the
 * primary record's folder and copied into the other related folders. Every
 * placement is recorded as a document location, and every move/copy is logged
 * so it can be undone.
 */

import { execFile } from 'node:child_process'
import { copyFile, mkdir, readdir, rename, rmdir, stat, unlink } from 'node:fs/promises'
import path from 'node:path'

import { touchRecord } from './activity.js'
import { getEntity, valueLabel } from './entities.js'
import {
  ensureRealPathInside,
  isSubPath,
  newId,
  normalizeRel,
  nowIso,
  sanitizeSegment,
  sha256File,
  uniqueName,
} from './util.js'

async function pruneEmptyParents(rootAbs, startAbs) {
  let current = path.resolve(startAbs)
  const root = path.resolve(rootAbs)
  while (current.startsWith(root + path.sep)) {
    const rel = path.relative(root, current)
    if (!rel || !rel.includes(path.sep)) break
    try {
      if ((await readdir(current)).length > 0) break
      await rmdir(current)
    } catch { break }
    current = path.dirname(current)
  }
}

function uniqueFileName(name, taken) {
  const value = String(name || 'file')
  const index = value.lastIndexOf('.')
  const stem = index > 0 ? value.slice(0, index) : value
  const ext = index > 0 ? value.slice(index) : ''
  let candidate = value
  let counter = 2
  while (taken.has(candidate.toLowerCase())) {
    candidate = `${stem} (${counter})${ext}`
    counter += 1
  }
  return candidate
}

function templateSegments(template, values) {  const raw = String(template || '{title}')
  const parts = raw.split('/').map((segment) => segment.trim()).filter(Boolean)
  const result = []
  for (const part of parts) {
    let rendered = part
    for (const token of ['title', 'client', 'name', 'company', 'domain', 'tags', 'city', 'school', 'current_title', 'shortId']) {
      rendered = rendered.replace(new RegExp(`\\{${token}\\}`, 'g'), values[token] || '')
    }
    rendered = rendered
      .replace(/^[\s\-_]+|[\s\-_]+$/g, '')
      .replace(/[\s\-_]{2,}/g, '-')
    if (rendered) result.push(sanitizeSegment(rendered, values.maxFolderName || 60))
  }
  return result
}

export class Organizer {
  constructor({ rootAbs, db, rules, logger = null }) {
    this.rootAbs = rootAbs
    this.db = db
    this.rules = rules
    this.logger = logger
  }

  config() {
    return this.rules.organize || {}
  }

  isEligible(document) {
    if (!this.config().enabled) return false
    const rel = normalizeRel(document.rel_path)
    const inbox = normalizeRel(this.config().inbox || '收件箱')
    if (inbox && (rel === inbox || rel.startsWith(`${inbox}/`))) return true
    if (this.config().watchSourceRoot && !rel.includes('/')) return true
    return false
  }

  rootFor(type) {
    const roots = this.config().roots || {}
    return sanitizeSegment(roots[type] || (type === 'talent' ? '人才' : type === 'job' ? '职位' : type === 'client' ? '客户' : '文档'), 40)
  }

  clientLabelOf(job) {
    const ref = job && job.data ? job.data.client : null
    if (!ref) return ''
    if (ref.label) return ref.label
    if (ref.id) {
      const client = getEntity(this.db, ref.id)
      return client ? client.title : ''
    }
    return ''
  }

  folderValues(entity) {
    const data = entity.data || {}
    const domains = Array.isArray(this.rules.taxonomy && this.rules.taxonomy.domains) ? this.rules.taxonomy.domains : []
    const domain = domains.find((entry) => entry.id === data.domain)
    const nodeMap = new Map()
    for (const entry of domains) {
      for (const node of Array.isArray(entry.children) ? entry.children : []) nodeMap.set(node.id, node)
    }
    const tags = (Array.isArray(data.tags) ? data.tags : [])
      .map((item) => (typeof item === 'string' ? nodeMap.get(item)?.label || item : item?.label || nodeMap.get(item?.id)?.label || item?.id || ''))
      .filter(Boolean)
      .join('、')
    const shortId = String(entity.id || '').split('_').filter(Boolean).pop() || ''
    return {
      title: entity.title || '',
      name: valueLabel(data.name) || valueLabel(data.title) || entity.title || '',
      company: entity.type === 'job' ? this.clientLabelOf(entity) : valueLabel(data.current_company),
      client: entity.type === 'job' ? this.clientLabelOf(entity) : '',
      domain: domain ? domain.label || domain.id : '',
      tags,
      city: valueLabel(data.city) || valueLabel(data.location),
      school: valueLabel(data.top_school),
      current_title: valueLabel(data.current_title) || (entity.type === 'job' ? valueLabel(data.title) : ''),
      shortId: shortId.slice(-6),
    }
  }

  folderFor(entity) {
    const existing = this.db.get('SELECT rel_dir FROM entity_folders WHERE entity_id = ?', entity.id)
    if (existing && existing.rel_dir) return existing.rel_dir
    const type = entity.type
    const template = (this.config().templates || {})[type] || '{title}'
    const values = this.folderValues(entity)
    const segments = templateSegments(template, {
      ...values,
      maxFolderName: this.config().maxFolderName || 60,
    })
    let candidate = normalizeRel([this.rootFor(type), ...segments].join('/'))
    if (!candidate) candidate = this.rootFor(type)
    const taken = new Set(
      this.db
        .all(
          `SELECT ef.rel_dir FROM entity_folders ef
           JOIN entities e ON e.id = ef.entity_id AND e.deleted_at IS NULL
           WHERE ef.entity_id <> ?`,
          entity.id,
        )
        .map((row) => row.rel_dir.toLowerCase()),
    )
    if (taken.has(candidate.toLowerCase())) {
      const suffix = values.shortId ? `-${values.shortId}` : ''
      const withId = `${candidate}${suffix}`
      candidate = taken.has(withId.toLowerCase()) ? uniqueName(withId, taken) : withId
    }
    const now = nowIso()
    this.db.run(
      `INSERT INTO entity_folders (entity_id, type, rel_dir, created_at, updated_at) VALUES (?, ?, ?, ?, ?)
       ON CONFLICT(entity_id) DO UPDATE SET rel_dir = excluded.rel_dir, updated_at = excluded.updated_at`,
      entity.id,
      type,
      candidate,
      now,
      now,
    )
    return candidate
  }

  fileNameFor(document, entity) {
    const config = this.config()
    const templates = config.fileNames || {}
    const defaultTemplate = entity.type === 'talent' ? '{name}-{company}-{domain}-{tags}' : '{original}'
    const template = String(templates[entity.type] || defaultTemplate).trim() || defaultTemplate
    const original = String(document.name || '').trim()
    const originalExt = path.extname(original)
    const originalStem = path.basename(original, originalExt) || 'file'
    const data = entity.data || {}
    const taxonomy = this.rules.taxonomy || {}
    const domains = Array.isArray(taxonomy.domains) ? taxonomy.domains : []
    const domain = domains.find((entry) => entry.id === data.domain)
    const nodeMap = new Map()
    for (const entry of domains) {
      for (const node of Array.isArray(entry.children) ? entry.children : []) nodeMap.set(node.id, node)
    }
    const tags = (Array.isArray(data.tags) ? data.tags : [])
      .map((item) => (typeof item === 'string' ? nodeMap.get(item)?.label || item : item?.label || nodeMap.get(item?.id)?.label || item?.id || ''))
      .filter(Boolean)
      .join('、')
    const values = {
      original: originalStem,
      title: entity.title || '',
      name: valueLabel(data.name) || entity.title || '',
      company: valueLabel(data.current_company),
      domain: domain ? domain.label || domain.id : '',
      tags,
    }
    let rendered = template
      .replace(/\{original\}/g, values.original)
      .replace(/\{name\}/g, values.name)
      .replace(/\{title\}/g, values.title)
      .replace(/\{company\}/g, values.company)
      .replace(/\{domain\}/g, values.domain)
      .replace(/\{tags\}/g, values.tags)
    let stem = rendered.replace(/-{2,}/g, '-').replace(/^[\s\-_.]+|[\s\-_.]+$/g, '').trim()
    if (!stem) stem = originalStem
    stem = sanitizeSegment(stem, Number(config.maxFileName) || 120)
    return `${stem}${originalExt}`
  }

  async uniqueTargetPath(relDir, name) {
    const absDir = path.join(this.rootAbs, relDir)
    await ensureRealPathInside(this.rootAbs, absDir)
    await mkdir(absDir, { recursive: true })
    await ensureRealPathInside(this.rootAbs, absDir)
    let names = []
    try {
      names = await readdir(absDir)
    } catch {}
    const taken = new Set(names.map((entry) => entry.toLowerCase()))
    const candidate = uniqueFileName(name, taken)
    const relPath = normalizeRel(`${relDir}/${candidate}`)
    const dbConflict = this.db.get('SELECT id FROM documents WHERE rel_path = ?', relPath)
    if (dbConflict) {
      taken.add(candidate.toLowerCase())
      return this.uniqueTargetPath(relDir, uniqueFileName(name, taken))
    }
    return { relPath, absPath: path.join(this.rootAbs, relPath) }
  }

  async moveFile(fromAbs, toAbs) {
    if (fromAbs === toAbs) return 'noop'
    await ensureRealPathInside(this.rootAbs, fromAbs)
    await ensureRealPathInside(this.rootAbs, toAbs)
    try {
      await rename(fromAbs, toAbs)
      return 'move'
    } catch (error) {
      if (error && error.code === 'EXDEV') {
        await copyFile(fromAbs, toAbs)
        await unlink(fromAbs)
        return 'move'
      }
      throw error
    }
  }

  recordOp(documentId, op, fromPath, toPath, ok = true, error = null, actor = 'organize') {
    this.db.run(
      'INSERT INTO file_operations (id, document_id, op, from_path, to_path, at, actor, ok, error) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)',
      newId('op'),
      documentId,
      op,
      fromPath || null,
      toPath || null,
      nowIso(),
      actor,
      ok ? 1 : 0,
      error,
    )
  }

  async organizeDocument({ document, assignments, primaryId, actor = 'organize', force = false }) {
    const config = this.config()
    if (!config.enabled) return { organized: false, reason: '已关闭自动归档' }
    if (!force && !this.isEligible(document)) return { organized: false, reason: '文件不在投递口，保留原位' }
    const usable = (assignments || []).filter(
      (item) => item && item.entity && ['talent', 'job', 'client'].includes(item.entity.type),
    )
    if (usable.length === 0) return { organized: false, reason: '没有可归档的实体' }
    if (!isSubPath(this.rootAbs, path.join(this.rootAbs, document.rel_path))) {
      return { organized: false, reason: '源文件路径不安全' }
    }

    const seen = new Set()
    const uniqueAssignments = []
    for (const item of usable) {
      if (seen.has(item.entity.id)) continue
      seen.add(item.entity.id)
      uniqueAssignments.push(item)
    }
    const primary = uniqueAssignments.find((item) => item.entity.id === primaryId) || uniqueAssignments[0]
    const ordered = [primary, ...uniqueAssignments.filter((item) => item !== primary)]

    const sourceAbs = path.join(this.rootAbs, document.rel_path)
    try { await ensureRealPathInside(this.rootAbs, sourceAbs) } catch { return { organized: false, reason: '源文件路径不安全' } }
    let sourceRel = normalizeRel(document.rel_path)
    const locations = []
    const links = []
    const errors = []
    let moved = false

    for (let index = 0; index < ordered.length; index += 1) {
      const item = ordered[index]
      const folder = this.folderFor(item.entity)
      const target = await this.uniqueTargetPath(folder, this.fileNameFor(document, item.entity))
      const isPrimary = index === 0
      const shouldCopy = !isPrimary && config.distribute === 'copy'
      if (isPrimary) {
        try {
          await mkdir(path.dirname(target.absPath), { recursive: true })
          const op = await this.moveFile(path.join(this.rootAbs, sourceRel), target.absPath)
          this.recordOp(document.id, op === 'noop' ? 'refer' : 'move', sourceRel, target.relPath, true, null, actor)
          sourceRel = target.relPath
          moved = op !== 'noop'
        } catch (error) {
          this.recordOp(document.id, 'move', document.rel_path, target.relPath, false, String(error.message || error), actor)
          errors.push({ entityId: item.entity.id, error: String(error.message || error) })
          continue
        }
      } else if (shouldCopy) {
        try {
          const sourceStat = await stat(path.join(this.rootAbs, sourceRel)).catch(() => null)
          let skip = false
          const existing = await stat(target.absPath).catch(() => null)
          if (sourceStat && existing && existing.size === sourceStat.size) {
            const [a, b] = await Promise.all([
              sha256File(path.join(this.rootAbs, sourceRel)).catch(() => null),
              sha256File(target.absPath).catch(() => null),
            ])
            if (a && a === b) skip = true
          }
          if (!skip) {
            await copyFile(path.join(this.rootAbs, sourceRel), target.absPath)
            this.recordOp(document.id, 'copy', sourceRel, target.relPath, true, null, actor)
          } else {
            this.recordOp(document.id, 'refer', sourceRel, target.relPath, true, null, actor)
          }
        } catch (error) {
          this.recordOp(document.id, 'copy', sourceRel, target.relPath, false, String(error.message || error), actor)
          errors.push({ entityId: item.entity.id, error: String(error.message || error) })
          continue
        }
      } else {
        // link-only distribution: keep one physical file and record a logical association.
        this.recordOp(document.id, 'link', sourceRel, null, true, null, actor)
        links.push({ entityId: item.entity.id, role: 'linked' })
        continue
      }
      locations.push({ relPath: target.relPath, entityId: item.entity.id, type: item.entity.type, kind: isPrimary ? 'primary' : 'distributed' })
      links.push({ entityId: item.entity.id, role: isPrimary ? 'primary' : 'distributed' })
    }

    if (locations.length === 0) {
      return { organized: false, reason: errors[0] ? `归档失败：${errors[0].error}` : '没有写入任何位置', errors }
    }

    const now = nowIso()
    const primaryLocation = locations.find((location) => location.kind === 'primary')
    this.db.transaction(() => {
      for (const location of locations) {
        this.db.run(
          'INSERT OR REPLACE INTO document_locations (id, document_id, rel_path, scope_type, scope_id, kind, created_by, created_at) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
          newId('loc'),
          document.id,
          location.relPath,
          'entity',
          location.entityId,
          location.kind,
          'organize',
          now,
        )
      }
      for (const link of links) {
        this.db.run(
          'INSERT OR REPLACE INTO document_links (document_id, scope_type, scope_id, role) VALUES (?, ?, ?, ?)',
          document.id,
          'entity',
          link.entityId,
          link.role,
        )
        this.db.run(
          'INSERT INTO history (at, action, target, detail) VALUES (?, ?, ?, ?)',
          now,
          'document.organize',
          document.id,
          JSON.stringify({ entityId: link.entityId }),
        )
      }
      const primaryPath = primaryLocation ? primaryLocation.relPath : document.rel_path
      this.db.run(
        'UPDATE documents SET rel_path = ?, name = ?, organized = 1, updated_at = ? WHERE id = ?',
        primaryPath,
        path.basename(primaryPath),
        now,
        document.id,
      )
    })
    for (const entityId of new Set([...locations.map((location) => location.entityId), ...links.map((link) => link.entityId)])) {
      touchRecord(this.db, 'entity', entityId, now)
    }

    return {
      organized: true,
      moved,
      primary: primaryLocation || null,
      locations,
      errors,
    }
  }

  /**
   * One physical file + logical links is the new default. Older workspaces may
   * still contain distributed copies. Identical copies are removed and turned
   * into logical links; manually changed copies are kept as independent docs.
   */
  async consolidateDistributedCopies() {
    const documents = this.db.all(
      `SELECT DISTINCT d.* FROM documents d
       JOIN document_locations l ON l.document_id = d.id
       WHERE l.kind = 'distributed'`,
    )
    let removed = 0
    let separated = 0
    let failed = 0
    for (const document of documents) {
      const primaryLocation = this.db.get(
        "SELECT * FROM document_locations WHERE document_id = ? AND kind = 'primary' ORDER BY created_at ASC LIMIT 1",
        document.id,
      )
      const primaryAbs = path.join(this.rootAbs, primaryLocation ? primaryLocation.rel_path : document.rel_path)
      const primaryInfo = await stat(primaryAbs).catch(() => null)
      if (!primaryInfo || !primaryInfo.isFile()) { failed += 1; continue }
      const primaryHash = await sha256File(primaryAbs).catch(() => null)
      if (!primaryHash) { failed += 1; continue }
      const distributed = this.db.all(
        "SELECT * FROM document_locations WHERE document_id = ? AND kind = 'distributed' ORDER BY created_at ASC",
        document.id,
      )
      for (const location of distributed) {
        const abs = path.join(this.rootAbs, location.rel_path)
        const info = await stat(abs).catch(() => null)
        if (!info || !info.isFile()) {
          this.db.run('DELETE FROM document_locations WHERE id = ?', location.id)
          this.db.run("UPDATE document_links SET role = 'linked' WHERE document_id = ? AND scope_type = 'entity' AND scope_id = ? AND role = 'distributed'", document.id, location.scope_id)
          removed += 1
          continue
        }
        const hash = await sha256File(abs).catch(() => null)
        if (hash && hash === primaryHash) {
          try {
            await unlink(abs)
          } catch {
            failed += 1
            continue
          }
          this.db.run('DELETE FROM document_locations WHERE id = ?', location.id)
          this.db.run("UPDATE document_links SET role = 'linked' WHERE document_id = ? AND scope_type = 'entity' AND scope_id = ? AND role = 'distributed'", document.id, location.scope_id)
          this.recordOp(document.id, 'dedupe', location.rel_path, null, true, null, 'link-migration')
          await pruneEmptyParents(this.rootAbs, path.dirname(abs)).catch(() => {})
          removed += 1
          continue
        }
        // A manually edited copy is different content. Never delete it: keep
        // it as a separate source document and drop only the obsolete copy link.
        const ext = path.extname(location.rel_path).slice(1).toLowerCase()
        let separateId = this.db.get('SELECT id FROM documents WHERE rel_path = ?', location.rel_path)?.id || null
        const now = nowIso()
        if (!separateId) {
          separateId = newId('doc')
          this.db.run(
            "INSERT INTO documents (id, rel_path, name, ext, size, mtime, hash, status, error, text_chars, organized, analyzed_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, ?, 'pending', NULL, NULL, 1, NULL, ?, ?)",
            separateId, location.rel_path, path.basename(location.rel_path), ext, info.size, info.mtimeMs, hash, now, now,
          )
        }
        this.db.run('DELETE FROM document_locations WHERE id = ?', location.id)
        this.db.run("DELETE FROM document_links WHERE document_id = ? AND scope_type = 'entity' AND scope_id = ?", document.id, location.scope_id)
        this.db.run("INSERT OR IGNORE INTO document_links (document_id, scope_type, scope_id, role) VALUES (?, 'entity', ?, 'source')", separateId, location.scope_id)
        this.db.run(
          "INSERT OR IGNORE INTO document_locations (id, document_id, rel_path, scope_type, scope_id, kind, created_by, created_at) VALUES (?, ?, ?, 'entity', ?, 'primary', 'link-migration', ?)",
          newId('loc'), separateId, location.rel_path, location.scope_id, now,
        )
        this.recordOp(separateId, 'dedupe', location.rel_path, null, true, null, 'link-migration')
        separated += 1
      }
    }
    return { removed, separated, failed }
  }

  async undoDocument(documentId) {
    const document = this.db.get('SELECT * FROM documents WHERE id = ?', documentId)
    if (!document) throw new Error('文件不存在')
    const operations = this.db.all(
      "SELECT * FROM file_operations WHERE document_id = ? AND op IN ('move','copy') AND ok = 1 ORDER BY at ASC, id ASC",
      documentId,
    )
    const locations = this.db.all('SELECT * FROM document_locations WHERE document_id = ?', documentId)
    const errors = []
    const rootAbs = this.rootAbs
    let restoredRel = document.rel_path
    for (const location of locations) {
      if (location.kind === 'distributed') {
        const abs = path.join(rootAbs, location.rel_path)
        try {
          await unlink(abs)
          this.recordOp(documentId, 'undo', location.rel_path, null, true, null, 'undo')
        } catch (error) {
          if (error && error.code !== 'ENOENT') errors.push(String(error.message || error))
        }
      }
    }
    const primaryLocation = locations.find((location) => location.kind === 'primary')
    const moveOp = operations.find((operation) => operation.op === 'move' && operation.to_path === (primaryLocation && primaryLocation.rel_path))
    if (primaryLocation && moveOp && moveOp.from_path) {
      const fromAbs = path.join(rootAbs, moveOp.from_path)
      const occupied = await stat(fromAbs).catch(() => null)
      if (occupied) {
        errors.push(`原位置已有文件，未覆盖：${moveOp.from_path}`)
      } else {
        try {
          await mkdir(path.dirname(fromAbs), { recursive: true })
          await this.moveFile(path.join(rootAbs, primaryLocation.rel_path), fromAbs)
          restoredRel = moveOp.from_path
          this.recordOp(documentId, 'undo', primaryLocation.rel_path, restoredRel, true, null, 'undo')
        } catch (error) {
          errors.push(String(error.message || error))
        }
      }
    }
    const now = nowIso()
    this.db.transaction(() => {
      this.db.run('DELETE FROM document_locations WHERE document_id = ?', documentId)
      this.db.run(
        'UPDATE documents SET rel_path = ?, name = ?, organized = 0, updated_at = ? WHERE id = ?',
        restoredRel,
        path.basename(restoredRel),
        now,
        documentId,
      )
    })
    for (const location of locations) {
      if (location.scope_type === 'entity') touchRecord(this.db, 'entity', location.scope_id, now)
    }
    return { ok: errors.length === 0, restoredRel, errors }
  }
}

export function revealInFileManager(absPath) {
  return new Promise((resolve, reject) => {
    const platform = process.platform
    const command = platform === 'darwin' ? 'open' : platform === 'win32' ? 'explorer' : 'xdg-open'
    const args = platform === 'darwin' ? ['-R', absPath] : platform === 'win32' ? ['/select,', absPath] : [path.dirname(absPath)]
    execFile(command, args, { timeout: 10000 }, (error) => {
      if (error) reject(error)
      else resolve(true)
    })
  })
}

export function openWithSystem(absPath) {
  return new Promise((resolve, reject) => {
    const platform = process.platform
    const command = platform === 'darwin' ? 'open' : platform === 'win32' ? 'explorer' : 'xdg-open'
    execFile(command, [absPath], { timeout: 10000 }, (error) => {
      if (error) reject(error)
      else resolve(true)
    })
  })
}
