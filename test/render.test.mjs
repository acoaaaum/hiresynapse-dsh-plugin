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
  function renderNode(node, hostNodes) {
    if (node === null || node === undefined || node === false || node === true) return null
    if (typeof node === 'string' || typeof node === 'number') return String(node)
    if (Array.isArray(node)) return node.map((child) => renderNode(child, hostNodes))
    if (typeof node !== 'object') return null
    if (typeof node.type === 'function') {
      const index = cursor
      const saved = hooks
      hooks = []
      cursor = 0
      try {
        return renderNode(node.type(node.props || {}), hostNodes)
      } finally {
        hooks = saved
        cursor = index
      }
    }
    if (hostNodes) hostNodes.push({ type: node.type, props: node.props || {} })
    return renderNode(node.props && node.props.children, hostNodes)
  }
  return { React, renderNode }
}

test('entity list and pipelines pages render without reference errors', async () => {
  const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
  const source = (await readFile(path.join(root, 'client.js'), 'utf8')).replace(
    "    return { inject: ['slots', 'connection'], apply }",
    "    globalThis.__hsRender = { EntityListPage, PipelinesPage, FilesPage, EntityCell, ResizableTh, TalentBasicInfo, TalentResumeTab, TalentAttachmentsTab, defaultResumeFor, isResumeDocument, defaultColumnWidth, ProfileCards, SettingsDialog, DomainPill, TaxonomyPills, TaxonomyPicker, TagDetailPage, TagRecordTable, TagBoard, TagsPage, RemindersBell, LogsPage, Companion, SkillPickerDialog, GlobalSkillDialog, DeepSeekMark, ContextDialog, EditFieldsModal, SkillEditModal, SourcingMatchDialog, CompanyOrgTab, OrgNodeDrawer, OrgMemberDrawer, OrgForm, orgTalentLabel, OrgNodePreview, OrgMemberPreview };\n    globalThis.__hsChatBridge = createChatBridge;\n    return { inject: ['slots', 'connection'], apply }",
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
  const reportDoc = { id: 'doc_generated_report', name: '推荐报告.pdf', ext: 'pdf', role: 'report' }
  const originalResume = { id: 'doc_original_resume', name: '原简历.pdf', ext: 'pdf', role: 'source' }
  assert.equal(globalThis.__hsRender.defaultResumeFor([reportDoc, originalResume], { default_resume: reportDoc.id }).id, originalResume.id)
  assert.equal(globalThis.__hsRender.isResumeDocument(reportDoc), false, 'a generated report is never treated as a resume candidate')
  assert.equal(globalThis.__hsRender.isResumeDocument(originalResume), true)
  renderNode(React.createElement(globalThis.__hsRender.EntityListPage, {
    api, t, type: 'talent', rules, views: undefined, onOpen: () => {}, onChanged: () => {},
  }))
  const createTree = renderNode(React.createElement(globalThis.__hsRender.EditFieldsModal, {
    api, t, entity: {}, rules,
    createType: 'talent',
    fields: rules.fields.talent.filter((field) => !field.hidden && !field.derived),
    onOpen: () => {}, onClose: () => {}, onSaved: () => {},
  }))
  const createJson = JSON.stringify(createTree)
  assert.ok(createJson.includes('list.createTitle'))
  assert.ok(createJson.includes('list.createHint'))
  assert.ok(createJson.includes('当前所在公司'))
  assert.ok(createJson.includes('list.createSave'))
  const newSkillTree = renderNode(React.createElement(globalThis.__hsRender.SkillEditModal, {
    api, t,
    skill: { id: 'skill_test', title: '', category: 'common', description: '', destination: 'auto', prompt: '' },
    isNew: true, busy: false, onSave: () => {}, onDelete: () => {}, onClose: () => {},
  }))
  const newSkillJson = JSON.stringify(newSkillTree)
  assert.ok(newSkillJson.includes('描述需求，让 AI 生成快捷技能草稿'))
  assert.ok(newSkillJson.includes('AI 生成草稿'))
  const sourcingMatchTree = renderNode(React.createElement(globalThis.__hsRender.SourcingMatchDialog, {
    api, t, row: { id: 'src_1', talentTitle: '测试人才' }, job: { id: 'job_1', title: '测试职位' },
    onClose: () => {},
  }))
  assert.ok(JSON.stringify(sourcingMatchTree).includes('生成匹配分析'))
  const orgNode = { id: 'orgn_1', name: '太乙机器人', parent_id: null, lead_note: '何志坚', pitch_summary: '机器人团队', internal_note: '', is_pod: 0, collapsed: 0 }
  const orgMember = { id: 'orgm_1', node_id: 'orgn_1', name: '回忆歌', title: 'HR', status: 'focus', manager_member_id: null, talent_id: 'tal_demo', talent_title: '白亚龙', tags: ['组织建设'], is_public: true, internal_note: '', profiles: [{ platform: 'LinkedIn', url: 'https://www.linkedin.com/in/demo', handle: 'demo' }], homepage_meta: { summary: '负责机器人算法平台建设的技术负责人。', location: '上海', education: [{ school: '某大学', degree: '硕士', period: '2012—2016' }], summary_source: 'talent', summary_source_url: 'https://talent.example/profile', summary_talent_id: 'tal_hidden', summary_generated_at: '2026-01-02T03:04:05.000Z', summary_confirmed_at: '2026-01-03T03:04:05.000Z' } }
  const orgChild = { id: 'orgn_2', name: '研发部', parent_id: 'orgn_1', lead_note: '', pitch_summary: '', internal_note: '', is_pod: 0, collapsed: 0 }
  const orgReport = { id: 'orgm_2', node_id: 'orgn_1', name: '张三', title: '算法', status: 'uncontacted', manager_member_id: orgMember.id, tags: [], is_public: true, internal_note: '', profiles: [], homepage_meta: null }
  const orgTreeRoot = { ...orgNode, lead_member_id: orgMember.id }
  const orgHostNodes = []
  const orgHomeTree = renderNode(React.createElement(globalThis.__hsRender.CompanyOrgTab, {
    api, t, entity: { id: 'cli_1' }, org: { nodes: [orgTreeRoot], members: [orgMember, orgReport], edges: [] }, onOpen: () => {}, onChanged: () => {},
  }), orgHostNodes)
  assert.equal(orgHostNodes.some((node) => node.type === 'aside' && node.props['aria-label'] === '组织架构检查器'), false, 'the inspector is absent until a node or member is opened')
  const treeCardHost = orgHostNodes.find((node) => typeof node.props.className === 'string' && node.props.className.split(' ').includes('hs-demo-card'))
  assert.equal(typeof treeCardHost.props.onClick, 'function', 'single click starts the edit flow')
  assert.equal(typeof treeCardHost.props.onDoubleClick, 'function', 'double click opens the preview')
  const treeMemberHost = orgHostNodes.find((node) => typeof node.props.className === 'string' && node.props.className.split(' ').includes('hs-demo-member'))
  assert.equal(typeof treeMemberHost.props.onClick, 'function')
  assert.equal(typeof treeMemberHost.props.onDoubleClick, 'function')
  assert.equal(orgHostNodes.some((node) => typeof node.props.className === 'string' && node.props.className.includes('hs-org-preview-modal')), false)
  const orgHomeJson = JSON.stringify(orgHomeTree)
  assert.ok(orgHomeJson.includes('公司'), 'the root node is labelled as the company')
  assert.ok(orgHomeJson.includes('直属 1 人'), 'tree counts use direct reports rather than all node members')
  assert.ok(orgHomeJson.includes('张三'), 'direct reports are shown on the node card')
  const secondRoot = { id: 'orgn_other_root', name: '第二事业群', parent_id: null, lead_note: '', pitch_summary: '', internal_note: '', is_pod: 0, collapsed: 0 }
  const forestHostNodes = []
  const forestTree = renderNode(React.createElement(globalThis.__hsRender.CompanyOrgTab, {
    api, t, entity: { id: 'cli_1' },
    org: { nodes: [orgTreeRoot, orgChild, secondRoot], members: [orgMember, orgReport], edges: [] },
    onOpen: () => {}, onChanged: () => {},
  }), forestHostNodes)
  const forestJson = JSON.stringify(forestTree)
  assert.ok(forestJson.includes('第二事业群'), 'an additional root and its subtree are rendered instead of hidden')
  assert.ok(forestHostNodes.some((node) => typeof node.props.className === 'string' && node.props.className.split(' ').includes('is-forest')))
  assert.equal(forestJson.includes('全公司'), false, 'a forest cannot label one subtree as the whole company')
  const nodeDrawerTree = renderNode(React.createElement(globalThis.__hsRender.OrgNodeDrawer, {
    node: orgNode, members: [orgMember], allMembers: [orgMember], nodes: [orgNode], edges: [], childNodes: [],
    pitch: 'internal', displayName: (m) => m.name, openPerson: () => {}, openNode: () => {},
    onAddMember: () => {}, onAddChild: () => {}, onEdit: () => {}, onDelete: () => {}, onEdgeForm: () => {}, onCollapse: () => {}, onClose: () => {},
  }))
  const nodeDrawerJson = JSON.stringify(nodeDrawerTree)
  assert.ok(nodeDrawerJson.includes('添加成员'))
  assert.ok(nodeDrawerJson.includes('添加子节点'))
  assert.ok(nodeDrawerJson.includes('原负责人记录'))
  assert.ok(nodeDrawerJson.includes('转为负责人成员'))
  assert.ok(!nodeDrawerJson.includes('负责人说明'), 'the old free-text lead field is gone')
  const ledNodeTree = renderNode(React.createElement(globalThis.__hsRender.OrgNodeDrawer, {
    node: { ...orgNode, lead_member_id: orgMember.id }, members: [orgReport], allMembers: [orgMember, orgReport], nodes: [orgNode], edges: [], childNodes: [],
    pitch: 'internal', displayName: (m) => m.name, openPerson: () => {}, openNode: () => {},
    onAddMember: () => {}, onAddChild: () => {}, onEdit: () => {}, onDelete: () => {}, onEdgeForm: () => {}, onCollapse: () => {}, onPromoteLead: () => {}, leadBusy: false, canGoBack: true, onBack: () => {}, onClose: () => {},
  }))
  const ledNodeJson = JSON.stringify(ledNodeTree)
  assert.ok(ledNodeJson.includes('负责人：回忆歌'), 'the node shows its linked member as lead')
  assert.ok(ledNodeJson.includes('更换'))
  assert.ok(ledNodeJson.includes('直属汇报'))
  assert.ok(ledNodeJson.includes('张三'), 'linked direct reports are shown in the node editor')
  assert.ok(!ledNodeJson.includes('直属成员'), 'the ambiguous old label is gone')
  assert.ok(ledNodeJson.includes('返回'), 'a node opened from a member can be navigated back')
  assert.ok(!ledNodeJson.includes('原负责人记录'), 'legacy text is hidden once a real lead member is linked')
  const memberDrawerTree = renderNode(React.createElement(globalThis.__hsRender.OrgMemberDrawer, {
    api, t, entity: { id: 'cli_1' }, member: orgMember, node: orgNode, nodes: [orgNode], members: [orgMember], edges: [], memberEdges: [],
    pitch: 'internal', displayName: (m) => m.name, visibleProfiles: () => orgMember.profiles,
    ORG_STATUS: { focus: ['重点目标'] }, ORG_EDGE_TYPES: { dotted_report: '虚线汇报' },
    canGoBack: true, onBack: () => {},
    onClose: () => {}, onEdit: () => {}, onDelete: () => {}, onOpenTalent: () => {}, onOpenNode: () => {}, onEdgeForm: () => {}, onDeleteEdge: () => {},
  }))
  const memberDrawerJson = JSON.stringify(memberDrawerTree)
  assert.ok(memberDrawerJson.includes('跨组关系'))
  assert.ok(memberDrawerJson.includes('返回'), 'a member opened from a node can be navigated back')
  assert.ok(memberDrawerJson.includes('负责机器人算法平台建设的技术负责人。'), 'summary is shown directly in the member inspector')
  assert.ok(memberDrawerJson.includes('LinkedIn'), 'homepage links are shown inline in the inspector')
  assert.ok(memberDrawerJson.includes('更多背景'))
  assert.ok(memberDrawerJson.includes('教育：某大学 · 硕士 · 2012—2016'), 'legacy structured background is folded into text')
  assert.ok(!memberDrawerJson.includes('主页数据'), 'homepage JSON is no longer a separate member tab')
  assert.ok(!memberDrawerJson.includes('来自'), 'the display must not attribute the summary source')
  assert.ok(!memberDrawerJson.includes('summary_source'))
  assert.ok(!memberDrawerJson.includes('https://talent.example/profile'), 'silent source metadata is never rendered')
  const nodePreviewTree = renderNode(React.createElement(globalThis.__hsRender.OrgNodePreview, {
    node: { ...orgChild, lead_member_id: orgMember.id }, members: [orgMember, orgReport], nodes: [orgNode, orgChild], edges: [],
    pitch: 'internal', displayName: (m) => m.name, canGoBack: false, onBack: () => {},
    onOpenNode: () => {}, onOpenMember: () => {}, onEdit: () => {}, onClose: () => {},
  }))
  const nodePreviewJson = JSON.stringify(nodePreviewTree)
  assert.ok(nodePreviewJson.includes('节点预览'))
  assert.ok(nodePreviewJson.includes('编辑节点'))
  assert.ok(nodePreviewJson.includes('直属汇报'))
  assert.ok(nodePreviewJson.includes('张三'))
  assert.ok(nodePreviewJson.includes('下级部门'))
  assert.ok(!nodePreviewJson.includes('Enter') && !nodePreviewJson.includes('Tab'), 'node shortcut hints are removed')
  assert.ok(!nodePreviewJson.includes('添加成员'), 'the preview itself is read-only')
  const memberPreviewTree = renderNode(React.createElement(globalThis.__hsRender.OrgMemberPreview, {
    member: orgMember, node: orgNode, nodes: [orgNode], members: [orgMember, orgReport], edges: [],
    pitch: 'internal', displayName: (m) => m.name, visibleProfiles: () => orgMember.profiles,
    canGoBack: true, onBack: () => {}, onOpenNode: () => {}, onOpenTalent: () => {}, onEdit: () => {}, onClose: () => {},
  }))
  const memberPreviewJson = JSON.stringify(memberPreviewTree)
  assert.ok(memberPreviewJson.includes('成员预览'))
  assert.ok(memberPreviewJson.includes('编辑成员'))
  assert.ok(memberPreviewJson.includes('查看人才档案'))
  assert.ok(memberPreviewJson.includes('汇报关系'))
  assert.ok(memberPreviewJson.includes('直属上级'))
  assert.ok(memberPreviewJson.includes('直属下属 1 人'))
  assert.ok(memberPreviewJson.includes('返回'))
  assert.ok(memberPreviewJson.includes('负责机器人算法平台建设的技术负责人。'))
  assert.ok(!memberPreviewJson.includes('保存'), 'member preview has no editing controls')
  assert.ok(!memberPreviewJson.includes('主页数据'), 'member preview stays read-only')
  const orgFormTree = renderNode(React.createElement(globalThis.__hsRender.OrgForm, {
    form: { kind: 'node', data: { name: '', parentId: 'orgn_1' } }, setForm: () => {}, nodes: [orgNode], members: [orgMember],
    entityId: 'cli_1', api, t, saveNode: () => {}, saveMember: () => {}, saveEdge: () => {}, byId: new Map([[orgNode.id, orgNode]]),
  }))
  const orgFormJson = JSON.stringify(orgFormTree)
  assert.ok(orgFormJson.includes('补充信息'))
  assert.ok(orgFormJson.includes('负责人'))
  assert.ok(orgFormJson.includes('新增负责人'), 'the node form lets users add a lead that is not in the member list yet')
  assert.ok(orgFormJson.includes('回忆歌 · HR · 太乙机器人'), 'the lead selector lists real organization members')
  assert.ok(orgFormJson.includes('未指定'))
  assert.ok(!orgFormJson.includes('负责人说明'))
  const newLeadHostNodes = []
  const newLeadFormTree = renderNode(React.createElement(globalThis.__hsRender.OrgForm, {
    form: { kind: 'node', data: { name: '研发部', parentId: 'orgn_1', lead_member_id: null, newLeadName: '新负责人', newLeadTitle: '研发负责人' } },
    setForm: () => {}, nodes: [orgNode], members: [orgMember], entityId: 'cli_1', api, t,
    saveNode: () => {}, saveMember: () => {}, saveEdge: () => {}, byId: new Map([[orgNode.id, orgNode]]),
  }), newLeadHostNodes)
  const newLeadFormJson = JSON.stringify(newLeadFormTree)
  assert.ok(newLeadHostNodes.some((node) => node.type === 'input' && node.props.placeholder === '新负责人姓名（必填）'))
  assert.ok(newLeadFormJson.includes('保存节点时会同时创建这位成员，并设为负责人。'))
  assert.ok(newLeadFormJson.includes('取消新增'))
  const memberFormTree = renderNode(React.createElement(globalThis.__hsRender.OrgForm, {
    form: { kind: 'member', data: { name: '回忆歌', title: 'HR', nodeId: 'orgn_1', status: 'focus', tagsText: '组织建设', internalNote: '', homepage: { summary: '负责机器人算法平台建设的技术负责人。', location: '上海', background: '教育：某大学 · 硕士' }, links: [{ platform: 'LinkedIn', url: 'https://www.linkedin.com/in/demo' }] } },
    setForm: () => {}, nodes: [orgNode], members: [orgMember],
    entityId: 'cli_1', api, t, saveNode: () => {}, saveMember: () => {}, saveEdge: () => {}, byId: new Map([[orgNode.id, orgNode]]),
  }))
  const memberFormJson = JSON.stringify(memberFormTree)
  assert.ok(memberFormJson.includes('一句话介绍'))
  assert.ok(memberFormJson.includes('直属上级'))
  assert.ok(memberFormJson.includes('重新生成'), 'existing summary offers regeneration without overwriting automatically')
  assert.ok(memberFormJson.includes('主页链接'))
  assert.ok(memberFormJson.includes('添加链接'))
  assert.ok(memberFormJson.includes('更多背景'))
  assert.ok(!memberFormJson.includes('主页链接 JSON'))
  assert.ok(!memberFormJson.includes('主页结构化数据 JSON'))
  assert.ok(!memberFormJson.includes('主页数据与公开设置'))
  assert.ok(!memberFormJson.includes('summary_source'))
  const freshMemberFormTree = renderNode(React.createElement(globalThis.__hsRender.OrgForm, {
    form: { kind: 'member', data: { name: '新成员', title: '', nodeId: 'orgn_1', status: 'uncontacted', tagsText: '', internalNote: '', homepage: {}, links: [] } },
    setForm: () => {}, nodes: [orgNode], members: [orgMember],
    entityId: 'cli_1', api, t, saveNode: () => {}, saveMember: () => {}, saveEdge: () => {}, byId: new Map([[orgNode.id, orgNode]]),
  }))
  assert.ok(JSON.stringify(freshMemberFormTree).includes('AI 生成简介'))
  assert.equal(globalThis.__hsRender.orgTalentLabel({ talent_id: 'tal_link', talent_title: '白亚龙' }), '白亚龙')
  assert.equal(globalThis.__hsRender.orgTalentLabel({ talent_id: 'tal_link', talent_name: '白亚龙' }), '白亚龙')
  assert.equal(globalThis.__hsRender.orgTalentLabel({ talent_id: 'tal_link' }), '关联人才不可用')
  assert.ok(!globalThis.__hsRender.orgTalentLabel({ talent_id: 'tal_link' }).includes('tal_link'))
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
  const domainPillHosts = []
  renderNode(React.createElement(globalThis.__hsRender.DomainPill, {
    taxonomy: rules.taxonomy, value: 'ai-infra',
  }), domainPillHosts)
  assert.ok(domainPillHosts.some((node) => String(node.props.className || '').includes('hs-domain-pill')))
  assert.ok(domainPillHosts.some((node) => String(node.props.className || '').includes('hs-domain-pill-name')))
  assert.equal(JSON.stringify(domainPillHosts).includes('主领域'), false)
  assert.equal(globalThis.__hsRender.defaultColumnWidth({ field: { type: 'taxonomy_domain' } }), 150)
  const mixedTagsHosts = []
  renderNode(React.createElement(globalThis.__hsRender.TaxonomyPills, {
    taxonomy: rules.taxonomy,
    primaryDomain: 'ai-infra',
    showDomain: false,
    value: [{ id: 'ai-infra.training' }, { id: 'model-algo.pretraining' }],
  }), mixedTagsHosts)
  assert.ok(mixedTagsHosts.some((node) => String(node.props.className || '').includes('hs-taxonomy-dot')))
  renderNode(React.createElement(globalThis.__hsRender.TaxonomyPicker, {
    taxonomy: rules.taxonomy,
    value: [{ id: 'ai-infra.training', label: '训练系统' }],
    max: 3,
    onChange: () => {},
  }))
  renderNode(React.createElement(globalThis.__hsRender.TagsPage, {
    api, t, bootstrap: { rules }, onChanged: () => {},
  }))
  const tagBoardHosts = []
  renderNode(React.createElement(globalThis.__hsRender.TagBoard, {
    groups: rules.taxonomy.domains.slice(0, 2).map((domain) => ({ domain, nodes: domain.children.slice(0, 2) })),
    t, countFor: () => 0, needle: '', usedOnly: false, onUse: () => {},
  }), tagBoardHosts)
  assert.ok(tagBoardHosts.some((node) => String(node.props.className || '').includes('hs-tag-board')))
  assert.ok(tagBoardHosts.some((node) => String(node.props.className || '').includes('hs-tag-node')))
  const tagDetailTree = renderNode(React.createElement(globalThis.__hsRender.TagDetailPage, {
    api, t, rules, route: { name: 'tagDetail', tagId: 'model-algo.pretraining' },
    onBack: () => {}, onOpen: () => {}, onChanged: async () => {},
  }))
  const tagDetailJson = JSON.stringify(tagDetailTree)
  assert.ok(tagDetailJson.includes('基座模型/预训练'))
  assert.ok(tagDetailJson.includes('tags.relatedEdit'))
  assert.ok(tagDetailJson.includes('tags.about'))
  const tagTableHosts = []
  renderNode(React.createElement(globalThis.__hsRender.TagRecordTable, {
    type: 'talent', total: 1, loading: false, error: '', rules, t, onOpen: () => {},
    rows: [{ id: 'tal_test', title: '测试人才', data: { name: '测试人才', domain: 'model-algo', tags: [{ id: 'model-algo.pretraining', label: '基座模型/预训练' }] } }],
  }), tagTableHosts)
  assert.ok(tagTableHosts.some((node) => String(node.props.className || '').includes('hs-table')))
  assert.ok(tagTableHosts.some((node) => String(node.props.className || '').includes('hs-domain-pill')))
  assert.ok(tagTableHosts.some((node) => node.type === 'tr' && typeof node.props.onClick === 'function'))
  renderNode(React.createElement(globalThis.__hsRender.RemindersBell, { api, t, onOpen: () => {} }))
  renderNode(React.createElement(globalThis.__hsRender.LogsPage, { api, t }))
  const companionTree = renderNode(React.createElement(globalThis.__hsRender.Companion, {
    api,
    t,
    chat: { available: () => true, defaultChatWorkspace: () => 'ws_1', openChat: async () => null, presetOf: () => '' },
    SessionProvider: () => null,
    renderSlot: () => null,
    route: { name: 'dashboard' },
  }))
  const companionJson = JSON.stringify(companionTree)
  assert.ok(companionJson.includes('top.aiModeStandard'))
  assert.equal((companionJson.match(/top\.aiLoading/g) || []).length, 1)
  const pickerTree = renderNode(React.createElement(globalThis.__hsRender.SkillPickerDialog, {
    skills: [{ name: 'demo-skill', description: 'Demo skill' }],
    pinned: [], t, onClose: () => {}, onTogglePin: () => {}, onPick: () => {},
    onRefresh: () => {}, refreshing: false, onCreateGlobalSkill: () => {},
  }))
  assert.ok(JSON.stringify(pickerTree).includes('top.aiSkillsCreateGlobal'))
  const dialogTree = renderNode(React.createElement(globalThis.__hsRender.GlobalSkillDialog, { t, busy: false, onClose: () => {}, onSubmit: () => {} }))
  assert.ok(JSON.stringify(dialogTree).includes('top.aiCreateGlobalSkillHint'))
  const contextTree = renderNode(React.createElement(globalThis.__hsRender.ContextDialog, {
    t,
    contextLabel: '公司',
    info: {
      pageType: 'client',
      title: '太乙机器人',
      meta: '',
      chars: 120,
      limit: 6000,
      truncated: false,
      sections: [
        { key: 'fields', count: 2, items: ['公司名称', '官网'] },
        { key: 'notes', count: 1, items: ['2026-12-17 沟通记录'] },
      ],
    },
    text: '<workbench_context>demo</workbench_context>',
    onClose: () => {},
  }))
  const contextJson = JSON.stringify(contextTree)
  assert.ok(contextJson.includes('top.aiContextFields'))
  assert.ok(contextJson.includes('公司名称'))
  assert.ok(contextJson.includes('<workbench_context>demo'))
  renderNode(React.createElement(globalThis.__hsRender.DeepSeekMark, { size: 18 }))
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
  const createCalls = []
  const retainCalls = []
  let injectedDeps = []
  const scope = {
    uiWorkspace: {},
    workspaces: {
      list: { getSnapshot: () => ({ items: [
        { workspaceId: 'ws_current', sessionIds: ['sess_current'] },
        { workspaceId: 'ws_1', title: 'default-workspace', sessionIds: ['sess_other'] },
      ] }) },
    },
    sessions: {
      create: async (options) => { createCalls.push(options); return 'sess_new' },
      retain: (sessionId, options) => { retainCalls.push({ sessionId, options }); return { release() {}, sessionId } },
      list: { getSnapshot: () => ({ byId: {
        sess_current: { blank: false, retainedBy: { mainView: 1 } },
        sess_creator: { blank: false, projectionValues: { agentPreset: 'cordis' } },
        sess_blank: { blank: true, projectionValues: {} },
      } }) },
    },
  }
  const bridge = globalThis.__hsChatBridge({ inject: (deps, callback) => { injectedDeps = deps; callback(scope); return () => {} } })
  assert.ok(injectedDeps.includes('workspaces'))
  assert.equal(bridge.presetOf('sess_creator'), 'cordis')
  assert.equal(bridge.workspaceOf('sess_current'), 'ws_current')
  assert.deepEqual(bridge.listWorkspaces().map((workspace) => workspace.id), ['ws_current', 'ws_1'])
  assert.equal(bridge.sessionHasMessages('sess_creator'), true)
  assert.equal(bridge.sessionHasMessages('sess_blank'), false)
  assert.equal(bridge.sessionHasMessages('sess_unknown'), null)
  assert.equal(bridge.defaultChatWorkspace(), 'ws_current')
  await bridge.openChat({ workspaceId: 'ws_1', agentPreset: 'cordis' })
  assert.deepEqual(createCalls[0], { workspaceId: 'ws_1', agentPreset: 'cordis' })
  assert.equal(retainCalls[0].options.source, 'hiresynapse')
  assert.deepEqual(retainCalls[0].options.facets, { conversation: true })
  await bridge.openChat({ workspaceId: 'ws_1', sessionId: 'sess_creator' })
  assert.equal(createCalls.length, 1)
})
