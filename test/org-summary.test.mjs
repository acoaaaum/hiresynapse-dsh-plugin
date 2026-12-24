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

async function orgService() {
  const [{ HireSynapseService }, { createEntity }, { addOutput }] = await Promise.all([
    import('../lib/service.js'),
    import('../lib/entities.js'),
    import('../lib/outputs.js'),
  ])
  const root = await tempDir('hiresynapse-org-summary-')
  const ctx = { logger: { warn() {}, info() {}, error() {} }, get() {} }
  const service = new HireSynapseService(ctx, { dataDir: path.join(root, 'data'), autoScanMinutes: 0 })
  await service.ensureReady()
  const source = path.join(root, 'source')
  await mkdir(source, { recursive: true })
  await service.connectSource(source, { startScan: false })
  const client = createEntity(service.db, service.rules, { type: 'client', data: { name: '星河机器人' } })
  const node = await service.handleRpc('org/node/save', { entityId: client.id, name: '算法平台组', parentId: null })
  return { root, service, client, node, createEntity, addOutput, ctx }
}

test('org member summary prefers a linked talent and exposes silent source metadata', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const { root, service, client, node, createEntity, addOutput } = await orgService()
  try {
    const talent = createEntity(service.db, service.rules, {
      type: 'talent',
      data: { name: '王小明', current_title: '算法负责人', current_company: '星河机器人' },
    })
    addOutput(service.db, {
      scopeType: 'entity', scopeId: talent.id, kind: 'profile_talent',
      content: '核心优势：主导过机器人运动控制与感知算法平台建设。',
    })
    let captured = null
    service.ai.complete = async (request) => {
      captured = request
      return { text: '“负责机器人算法平台建设的技术负责人。”' }
    }
    const before = service.db.get('SELECT COUNT(*) AS n FROM company_org_members').n
    const result = await service.handleRpc('org/member/summary', {
      entityId: client.id,
      member: {
        name: '王小明', title: '算法负责人', nodeId: node.id, tags: ['机器人', '算法'],
        internalNote: '团队核心骨干', talentId: talent.id,
        profiles: [{ platform: 'LinkedIn', url: 'https://example.com/should-not-be-read' }],
      },
    })
    assert.equal(result.summary, '负责机器人算法平台建设的技术负责人。')
    assert.equal(result.source, 'talent')
    assert.equal(result.sourceTalentId, talent.id)
    assert.equal(result.sourceUrl, '')
    assert.ok(result.generatedAt)
    assert.ok(captured && captured.user.includes('人才档案：王小明'))
    assert.ok(captured.user.includes('主导过机器人运动控制与感知算法平台建设'))
    assert.ok(captured.user.includes('<role_context>'))
    assert.ok(!captured.user.includes('should-not-be-read'), 'linked talent takes priority over homepage links')
    assert.ok(captured.system.includes('不要写来源说明'))
    assert.equal(service.db.get('SELECT COUNT(*) AS n FROM company_org_members').n, before, 'generation does not save the member')
  } finally {
    service.dispose()
    await cleanup(root)
  }
})

test('org member summary falls back to role context and rejects members with no usable detail', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const { root, service, client, node } = await orgService()
  try {
    let captured = null
    service.ai.complete = async (request) => {
      captured = request
      return { text: '负责机器人算法平台组的招聘与人才发展工作。' }
    }
    const result = await service.handleRpc('org/member/summary', {
      entityId: client.id,
      member: {
        name: '林晓', title: 'HR 业务伙伴', nodeId: node.id,
        tags: ['组织建设', '人才发展'], internalNote: '支持算法平台团队',
      },
    })
    assert.equal(result.source, 'role')
    assert.equal(result.sourceUrl, '')
    assert.equal(result.sourceTalentId, '')
    assert.ok(captured && captured.user.includes('职位：HR 业务伙伴'))
    assert.ok(captured.user.includes('所属节点：算法平台组'))
    assert.ok(captured.user.includes('标签：组织建设、人才发展'))

    await assert.rejects(
      () => service.handleRpc('org/member/summary', { entityId: client.id, member: { name: '只有姓名' } }),
      /缺少可生成简介的信息/,
    )
  } finally {
    service.dispose()
    await cleanup(root)
  }
})

test('org member summary reads a homepage link before falling back to web search', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const { root, service, client, node, ctx } = await orgService()
  const priorFetch = globalThis.fetch
  try {
    let captured = null
    service.ai.complete = async (request) => {
      captured = request
      return { text: '长期负责机器人算法平台研发工作的技术负责人。' }
    }
    const priorGet = ctx.get
    let fetchedUrl = ''
    let webRuntimeFetchCalled = false
    ctx.get = (key) => key === 'web' ? {
      fetch: async (request) => {
        webRuntimeFetchCalled = true
        throw new Error('the unguarded DSH web.fetch must not be called for member profile URLs')
      },
      search: async () => { throw new Error('search should not run when a homepage succeeds') },
    } : priorGet(key)
    globalThis.fetch = async (request) => {
      fetchedUrl = String(request)
      return {
        status: 200, ok: true,
        headers: new Headers({ 'content-type': 'text/html' }),
        body: null,
        text: async () => `<html><body><h1>林晓</h1><p>${'机器人算法平台研发与团队管理经验。'.repeat(12)}</p></body></html>`,
      }
    }
    const result = await service.handleRpc('org/member/summary', {
      entityId: client.id,
      member: {
        name: '林晓', title: '算法平台负责人', nodeId: node.id,
        profiles: [{ platform: '个人主页', url: 'http://93.184.216.34/linxiao' }],
      },
    })
    assert.equal(result.source, 'homepage')
    assert.equal(result.sourceUrl, 'http://93.184.216.34/linxiao')
    assert.equal(fetchedUrl, 'http://93.184.216.34/linxiao')
    assert.equal(webRuntimeFetchCalled, false, 'member profile URLs bypass the unguarded DSH web.fetch')
    assert.ok(captured && captured.user.includes('机器人算法平台研发与团队管理经验'))
    assert.ok(captured.user.includes('算法平台负责人'))
  } finally {
    globalThis.fetch = priorFetch
    service.dispose()
    await cleanup(root)
  }
})

test('org member summary blocks private homepage URLs before any external fetch', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const { root, service, client, node, ctx } = await orgService()
  const priorFetch = globalThis.fetch
  try {
    let globalFetchCalled = false
    let webRuntimeFetchCalled = false
    ctx.get = (key) => key === 'web' ? {
      fetch: async () => { webRuntimeFetchCalled = true; throw new Error('should not run') },
      search: async () => { throw new Error('should not run') },
    } : null
    globalThis.fetch = async () => { globalFetchCalled = true; throw new Error('private URL must be rejected before fetch') }
    service.ai.complete = async () => ({ text: '负责机器人算法平台建设的技术负责人。' })
    const result = await service.handleRpc('org/member/summary', {
      entityId: client.id,
      member: {
        name: '林晓', title: '算法平台负责人', nodeId: node.id,
        profiles: [{ platform: '内部链接', url: 'http://127.0.0.1:4312/admin' }],
      },
    })
    assert.equal(result.source, 'role')
    assert.equal(result.sourceUrl, '')
    assert.equal(webRuntimeFetchCalled, false)
    assert.equal(globalFetchCalled, false, 'private URL is rejected before a network request is issued')
  } finally {
    globalThis.fetch = priorFetch
    service.dispose()
    await cleanup(root)
  }
})

test('org member summary falls back to web search and records the top source URL', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const { root, service, client, ctx } = await orgService()
  try {
    let captured = null
    let searched = null
    service.ai.complete = async (request) => {
      captured = request
      return { text: '专注于机器人感知与运动控制研究的算法专家。' }
    }
    const priorGet = ctx.get
    ctx.get = (key) => key === 'web' ? {
      fetch: async () => { throw new Error('blocked') },
      search: async (request) => {
        searched = request
        return {
          content: '林晓是机器人算法方向的技术负责人。', truncated: false,
          sources: [{ title: '团队介绍', url: 'https://news.example.com/linxiao', snippet: '负责感知与控制算法。' }],
        }
      },
    } : priorGet(key)
    const result = await service.handleRpc('org/member/summary', {
      entityId: client.id,
      member: { name: '林晓', title: '算法负责人' },
    })
    assert.equal(result.source, 'web')
    assert.equal(result.sourceUrl, 'https://news.example.com/linxiao')
    assert.ok(searched && searched.query.includes('林晓'))
    assert.ok(captured && captured.user.includes('负责感知与控制算法'))
  } finally {
    service.dispose()
    await cleanup(root)
  }
})

test('org member save keeps summary source metadata and structured homepage fields without exposing it', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const { root, service, client, node, createEntity } = await orgService()
  try {
    const talent = createEntity(service.db, service.rules, { type: 'talent', data: { name: '王小明' } })
    const saved = await service.handleRpc('org/member/save', {
      entityId: client.id, nodeId: node.id, name: '王小明', title: '算法负责人', status: 'connected',
      tags: '机器人, 算法', isPublic: true,
      profiles: [{ platform: 'LinkedIn', url: 'https://www.linkedin.com/in/xiaoming', handle: 'xiaoming' }],
      homepageMeta: {
        summary: '负责机器人算法平台建设的技术负责人。',
        location: '上海', background: '教育：某大学 · 硕士',
        summary_source: 'talent', summary_source_url: '', summary_talent_id: talent.id,
        summary_generated_at: '2026-01-02T03:04:05.000Z', summary_confirmed_at: '2026-01-03T03:04:05.000Z',
      },
      talentId: talent.id,
    })
    const meta = JSON.parse(saved.homepage_meta)
    const profiles = JSON.parse(saved.profiles)
    assert.equal(meta.summary, '负责机器人算法平台建设的技术负责人。')
    assert.equal(meta.summary_source, 'talent')
    assert.equal(meta.summary_talent_id, talent.id)
    assert.equal(meta.summary_confirmed_at, '2026-01-03T03:04:05.000Z')
    assert.equal(meta.background, '教育：某大学 · 硕士')
    assert.equal(meta.location, '上海')
    assert.equal(profiles[0].platform, 'LinkedIn')
    assert.equal(profiles[0].url, 'https://www.linkedin.com/in/xiaoming')
  } finally {
    service.dispose()
    await cleanup(root)
  }
})
