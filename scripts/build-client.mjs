/**
 * Build the single browser bundle DSH serves for this plugin.
 *
 * The client half is authored as ordered sections under client.src/; this
 * script wraps them in the module-loader factory DSH expects and writes
 * client.js. No external build tool is required.
 */

import { readFile, readdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = path.join(root, 'client.src')
const outFile = path.join(root, 'client.js')
const packageJson = JSON.parse(await readFile(path.join(root, 'package.json'), 'utf8'))

const files = (await readdir(srcDir)).filter((name) => name.endsWith('.js')).sort()
if (files.length === 0) throw new Error('client.src is empty')

const sections = []
for (const file of files) {
  const content = await readFile(path.join(srcDir, file), 'utf8')
  sections.push(`    // ---------------------------------------------------------------- ${file}\n${content.replace(/\s+$/, '')}`)
}

const bundle = `/**
 * ${packageJson.name} — generated browser bundle (do not edit by hand).
 * Build with: node scripts/build-client.mjs
 */

window.__ModuleLoader__.load({
  id: '${packageJson.name}',
  factory(require) {
    const React = require('react')
    const h = React.createElement
    const { useCallback, useEffect, useMemo, useRef, useState } = React

${sections.join('\n\n')}

    return { inject: ['slots', 'connection'], apply }
  },
})
`

await writeFile(outFile, bundle, 'utf8')
const size = Buffer.byteLength(bundle)
console.log(`built client.js from ${files.length} sections (${(size / 1024).toFixed(1)} KB)`)
