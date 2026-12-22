/**
 * Spreadsheet text extraction.
 *
 * The plugin deliberately has no runtime dependency on LibreOffice for
 * spreadsheets: .xlsx and .csv are parsed here with Node's own zlib. The
 * result is a plain tab-separated table that the model can read row by row.
 */

import { inflateRawSync } from 'node:zlib'

import { truncate } from './util.js'

const MAX_ZIP_ENTRY_BYTES = 40 * 1024 * 1024
const MAX_ZIP_TOTAL_BYTES = 80 * 1024 * 1024
const MAX_SHEET_ROWS = 5000
const MAX_SHEET_COLS = 80
const MAX_XLSX_BYTES = 30 * 1024 * 1024

export const TABLE_NOTE =
  '【电子表格】以下是从表格文件提取的内容。每个工作表中第一行是表头（如果第一行不是表头，请把它也当作一条记录），其余每一行是一条记录。请逐行提取所有记录，可输出多个实体，不要遗漏；不要输出表头本身。'

const BUILTIN_DATE_FORMATS = new Set([
  14, 15, 16, 17, 18, 19, 20, 21, 22,
  27, 28, 29, 30, 31, 32, 33, 34, 35, 36,
  45, 46, 47, 50, 51, 52, 53, 54, 55, 56, 57, 58,
])

/** Read a zip central directory without adding a dependency. */
function readZip(buffer) {
  let eocd = -1
  const lower = Math.max(0, buffer.length - 22 - 65535)
  for (let index = buffer.length - 22; index >= lower; index -= 1) {
    if (buffer.readUInt32LE(index) === 0x06054b50) {
      eocd = index
      break
    }
  }
  if (eocd < 0) throw new Error('不是有效的 Excel 文件（缺少 zip 结构）')
  const count = buffer.readUInt16LE(eocd + 10)
  let offset = buffer.readUInt32LE(eocd + 16)
  const entries = new Map()
  for (let index = 0; index < count; index += 1) {
    if (offset + 46 > buffer.length || buffer.readUInt32LE(offset) !== 0x02014b50) break
    const method = buffer.readUInt16LE(offset + 10)
    const compressedSize = buffer.readUInt32LE(offset + 20)
    const uncompressedSize = buffer.readUInt32LE(offset + 24)
    const nameLength = buffer.readUInt16LE(offset + 28)
    const extraLength = buffer.readUInt16LE(offset + 30)
    const commentLength = buffer.readUInt16LE(offset + 32)
    const localOffset = buffer.readUInt32LE(offset + 42)
    const name = buffer.toString('utf8', offset + 46, offset + 46 + nameLength).replace(/^\/+/, '')
    entries.set(name, { method, compressedSize, uncompressedSize, localOffset })
    offset += 46 + nameLength + extraLength + commentLength
  }
  let totalRead = 0
  const read = (name) => {
    const entry = entries.get(String(name || '').replace(/^\/+/, ''))
    if (!entry) return null
    if (entry.uncompressedSize > MAX_ZIP_ENTRY_BYTES) throw new Error('Excel 内部文件超过读取上限')
    const local = entry.localOffset
    if (local + 30 > buffer.length || buffer.readUInt32LE(local) !== 0x04034b50) return null
    const nameLength = buffer.readUInt16LE(local + 26)
    const extraLength = buffer.readUInt16LE(local + 28)
    const start = local + 30 + nameLength + extraLength
    const data = buffer.subarray(start, start + entry.compressedSize)
    let output
    if (entry.method === 0) output = Buffer.from(data)
    else if (entry.method === 8) {
      try { output = inflateRawSync(data, { maxOutputLength: MAX_ZIP_ENTRY_BYTES }) } catch (error) { throw new Error('Excel 内部文件解压后超过读取上限') }
    } else throw new Error('Excel 使用了不支持的压缩方式')
    if (output.length > MAX_ZIP_ENTRY_BYTES) throw new Error('Excel 内部文件解压后超过读取上限')
    if (entry.uncompressedSize && output.length !== entry.uncompressedSize) throw new Error('Excel 内部文件大小不一致')
    totalRead += output.length
    if (totalRead > MAX_ZIP_TOTAL_BYTES) throw new Error('Excel 总解压内容超过读取上限')
    return output
  }
  return { has: (name) => entries.has(String(name || '').replace(/^\/+/, '')), names: () => [...entries.keys()], read }
}

function decodeXml(value) {
  return String(value)
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, number) => String.fromCodePoint(Number(number)))
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, '&')
}

function attrsOf(source) {
  const result = {}
  for (const match of String(source || '').matchAll(/([\w:]+)="([^"]*)"/g)) result[match[1]] = decodeXml(match[2])
  return result
}

function tagValue(source, tag) {
  const match = new RegExp(`<${tag}\\b[^>]*>([\\s\\S]*?)<\\/${tag}>`).exec(String(source || ''))
  return match ? decodeXml(match[1]).trim() : ''
}

function textRuns(source) {
  const runs = [...String(source || '').matchAll(/<t\b[^>]*>([\s\S]*?)<\/t>/g)]
  if (!runs.length) return decodeXml(String(source || '').replace(/<[^>]+>/g, '')).trim()
  return runs.map((match) => decodeXml(match[1])).join('').trim()
}

function sharedStrings(xml) {
  if (!xml) return []
  return [...xml.matchAll(/<si\b[^>]*>([\s\S]*?)<\/si>/g)].map((match) => textRuns(match[1]))
}

function columnIndex(ref) {
  const letters = /^[A-Za-z]+/.exec(String(ref || ''))?.[0] || ''
  let value = 0
  for (const letter of letters.toUpperCase()) value = value * 26 + letter.charCodeAt(0) - 64
  return Math.max(0, value - 1)
}

function isDateCode(code) {
  const text = String(code || '')
    .replace(/"[^"]*"/g, '')
    .replace(/\[[^\]]*\]/g, '')
    .replace(/\\./g, '')
  if (!text.trim()) return false
  return /(^|[^a-z])[ymdhs]/i.test(text) && !/^[#0.,%\s-]+$/.test(text)
}

function builtinDateFormat(id) {
  if (!BUILTIN_DATE_FORMATS.has(id)) return ''
  if (id === 14 || id === 15 || id === 16 || id === 17) return 'yyyy-mm-dd'
  if (id === 22) return 'yyyy-mm-dd hh:mm:ss'
  if (id >= 45 && id <= 47) return 'hh:mm:ss'
  return 'yyyy-mm-dd hh:mm:ss'
}

function styleReader(zip) {
  const xml = zip.read('xl/styles.xml')?.toString('utf8') || ''
  const custom = new Map()
  for (const block of xml.matchAll(/<numFmts\b[^>]*>([\s\S]*?)<\/numFmts>/g)) {
    for (const match of block[1].matchAll(/<numFmt\b([^>]*)\/?>/g)) {
      const attrs = attrsOf(match[1])
      if (attrs.numFmtId) custom.set(Number(attrs.numFmtId), attrs.formatCode || '')
    }
  }
  const xfs = []
  for (const block of xml.matchAll(/<cellXfs\b[^>]*>([\s\S]*?)<\/cellXfs>/g)) {
    for (const match of block[1].matchAll(/<xf\b([^>]*?)(?:\/>|>[\s\S]*?<\/xf>)/g)) {
      const attrs = attrsOf(match[1])
      xfs.push(Number(attrs.numFmtId || 0))
    }
  }
  return (index) => {
    const id = xfs[Number(index) || 0] || 0
    const customCode = custom.get(id) || ''
    const code = customCode || builtinDateFormat(id)
    return { date: Boolean(code) && isDateCode(code), code }
  }
}

function formatExcelDate(serial, code) {
  const value = Number(serial)
  if (!Number.isFinite(value)) return String(serial)
  const date = new Date(Math.round((value - 25569) * 86400000))
  if (Number.isNaN(date.getTime())) return String(serial)
  const day = date.toISOString().slice(0, 10)
  const hasTime = /[hs]/i.test(String(code || '')) || Math.abs(value - Math.trunc(value)) > 0.000001
  if (!hasTime) return day
  return `${day} ${date.toISOString().slice(11, 19)}`
}

function readWorksheet(xml, shared, styleAt) {
  const rows = []
  let maxCol = 0
  for (const rowMatch of String(xml || '').matchAll(/<row\b([^>]*?)(?:\/>|>([\s\S]*?)<\/row>)/g)) {
    const rowAttrs = attrsOf(rowMatch[1])
    const rowIndex = rowAttrs.r ? Number(rowAttrs.r) - 1 : rows.length
    if (!Number.isFinite(rowIndex) || rowIndex < 0 || rowIndex >= MAX_SHEET_ROWS) continue
    const row = rows[rowIndex] || []
    let cursor = 0
    for (const cellMatch of String(rowMatch[2] || '').matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
      const cellAttrs = attrsOf(cellMatch[1])
      const ref = cellAttrs.r || ''
      const colIndex = ref ? columnIndex(ref) : cursor
      cursor = colIndex + 1
      if (colIndex >= MAX_SHEET_COLS) continue
      const body = cellMatch[2] || ''
      const type = cellAttrs.t || ''
      let value = ''
      if (type === 's') {
        const index = Number(tagValue(body, 'v'))
        value = shared[index] || ''
      } else if (type === 'inlineStr') {
        value = textRuns(body)
      } else if (type === 'str') {
        value = tagValue(body, 'v')
      } else if (type === 'b') {
        value = tagValue(body, 'v') === '1' ? 'TRUE' : 'FALSE'
      } else if (type === 'e') {
        value = ''
      } else {
        const raw = tagValue(body, 'v')
        if (raw !== '') {
          const number = Number(raw)
          if (Number.isFinite(number)) {
            const style = styleAt(Number(cellAttrs.s || 0))
            value = style.date ? formatExcelDate(number, style.code) : String(number)
          } else {
            value = raw
          }
        }
      }
      if (value !== '') row[colIndex] = value
      maxCol = Math.max(maxCol, colIndex + 1)
    }
    rows[rowIndex] = row
  }
  const output = []
  for (let index = 0; index < Math.min(rows.length, MAX_SHEET_ROWS); index += 1) {
    const row = rows[index]
    if (!row) continue
    const cells = []
    for (let column = 0; column < Math.min(maxCol, MAX_SHEET_COLS); column += 1) cells.push(row[column] == null ? '' : row[column])
    while (cells.length && String(cells[cells.length - 1] || '').trim() === '') cells.pop()
    if (cells.some((cell) => String(cell || '').trim() !== '')) output.push(cells)
  }
  return output
}

function workbookSheets(zip) {
  const workbook = zip.read('xl/workbook.xml')?.toString('utf8') || ''
  if (!workbook) throw new Error('Excel 缺少 workbook.xml')
  const relsXml = zip.read('xl/_rels/workbook.xml.rels')?.toString('utf8') || ''
  const rels = new Map()
  for (const match of relsXml.matchAll(/<Relationship\b([^>]*)\/?>/g)) {
    const attrs = attrsOf(match[1])
    if (attrs.Id && attrs.Target) rels.set(attrs.Id, attrs.Target)
  }
  const normalize = (target) => {
    const value = String(target || '').replace(/\\/g, '/')
    if (!value) return ''
    if (value.startsWith('/')) return value.slice(1)
    if (value.startsWith('xl/')) return value
    return `xl/${value}`
  }
  const sheets = []
  for (const match of workbook.matchAll(/<sheet\b([^>]*)\/?>/g)) {
    const attrs = attrsOf(match[1])
    const name = attrs.name || `Sheet${sheets.length + 1}`
    const relation = attrs['r:id'] || attrs.id || ''
    let target = normalize(rels.get(relation) || '')
    if (!target) target = `xl/worksheets/sheet${sheets.length + 1}.xml`
    if (zip.has(target)) sheets.push({ name, target })
  }
  if (!sheets.length) {
    for (const name of zip.names().filter((entry) => /^xl\/worksheets\/sheet\d+\.xml$/.test(entry)).sort()) {
      sheets.push({ name: `Sheet${sheets.length + 1}`, target: name })
    }
  }
  return sheets
}

function cleanCell(value) {
  return String(value == null ? '' : value)
    .replace(/[\t\r\n]+/g, ' ')
    .trim()
}

export function spreadsheetText(sheets, { maxChars = 200000, note = TABLE_NOTE, batchLabel = '' } = {}) {
  const parts = []
  if (note) parts.push(note)
  if (batchLabel) parts.push(batchLabel)
  for (const sheet of sheets) {
    if (!sheet || !Array.isArray(sheet.rows) || sheet.rows.length === 0) continue
    parts.push(`### 工作表：${sheet.name || 'Sheet'}`)
    parts.push(sheet.rows.map((row) => row.map(cleanCell).join('\t')).join('\n'))
  }
  return truncate(parts.join('\n\n'), maxChars)
}

export function extractSpreadsheet(bytes, { maxChars = 200000 } = {}) {
  if (!Buffer.isBuffer(bytes)) throw new Error('没有读到 Excel 文件内容')
  if (bytes.byteLength > MAX_XLSX_BYTES) throw new Error('Excel 文件超过 30MB')
  const zip = readZip(bytes)
  const shared = sharedStrings(zip.read('xl/sharedStrings.xml')?.toString('utf8') || '')
  const styleAt = styleReader(zip)
  const sheets = workbookSheets(zip)
    .map((sheet) => ({ name: sheet.name, rows: readWorksheet(zip.read(sheet.target)?.toString('utf8') || '', shared, styleAt) }))
    .filter((sheet) => sheet.rows.length > 0)
  if (!sheets.length) throw new Error('Excel 里没有可读的表格内容')
  return { sheets, text: spreadsheetText(sheets, { maxChars }) }
}

export function parseCsvText(raw, { maxChars = 200000, maxRows = MAX_SHEET_ROWS, maxCols = MAX_SHEET_COLS } = {}) {
  const source = String(raw || '').replace(/^\uFEFF/, '')
  if (!source.trim()) throw new Error('CSV 没有可读文本')
  const firstLine = source.slice(0, source.indexOf('\n') >= 0 ? source.indexOf('\n') : source.length)
  const tabs = (firstLine.match(/\t/g) || []).length
  const commas = (firstLine.match(/,/g) || []).length
  const delimiter = tabs > commas ? '\t' : ','
  const rows = []
  let row = []
  let field = ''
  let quoted = false
  for (let index = 0; index < source.length; index += 1) {
    const character = source[index]
    if (quoted) {
      if (character === '"') {
        if (source[index + 1] === '"') {
          field += '"'
          index += 1
        } else {
          quoted = false
        }
      } else {
        field += character
      }
      continue
    }
    if (character === '"') quoted = true
    else if (character === delimiter) {
      row.push(field)
      field = ''
    } else if (character === '\n' || character === '\r') {
      if (character === '\r' && source[index + 1] === '\n') index += 1
      row.push(field)
      field = ''
      if (row.some((cell) => String(cell).trim() !== '') || rows.length > 0) rows.push(row.slice(0, maxCols))
      row = []
      if (rows.length >= maxRows) break
    } else {
      field += character
    }
  }
  if (rows.length < maxRows && (field !== '' || row.length > 0)) {
    row.push(field)
    if (row.some((cell) => String(cell).trim() !== '')) rows.push(row.slice(0, maxCols))
  }
  if (!rows.length) throw new Error('CSV 没有可读文本')
  const sheet = { name: 'CSV', rows }
  return { sheets: [sheet], text: spreadsheetText([sheet], { maxChars }) }
}

/**
 * Split a table into model-sized batches. Each batch repeats the header row and
 * keeps a batch label so the model knows which rows it is looking at.
 */
export function buildAnalysisBatches(sheets, { rowsPerBatch = 5, maxRows = 300, maxChars = 16000 } = {}) {
  const list = Array.isArray(sheets) ? sheets.filter((sheet) => sheet && Array.isArray(sheet.rows) && sheet.rows.length > 1) : []
  const totalRows = list.reduce((sum, sheet) => sum + Math.max(0, sheet.rows.length - 1), 0)
  if (totalRows <= rowsPerBatch) return null
  const batches = []
  let processed = 0
  for (const sheet of list) {
    const header = sheet.rows[0] || []
    const data = sheet.rows.slice(1)
    for (let start = 0; start < data.length && processed < maxRows; start += rowsPerBatch) {
      const take = Math.min(rowsPerBatch, data.length - start, maxRows - processed)
      if (take <= 0) break
      const rows = [header, ...data.slice(start, start + take)]
      const label = `【第 ${batches.length + 1} 批】工作表「${sheet.name || 'Sheet'}」第 ${start + 1}-${start + take} 行（该表共 ${data.length} 行）`
      batches.push({
        text: spreadsheetText([{ name: sheet.name, rows }], { maxChars, batchLabel: label }),
        sheet: sheet.name,
        from: start + 1,
        to: start + take,
      })
      processed += take
    }
  }
  if (!batches.length) return null
  return { batches, totalRows, processedRows: processed, truncated: processed < totalRows }
}
