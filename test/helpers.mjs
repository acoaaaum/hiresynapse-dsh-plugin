import { mkdtemp, rm } from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'

import { openWorkspaceDb } from '../lib/db.js'
import { mergeRules } from '../lib/rules.js'

export async function tempDir(prefix = 'hiresynapse-test-') {
  return mkdtemp(path.join(os.tmpdir(), prefix))
}

export async function cleanup(dir) {
  await rm(dir, { recursive: true, force: true })
}

export function freshDb(dir) {
  return openWorkspaceDb(path.join(dir, 'workspace.db'))
}

export function rules() {
  return mergeRules(null)
}
