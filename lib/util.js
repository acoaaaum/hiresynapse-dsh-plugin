/**
 * Small shared helpers for the HireSynapse host half.
 * No Harness imports here so the module stays unit-testable.
 */

import { createHash, randomBytes } from 'node:crypto'
import { mkdir, readFile, realpath, rename, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'

export const STATE_DIR = '.hiresynapse'
export const DB_FILE = 'workspace.db'
export const WORKSPACE_FILE = 'workspace.json'

export function nowIso() {
  return new Date().toISOString()
}

export function newId(prefix) {
  return `${prefix}_${randomBytes(6).toString('hex')}`
}

export async function sha256File(absPath) {
  const { createReadStream } = await import('node:fs')
  return new Promise((resolve, reject) => {
    const hash = createHash('sha256')
    const stream = createReadStream(absPath)
    stream.on('error', reject)
    stream.on('data', (chunk) => hash.update(chunk))
    stream.on('end', () => resolve(hash.digest('hex')))
  })
}

export function sha256Text(text) {
  return createHash('sha256').update(text).digest('hex').slice(0, 32)
}

export function toPosix(value) {
  return String(value).split(path.sep).join('/')
}

export function normalizeRel(value) {
  const raw = toPosix(String(value || '')).replace(/^\.\//, '')
  const parts = []
  for (const segment of raw.split('/')) {
    if (!segment || segment === '.') continue
    if (segment === '..') {
      parts.pop()
      continue
    }
    parts.push(segment)
  }
  return parts.join('/')
}

export function isSafeRel(value) {
  const rel = normalizeRel(value)
  return rel === normalizeRel(value) && rel !== '..' && !rel.startsWith('../') && !path.isAbsolute(String(value || ''))
}

export function isSubPath(parentAbs, childAbs) {
  const parent = path.resolve(parentAbs)
  const child = path.resolve(childAbs)
  return child === parent || child.startsWith(parent + path.sep)
}

export function sanitizeSegment(value, max = 60) {
  let name = String(value == null ? '' : value)
    .replace(/[\\/:*?"<>|\u0000-\u001f]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/^\.+/, '')
    .trim()
  if (!name) name = '未命名'
  if (name.length > max) name = name.slice(0, max).trim()
  return name
}

export function sanitizeFolderName(value, fallback = '未命名') {
  const cleaned = sanitizeSegment(String(value == null ? '' : value), 80)
  if (!cleaned || cleaned === '.' || cleaned === '..' || cleaned.toLowerCase() === STATE_DIR) return fallback
  return cleaned
}

/**
 * Verify that targetAbs resolves inside rootAbs, including through any
 * existing parent symlinks. Returns the verified lexical target path.
 */
export async function ensureRealPathInside(rootAbs, targetAbs) {
  const root = path.resolve(rootAbs)
  const candidate = path.resolve(targetAbs)
  if (!isSubPath(root, candidate)) throw new Error('路径超出数据源范围')
  const rootReal = await realpath(root).catch(() => null)
  if (!rootReal) throw new Error('数据源目录不可用')
  let probe = candidate
  for (;;) {
    const real = await realpath(probe).catch((error) => error && error.code === 'ENOENT' ? null : Promise.reject(error))
    if (real) {
      if (!isSubPath(rootReal, real)) throw new Error('路径超出数据源范围')
      return candidate
    }
    const parent = path.dirname(probe)
    if (parent === probe) throw new Error('路径不存在')
    probe = parent
  }
}

export function uniqueName(name, taken = new Set()) {
  if (!taken.has(name)) return name
  const match = /^(.*?)(?: \((\d+)\))?$/.exec(name)
  const base = match && match[1] ? match[1] : name
  let index = 2
  let candidate = `${base} (${index})`
  while (taken.has(candidate)) {
    index += 1
    candidate = `${base} (${index})`
  }
  return candidate
}

export async function ensureDir(dir) {
  await mkdir(dir, { recursive: true })
  return dir
}

export async function pathExists(target) {
  try {
    await stat(target)
    return true
  } catch {
    return false
  }
}

export async function readJsonFile(file, fallback = null) {
  try {
    const raw = await readFile(file, 'utf8')
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

export async function writeJsonAtomic(file, value) {
  const tmp = `${file}.tmp-${process.pid}-${Date.now()}`
  await writeFile(tmp, `${JSON.stringify(value, null, 2)}\n`, 'utf8')
  await rename(tmp, file)
}

export function isPlainObject(value) {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export function deepMerge(base, patch) {
  if (!isPlainObject(base) || !isPlainObject(patch)) return patch === undefined ? base : patch
  const result = { ...base }
  for (const [key, value] of Object.entries(patch)) {
    if (isPlainObject(value) && isPlainObject(base[key])) result[key] = deepMerge(base[key], value)
    else result[key] = value
  }
  return result
}

export function clampInt(value, min, max, fallback) {
  const number = Number(value)
  if (!Number.isFinite(number)) return fallback
  return Math.min(max, Math.max(min, Math.trunc(number)))
}

export function truncate(text, max) {
  const value = String(text || '')
  if (value.length <= max) return value
  const head = Math.max(1, Math.floor(max * 0.75))
  const tail = Math.max(1, max - head - 40)
  return `${value.slice(0, head)}\n\n…（已截断 ${value.length - head - tail} 字）…\n\n${value.slice(-tail)}`
}

export function stripHtml(html) {
  const withoutBlocks = String(html || '')
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<(br|\/p|\/div|\/li|\/tr|\/h[1-6])\s*\/?>/gi, '\n')
    .replace(/<[^>]+>/g, ' ')
  return decodeEntities(withoutBlocks)
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

export function decodeEntities(text) {
  return String(text || '')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
}

export function escapeLike(value) {
  return String(value == null ? '' : value).replace(/[\\%_]/g, (match) => `\\${match}`)
}

/** Minimal glob matcher for scan include/exclude patterns. */
export function matchGlob(relPath, pattern) {
  const rel = toPosix(relPath)
  const normalized = String(pattern || '').replace(/^\.\//, '')
  const regexSource = normalized
    .replace(/[.+^${}()|[\]\\]/g, '\\$&')
    .replace(/\*\*/g, '\u0000')
    .replace(/\*/g, '[^/]*')
    .replace(/\?/g, '[^/]')
    .replace(/\u0000\//g, '(?:.*/)?')
    .replace(/\u0000/g, '.*')
  const regex = new RegExp(`^${regexSource}$`)
  if (regex.test(rel)) return true
  if (normalized.includes('/')) return false
  // A bare pattern such as ".DS_Store" applies at every depth.
  return new RegExp(`(^|/)${regexSource}$`).test(rel)
}

export function fileExt(name) {
  const match = /\.([a-z0-9]+)$/i.exec(String(name || ''))
  return match ? match[1].toLowerCase() : ''
}

export function stemOf(name) {
  const value = String(name || '')
  const index = value.lastIndexOf('.')
  return index > 0 ? value.slice(0, index) : value
}

export function formatBytes(bytes) {
  const value = Number(bytes) || 0
  if (value < 1024) return `${value} B`
  if (value < 1024 * 1024) return `${(value / 1024).toFixed(1)} KB`
  return `${(value / 1024 / 1024).toFixed(1)} MB`
}

export function withTimeout(promise, ms, label = 'operation') {
  let timer
  return Promise.race([
    promise,
    new Promise((_, reject) => {
      timer = setTimeout(() => reject(new Error(`${label} timed out after ${ms}ms`)), ms)
    }),
  ]).finally(() => clearTimeout(timer))
}

export function parseJsonLoose(text) {
  const value = String(text || '').trim()
  if (!value) return null
  try {
    return JSON.parse(value)
  } catch {}
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(value)
  const candidates = [fenced && fenced[1], value]
  for (const candidate of candidates) {
    if (!candidate) continue
    const start = candidate.indexOf('{')
    const end = candidate.lastIndexOf('}')
    if (start < 0 || end <= start) continue
    try {
      return JSON.parse(candidate.slice(start, end + 1))
    } catch {}
  }
  return null
}
