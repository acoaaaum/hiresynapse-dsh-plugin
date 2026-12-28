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

function fakeLlm(captured, replies = ['ok']) {
  let index = 0
  return {
    stream(options) {
      captured.push(options)
      const reply = replies[Math.min(index++, replies.length - 1)]
      return (async function* () {
        yield { type: 'text-delta', text: reply }
        yield { type: 'finish', reason: { kind: 'stop' } }
      })()
    },
  }
}

test('AI client sends a stable background session id and honors an explicit task id', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const { createAiClient } = await import('../lib/ai.js')
  const captured = []
  const llm = fakeLlm(captured)
  const client = createAiClient({
    getLlm: () => llm,
    getModel: () => ({ provider: 'opencode-go', model: 'deepseek-v4.1-flash' }),
    getSessionId: () => 'hiresynapse-v1-ws-default-workbench',
  })
  assert.equal((await client.complete({ user: 'hello' })).text, 'ok')
  assert.equal(captured[0].provider, 'opencode-go')
  assert.equal(captured[0].model, 'deepseek-v4.1-flash')
  assert.equal(captured[0].sessionId, 'hiresynapse-v1-ws-default-workbench')
  await client.complete({ user: 'hello', sessionId: 'hiresynapse-v1-ws-default-document-doc_1' })
  assert.equal(captured[1].sessionId, 'hiresynapse-v1-ws-default-document-doc_1')

  const plain = createAiClient({ getLlm: () => llm, getModel: () => ({ provider: 'deepseek-account', model: 'deepseek-v4.1-flash' }) })
  await plain.complete({ user: 'hello' })
  assert.equal(Object.hasOwn(captured[2], 'sessionId'), false, 'callers without a session keep the previous option shape')
})

test('AI client reuses the same session id when completeJson retries an invalid reply', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const { createAiClient } = await import('../lib/ai.js')
  const captured = []
  const llm = fakeLlm(captured, ['not valid json', '{"ok":true}'])
  const client = createAiClient({
    getLlm: () => llm,
    getModel: () => ({ provider: 'opencode-go', model: 'deepseek-v4.1-flash' }),
    getSessionId: () => 'unused-default',
  })
  const result = await client.completeJson({ user: 'return json', sessionId: 'hiresynapse-v1-ws-default-document-doc_retry' })
  assert.deepEqual(result.payload, { ok: true })
  assert.equal(captured.length, 2)
  assert.equal(captured[0].sessionId, 'hiresynapse-v1-ws-default-document-doc_retry')
  assert.equal(captured[1].sessionId, captured[0].sessionId)
})

test('background document analysis through the service passes an opencode-go session id', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const { HireSynapseService } = await import('../lib/service.js')
  const root = await tempDir('hiresynapse-ai-session-')
  const captured = []
  const llm = fakeLlm(captured, ['{"entities":[]}'])
  const ctx = {
    logger: { warn() {}, info() {}, error() {} },
    get(key) {
      if (key === 'llm') return llm
      if (key === 'agentDefaultModel') {
        return { currentSelection: () => ({ provider: 'opencode-go', model: 'deepseek-v4.1-flash' }) }
      }
      return undefined
    },
  }
  const service = new HireSynapseService(ctx, { dataDir: path.join(root, 'data'), autoScanMinutes: 0 })
  try {
    await service.ensureReady()
    const source = path.join(root, 'source')
    await mkdir(source, { recursive: true })
    await service.connectSource(source, { startScan: false })
    const document = { id: 'doc_ai_session', name: '测试简历.pdf', rel_path: '人才/测试简历.pdf', hash: 'hash-ai-session' }
    const first = await service.analyzeText(document, '第一份测试文本')
    const second = await service.analyzeText(document, '第二份测试文本', { cacheKey: 'hash-ai-session-2' })
    assert.equal(first.cached, false)
    assert.equal(second.cached, false)
    assert.equal(captured.length, 2)
    assert.equal(captured[0].provider, 'opencode-go')
    assert.equal(captured[0].model, 'deepseek-v4.1-flash')
    assert.match(captured[0].sessionId, /^hiresynapse-v1-[a-z0-9]+-document-doc_ai_session$/)
    assert.equal(captured[1].sessionId, captured[0].sessionId, 're-processing the same document keeps its routing session stable')
    assert.equal(captured[0].sessionId, service.aiSessionId('document-doc_ai_session'))
  } finally {
    service.dispose()
    await cleanup(root)
  }
})

test('service session ids sanitize task scope before placing it in transport metadata', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const { HireSynapseService } = await import('../lib/service.js')
  const root = await tempDir('hiresynapse-ai-session-key-')
  const service = new HireSynapseService({ logger: { warn() {}, info() {}, error() {} }, get() {} }, { dataDir: path.join(root, 'data'), autoScanMinutes: 0 })
  try {
    await service.ensureReady()
    const id = service.aiSessionId('skill/with spaces\nbad:字符')
    assert.match(id, /^hiresynapse-v1-[a-z0-9]+-skill-with-spaces-bad$/)
    assert.ok(id.length < 200)
    assert.equal(id, service.aiSessionId('skill/with spaces\nbad:字符'), 'the standalone fallback stays stable for the same data directory')
  } finally {
    service.dispose()
    await cleanup(root)
  }
})
