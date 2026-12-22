import assert from 'node:assert/strict'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import { extractDocument } from '../lib/extract.js'
import { buildAnalysisBatches, parseCsvText } from '../lib/sheet.js'

const root = path.dirname(fileURLToPath(import.meta.url))
const fixture = path.join(root, 'fixtures', 'sample.xlsx')

test('xlsx extraction keeps sheets, headers, values and dates', async () => {
  const result = await extractDocument({ absPath: fixture, ext: 'xlsx', size: 0 }, { maxTextChars: 100000 })
  assert.equal(result.ok, true)
  assert.equal(result.method, 'xlsx')
  assert.ok(Array.isArray(result.tables))
  assert.deepEqual(result.tables.map((sheet) => sheet.name), ['人才', '职位', '说明'])
  assert.deepEqual(result.tables[0].rows[0], ['姓名', '电话', '城市', '学历', '期望薪资', '出生日期'])
  assert.equal(result.tables[0].rows[1][0], '张三')
  assert.equal(result.tables[0].rows[1][5], '1989-01-15')
  assert.match(result.text, /### 工作表：人才/)
  assert.match(result.text, /张三\t13800138000\t上海/)
})

test('csv extraction produces a table and can be batched', async () => {
  const lines = ['姓名,城市,期望薪资']
  for (let index = 1; index <= 12; index += 1) lines.push(`候选人${index},上海,${20000 + index * 1000}`)
  const parsed = parseCsvText(lines.join('\n'))
  assert.equal(parsed.sheets[0].rows.length, 13)
  const batches = buildAnalysisBatches(parsed.sheets, { rowsPerBatch: 5 })
  assert.equal(batches.totalRows, 12)
  assert.equal(batches.processedRows, 12)
  assert.equal(batches.batches.length, 3)
  assert.equal(batches.truncated, false)
  assert.match(batches.batches[0].text, /姓名\t城市\t期望薪资/)
  assert.match(batches.batches[1].text, /第 2 批/)
})

test('batching stops at maxRows and reports truncation', () => {
  const rows = [['姓名', '城市']]
  for (let index = 0; index < 40; index += 1) rows.push([`人才${index}`, '北京'])
  const batches = buildAnalysisBatches([{ name: '人才', rows }], { rowsPerBatch: 5, maxRows: 23 })
  assert.equal(batches.processedRows, 23)
  assert.equal(batches.truncated, true)
  assert.equal(batches.batches.length, 5)
})

test('csv with quoted separators and newlines parses correctly', () => {
  const parsed = parseCsvText('姓名,备注\n张三,"第一行\n第二行, 含逗号"')
  assert.equal(parsed.sheets[0].rows[1][1], '第一行\n第二行, 含逗号')
})
