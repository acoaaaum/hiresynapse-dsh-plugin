/**
 * Entity (talent / job / client) storage.
 *
 * Field definitions live in rules; values are stored as JSON in
 * entities.data under the field id. Provenance is one row per field in
 * entity_sources, so a later AI pass never silently overwrites a field the
 * user edited by hand.
 */

import { fieldsFor } from './defaults.js'
import { touchRecord } from './activity.js'
import { normalizeKey, resolveDict } from './dict.js'
import { taxonomyNodeMap } from './taxonomy.js'
import { escapeLike, newId, nowIso } from './util.js'

const ENTITY_TYPES = new Set(['talent', 'job', 'client'])
const TEXTUAL_TYPES = new Set(['text', 'longtext', 'phone', 'email', 'url', 'select', 'date', 'ref', 'entity', 'tags', 'taxonomy', 'taxonomy_domain'])
const NUMERIC_TYPES = new Set(['number'])

export function isEmptyValue(value) {
  if (value === undefined || value === null) return true
  if (typeof value === 'string') return value.trim() === ''
  if (Array.isArray(value)) return value.length === 0
  if (typeof value === 'object') return Object.keys(value).length === 0
  return false
}

export function valueLabel(value) {
  if (value === undefined || value === null) return ''
  if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') return String(value)
  if (Array.isArray(value)) return value.map((item) => valueLabel(item)).filter(Boolean).join('、')
  if (typeof value === 'object') {
    if (typeof value.label === 'string') return value.label
    if (typeof value.value === 'string' || typeof value.value === 'number') return String(value.value)
    if (typeof value.id === 'string') return value.id
  }
  return ''
}

export function normalizeFieldValue(field, raw, { db, rules, createDict = true, source = 'ai' } = {}) {
  if (raw === undefined || raw === null) return null
  if (field.type === 'ref') {
    const values = Array.isArray(raw) ? raw : field.multiple && typeof raw === 'string' ? raw.split(/[、,，;；]/) : [raw]
    const resolved = []
    for (const item of values) {
      if (item === undefined || item === null || item === '') continue
      if (typeof item === 'object' && item.id && item.dict === field.dict) {
        resolved.push({ dict: field.dict, id: item.id, label: item.label || item.id })
        continue
      }
      const lookup = resolveDict(db, field.dict, valueLabel(item), { create: createDict, source })
      if (lookup) resolved.push({ dict: field.dict, id: lookup.entry.id, label: lookup.entry.canonical })
      else if (valueLabel(item)) resolved.push({ dict: field.dict, id: '', label: valueLabel(item) })
    }
    if (resolved.length === 0) return null
    return field.multiple ? resolved : resolved[0]
  }
  if (field.type === 'entity') {
    if (typeof raw === 'object' && raw !== null) {
      const id = typeof raw.id === 'string' ? raw.id : ''
      const label = typeof raw.label === 'string' ? raw.label : ''
      if (id) return { entity: field.entity, id, label }
      if (label) return { entity: field.entity, id: '', label }
      return null
    }
    if (typeof raw === 'string' && raw.trim()) return { entity: field.entity, id: '', label: raw.trim() }
    return null
  }
  if (field.type === 'number') {
    const value = typeof raw === 'number' ? raw : Number(String(raw).replace(/[^\d.-]/g, ''))
    return Number.isFinite(value) ? value : null
  }
  if (field.type === 'taxonomy_domain') {
    const map = new Map((rules && rules.taxonomy && Array.isArray(rules.taxonomy.domains) ? rules.taxonomy.domains : []).map((domain) => [domain.id, domain]))
    const rawId = typeof raw === 'object' && raw ? raw.id || raw.value : raw
    const rawLabel = typeof raw === 'object' && raw ? raw.label : ''
    let domain = rawId ? map.get(String(rawId)) : null
    if (!domain && rawLabel) {
      for (const entry of map.values()) if (entry.label === rawLabel) domain = entry
    }
    return domain ? domain.id : null
  }
  if (field.type === 'taxonomy') {
    const values = Array.isArray(raw) ? raw : valueLabel(raw).split(/[、,，;；]/).map((item) => item.trim()).filter(Boolean)
    const map = taxonomyNodeMap(rules && rules.taxonomy)
    const resolved = []
    for (const item of values) {
      const id = typeof item === 'string' ? item : item && (item.id || item.value)
      const label = typeof item === 'object' && item ? item.label : ''
      let found = id ? map.get(String(id)) : null
      if (!found && label) {
        for (const entry of map.values()) if (entry.node.label === label) found = entry
      }
      if (!found) continue
      if (!resolved.some((entry) => entry.id === found.node.id)) resolved.push({ id: found.node.id, label: found.node.label })
    }
    return resolved.length ? resolved.slice(0, Math.max(1, Number(field.max || 3))) : null
  }
  if (field.type === 'tags') {
    if (Array.isArray(raw)) return raw.map((item) => valueLabel(item).trim()).filter(Boolean)
    const text = valueLabel(raw).trim()
    return text ? text.split(/[、,，;；]/).map((item) => item.trim()).filter(Boolean) : null
  }
  if (field.type === 'bool') {
    if (typeof raw === 'boolean') return raw
    const text = String(valueLabel(raw)).trim().toLowerCase()
    if (['true', '1', 'yes', 'y', '是', '客户'].includes(text)) return true
    if (['false', '0', 'no', 'n', '否', '非客户'].includes(text)) return false
    return null
  }
  if (field.type === 'json') {
    return raw
  }
  if (field.type === 'date') {
    const text = String(valueLabel(raw)).trim()
    const match = /^(\d{4})[-/.年]?(\d{1,2})[-/.月]?(\d{1,2})?/.exec(text)
    if (!match) return text || null
    const month = match[2] ? match[2].padStart(2, '0') : '01'
    const day = match[3] ? match[3].padStart(2, '0') : '01'
    return `${match[1]}-${month}-${day}`
  }
  const text = valueLabel(raw).trim()
  return text || null
}

export function identityGroups(rules, type) {
  const groups = rules.identity && rules.identity[type]
  return Array.isArray(groups) ? groups : []
}

const PHONE_COUNTRY_LENGTHS = [
  ['971', [9]],
  ['966', [9]],
  ['852', [8]],
  ['853', [8]],
  ['886', [9, 10]],
  ['234', [10]],
  ['254', [9]],
  ['255', [9]],
  ['86', [10, 11]],
  ['44', [10]],
  ['61', [9]],
  ['81', [9, 10]],
  ['82', [9, 10]],
  ['49', [10, 11]],
  ['33', [9]],
  ['31', [9]],
  ['34', [9]],
  ['39', [9, 10]],
  ['91', [10]],
  ['55', [10, 11]],
  ['65', [8]],
  ['60', [9, 10]],
  ['62', [9, 10, 11]],
  ['63', [10]],
  ['64', [8, 9, 10]],
  ['27', [9]],
  ['20', [10]],
  ['7', [10]],
  ['1', [10]],
].sort((left, right) => right[0].length - left[0].length)

/**
 * Canonical phone key for identity matching. Display values stay untouched;
 * this is only used for dedupe keys. Explicit international prefixes (+ / 00)
 * are stripped with their country code and trunk zero, so "+86 138..." and
 * "138..." resolve to the same person.
 */
export function normalizePhoneKey(value) {
  const raw = String(valueLabel(value) || '').trim()
  const explicit = /^\s*(?:\+|00)/.test(raw)
  let digits = raw.replace(/[^\d]/g, '')
  if (!digits) return ''
  if (explicit) {
    if (digits.startsWith('00')) digits = digits.slice(2)
    for (const [code, lengths] of PHONE_COUNTRY_LENGTHS) {
      if (!digits.startsWith(code)) continue
      const national = digits.slice(code.length).replace(/^0+/, '')
      if (national && lengths.includes(national.length)) return national
    }
    return digits.replace(/^0+/, '')
  }
  // Data entered without "+" is common for Chinese numbers: 86 + 11-digit mobile.
  if (digits.startsWith('86') && /^1[3-9]\d{9}$/.test(digits.slice(2))) {
    return digits.slice(2)
  }
  if (digits.startsWith('0') && digits.length > 1) return digits.replace(/^0+/, '')
  return digits
}

function keyForField(field, value) {
  if (isEmptyValue(value)) return ''
  if (field.type === 'entity') return value && value.id ? String(value.id) : normalizeKey(value && value.label)
  if (field.type === 'ref') {
    if (Array.isArray(value)) return value.map((item) => normalizeKey(item && (item.id || item.label))).filter(Boolean).join('|')
    return normalizeKey((value && (value.id || value.label)) || '')
  }
  if (field.type === 'phone') return normalizePhoneKey(value)
  if (field.type === 'tags') return normalizeKey(Array.isArray(value) ? value.join('|') : value)
  if (field.type === 'json') return ''
  return normalizeKey(valueLabel(value))
}

export function computeKeys(rules, type, data) {
  const keys = []
  for (const field of fieldsFor(rules, type)) {
    if (!TEXTUAL_TYPES.has(field.type)) continue
    const key = keyForField(field, data[field.id])
    if (!key) continue
    keys.push({ field_id: field.id, key })
  }
  return keys
}

export function buildSearchText(rules, type, title, data) {
  const parts = [String(title || '')]
  for (const field of fieldsFor(rules, type)) {
    if (field.hidden || field.type === 'json' || field.type === 'longtext') continue
    if (field.type === 'taxonomy_domain') {
      const domain = (rules && rules.taxonomy && Array.isArray(rules.taxonomy.domains) ? rules.taxonomy.domains : []).find((entry) => entry.id === data[field.id])
      if (domain) parts.push(domain.label)
      continue
    }
    if (field.type === 'taxonomy') {
      const map = taxonomyNodeMap(rules && rules.taxonomy)
      for (const item of Array.isArray(data[field.id]) ? data[field.id] : []) {
        const found = map.get(item && item.id ? item.id : item)
        if (found) {
          if (data.domain !== found.domain.id) parts.push(found.domain.label)
          parts.push(found.node.label)
        }
        else if (item && (item.label || item.id)) parts.push(item.label || item.id)
      }
      continue
    }
    const label = valueLabel(data[field.id])
    if (label) parts.push(label)
  }
  return normalizeKey(parts.join(' '))
}

export function titleOf(type, data, fallback = '未命名') {
  const fieldId = type === 'talent' ? 'name' : type === 'client' ? 'name' : type === 'job' ? 'title' : ''
  const value = fieldId ? valueLabel(data[fieldId]) : ''
  return value || fallback
}

export function matchEntity(db, rules, type, data) {
  const fields = new Map(fieldsFor(rules, type).map((field) => [field.id, field]))
  for (const group of identityGroups(rules, type)) {
    const clauses = []
    const params = []
    let usable = true
    for (const fieldId of group) {
      const field = fields.get(fieldId)
      if (!field) {
        usable = false
        break
      }
      const key = keyForField(field, data[fieldId])
      if (!key) {
        usable = false
        break
      }
      clauses.push(
        'EXISTS (SELECT 1 FROM entity_keys k WHERE k.entity_id = e.id AND k.field_id = ? AND k.key = ?)',
      )
      params.push(fieldId, key)
    }
    if (!usable) continue
    const rows = db.all(
      `SELECT e.id, e.type, e.title, e.data, e.created_at, e.updated_at FROM entities e
       WHERE e.type = ? AND e.deleted_at IS NULL AND ${clauses.join(' AND ')}
       LIMIT 2`,
      type,
      ...params,
    )
    if (rows.length === 1) return rows[0]
    if (rows.length > 1) return rows[0]
  }
  return null
}

export function setEntitySource(db, entityId, fieldId, source = {}) {
  db.run(
    `INSERT INTO entity_sources (entity_id, field_id, document_id, quote, method, model, confidence, at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(entity_id, field_id) DO UPDATE SET
       document_id = excluded.document_id,
       quote = excluded.quote,
       method = excluded.method,
       model = excluded.model,
       confidence = excluded.confidence,
       at = excluded.at`,
    entityId,
    fieldId,
    source.documentId || null,
    source.quote || null,
    source.method || 'ai',
    source.model || null,
    Number.isFinite(source.confidence) ? source.confidence : null,
    nowIso(),
  )
}

export function writeKeys(db, rules, entityId, type, data) {
  db.run('DELETE FROM entity_keys WHERE entity_id = ?', entityId)
  for (const entry of computeKeys(rules, type, data)) {
    db.run(
      'INSERT OR IGNORE INTO entity_keys (entity_id, field_id, key) VALUES (?, ?, ?)',
      entityId,
      entry.field_id,
      entry.key,
    )
  }
}

export function createEntity(db, rules, { type, data = {}, title, method = 'ai', model = null, documentId = null, quotes = {} }) {
  if (!ENTITY_TYPES.has(type)) throw new Error(`未知实体类型：${type}`)
  const id = newId(type === 'talent' ? 'tal' : type === 'client' ? 'cli' : 'job')
  const entityTitle = String(title || titleOf(type, data)).trim() || '未命名'
  const createdAt = nowIso()
  db.run(
    'INSERT INTO entities (id, type, title, data, search_text, created_at, updated_at, deleted_at) VALUES (?, ?, ?, ?, ?, ?, ?, NULL)',
    id,
    type,
    entityTitle,
    JSON.stringify(data),
    buildSearchText(rules, type, entityTitle, data),
    createdAt,
    createdAt,
  )
  writeKeys(db, rules, id, type, data)
  for (const field of fieldsFor(rules, type)) {
    if (!isEmptyValue(data[field.id])) {
      const quote = quotes[field.id]
      setEntitySource(db, id, field.id, {
        documentId,
        quote: typeof quote === 'string' ? quote : quote && quote.quote,
        method,
        model,
        confidence: quote && typeof quote === 'object' ? quote.confidence : undefined,
      })
    }
  }
  return getEntity(db, id)
}

function derivedTalentData(data) {
  const next = { ...(data || {}) }
  let graduationYear = Number(next.bachelor_graduation_year) || 0
  if (!graduationYear && Array.isArray(next.education)) {
    for (const item of next.education) {
      if (!item || typeof item !== 'object') continue
      const degree = String(item.degree || item.level || '')
      if (!/本科|学士|bachelor/i.test(degree)) continue
      const match = /(?:19|20)\d{2}/.exec(String(item.end || item.graduation_year || item.end_year || ''))
      if (match) { graduationYear = Number(match[0]); break }
    }
  }
  if (graduationYear >= 1950) next.guessed_age = new Date().getFullYear() - graduationYear + 22
  else delete next.guessed_age
  return next
}

export function getEntity(db, id) {
  const row = db.get(
    'SELECT id, type, title, data, created_at, updated_at, deleted_at, archived_at FROM entities WHERE id = ?',
    id,
  )
  if (!row) return null
  let data = {}
  try {
    data = JSON.parse(row.data || '{}')
  } catch {
    data = {}
  }
  if (row.type === 'talent') data = derivedTalentData(data)
  return { ...row, data }
}

export function entitySources(db, entityId) {
  const rows = db.all(
    'SELECT field_id, document_id, quote, method, model, confidence, at FROM entity_sources WHERE entity_id = ?',
    entityId,
  )
  const map = {}
  for (const row of rows) map[row.field_id] = row
  return map
}

/**
 * Merge incoming data into an existing entity. User-edited fields are kept
 * unless the incoming value is the only non-empty one; AI fields are replaced
 * when the new confidence is not lower than the stored one.
 */
export function mergeEntityData(db, rules, entity, incoming, options = {}) {
  const { method = 'ai', model = null, documentId = null, quotes = {} } = options
  const type = entity.type
  const fields = new Map(fieldsFor(rules, type).map((field) => [field.id, field]))
  const sources = entitySources(db, entity.id)
  const next = { ...entity.data }
  const changed = []
  for (const [fieldId, value] of Object.entries(incoming)) {
    const field = fields.get(fieldId)
    if (!field) continue
    if (isEmptyValue(value)) continue
    const current = next[fieldId]
    if (isEmptyValue(current)) {
      next[fieldId] = value
      changed.push(fieldId)
      continue
    }
    if (valueLabel(current) === valueLabel(value)) continue
    const source = sources[fieldId]
    if (source && source.method === 'user') continue
    const incoming = quotes[fieldId]
    const incomingConfidence = incoming && typeof incoming === 'object' && Number.isFinite(incoming.confidence) ? incoming.confidence : 0.8
    const storedConfidence = source && Number.isFinite(source.confidence) ? source.confidence : 0
    if (incomingConfidence + 0.05 < storedConfidence) continue
    next[fieldId] = value
    changed.push(fieldId)
  }
  if (changed.length === 0) return { entity, changed }
  const computedTitle = titleOf(type, next)
  const title = computedTitle && computedTitle !== '未命名' ? computedTitle : entity.title
  db.run(
    'UPDATE entities SET data = ?, title = ?, search_text = ?, updated_at = ? WHERE id = ?',
    JSON.stringify(next),
    title,
    buildSearchText(rules, type, title, next),
    nowIso(),
    entity.id,
  )
  writeKeys(db, rules, entity.id, type, next)
  for (const fieldId of changed) {
    const quote = quotes[fieldId]
    setEntitySource(db, entity.id, fieldId, {
      documentId,
      quote: typeof quote === 'string' ? quote : quote && quote.quote,
      method,
      model,
      confidence: quote && typeof quote === 'object' ? quote.confidence : undefined,
    })
  }
  return { entity: { ...entity, data: next, title }, changed }
}

export function updateEntityFields(db, rules, entityId, patch, { method = 'user' } = {}) {
  const entity = getEntity(db, entityId)
  if (!entity) throw new Error('记录不存在')
  const fields = new Map(fieldsFor(rules, entity.type).map((field) => [field.id, field]))
  const next = { ...entity.data }
  const before = {}
  for (const [fieldId, raw] of Object.entries(patch || {})) {
    const field = fields.get(fieldId)
    if (!field) continue
    before[fieldId] = entity.data ? entity.data[fieldId] : undefined
    if (raw === null || raw === '' || (Array.isArray(raw) && raw.length === 0)) {
      delete next[fieldId]
      db.run('DELETE FROM entity_sources WHERE entity_id = ? AND field_id = ?', entityId, fieldId)
      continue
    }
    next[fieldId] = raw
  }
  const computedTitle = titleOf(entity.type, next)
  const title = computedTitle && computedTitle !== '未命名' ? computedTitle : entity.title
  db.run(
    'UPDATE entities SET data = ?, title = ?, search_text = ?, updated_at = ? WHERE id = ?',
    JSON.stringify(next),
    title,
    buildSearchText(rules, entity.type, title, next),
    nowIso(),
    entityId,
  )
  writeKeys(db, rules, entityId, entity.type, next)
  for (const fieldId of Object.keys(patch || {})) {
    if (next[fieldId] !== undefined) {
      setEntitySource(db, entityId, fieldId, { method, quote: null, confidence: null })
    }
  }
  const changed = Object.keys(patch || {})
    .filter((fieldId) => fields.has(fieldId))
    .map((fieldId) => ({
      field: fieldId,
      before: before[fieldId] === undefined ? null : before[fieldId],
      after: next[fieldId] === undefined ? null : next[fieldId],
    }))
    .filter((change) => JSON.stringify(change.before) !== JSON.stringify(change.after))
  if (changed.length > 0) {
    db.run(
      'INSERT INTO history (at, action, target, detail) VALUES (?, ?, ?, ?)',
      nowIso(),
      'entity.update',
      entityId,
      JSON.stringify({ fields: changed.map((change) => change.field), changes: changed, source: method }),
    )
  }
  return getEntity(db, entityId)
}

export function softDeleteEntity(db, entityId) {
  db.run('UPDATE entities SET deleted_at = ? WHERE id = ?', nowIso(), entityId)
  db.run('INSERT INTO history (at, action, target, detail) VALUES (?, ?, ?, ?)', nowIso(), 'entity.delete', entityId, '')
}

const FILTER_OPS = new Set(['contains', 'is', 'isNot', 'empty', 'notEmpty', 'gt', 'lt', 'gte', 'lte', 'between', 'anyOf'])

function filterValuePath(field) {
  const base = `json_extract(data, '$."${field.id}"')`
  if (field.type === 'ref') return field.multiple ? base : `json_extract(data, '$."${field.id}".label')`
  if (field.type === 'entity') return `json_extract(data, '$."${field.id}".id')`
  return base
}

function buildFilter(field, filter, params) {
  const op = FILTER_OPS.has(filter.op) ? filter.op : 'contains'
  const path = filterValuePath(field)
  if (op === 'empty') return `(${path} IS NULL OR ${path} = '' OR ${path} = '[]')`
  if (op === 'notEmpty') return `(${path} IS NOT NULL AND ${path} <> '' AND ${path} <> '[]')`
  if (field.type === 'ref' && field.multiple) {
    const values = (Array.isArray(filter.value) ? filter.value : [filter.value]).filter((value) => value !== undefined && value !== null && value !== '')
    if (!values.length) return '1=1'
    const clauses = values.map(() => `EXISTS (SELECT 1 FROM json_each(${path}) WHERE json_extract(value, '$.id') = ? OR json_extract(value, '$.label') = ?)`)
    for (const value of values) params.push(String(value), String(value))
    return `(${op === 'isNot' ? 'NOT ' : ''}(${clauses.join(' OR ')}))`
  }
  if (field.type === 'taxonomy') {
    const values = Array.isArray(filter.value) ? filter.value : [filter.value]
    const usable = values.filter((value) => value !== undefined && value !== null && value !== '')
    if (!usable.length) return '1=1'
    const clauses = usable.map(() => `EXISTS (SELECT 1 FROM json_each(${path}) WHERE json_extract(value, '$.id') = ? OR json_extract(value, '$.label') = ?)`)
    for (const value of usable) params.push(String(value), String(value))
    return `(${clauses.join(' OR ')})`
  }
  if (op === 'anyOf' || (field.type === 'tags' && op === 'is')) {
    const values = Array.isArray(filter.value) ? filter.value : [filter.value]
    const clauses = values.filter((value) => value !== undefined && value !== '').map(() => `EXISTS (SELECT 1 FROM json_each(${path}) WHERE value = ?)`)
    params.push(...values.filter((value) => value !== undefined && value !== ''))
    return clauses.length ? `(${clauses.join(' OR ')})` : '1=1'
  }
  if (op === 'between') {
    const [from, to] = Array.isArray(filter.value) ? filter.value : [filter.value]
    params.push(from, to)
    return `(${path} >= ? AND ${path} <= ?)`
  }
  const operator = op === 'is' ? '=' : op === 'isNot' ? '<>' : op === 'gt' ? '>' : op === 'lt' ? '<' : op === 'gte' ? '>=' : op === 'lte' ? '<=' : 'LIKE'
  const value = op === 'contains' ? `%${filter.value}%` : filter.value
  params.push(value)
  return `${path} ${operator} ?`
}

export function listEntities(db, rules, { type, query = '', filters = [], sort = null, limit = 50, offset = 0, archived = false } = {}) {
  if (!ENTITY_TYPES.has(type)) throw new Error('未知实体类型')
  const clauses = ['type = ?', 'deleted_at IS NULL', archived ? 'archived_at IS NOT NULL' : 'archived_at IS NULL']
  const params = [type]
  if (query) {
    clauses.push('search_text LIKE ? ESCAPE \'\\\'')
    params.push(`%${escapeLike(normalizeKey(query))}%`)
  }
  const fieldMap = new Map(fieldsFor(rules, type).map((field) => [field.id, field]))
  for (const filter of Array.isArray(filters) ? filters : []) {
    if (!filter || !filter.field) continue
    if (filter.field === 'title') {
      const op = ['is', 'isNot'].includes(filter.op) ? filter.op : 'contains'
      if (op === 'is') {
        clauses.push('title = ?')
        params.push(filter.value)
      } else if (op === 'isNot') {
        clauses.push('title <> ?')
        params.push(filter.value)
      } else {
        clauses.push("title LIKE ? ESCAPE '\\'")
        params.push(`%${escapeLike(filter.value)}%`)
      }
      continue
    }
    const field = fieldMap.get(filter.field)
    if (!field) continue
    clauses.push(buildFilter(field, filter, params))
  }
  const where = clauses.join(' AND ')
  const total = db.get(`SELECT COUNT(*) AS n FROM entities WHERE ${where}`, ...params).n
  let orderBy = 'updated_at DESC'
  if (sort && sort.field) {
    if (sort.field === 'title') orderBy = `title ${sort.dir === 'asc' ? 'ASC' : 'DESC'}`
    else if (sort.field === 'created_at' || sort.field === 'updated_at') orderBy = `${sort.field} ${sort.dir === 'asc' ? 'ASC' : 'DESC'}`
    else if (fieldMap.has(sort.field)) {
      const field = fieldMap.get(sort.field)
      orderBy = `${filterValuePath(field)} ${sort.dir === 'asc' ? 'ASC' : 'DESC'}`
    }
  }
  const rows = db.all(
    `SELECT id, type, title, data, created_at, updated_at, archived_at FROM entities WHERE ${where} ORDER BY ${orderBy} LIMIT ? OFFSET ?`,
    ...params,
    Math.min(300, Math.max(1, limit)),
    Math.max(0, offset),
  )
  const items = rows.map((row) => {
    let data = {}
    try {
      data = JSON.parse(row.data || '{}')
    } catch {}
    return { ...row, data }
  })
  return { items, total: Number(total || 0), limit, offset }
}

export function searchEntities(db, rules, { type, query, limit = 10 }) {
  const types = type ? [type] : ['talent', 'job', 'client']
  const results = []
  for (const entityType of types) {
    const page = listEntities(db, rules, { type: entityType, query, limit, offset: 0 })
    results.push(...page.items)
  }
  return results.slice(0, limit)
}

function moveDocumentLinks(db, fromId, intoId) {
  db.run(
    `DELETE FROM document_links
     WHERE scope_type = 'entity' AND scope_id = ? AND document_id IN
       (SELECT document_id FROM document_links WHERE scope_type = 'entity' AND scope_id = ?)`,
    fromId, intoId,
  )
  db.run("UPDATE document_links SET scope_id = ? WHERE scope_type = 'entity' AND scope_id = ?", intoId, fromId)
}

function mergePipelineInto(db, fromId, intoId) {
  const source = db.get('SELECT data FROM pipelines WHERE id = ?', fromId)
  const target = db.get('SELECT data FROM pipelines WHERE id = ?', intoId)
  if (!source || !target) return
  db.run(
    `DELETE FROM document_links
     WHERE scope_type = 'pipeline' AND scope_id = ? AND document_id IN
       (SELECT document_id FROM document_links WHERE scope_type = 'pipeline' AND scope_id = ?)`,
    fromId, intoId,
  )
  db.run("UPDATE document_links SET scope_id = ? WHERE scope_type = 'pipeline' AND scope_id = ?", intoId, fromId)
  db.run('UPDATE pipeline_events SET pipeline_id = ? WHERE pipeline_id = ?', intoId, fromId)
  db.run('UPDATE pipeline_reminders SET pipeline_id = ? WHERE pipeline_id = ?', intoId, fromId)
  db.run("UPDATE notes SET scope_id = ? WHERE scope_type = 'pipeline' AND scope_id = ?", intoId, fromId)
  db.run("UPDATE ai_outputs SET scope_id = ? WHERE scope_type = 'pipeline' AND scope_id = ?", intoId, fromId)
  let sourceData = {}
  let targetData = {}
  try { sourceData = JSON.parse(source.data || '{}') } catch {}
  try { targetData = JSON.parse(target.data || '{}') } catch {}
  db.run('UPDATE pipelines SET data = ?, updated_at = ? WHERE id = ?', JSON.stringify({ ...sourceData, ...targetData }), nowIso(), intoId)
}

function mergeEntityPipelines(db, type, fromId, intoId) {
  if (type === 'client') {
    db.run("UPDATE pipelines SET client_id = ? WHERE client_id = ?", intoId, fromId)
    return
  }
  const column = type === 'talent' ? 'talent_id' : 'job_id'
  const other = type === 'talent' ? 'job_id' : 'talent_id'
  const rows = db.all(`SELECT id, ${other} AS other_id FROM pipelines WHERE ${column} = ?`, fromId)
  for (const row of rows) {
    const target = db.get(`SELECT id FROM pipelines WHERE ${column} = ? AND ${other} = ?`, intoId, row.other_id)
    if (target && target.id !== row.id) {
      mergePipelineInto(db, row.id, target.id)
      db.run('DELETE FROM pipelines WHERE id = ?', row.id)
    } else {
      db.run(`UPDATE pipelines SET ${column} = ? WHERE id = ?`, intoId, row.id)
    }
  }
}

function mergeSourcing(db, type, fromId, intoId) {
  if (!['talent', 'job'].includes(type)) return
  const column = type === 'talent' ? 'talent_id' : 'job_id'
  const other = type === 'talent' ? 'job_id' : 'talent_id'
  const rows = db.all(`SELECT id, ${other} AS other_id FROM job_sourcing WHERE ${column} = ?`, fromId)
  for (const row of rows) {
    const target = db.get(`SELECT id FROM job_sourcing WHERE ${column} = ? AND ${other} = ?`, intoId, row.other_id)
    if (target && target.id !== row.id) {
      db.run('UPDATE sourcing_notes SET sourcing_id = ? WHERE sourcing_id = ?', target.id, row.id)
      db.run('DELETE FROM job_sourcing WHERE id = ?', row.id)
    } else {
      db.run(`UPDATE job_sourcing SET ${column} = ? WHERE id = ?`, intoId, row.id)
    }
  }
}

function mergeCompanyWiki(db, fromId, intoId) {
  const now = nowIso()
  const rows = db.all('SELECT * FROM company_wiki WHERE entity_id = ?', fromId)
  for (const row of rows) {
    const target = db.get('SELECT * FROM company_wiki WHERE entity_id = ? AND slug = ?', intoId, row.slug)
    if (target) {
      const targetContent = String(target.content || '')
      const sourceContent = String(row.content || '')
      const content = sourceContent.trim() && sourceContent.trim() !== targetContent.trim() ? [targetContent, sourceContent].filter((text) => text.trim()).join('\n\n') : targetContent
      db.run(
        'UPDATE company_wiki SET content = ?, hidden = ?, updated_at = ? WHERE id = ?',
        content || target.content,
        Number(target.hidden) && Number(row.hidden) ? 1 : 0,
        now,
        target.id,
      )
      db.run('UPDATE company_wiki_revisions SET entity_id = ?, section_id = ? WHERE entity_id = ? AND section_id = ?', intoId, target.id, fromId, row.id)
      db.run('DELETE FROM company_wiki WHERE id = ?', row.id)
    } else {
      db.run('UPDATE company_wiki SET entity_id = ?, updated_at = ? WHERE id = ?', intoId, now, row.id)
      db.run('UPDATE company_wiki_revisions SET entity_id = ? WHERE entity_id = ? AND section_id = ?', intoId, fromId, row.id)
    }
  }
  db.run('UPDATE company_wiki_revisions SET entity_id = ? WHERE entity_id = ?', intoId, fromId)
}

function mergeClientAssociations(db, fromId, intoId) {
  mergeCompanyWiki(db, fromId, intoId)
  for (const table of ['company_intel', 'company_timeline', 'company_offices', 'company_org_nodes', 'company_org_members', 'company_org_edges', 'company_archive_history']) {
    db.run(`UPDATE ${table} SET entity_id = ? WHERE entity_id = ?`, intoId, fromId)
  }
  const source = db.get('SELECT * FROM company_cooperation WHERE entity_id = ?', fromId)
  if (source) {
    const target = db.get('SELECT * FROM company_cooperation WHERE entity_id = ?', intoId)
    if (target) {
      const targetContent = String(target.content || '')
      const sourceContent = String(source.content || '')
      const content = sourceContent.trim() && sourceContent.trim() !== targetContent.trim() ? [targetContent, sourceContent].filter((text) => text.trim()).join('\n\n') : targetContent
      db.run('UPDATE company_cooperation SET content = ?, updated_at = ? WHERE entity_id = ?', content || target.content, target.updated_at > source.updated_at ? target.updated_at : source.updated_at, intoId)
      db.run('DELETE FROM company_cooperation WHERE entity_id = ?', fromId)
    } else {
      db.run('UPDATE company_cooperation SET entity_id = ? WHERE entity_id = ?', intoId, fromId)
    }
  }
}

export function mergeEntities(db, rules, fromId, intoId) {
  const from = getEntity(db, fromId)
  const into = getEntity(db, intoId)
  if (!from || !into) throw new Error('记录不存在')
  if (from.type !== into.type) throw new Error('只能合并同类型记录')
  return db.transaction(() => {
    mergeEntityData(db, rules, into, from.data, { method: 'user' })
    moveDocumentLinks(db, fromId, intoId)
    db.run('UPDATE document_locations SET scope_id = ? WHERE scope_type = ? AND scope_id = ?', intoId, 'entity', fromId)
    db.run("UPDATE notes SET scope_id = ? WHERE scope_type = 'entity' AND scope_id = ?", intoId, fromId)
    db.run("UPDATE ai_outputs SET scope_id = ? WHERE scope_type = 'entity' AND scope_id = ?", intoId, fromId)
    mergeEntityPipelines(db, from.type, fromId, intoId)
    mergeSourcing(db, from.type, fromId, intoId)
    if (from.type === 'client') mergeClientAssociations(db, fromId, intoId)
    db.run("UPDATE imports SET target_id = ? WHERE target_id = ?", intoId, fromId)
    db.run("UPDATE queue SET ref_id = ? WHERE ref_type = 'entity' AND ref_id = ?", intoId, fromId)
    for (const table of ['company_timeline', 'company_offices', 'company_org_nodes', 'company_org_members', 'company_org_edges', 'company_archive_history']) {
      if (from.type !== 'client') db.run(`UPDATE ${table} SET entity_id = ? WHERE entity_id = ?`, intoId, fromId)
    }
    db.run(
      `INSERT OR IGNORE INTO entity_sources (entity_id, field_id, document_id, quote, method, model, confidence, at)
       SELECT ?, field_id, document_id, quote, method, model, confidence, at FROM entity_sources WHERE entity_id = ?`,
      intoId,
      fromId,
    )
    db.run('DELETE FROM entity_keys WHERE entity_id = ?', fromId)
    db.run('DELETE FROM entity_sources WHERE entity_id = ?', fromId)
    db.run('DELETE FROM entity_folders WHERE entity_id = ?', fromId)
    db.run('DELETE FROM entities WHERE id = ?', fromId)
    const now = nowIso()
    const merged = getEntity(db, intoId)
    if (merged) writeKeys(db, rules, intoId, merged.type, merged.data)
    db.run(
      'INSERT INTO history (at, action, target, detail) VALUES (?, ?, ?, ?)',
      now,
      'entity.merge',
      intoId,
      JSON.stringify({ from: fromId }),
    )
    touchRecord(db, 'entity', intoId, now)
    return getEntity(db, intoId)
  })
}

export function entityDetail(db, rules, entityId) {
  const entity = getEntity(db, entityId)
  if (!entity || entity.deleted_at) return null
  const documents = db.all(
    `SELECT d.id, d.rel_path, d.name, d.ext, d.size, d.status, d.organized, dl.role,
            (SELECT rel_path FROM document_locations l WHERE l.document_id = d.id AND l.kind = 'primary' LIMIT 1) AS primary_path
     FROM document_links dl JOIN documents d ON d.id = dl.document_id
     WHERE dl.scope_type = 'entity' AND dl.scope_id = ? AND d.status <> 'missing'
     ORDER BY d.created_at DESC`,
    entityId,
  )
  const notes = db.all(
    'SELECT id, kind, body, author, created_at, updated_at FROM notes WHERE scope_type = ? AND scope_id = ? ORDER BY created_at DESC LIMIT 100',
    'entity',
    entityId,
  )
  const outputs = db.all(
    'SELECT id, kind, content, model, prompt_id, created_at FROM ai_outputs WHERE scope_type = ? AND scope_id = ? ORDER BY created_at DESC LIMIT 50',
    'entity',
    entityId,
  )
  const pipelines = db.all(
    `SELECT p.id, p.stage, p.status, p.talent_id, p.job_id, p.client_id, p.data, p.created_at, p.updated_at,
            t.title AS talent_title, j.title AS job_title, c.title AS client_title
     FROM pipelines p
     LEFT JOIN entities t ON t.id = p.talent_id
     LEFT JOIN entities j ON j.id = p.job_id
     LEFT JOIN entities c ON c.id = p.client_id
     WHERE (p.talent_id = ? OR p.job_id = ? OR p.client_id = ?)
       AND t.id IS NOT NULL AND t.deleted_at IS NULL
       AND j.id IS NOT NULL AND j.deleted_at IS NULL
       AND (p.client_id IS NULL OR (c.id IS NOT NULL AND c.deleted_at IS NULL))
     ORDER BY p.updated_at DESC LIMIT 100`,
    entityId,
    entityId,
    entityId,
  )
  const sources = entitySources(db, entityId)
  return { entity, documents, notes, outputs, pipelines, sources }
}

export { ENTITY_TYPES }
