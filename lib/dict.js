/**
 * Dictionary normalisation: turning free text extracted by the model
 * ("深圳市", "博士研究生", "BYD") into canonical dictionary entries.
 */

import { DICTIONARY_ALIASES } from './dictionary-seeds.js'
import { newId, nowIso } from './util.js'

const DEGREE_SYNONYMS = new Map([
  ['博士研究生', '博士'],
  ['博士研究生学历', '博士'],
  ['博士学位', '博士'],
  ['博士', '博士'],
  ['博士在读', '博士'],
  ['博士毕业', '博士'],
  ['phd', '博士'],
  ['ph.d.', '博士'],
  ['doctor', '博士'],
  ['doctorate', '博士'],
  ['硕士研究生', '硕士'],
  ['硕士研究生学历', '硕士'],
  ['硕士学位', '硕士'],
  ['硕士', '硕士'],
  ['硕士在读', '硕士'],
  ['硕士毕业', '硕士'],
  ['研究生', '硕士'],
  ['mba', '硕士'],
  ['emba', '硕士'],
  ['master', '硕士'],
  ['本科', '本科'],
  ['学士', '本科'],
  ['本科学历', '本科'],
  ['本科在读', '本科'],
  ['本科毕业', '本科'],
  ['大学本科', '本科'],
  ['bachelor', '本科'],
  ['undergraduate', '本科'],
  ['博士后', '博后'],
  ['博后', '博后'],
  ['博后在读', '博后'],
  ['博后研究', '博后'],
  ['postdoc', '博后'],
  ['postdoctoral', '博后'],
])

export function normalizeKey(value) {
  let text = String(value == null ? '' : value)
    .normalize('NFKC')
    .trim()
    .replace(/\s+/g, ' ')
  text = text.replace(/([\u3400-\u9fff])\s+(?=[\u3400-\u9fff])/g, '$1')
  return text.toLowerCase()
}

export function normalizeCity(value) {
  let text = String(value == null ? '' : value).normalize('NFKC').replace(/\s+/g, '')
  if (text === '湾区') return text
  const province = /(?:省|自治区|特别行政区)/.exec(text)
  if (province) text = text.slice(province.index + province[0].length)
  const city = /^(.*?)(?:市|地区|盟)/.exec(text)
  if (city && city[1]) text = city[1]
  text = text.replace(/(?:新区|区|县)$/, '')
  return text
}

export function normalizeForDict(dictName, value) {
  if (dictName === 'cities') return normalizeCity(value)
  if (dictName === 'degrees') {
    const key = normalizeKey(value)
    return DEGREE_SYNONYMS.get(key) || String(value || '').trim()
  }
  return String(value == null ? '' : value).normalize('NFKC').trim().replace(/\s+/g, ' ')
}

export function dictRef(dictName, entry) {
  return { dict: dictName, id: entry.id, label: entry.canonical }
}

function entryFor(db, dictName, canonical) {
  return db.get(
    'SELECT id, dict, canonical, status FROM dictionary_entries WHERE dict = ? AND canonical = ?',
    dictName,
    canonical,
  )
}

export function lookupDict(db, dictName, raw) {
  const normalized = normalizeKey(normalizeForDict(dictName, raw))
  if (!normalized) return null
  const alias = db.get(
    `SELECT e.id, e.dict, e.canonical, e.status FROM dictionary_aliases a
     JOIN dictionary_entries e ON e.id = a.entry_id
     WHERE a.dict = ? AND a.alias = ?`,
    dictName,
    normalized,
  )
  if (alias) return alias
  const canonical = normalizeForDict(dictName, raw)
  return entryFor(db, dictName, canonical) || null
}

/**
 * Resolve one raw string against a dictionary. When `create` is true a
 * missing entry is proposed (status "proposed") and left for review.
 */
export function resolveDict(db, dictName, raw, { create = true, source = 'ai' } = {}) {
  if (raw === undefined || raw === null || raw === '') return null
  const existing = lookupDict(db, dictName, raw)
  if (existing) return { entry: existing, created: false }
  if (!create) return null
  const canonical = normalizeForDict(dictName, raw).trim()
  if (!canonical) return null
  const found = entryFor(db, dictName, canonical)
  if (found) return { entry: found, created: false }
  const entry = { id: newId('dic'), dict: dictName, canonical, status: source === 'user' ? 'verified' : 'proposed' }
  db.run(
    'INSERT INTO dictionary_entries (id, dict, canonical, status, note, created_at) VALUES (?, ?, ?, ?, ?, ?)',
    entry.id,
    dictName,
    entry.canonical,
    entry.status,
    null,
    nowIso(),
  )
  const aliases = new Set([normalizeKey(canonical), normalizeKey(raw)])
  for (const alias of aliases) {
    if (!alias) continue
    db.run(
      'INSERT OR IGNORE INTO dictionary_aliases (dict, alias, entry_id, source) VALUES (?, ?, ?, ?)',
      dictName,
      alias,
      entry.id,
      source,
    )
  }
  return { entry, created: true }
}

export function seedDictionaries(db, rules) {
  const createdAt = nowIso()
  let added = 0
  for (const [name, def] of Object.entries(rules.dictionaries || {})) {
    const seeds = Array.isArray(def.seed) ? def.seed : []
    for (const raw of seeds) {
      const canonical = normalizeForDict(name, raw).trim()
      if (!canonical) continue
      const existing = entryFor(db, name, canonical)
      if (existing) {
        for (const alias of [canonical, ...(DICTIONARY_ALIASES[name]?.[canonical] || [])]) {
          const normalized = normalizeKey(normalizeForDict(name, alias))
          if (!normalized) continue
          db.run(
            'INSERT OR IGNORE INTO dictionary_aliases (dict, alias, entry_id, source) VALUES (?, ?, ?, ?)',
            name,
            normalized,
            existing.id,
            'seed',
          )
        }
        continue
      }
      const id = newId('dic')
      db.run(
        'INSERT INTO dictionary_entries (id, dict, canonical, status, note, created_at) VALUES (?, ?, ?, ?, ?, ?)',
        id,
        name,
        canonical,
        'verified',
        'seed',
        createdAt,
      )
      const aliases = new Set([canonical, ...(DICTIONARY_ALIASES[name]?.[canonical] || [])])
      for (const alias of aliases) {
        const normalized = normalizeKey(normalizeForDict(name, alias))
        if (!normalized) continue
        db.run(
          'INSERT OR IGNORE INTO dictionary_aliases (dict, alias, entry_id, source) VALUES (?, ?, ?, ?)',
          name,
          normalized,
          id,
          'seed',
        )
      }
      added += 1
    }
  }
  return added
}

export function listDictEntries(db, dictName, { query = '', status = '', limit = 200 } = {}) {
  const clauses = ['dict = ?']
  const params = [dictName]
  if (status) {
    clauses.push('status = ?')
    params.push(status)
  }
  if (query) {
    clauses.push('canonical LIKE ?')
    params.push(`%${query}%`)
  }
  const rows = db.all(
    `SELECT id, dict, canonical, status, note, created_at FROM dictionary_entries
     WHERE ${clauses.join(' AND ')} ORDER BY canonical LIMIT ?`,
    ...params,
    Math.min(500, Math.max(1, limit)),
  )
  return rows.map((row) => ({
    ...row,
    aliases: db
      .all('SELECT alias FROM dictionary_aliases WHERE dict = ? AND entry_id = ? ORDER BY alias', dictName, row.id)
      .map((alias) => alias.alias),
    usage: db.get(
      "SELECT COUNT(*) AS n FROM entities WHERE deleted_at IS NULL AND data LIKE ?",
      `%"id":"${row.id}"%`,
    ).n,
  }))
}

export function upsertDictEntry(db, dictName, { id, canonical, status = 'verified', note = '' }) {
  const value = String(canonical || '').trim()
  if (!value) throw new Error('词条名称不能为空')
  if (id) {
    const existing = db.get('SELECT id FROM dictionary_entries WHERE id = ? AND dict = ?', id, dictName)
    if (!existing) throw new Error('词条不存在或不属于该字典')
    db.run('UPDATE dictionary_entries SET canonical = ?, status = ?, note = ? WHERE id = ? AND dict = ?', value, status, note, id, dictName)
    db.run(
      'INSERT OR IGNORE INTO dictionary_aliases (dict, alias, entry_id, source) VALUES (?, ?, ?, ?)',
      dictName,
      normalizeKey(value),
      id,
      'user',
    )
    return db.get('SELECT * FROM dictionary_entries WHERE id = ? AND dict = ?', id, dictName)
  }
  const existing = entryFor(db, dictName, value)
  if (existing) return existing
  const newEntry = { id: newId('dic'), dict: dictName, canonical: value, status, note, created_at: nowIso() }
  db.run(
    'INSERT INTO dictionary_entries (id, dict, canonical, status, note, created_at) VALUES (?, ?, ?, ?, ?, ?)',
    newEntry.id,
    dictName,
    value,
    status,
    note,
    newEntry.created_at,
  )
  db.run(
    'INSERT OR IGNORE INTO dictionary_aliases (dict, alias, entry_id, source) VALUES (?, ?, ?, ?)',
    dictName,
    normalizeKey(value),
    newEntry.id,
    'user',
  )
  return newEntry
}

export function addDictAlias(db, dictName, entryId, alias) {
  const value = normalizeKey(alias)
  if (!value) throw new Error('别名不能为空')
  const entry = db.get('SELECT id FROM dictionary_entries WHERE id = ? AND dict = ?', entryId, dictName)
  if (!entry) throw new Error('词条不存在')
  const existing = db.get('SELECT entry_id FROM dictionary_aliases WHERE dict = ? AND alias = ?', dictName, value)
  if (existing && existing.entry_id !== entryId) {
    throw new Error('这个别名已经指向其他词条，请先合并或删除旧别名')
  }
  db.run(
    'INSERT OR REPLACE INTO dictionary_aliases (dict, alias, entry_id, source) VALUES (?, ?, ?, ?)',
    dictName,
    value,
    entryId,
    'user',
  )
  return { ok: true }
}

export function deleteDictAlias(db, dictName, alias) {
  db.run('DELETE FROM dictionary_aliases WHERE dict = ? AND alias = ?', dictName, normalizeKey(alias))
  return { ok: true }
}

export function mergeDictEntries(db, dictName, fromId, intoId) {
  if (fromId === intoId) return { ok: true }
  const from = db.get('SELECT * FROM dictionary_entries WHERE id = ? AND dict = ?', fromId, dictName)
  const into = db.get('SELECT * FROM dictionary_entries WHERE id = ? AND dict = ?', intoId, dictName)
  if (!from || !into) throw new Error('词条不存在')
  db.run('UPDATE dictionary_aliases SET entry_id = ? WHERE dict = ? AND entry_id = ?', intoId, dictName, fromId)
  db.run('DELETE FROM dictionary_entries WHERE id = ?', fromId)
  return { ok: true }
}
