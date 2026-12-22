/**
 * Company wiki: persistent, human/AI co-maintained sections with a simple
 * revision trail. A section is Markdown so the UI can render it as a wiki.
 */

import { newId, nowIso } from './util.js'

export const COMPANY_WIKI_SECTIONS = [
  { slug: 'business', title: '核心业务和商业模式', sort: 10 },
  { slug: 'timeline', title: '发展演进与融资时间线', sort: 20 },
  { slug: 'compensation', title: '职级和薪酬体系', sort: 30 },
  { slug: 'locations', title: '工作地址', sort: 40 },
]

function syncSections(db, entityId, configuredSections = COMPANY_WIKI_SECTIONS) {
  const now = nowIso()
  configuredSections.forEach((section, index) => {
    const sort = Number.isFinite(Number(section.sort)) ? Number(section.sort) : (index + 1) * 10
    db.run(
      `INSERT INTO company_wiki (id, entity_id, slug, title, content, sort_order, origin, source, created_at, updated_at)
       VALUES (?, ?, ?, ?, '', ?, 'system', NULL, ?, ?)
       ON CONFLICT(entity_id, slug) DO UPDATE SET
         title = excluded.title,
         sort_order = excluded.sort_order,
         updated_at = excluded.updated_at
       WHERE company_wiki.title IS NOT excluded.title OR company_wiki.sort_order IS NOT excluded.sort_order`,
      newId('wiki'),
      entityId,
      section.slug,
      section.title,
      sort,
      now,
      now,
    )
  })
}

export function ensureCompanyWiki(db, entityId, configuredSections = COMPANY_WIKI_SECTIONS) {
  const entity = db.get("SELECT id FROM entities WHERE id = ? AND type = 'client'", entityId)
  if (!entity) throw new Error('公司不存在')
  syncSections(db, entityId, configuredSections)
  return listCompanyWiki(db, entityId, configuredSections, { skipSync: true })
}

export function listCompanyWiki(db, entityId, configuredSections = COMPANY_WIKI_SECTIONS, { skipSync = false } = {}) {
  if (!skipSync) syncSections(db, entityId, configuredSections)
  const sections = db.all(
    'SELECT * FROM company_wiki WHERE entity_id = ? AND hidden = 0 ORDER BY sort_order ASC, created_at ASC',
    entityId,
  )
  const revisions = db.all(
    'SELECT id, section_id, title, before_content, after_content, origin, source, created_at FROM company_wiki_revisions WHERE entity_id = ? ORDER BY created_at DESC LIMIT 50',
    entityId,
  )
  return { sections, revisions }
}

function revision(db, section, before, after, origin, source) {
  db.run(
    `INSERT INTO company_wiki_revisions
     (id, entity_id, section_id, title, before_content, after_content, origin, source, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    newId('rev'),
    section.entity_id,
    section.id,
    section.title,
    before,
    after,
    origin || 'user',
    source || '',
    nowIso(),
  )
}

export function saveCompanyWikiSection(db, entityId, { id, title, content, origin = 'user', source = '' } = {}) {
  const section = id
    ? db.get('SELECT * FROM company_wiki WHERE id = ? AND entity_id = ?', id, entityId)
    : null
  if (id && !section) throw new Error('档案章节不存在')
  const now = nowIso()
  if (section) {
    const nextTitle = String(title || section.title).trim() || section.title
    const nextContent = String(content ?? section.content)
    revision(db, section, section.content, nextContent, origin, source)
    db.run(
      'UPDATE company_wiki SET title = ?, content = ?, origin = ?, source = ?, hidden = ?, updated_at = ? WHERE id = ?',
      nextTitle,
      nextContent,
      origin,
      source,
      origin === 'user' ? 0 : section.hidden,
      now,
      section.id,
    )
    return db.get('SELECT * FROM company_wiki WHERE id = ?', section.id)
  }
  const slug = `custom-${Date.now()}`
  const row = {
    id: newId('wiki'),
    entity_id: entityId,
    slug,
    title: String(title || '新增章节').trim() || '新增章节',
    content: String(content || ''),
    sort_order: 500 + Date.now() % 1000,
    origin,
    source,
    created_at: now,
    updated_at: now,
  }
  db.run(
    `INSERT INTO company_wiki (id, entity_id, slug, title, content, sort_order, origin, source, hidden, created_at, updated_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)`,
    row.id, entityId, slug, row.title, row.content, row.sort_order, row.origin, row.source, row.created_at, row.updated_at,
  )
  db.run(
    `INSERT INTO company_wiki_revisions
     (id, entity_id, section_id, title, before_content, after_content, origin, source, created_at)
     VALUES (?, ?, ?, ?, '', ?, ?, ?, ?)`,
    newId('rev'), entityId, row.id, row.title, row.content, origin, source, now,
  )
  return row
}

export function appendCompanyWikiSection(db, entityId, { title, content, origin = 'ai', source = '' } = {}) {
  return saveCompanyWikiSection(db, entityId, { title, content, origin, source })
}

export function deleteCompanyWikiSection(db, entityId, id) {
  const section = db.get('SELECT * FROM company_wiki WHERE id = ? AND entity_id = ?', id, entityId)
  if (!section) return { ok: true }
  revision(db, section, section.content, '', 'user', '删除章节')
  db.run('UPDATE company_wiki SET hidden = 1, updated_at = ? WHERE id = ?', nowIso(), id)
  return { ok: true }
}

export function applyCompanyWikiUpdates(db, entityId, updates, { origin = 'ai', source = '' } = {}) {
  const applied = []
  for (const update of Array.isArray(updates) ? updates : []) {
    const title = String(update.title || update.slug || '').trim()
    if (!title) continue
    const existing = db.get('SELECT * FROM company_wiki WHERE entity_id = ? AND (title = ? OR slug = ?) LIMIT 1', entityId, title, update.slug || '')
    const result = existing
      ? saveCompanyWikiSection(db, entityId, { id: existing.id, title, content: update.content || '', origin, source })
      : saveCompanyWikiSection(db, entityId, { title, content: update.content || '', origin, source })
    applied.push(result)
  }
  return applied
}


export function restoreCompanyWikiRevision(db, entityId, revisionId) {
  const revision = db.get('SELECT * FROM company_wiki_revisions WHERE id = ? AND entity_id = ?', revisionId, entityId)
  if (!revision) throw new Error('历史版本不存在')
  return saveCompanyWikiSection(db, entityId, {
    id: revision.section_id,
    title: revision.title,
    content: revision.after_content || '',
    origin: 'user',
    source: '恢复历史版本',
  })
}
