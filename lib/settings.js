/**
 * Plugin-level settings shared by every data source.
 * Stored in $DSH_HOME/data/hiresynapse/settings.json.
 */

import { sha256Text, readJsonFile, writeJsonAtomic, isPlainObject } from './util.js'

export const SETTINGS_VERSION = 1
export const AI_GREETING_MAX = 80

export function sourceIdFor(sourcePath) {
  return sha256Text(String(sourcePath || '')).slice(0, 12)
}

export function defaultSettings(config = {}) {
  return {
    schemaVersion: SETTINGS_VERSION,
    activeSource: null,
    recentSources: [],
    scan: {
      autoScanMinutes: Number.isFinite(config.autoScanMinutes) ? config.autoScanMinutes : 1,
      maxAnalysisPerRun: 20,
    },
    ai: { provider: '', model: '', reasoningEffort: '' },
    display: { showRecordTimes: true, aiGreeting: '' },
    sidebar: {
      counts: {
        talent: true,
        job: true,
        client: true,
        pipelines: true,
        files: true,
        queue: true,
      },
    },
    updatedAt: null,
  }
}

export function normalizeSettings(stored, config = {}) {
  const base = defaultSettings(config)
  if (!isPlainObject(stored)) return base
  const merged = {
    ...base,
    ...stored,
    scan: { ...base.scan, ...(isPlainObject(stored.scan) ? stored.scan : {}) },
    ai: { ...base.ai, ...(isPlainObject(stored.ai) ? stored.ai : {}) },
    display: { ...base.display, ...(isPlainObject(stored.display) ? stored.display : {}) },
    sidebar: { ...base.sidebar, ...(isPlainObject(stored.sidebar) ? stored.sidebar : {}) },
    recentSources: Array.isArray(stored.recentSources) ? stored.recentSources.filter((entry) => entry && entry.path) : [],
  }
  merged.sidebar.counts = {
    ...base.sidebar.counts,
    ...(isPlainObject(stored.sidebar) && isPlainObject(stored.sidebar.counts) ? stored.sidebar.counts : {}),
  }
  delete merged.summarize
  delete merged.tagging
  if (merged.display) { delete merged.display.actionLayout; delete merged.display.showImport }
  merged.display.aiGreeting = typeof merged.display.aiGreeting === 'string'
    ? merged.display.aiGreeting.trim().slice(0, AI_GREETING_MAX)
    : ''
  merged.schemaVersion = SETTINGS_VERSION
  return merged
}

export async function loadSettings(file, config = {}) {
  const stored = await readJsonFile(file, null)
  return normalizeSettings(stored, config)
}

export async function saveSettings(file, settings, config = {}) {
  const normalized = normalizeSettings(settings, config)
  normalized.updatedAt = new Date().toISOString()
  await writeJsonAtomic(file, normalized)
  return normalized
}

export function rememberSource(settings, sourcePath) {
  const id = sourceIdFor(sourcePath)
  const entry = { id, path: sourcePath, name: sourcePath.split('/').filter(Boolean).pop() || sourcePath, at: new Date().toISOString() }
  const recent = [entry, ...settings.recentSources.filter((item) => item.path !== sourcePath)].slice(0, 8)
  return { ...settings, activeSource: entry, recentSources: recent }
}
