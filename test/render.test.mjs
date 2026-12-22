import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import path from 'node:path'
import test from 'node:test'
import { fileURLToPath } from 'node:url'

import { DEFAULT_RULES } from '../lib/defaults.js'

/**
 * A tiny render pass over the built client bundle. It catches reference
 * errors that `node --check` cannot see (for example a hook that returns a
 * variable no longer declared) without needing a browser.
 */
function createHarness() {
  let hooks = []
  let cursor = 0
  const React = {
    createElement(type, props, ...children) {
      return { type, props: { ...(props || {}), children: children.length === 0 ? undefined : children.length === 1 ? children[0] : children } }
    },
    createContext(value) {
      return { _value: value, Provider: 'ContextProvider' }
    },
    useState(initial) {
      const index = cursor++
      if (!(index in hooks)) hooks[index] = typeof initial === 'function' ? initial() : initial
      return [hooks[index], (next) => { hooks[index] = typeof next === 'function' ? next(hooks[index]) : next }]
    },
    useEffect() {},
    useCallback(fn) { cursor += 1; return fn },
    useMemo(fn) { cursor += 1; return fn() },
    useRef(value) { const index = cursor++; if (!(index in hooks)) hooks[index] = { current: value }; return hooks[index] },
    useContext(context) { return context && context._value },
  }
  function renderNode(node) {
    if (node === null || node === undefined || node === false || node === true) return null
    if (typeof node === 'string' || typeof node === 'number') return String(node)
    if (Array.isArray(node)) return node.map(renderNode)
    if (typeof node !== 'object') return null
    if (typeof node.type === 'function') {
      const index = cursor
      const saved = hooks
      hooks = []
      cursor = 0
      try {
        return renderNode(node.type(node.props || {}))
      } finally {
        hooks = saved
        cursor = index
      }
    }
    return renderNode(node.props && node.props.children)
  }
  return { React, renderNode }
}

test('entity list and pipelines pages render without reference errors', async () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
  const source = (await readFile(path.join(root, 'client.js'), 'utf8')).replace(
    "    return { inject: ['slots', 'connection'], apply }",
    "    globalThis.__hsRender = { EntityListPage, PipelinesPage, FilesPage, EntityCell, ResizableTh, TalentBasicInfo, TalentResumeTab, TalentAttachmentsTab, ProfileCards, SettingsDialog, TaxonomyPills, TaxonomyPicker, TagsPage, LogsPage };\n    return { inject: ['slots', 'connection'], apply }",
  )
  assert.ok(source.includes('globalThis.__hsRender'), 'bundle wrapper changed; update the render smoke test')
  const { React, renderNode } = createHarness()
  globalThis.window = { __ModuleLoader__: { load() {} }, addEventListener() {}, removeEventListener() {} }
  globalThis.document = { createElement() { return { isConnected: false, dataset: {} } }, head: { appendChild() {}, removeChild() {} }, addEventListener() {}, removeEventListener() {} }
  globalThis.localStorage = { getItem() { return null }, setItem() {} }
  let exported
  globalThis.window.__ModuleLoader__.load = ({ factory }) => {
    exported = factory((name) => {
      if (name === 'react') return React
      throw new Error(`unexpected require ${name}`)
    })
  }
  // eslint-disable-next-line no-new-func
  new Function('window', 'document', 'localStorage', source)(globalThis.window, globalThis.document, globalThis.localStorage)
  assert.ok(exported && exported.apply)
  const rules = JSON.parse(JSON.stringify(DEFAULT_RULES))
  const api = { call: async () => ({ items: [], total: 0 }) }
  const t = (key) => key
  renderNode(React.createElement(globalThis.__hsRender.EntityListPage, {
    api, t, type: 'talent', rules, views: undefined, onOpen: () => {}, onChanged: () => {},
  }))
  renderNode(React.createElement(globalThis.__hsRender.PipelinesPage, {
    api, t, rules, onOpen: () => {}, onChanged: () => {},
  }))
  renderNode(React.createElement(globalThis.__hsRender.FilesPage, {
    api, t, onOpen: () => {},
  }))
  renderNode(React.createElement(globalThis.__hsRender.TalentResumeTab, {
    api, t,
    detail: { documents: [{ id: 'doc_1', name: '张三.pdf', status: 'ready', rel_path: '人才/张三/张三.pdf', organized: false }], locations: {} },
    onChanged: () => {},
  }))
  renderNode(React.createElement(globalThis.__hsRender.SettingsDialog, {
    api, t,
    bootstrap: { settings: {}, source: { path: '/tmp/source' }, stats: { documents: 0, ready: 0 }, dataDir: '/tmp/data' },
    onChanged: () => {}, pickDirectory: async () => '/tmp/source',
    initialSection: 'prompts', onClose: () => {},
  }))
  renderNode(React.createElement(globalThis.__hsRender.TaxonomyPills, {
    taxonomy: rules.taxonomy,
    value: [{ id: 'ai-infra.training', label: '训练系统' }],
  }))
  renderNode(React.createElement(globalThis.__hsRender.TaxonomyPicker, {
    taxonomy: rules.taxonomy,
    value: [{ id: 'ai-infra.training', label: '训练系统' }],
    max: 3,
    onChange: () => {},
  }))
  renderNode(React.createElement(globalThis.__hsRender.TagsPage, {
    api, t, bootstrap: { rules }, onChanged: () => {},
  }))
  renderNode(React.createElement(globalThis.__hsRender.LogsPage, { api, t }))
  renderNode(React.createElement(globalThis.__hsRender.TalentResumeTab, { api, t, detail: { documents: [] }, data: {} }))
  renderNode(React.createElement(globalThis.__hsRender.TalentBasicInfo, {
    t,
    fields: rules.fields.talent,
    data: { name: '傅佳', phone: '15800000000', email: 'a@b.com', current_title: '算法工程师', current_company: '比亚迪', city: '深圳', years: 2, highest_degree: '硕士' },
    entity: { created_at: '2026-12-01T00:00:00.000Z', updated_at: '2026-12-02T00:00:00.000Z' },
  }))
  renderNode(React.createElement(globalThis.__hsRender.ProfileCards, {
    api,
    t,
    type: 'talent',
    entity: { id: 'e1', data: { name: '傅佳' } },
    fields: rules.fields.talent,
    data: { name: '傅佳', phone: '15800000000' },
    outputs: [],
    profileMarkdown: '## 个人简介\n- 测试内容',
    rules,
    onChanged: () => {},
  }))
  renderNode(React.createElement(globalThis.__hsRender.TalentAttachmentsTab, { api, t, entity: { id: 'e1', data: {} }, detail: { documents: [] }, onChanged: () => {} }))
  const cellFields = [
    { id: 'current_company', type: 'ref', dict: 'companies' },
    { id: 'city', type: 'ref', dict: 'cities' },
    { id: 'industry', type: 'ref', dict: 'industries', multiple: true },
    { id: 'tags', type: 'tags' },
    { id: 'status', type: 'select' },
    { id: 'client', type: 'entity', entity: 'client' },
  ]
  renderNode(React.createElement(globalThis.__hsRender.ResizableTh, {
    width: 160, label: 'company', hint: 'drag', onResize: () => {}, onReset: () => {},
  }))
  for (const field of cellFields) {
    renderNode(React.createElement(globalThis.__hsRender.EntityCell, {
      field,
      value: field.type === 'tags' ? ['具身智能', '强化学习', '感知'] : field.type === 'entity' ? { id: 'cli_1', label: '太乙机器人' } : field.id === 'status' ? '开放' : { id: 'x', label: '深圳' },
      t,
    }))
  }
})
