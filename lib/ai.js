/**
 * Thin wrapper over the Harness `llm` service used for parsing and the
 * workbench's on-demand generations.
 */

import { createSystemMessage, createUserMessage } from '@deepseek-ai/dsh-llm'

import { looksTruncated, parseModelJson, retryInstruction, slimInstruction } from './ai-json.js'

function userMessage(text, images = []) {
  const content = [{ type: 'text', text: String(text || '') }]
  for (const attachment of images || []) {
    if (attachment && attachment.attachmentId) content.push({ type: 'image', attachment })
  }
  return createUserMessage({ content, source: { kind: 'user' } })
}

export function createAiClient({ getLlm, getModel, getSessionId = null, logger = null }) {
  function resolveModel() {
    const model = getModel()
    if (!model || !model.provider || !model.model) {
      throw new Error('还没有可用模型：请先在 Harness 设置里选择默认模型，或在本工作台设置里指定模型')
    }
    return model
  }

  function resolveSessionId(requested) {
    const value = requested === undefined ? (typeof getSessionId === 'function' ? getSessionId() : undefined) : requested
    const text = value === undefined || value === null ? '' : String(value).trim()
    return text || undefined
  }

  async function complete({ system = '', user = '', images = [], maxTokens = 4096, temperature = 0.2, signal = null, reasoningEffort = undefined, sessionId = undefined } = {}) {
    const llm = getLlm()
    if (!llm || typeof llm.stream !== 'function') throw new Error('当前 Harness 没有可用的模型服务')
    const model = resolveModel()
    const options = {
      provider: model.provider,
      model: model.model,
      messages: [createSystemMessage(String(system || '')), userMessage(user, images)],
      temperature,
      maxTokens,
    }
    const effort = reasoningEffort === null ? undefined : reasoningEffort || model.reasoningEffort
    if (effort) options.reasoningEffort = effort
    // Background workbench calls have no DSH conversation of their own, but
    // some providers need a stable conversation id for transport routing (for
    // example OpenCode Go's `x-opencode-session` header). The caller supplies
    // a task-stable id; adapters that do not use it simply ignore it.
    const resolvedSessionId = resolveSessionId(sessionId)
    if (resolvedSessionId) options.sessionId = resolvedSessionId
    if (signal) options.signal = signal
    let text = ''
    let finished = false
    let usage = null
    let finish = null
    for await (const chunk of llm.stream(options)) {
      if (signal && signal.aborted) throw new Error('已取消')
      if (chunk.type === 'text-delta') text += chunk.text
      else if (chunk.type === 'block-end' && chunk.block && chunk.block.type === 'text' && !text) text = chunk.block.text
      else if (chunk.type === 'usage') usage = chunk.usage
      else if (chunk.type === 'finish') {
        finished = true
        finish = chunk.reason ? chunk.reason.kind : 'stop'
        if (chunk.reason && chunk.reason.kind === 'error') {
          const failure = chunk.reason.failure || {}
          const error = new Error(failure.message || '模型调用失败')
          if (failure.code) error.code = failure.code
          throw error
        }
        if (chunk.reason && chunk.reason.kind === 'aborted') throw new Error('已取消')
        break
      }
    }
    if (!finished && !text) throw new Error('模型没有返回内容')
    return { text: text.trim(), usage, finish }
  }

  async function completeJson(request = {}) {
    const requested = Math.max(2048, Number(request.maxTokens) || 8192)
    const first = await complete({ ...request, maxTokens: requested })
    const truncatedFirst = first.finish === 'max-tokens' || looksTruncated(first.text)
    let parsed = truncatedFirst ? null : parseModelJson(first.text)
    let raw = first.text
    let usage = first.usage
    if (!parsed) {
      const retry = await complete({
        ...request,
        maxTokens: Math.max(requested, 8192),
        user: `${request.user || ''}\n\n${truncatedFirst ? slimInstruction() : retryInstruction()}`,
      })
      parsed = parseModelJson(retry.text)
      raw = retry.text
      usage = retry.usage || usage
      if (!parsed && (retry.finish === 'max-tokens' || looksTruncated(retry.text))) {
        const error = new Error('模型输出被截断：这次内容超出了单次输出上限')
        error.raw = raw
        error.truncated = true
        throw error
      }
    }
    if (!parsed) {
      const error = new Error('模型输出不是合法 JSON')
      error.raw = raw
      throw error
    }
    return { payload: parsed, raw, usage }
  }

  async function listProviders() {
    const llm = getLlm()
    if (!llm || typeof llm.listProviders !== 'function') return []
    try {
      const list = await llm.listProviders()
      return Array.isArray(list) ? list : []
    } catch (error) {
      if (logger) logger.warn?.(`hiresynapse: listProviders failed: ${error.message}`)
      return []
    }
  }

  async function listModels(provider) {
    const llm = getLlm()
    if (!llm || typeof llm.listModels !== 'function' || !provider) return []
    try {
      const list = await llm.listModels(provider)
      return Array.isArray(list)
        ? list.map((model) => ({ id: model.id, name: model.name || model.id, inputModalities: model.inputModalities || [] }))
        : []
    } catch (error) {
      if (logger) logger.warn?.(`hiresynapse: listModels failed: ${error.message}`)
      return []
    }
  }

  async function modelInfo(provider, model) {
    const llm = getLlm()
    if (!llm || typeof llm.resolveModelInfo !== 'function') return null
    try {
      return await llm.resolveModelInfo(provider, model)
    } catch {
      return null
    }
  }

  return { complete, completeJson, listProviders, listModels, modelInfo, resolveModel }
}
