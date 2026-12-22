#!/usr/bin/env node
/**
 * Bump the human-facing plugin version in package.json and lib/service.js,
 * then rebuild the browser bundle. Usage: node scripts/set-version.mjs 0.3.35
 */
import { readFile, writeFile } from 'node:fs/promises'
import { spawnSync } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const version = String(process.argv[2] || '').trim()
if (!/^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?$/.test(version)) {
  console.error('Usage: node scripts/set-version.mjs <semver>, e.g. 0.3.35')
  process.exit(2)
}
const packageFile = path.join(root, 'package.json')
const serviceFile = path.join(root, 'lib/service.js')
const pkg = JSON.parse(await readFile(packageFile, 'utf8'))
pkg.version = version
await writeFile(packageFile, `${JSON.stringify(pkg, null, 2)}\n`, 'utf8')
const service = await readFile(serviceFile, 'utf8')
const versionPattern = /^const VERSION = '[^']+'$/m
if (!versionPattern.test(service)) {
  console.error('Could not find `const VERSION = ...` in lib/service.js')
  process.exit(1)
}
const next = service.replace(versionPattern, `const VERSION = '${version}'`)
await writeFile(serviceFile, next, 'utf8')
const built = spawnSync(process.execPath, [path.join(root, 'scripts/build-client.mjs')], { cwd: root, stdio: 'inherit' })
if (built.status !== 0) process.exit(built.status || 1)
console.log(`HireSynapse version set to ${version}`)
