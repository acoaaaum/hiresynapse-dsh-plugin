/**
 * Text extraction. The extractor chain is injected so unit tests can drive
 * every fallback without a real LibreOffice or poppler install.
 */

import { readFile } from 'node:fs/promises'

import { extractSpreadsheet, parseCsvText } from './sheet.js'
import { stripHtml, truncate } from './util.js'

const TEXT_EXT = new Set(['txt', 'md', 'markdown', 'html', 'htm'])
const OFFICE_EXT = new Set(['doc', 'docx', 'odt', 'rtf'])
const SHEET_EXT = new Set(['xls', 'xlsx', 'xlsm', 'csv', 'tsv', 'ods'])
const SLIDE_EXT = new Set(['ppt', 'pptx', 'odp'])
const IMAGE_EXT = new Set(['png', 'jpg', 'jpeg', 'webp', 'gif'])

export const PARSEABLE_EXT = new Set([...TEXT_EXT, ...OFFICE_EXT, ...SHEET_EXT, 'pdf'])

export function classifyExt(ext) {
  const value = String(ext || '').toLowerCase()
  if (TEXT_EXT.has(value)) return 'text'
  if (OFFICE_EXT.has(value)) return 'office'
  if (value === 'pdf') return 'pdf'
  if (SHEET_EXT.has(value)) return 'sheet'
  if (SLIDE_EXT.has(value)) return 'slide'
  if (IMAGE_EXT.has(value)) return 'image'
  return 'other'
}

export async function extractDocument(
  { absPath, ext, size },
  { officeToText = null, runCommand = null, maxBytes = 2 * 1024 * 1024, maxTextChars = 200000 } = {},
) {
  const kind = classifyExt(ext)
  if (kind === 'text') {
    const raw = await readFile(absPath, 'utf8').catch(() => '')
    const text = ext === 'html' || ext === 'htm' ? stripHtml(raw) : raw
    if (!text.trim()) return { ok: false, reason: '文件没有可读文本' }
    return { ok: true, text: truncate(text, maxTextChars), method: 'read' }
  }
  if (kind === 'office') {
    if (officeToText) {
      try {
        const text = await officeToText(absPath, ext)
        if (text && text.trim().length > 40) return { ok: true, text: truncate(text, maxTextChars), method: 'officeKit' }
      } catch {}
    }
    if (runCommand) {
      try {
        const stdout = await runCommand('textutil', ['-convert', 'txt', '-stdout', absPath], { timeout: 30000 })
        if (stdout && stdout.trim().length > 40) return { ok: true, text: truncate(stdout, maxTextChars), method: 'textutil' }
      } catch {}
    }
    return { ok: false, reason: 'Word/RTF 文本抽取不可用（缺少 Office 转换能力或 textutil）' }
  }
  if (kind === 'pdf') {
    if (runCommand) {
      try {
        const stdout = await runCommand('pdftotext', ['-raw', '-enc', 'UTF-8', absPath, '-'], { timeout: 45000 })
        const text = String(stdout || '')
        if (text.trim().length >= 80) return { ok: true, text: truncate(text, maxTextChars), method: 'pdftotext' }
        if (text.trim()) return { ok: true, text: truncate(text, maxTextChars), method: 'pdftotext' }
      } catch {}
    }
    return { ok: false, reason: 'PDF 文本抽取不可用（缺少 pdftotext，且没有可用的视觉兜底）' }
  }
  if (kind === 'sheet') {
    const value = String(ext || '').toLowerCase()
    if (value === 'csv' || value === 'tsv') {
      const bytes = await readFile(absPath).catch(() => null)
      if (!bytes) return { ok: false, reason: '读取 CSV 文件失败' }
      let raw = bytes.toString('utf8')
      if (raw.includes('\uFFFD')) {
        try {
          const fallback = new TextDecoder('gbk').decode(bytes)
          if (!fallback.includes('\uFFFD')) raw = fallback
        } catch {}
      }
      try {
        const parsed = parseCsvText(raw, { maxChars: maxTextChars })
        return { ok: true, text: parsed.text, tables: parsed.sheets, method: 'csv' }
      } catch (error) {
        return { ok: false, reason: `CSV 解析失败：${error.message}` }
      }
    }
    if (value === 'xlsx' || value === 'xlsm') {
      const bytes = await readFile(absPath).catch(() => null)
      if (!bytes) return { ok: false, reason: '读取 Excel 文件失败' }
      try {
        const parsed = extractSpreadsheet(bytes, { maxChars: maxTextChars })
        return { ok: true, text: parsed.text, tables: parsed.sheets, method: 'xlsx' }
      } catch (error) {
        return { ok: false, reason: `Excel 解析失败：${error.message}` }
      }
    }
    if (officeToText) {
      try {
        const text = await officeToText(absPath, ext)
        if (text && text.trim().length > 20) return { ok: true, text: truncate(text, maxTextChars), method: 'officeKit' }
      } catch {}
    }
    return {
      ok: false,
      unsupported: true,
      reason: '暂不支持旧版 .xls / .ods 表格，请在 Excel 中另存为 .xlsx 或 .csv',
    }
  }
  if (kind === 'slide') return { ok: false, unsupported: true, reason: '演示文稿当前只作附件预览' }
  if (kind === 'image') return { ok: false, unsupported: true, reason: '图片当前只作附件' }
  return { ok: false, unsupported: true, reason: '不支持的文件类型' }
}

export { TEXT_EXT, OFFICE_EXT, SHEET_EXT, SLIDE_EXT, IMAGE_EXT }
