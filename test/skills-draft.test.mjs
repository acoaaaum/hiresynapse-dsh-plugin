import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { registerHooks } from 'node:module'
import test from 'node:test'

import { cleanup, tempDir } from './helpers.mjs'

const hooksAvailable = typeof registerHooks === 'function'
if (hooksAvailable) {
  registerHooks({
    resolve(specifier, context, nextResolve) {
      if (specifier === '@deepseek-ai/dsh-llm') {
        return {
          url: 'data:text/javascript,export const createSystemMessage=(value)=>value;export const createUserMessage=(value)=>value',
          shortCircuit: true,
        }
      }
      return nextResolve(specifier, context)
    },
  })
}

async function draftService() {
  const [{ HireSynapseService }] = await Promise.all([import('../lib/service.js')])
  const root = await tempDir('hiresynapse-skill-draft-')
  const ctx = { logger: { warn() {}, info() {}, error() {} }, get() {} }
  const service = new HireSynapseService(ctx, { dataDir: path.join(root, 'data'), autoScanMinutes: 0 })
  await service.ensureReady()
  return { root, service }
}

test('skill draft turns a request into an editable draft using the current prompt contract', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const { root, service } = await draftService()
  try {
    let called = null
    service.ai.completeJson = async (request) => {
      called = request
      return { payload: {
        title: '面试亮点提炼',
        description: '提炼候选人最值得追问的三个亮点',
        category: 'talent',
        prompt: '请根据以下资料提炼亮点。\n<entity>{{entity_json}}</entity>\n<source>{{source_text}}</source>\n<notes>{{notes}}</notes>\n今天：{{today}}',
      } }
    }
    const result = await service.handleRpc('skills/draft', { description: '从候选人项目经历抽三个亮点，并给出追问问题' })
    assert.ok(result.skill.id.startsWith('skill_'))
    assert.equal(result.skill.title, '面试亮点提炼')
    assert.equal(result.skill.category, 'talent')
    assert.equal(result.skill.destination, 'auto')
    assert.ok(result.skill.prompt.includes('{{entity_json}}'))
    assert.ok(called && called.user.includes('从候选人项目经历抽三个亮点，并给出追问问题'))
    assert.ok(called.user.includes('{{entity_json}}'))
    assert.ok(called.user.includes('{{notes}}'))
  } finally {
    service.dispose()
    await cleanup(root)
  }
})

test('skill draft rejects invalid placeholder variables instead of saving a broken skill', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const { root, service } = await draftService()
  try {
    service.ai.completeJson = async () => ({ payload: { title: '坏草稿', description: '', category: 'common', prompt: '请读取 {{candidate_name}} 的资料' } })
    await assert.rejects(() => service.handleRpc('skills/draft', { description: '测试' }), /不支持的变量/)
  } finally {
    service.dispose()
    await cleanup(root)
  }
})

test('pipeline skill drafts may use job_json but not record-only variables', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const { root, service } = await draftService()
  try {
    let called = null
    service.ai.completeJson = async (request) => {
      called = request
      return { payload: {
        title: '职位匹配对比',
        description: '对比人才与职位',
        category: 'pipeline',
        prompt: '对比人才与职位。\n<talent>{{ entity_json }}</talent>\n<job>{{ job_json }}</job>\n<notes>{{notes}}</notes>\n今天：{{today}}',
      } }
    }
    const result = await service.handleRpc('skills/draft', { description: '对比候选人与职位要求' })
    assert.equal(result.skill.category, 'pipeline')
    assert.ok(result.skill.prompt.includes('{{job_json}}'))
    assert.equal(result.skill.prompt.includes('{{ job_json }}'), false, 'whitespace placeholders are normalized')
    assert.ok(called && called.user.includes('pipeline 可用：{{entity_json}}、{{job_json}}、{{notes}}、{{today}}'))
    assert.ok(called.user.includes('job_json'))

    service.ai.completeJson = async () => ({ payload: {
      title: '错误的流程技能', description: '', category: 'pipeline',
      prompt: '读取 {{source_text}} 后分析',
    } })
    await assert.rejects(() => service.handleRpc('skills/draft', { description: '测试' }), /不支持的变量.*source_text/)
  } finally {
    service.dispose()
    await cleanup(root)
  }
})


test('pipeline generation reads the matching quick skill and preserves existing output history', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const [{ HireSynapseService }, { createEntity }, { createPipeline }] = await Promise.all([
    import('../lib/service.js'),
    import('../lib/entities.js'),
    import('../lib/pipelines.js'),
  ])
  const root = await tempDir('hiresynapse-pipeline-skill-')
  const ctx = { logger: { warn() {}, info() {}, error() {} }, get() {} }
  const service = new HireSynapseService(ctx, { dataDir: path.join(root, 'data'), autoScanMinutes: 0 })
  try {
    await service.ensureReady()
    const source = path.join(root, 'source')
    await mkdir(source, { recursive: true })
    await service.connectSource(source, { startScan: false })
    const talent = createEntity(service.db, service.rules, { type: 'talent', data: { name: '测试人才' } })
    const job = createEntity(service.db, service.rules, { type: 'job', data: { title: '测试职位' } })
    const { pipeline } = createPipeline(service.db, service.rules, { talentId: talent.id, jobId: job.id })
    const request = await service.buildGenerationRequest('pipeline', pipeline.id, 'match')
    assert.ok(request.user.includes('测试人才'))
    assert.ok(request.user.includes('测试职位'))
    assert.ok(request.user.includes('匹配度评分'))
    assert.equal(service.rules.prompts.match, undefined)
    service.ai.complete = async () => ({ text: '## 匹配分析\n匹配度 90', finish: 'stop' })
    const generated = await service.generateFor('pipeline', pipeline.id, 'match', { force: true })
    assert.equal(generated.output.kind, 'match')
    assert.ok(generated.output.content.includes('匹配度 90'))
    service.rules.skills = service.rules.skills.filter((skill) => skill.id !== 'match')
    await assert.rejects(() => service.buildGenerationRequest('pipeline', pipeline.id, 'match'), /快捷技能不存在/)
  } finally {
    service.dispose()
    await cleanup(root)
  }
})

test('sourcing match uses talent and job context without creating a pipeline', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const [{ HireSynapseService }, { createEntity }] = await Promise.all([
    import('../lib/service.js'),
    import('../lib/entities.js'),
  ])
  const root = await tempDir('hiresynapse-sourcing-match-')
  const ctx = { logger: { warn() {}, info() {}, error() {} }, get() {} }
  const service = new HireSynapseService(ctx, { dataDir: path.join(root, 'data'), autoScanMinutes: 0 })
  try {
    await service.ensureReady()
    const source = path.join(root, 'source')
    await mkdir(source, { recursive: true })
    await service.connectSource(source, { startScan: false })
    const talent = createEntity(service.db, service.rules, { type: 'talent', data: { name: '测试人才' } })
    const job = createEntity(service.db, service.rules, { type: 'job', data: { title: '测试职位' } })
    const added = await service.handleRpc('sourcing/add', { jobId: job.id, talentId: talent.id })
    await service.handleRpc('sourcing/contact', { id: added.id, status: 'interested', channel: '电话', body: '候选人对这个方向感兴趣' })
    assert.equal(service.db.get('SELECT COUNT(*) AS n FROM pipelines WHERE job_id = ? AND talent_id = ?', job.id, talent.id).n, 0)
    const request = await service.buildGenerationRequest('sourcing', added.id, 'match')
    assert.ok(request.user.includes('测试人才'))
    assert.ok(request.user.includes('测试职位'))
    assert.ok(request.user.includes('寻访状态：有意向'))
    assert.ok(request.user.includes('候选人对这个方向感兴趣'))
    service.ai.complete = async () => ({ text: '## 寻访匹配\n匹配度 88', finish: 'stop' })
    const generated = await service.generateFor('sourcing', added.id, 'match', { force: true })
    assert.equal(generated.output.scope_type, 'sourcing')
    const outputs = await service.handleRpc('ai/outputs', { scopeType: 'sourcing', scopeId: added.id })
    assert.equal(outputs.length, 1)
    assert.equal(service.db.get('SELECT COUNT(*) AS n FROM pipelines WHERE job_id = ? AND talent_id = ?', job.id, talent.id).n, 0)
  } finally {
    service.dispose()
    await cleanup(root)
  }
})
