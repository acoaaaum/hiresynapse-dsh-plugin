import assert from 'node:assert/strict'
import test from 'node:test'

import { ensureCompanyWiki, applyCompanyWikiUpdates, listCompanyWiki, saveCompanyWikiSection } from '../lib/company-wiki.js'
import { createEntity } from '../lib/entities.js'
import { cleanup, freshDb, rules, tempDir } from './helpers.mjs'

test('company wiki creates default sections and revisions', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  try {
    const company = createEntity(db, rules(), { type: 'client', data: { name: '测试公司', is_customer: false } })
    const first = ensureCompanyWiki(db, company.id)
    assert.equal(first.sections.length, 4)
    const target = first.sections[0]
    saveCompanyWikiSection(db, company.id, { id: target.id, title: target.title, content: '人工内容' })
    const after = listCompanyWiki(db, company.id)
    assert.equal(after.sections.find((section) => section.id === target.id).content, '人工内容')
    assert.ok(after.revisions.some((revision) => revision.after_content === '人工内容'))
    applyCompanyWikiUpdates(db, company.id, [{ title: '核心业务和商业模式', content: 'AI 补充内容' }], { origin: 'ai', source: '测试材料' })
    const applied = listCompanyWiki(db, company.id)
    assert.equal(applied.sections.find((section) => section.title === '核心业务和商业模式').content, 'AI 补充内容')
  } finally {
    db.close()
    await cleanup(dir)
  }
})
