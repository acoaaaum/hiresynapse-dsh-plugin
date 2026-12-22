import assert from 'node:assert/strict'
import test from 'node:test'

import { DEFAULT_RULES } from '../lib/defaults.js'
import { mergeRules } from '../lib/rules.js'
import { DEFAULT_TAXONOMY, candidateDomains, flattenTaxonomy, normalizeTagOutput, taxonomyCatalog, validateTaxonomy } from '../lib/taxonomy.js'

test('taxonomy has unique ids and complete leaf definitions', () => {
  assert.equal(flattenTaxonomy(DEFAULT_TAXONOMY).length, 42)
  assert.deepEqual(validateTaxonomy(DEFAULT_TAXONOMY), [])
  for (const { node } of flattenTaxonomy(DEFAULT_TAXONOMY)) {
    assert.ok(node.summary)
    assert.ok(node.definition.includes('## 定义'))
    assert.ok(node.definition.includes('## 边界判定'))
  }
})

test('tag output is validated against leaf nodes', () => {
  const result = normalizeTagOutput({ tags: [
    { id: 'ai-infra.training', confidence: 0.9, evidence: 'Megatron' },
    { id: 'ai-infra', confidence: 0.8 },
    { id: 'unknown.tag', confidence: 0.9 },
    { id: 'ai-infra.training', confidence: 0.7 },
    { id: 'ai-infra.inference', confidence: 0.4 },
  ] }, DEFAULT_TAXONOMY)
  assert.equal(result.domain, 'ai-infra')
  assert.deepEqual(result.tags.map((tag) => tag.id), ['ai-infra.training', 'ai-infra.inference'])
  assert.ok(result.warnings.length >= 1)
})

test('tags may span domains while the primary domain stays single', () => {
  const result = normalizeTagOutput({ domain: 'model-algo', tags: [
    { id: 'model-algo.pretraining', confidence: 0.9 },
    { id: 'ai-infra.training', confidence: 0.8 },
  ] }, DEFAULT_TAXONOMY)
  assert.equal(result.domain, 'model-algo')
  assert.deepEqual(result.tags.map((tag) => tag.id), ['model-algo.pretraining', 'ai-infra.training'])
  const noDomain = normalizeTagOutput({ tags: [{ id: 'ai-infra.training' }] }, DEFAULT_TAXONOMY)
  assert.equal(noDomain.domain, 'ai-infra')
})

test('rules migration removes old fields and dictionaries', () => {
  const rules = mergeRules({
    fields: {
      talent: [{ id: 'name', label: '姓名', type: 'text' }, { id: 'tags', label: '旧标签', type: 'tags' }],
      job: [{ id: 'title', label: '职位', type: 'text' }, { id: 'function', label: '职能', type: 'ref', dict: 'functions' }],
      client: [{ id: 'name', label: '公司', type: 'text' }, { id: 'industry', label: '行业', type: 'ref', dict: 'industries' }],
    },
    dictionaries: { industries: { label: '行业' }, functions: { label: '职能' } },
  })
  assert.equal(rules.fields.job.some((field) => field.id === 'function'), false)
  assert.equal(rules.fields.client.some((field) => field.id === 'industry'), true)
  assert.equal(rules.fields.job.find((field) => field.id === 'domain').type, 'taxonomy_domain')
  assert.equal(rules.fields.job.find((field) => field.id === 'tags').type, 'taxonomy')
  assert.equal(rules.fields.talent.find((field) => field.id === 'tags').type, 'taxonomy')
  assert.equal('industries' in rules.dictionaries, false)
  assert.equal('functions' in rules.dictionaries, false)
})

test('catalog exposes ids and summaries; candidate domains use aliases', () => {
  const compact = taxonomyCatalog(DEFAULT_TAXONOMY)
  assert.match(compact, /AI Infra/)
  assert.match(compact, /ai-infra.training/)
  assert.match(compact, /训练框架/)
  const domains = candidateDomains(DEFAULT_TAXONOMY, '做过 Megatron-LM 训练框架和 MFU 优化')
  assert.equal(domains[0].id, 'ai-infra')
  assert.ok(DEFAULT_RULES.prompts.tagging)
})
