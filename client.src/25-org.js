/* Organisation chart — rebuilt from the reference Demo: nodes, independent members and relation edges. */
const ORG_TIERS = { anchor: { label: '锚点层', short: '锚', order: 0 }, core: { label: '核心层', short: '核', order: 1 }, long_tail: { label: '长尾层', short: '尾', order: 2 } }
const ORG_STATUS = { focus: ['重点目标', '#f59e0b', '#fef3c7', '#92400e'], connected: ['已建联', '#10b981', '#d1fae5', '#065f46'], engaged: ['沟通中', '#3b82f6', '#dbeafe', '#1e40af'], source: ['信息源', '#8b5cf6', '#ede9fe', '#5b21b6'], uncontacted: ['未触达', '#94a3b8', '#f1f5f9', '#475569'], paused: ['暂缓', '#cbd5e1', '#f8fafc', '#64748b'] }
const ORG_EDGE_TYPES = { dotted_report: '虚线汇报', collab: '业务协同', bridge: '关键人联动' }

function CompanyOrgTab({ api, t, entity, org = { nodes: [], members: [], edges: [] }, onOpen, onChanged }) {
  const toast = useToast()
  const nodes = org.nodes || []
  const members = org.members || []
  const edges = org.edges || []
  const [view, setView] = useState('tree')
  const [filter, setFilter] = useState('all')
  const [pitch, setPitch] = useState('internal')
  const [search, setSearch] = useState('')
  const [drawer, setDrawer] = useState(null)
  const [tab, setTab] = useState('overview')
  const [form, setForm] = useState(null)
  const [confirm, setConfirm] = useState(null)
  const [matrixNodeId, setMatrixNodeId] = useState('')
  const [matrixGroup, setMatrixGroup] = useState('tier')
  const [dirNode, setDirNode] = useState('all')
  const [dirTier, setDirTier] = useState('all')
  const [dirStatus, setDirStatus] = useState('all')
  const [dirSort, setDirSort] = useState({ key: 'tier', asc: true })
  const [expanded, setExpanded] = useState(() => new Set())
  const [scale, setScale] = useState(1)
  const [pan, setPan] = useState({ x: 24, y: 0 })
  const [panning, setPanning] = useState(false)
  const [pitchAnchor, setPitchAnchor] = useState(null)
  const panRef = useRef(null)
  useEffect(() => {
    if (!panning) return undefined
    const move = (event) => {
      const start = panRef.current
      if (!start) return
      setPan({ x: start.x + event.clientX - start.px, y: start.y + event.clientY - start.py })
    }
    const up = () => { setPanning(false); panRef.current = null }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    return () => { window.removeEventListener('pointermove', move); window.removeEventListener('pointerup', up) }
  }, [panning])

  const byId = new Map(nodes.map((n) => [n.id, n]))
  const childrenOf = (id) => nodes.filter((n) => (n.parent_id || null) === (id || null))
  const recursiveMembers = (id) => {
    const ids = new Set([id]); let changed = true
    while (changed) { changed = false; for (const n of nodes) if (n.parent_id && ids.has(n.parent_id) && !ids.has(n.id)) { ids.add(n.id); changed = true } }
    return members.filter((m) => ids.has(m.node_id))
  }
  const qualifies = (m) => filter === 'all' ? true : filter === 'arch' ? false : filter === 'anchor' ? m.tier === 'anchor' : filter === 'focus' ? m.status === 'focus' : m.status === 'connected'
  const smartMembers = (list) => {
    const sorted = list.filter(qualifies).sort((a, b) => ORG_TIERS[a.tier].order - ORG_TIERS[b.tier].order)
    if (sorted.length <= 5) return sorted
    return [...sorted.filter((m) => m.tier === 'anchor').slice(0, 2), ...sorted.filter((m) => m.tier === 'core').slice(0, 3)]
  }
  const shownName = (m) => pitch !== 'strict' || m.is_public ? m.name : `${String(m.title || '成员').split('·')[0]} · ${String.fromCharCode(65 + (members.indexOf(m) % 26))}`
  const visibleProfiles = (m) => pitch === 'internal' ? (m.profiles || []) : pitch === 'light' ? (m.profiles || []).filter((p) => !p.internalOnly) : m.is_public ? (m.profiles || []).filter((p) => !p.internalOnly) : []
  const personMatch = (m) => {
    const q = search.trim().toLowerCase(); if (!q) return false
    const text = [shownName(m), m.title, ...(m.tags || []), byId.get(m.node_id)?.name, pitch === 'internal' ? m.internal_note : '', ...visibleProfiles(m).map((p) => `${p.platform} ${p.handle}`)]
    const meta = m.homepage_meta
    if (meta && (pitch !== 'strict' || m.is_public)) text.push(meta.summary, meta.location, ...(meta.education || []).flatMap((e) => [e.school, e.degree]), ...(meta.experience || []).flatMap((e) => [e.org, e.role]), ...(meta.highlights || []).flatMap((h) => [h.title, h.venue]))
    return text.filter(Boolean).join(' ').toLowerCase().includes(q)
  }
  const nodeMatch = (n) => Boolean(search.trim()) && [n.name, n.lead_note, n.pitch_summary, pitch === 'internal' ? n.internal_note : ''].filter(Boolean).join(' ').toLowerCase().includes(search.trim().toLowerCase())
  const branchHasHit = (id, seen = new Set()) => {
    if (seen.has(id)) return false; seen.add(id)
    const n = byId.get(id); if (!n) return false
    if (nodeMatch(n) || members.some((m) => m.node_id === id && personMatch(m))) return true
    return childrenOf(id).some((c) => branchHasHit(c.id, seen))
  }
  const visibleTree = (id) => {
    const n = byId.get(id); if (!n) return null
    const searching = Boolean(search.trim())
    if (searching && !branchHasHit(id)) return null
    const kids = n.collapsed && !searching ? [] : childrenOf(id).map((c) => visibleTree(c.id)).filter(Boolean)
    return { node: n, children: kids }
  }
  const root = nodes.find((n) => !n.parent_id)
  const treeRoot = root ? visibleTree(root.id) : null

  const saveNode = async (payload) => { try { await api.call('org/node/save', { entityId: entity.id, ...payload }); await onChanged(); toast('节点已保存'); setForm(null) } catch (e) { toast(String(e.message || e), 'error') } }
  const saveMember = async (payload) => { try { await api.call('org/member/save', { entityId: entity.id, ...payload }); await onChanged(); toast('成员已保存'); setForm(null) } catch (e) { toast(String(e.message || e), 'error') } }
  const saveEdge = async (payload) => { try { await api.call('org/edge/save', { entityId: entity.id, ...payload }); await onChanged(); toast('关系已保存'); setForm(null) } catch (e) { toast(String(e.message || e), 'error') } }
  const doDelete = async () => {
    try {
      if (confirm.kind === 'node') await api.call('org/node/delete', { entityId: entity.id, id: confirm.id })
      else await api.call('org/member/delete', { entityId: entity.id, id: confirm.id })
      setConfirm(null); setDrawer(null); await onChanged(); toast('已删除')
    } catch (e) { toast(String(e.message || e), 'error') }
  }
  const toggleCollapse = async (node) => { try { await api.call('org/node/collapse', { entityId: entity.id, id: node.id, collapsed: !node.collapsed }); await onChanged() } catch (e) { toast(String(e.message || e), 'error') } }
  const openPerson = (m, nextTab = 'overview') => { setDrawer({ kind: 'member', id: m.id }); setTab(nextTab) }
  const openNode = (n) => { setDrawer({ kind: 'node', id: n.id }); setTab('overview') }
  const drawerNode = drawer && drawer.kind === 'node' ? byId.get(drawer.id) : null
  const drawerMember = drawer && drawer.kind === 'member' ? members.find((m) => m.id === drawer.id) : null
  const nodeMembers = drawerNode ? members.filter((m) => m.node_id === drawerNode.id) : []
  const memberEdges = drawerMember ? edges.filter((e) => (e.from_type === 'person' && e.from_id === drawerMember.id) || (e.to_type === 'person' && e.to_id === drawerMember.id)) : []
  const displayName = (m) => shownName(m)

  const openNodeForm = (n, parentId = '') => setForm({ kind: 'node', data: n ? { ...n } : { name: '', parentId, leadNote: '', pitchSummary: '', internalNote: '', isPod: false } })
  const openMemberForm = (m, nodeId = '') => setForm({ kind: 'member', data: m ? { ...m, tagsText: (m.tags || []).join(', '), profilesText: JSON.stringify(m.profiles || [], null, 2), metaText: m.homepage_meta ? JSON.stringify(m.homepage_meta, null, 2) : '' } : { name: '', title: '', nodeId, tier: 'core', status: 'uncontacted', tagsText: '', isPublic: false, internalNote: '', profilesText: '[]', metaText: '' } })
  const openEdgeForm = (edge) => setForm({ kind: 'edge', data: edge ? { ...edge } : { fromType: 'person', fromId: drawerMember?.id || '', toType: 'node', toId: '', type: 'dotted_report', label: '' } })

  const treeCard = (item, depth = 0, isRoot = false) => {
    if (!item) return null
    const n = item.node
    const direct = members.filter((m) => m.node_id === n.id)
    const shown = isRoot ? [] : smartMembers(direct)
    const hiddenHits = search.trim() ? direct.filter((m) => personMatch(m) && !shown.some((s) => s.id === m.id)) : []
    const sub = pitch === 'internal' ? (n.lead_note || n.pitch_summary) : (n.pitch_summary || n.lead_note)
    return h('div', { key: n.id, className: cls('hs-demo-branch', item.children.length && 'has-children') },
      h('div', { className: cls('hs-demo-card', isRoot && 'is-root', n.is_pod && 'is-pod', nodeMatch(n) && 'is-hit'), onClick: () => openNode(n) },
        h('div', { className: 'hs-demo-card-top' }, h('span', null, isRoot ? '根节点 · 架构总览' : n.is_pod ? '虚拟小组 · Pod' : '正式部门'), h('span', { className: 'hs-demo-count' }, `${isRoot ? recursiveMembers(n.id).length : direct.length}人`)),
        h('h3', null, n.name), sub ? h('div', { className: 'hs-demo-sub' }, sub) : null,
        shown.length ? h('div', { className: 'hs-demo-member-list' }, shown.map((m) => h('button', { key: m.id, type: 'button', className: cls('hs-demo-member', personMatch(m) && 'is-hit'), onClick: (event) => { event.stopPropagation(); openPerson(m) } },
          h('span', { className: cls('hs-demo-dot', `is-${m.status}`) }),
          h('span', { className: 'hs-demo-m-name' }, displayName(m)),
          h('span', { className: cls('hs-demo-tier', `is-${m.tier}`) }, ORG_TIERS[m.tier].short),
          h('span', { className: 'hs-demo-m-role' }, m.title),
        ))) : null,
        hiddenHits.length ? h('div', { className: 'hs-demo-hits' }, h('div', null, `命中隐藏成员 ${hiddenHits.length}`), hiddenHits.slice(0, 3).map((m) => h('button', { key: m.id, type: 'button', onClick: (event) => { event.stopPropagation(); openPerson(m) } }, displayName(m)))) : null,
        h('div', { className: 'hs-demo-card-actions' }, h('span', null, `${recursiveMembers(n.id).length} 人`), horizontalBar(n)),
      ),
      item.children.length ? h('div', { className: 'hs-demo-children' }, item.children.map((c) => treeCard(c, depth + 1))) : null,
    )
  }
  function horizontalBar(n) { return h('button', { type: 'button', className: 'hs-demo-collapse', onClick: (event) => { event.stopPropagation(); void toggleCollapse(n) } }, n.collapsed ? '展开' : '收起') }

  // ---- tree build helpers for member smart list don't exist? fallback plain ----
  return h('div', { className: 'hs-org-demo' },
    h('div', { className: 'hs-org-toolbar' },
      h('div', { className: 'hs-org-toolbar-group' }, h('div', { className: 'hs-org-demo-seg' }, [['tree', '架构树'], ['matrix', '聚焦矩阵'], ['directory', '人员名录']].map(([id, label]) => h('button', { key: id, type: 'button', className: cls(view === id && 'is-active'), onClick: () => setView(id) }, label)))),
      h('div', { className: 'hs-org-demo-search' }, h(Icon, { name: 'search', size: 14 }), h(Input, { value: search, onChange: setSearch, placeholder: '搜姓名 / 标签 / 主页 / 学校…' })),
      h('span', { className: 'hs-org-toolbar-divider' }),
      h('div', { className: 'hs-org-toolbar-filters' },
        h('span', { className: 'hs-org-toolbar-label' }, '成员'),
        [['all', '全部'], ['anchor', '仅负责人'], ['focus', '仅重点'], ['connected', '已建联'], ['arch', '纯架构']].map(([id, label]) => h('button', { key: id, type: 'button', className: cls('hs-org-demo-pill', filter === id && 'is-active'), onClick: () => setFilter(id) }, label)),
      ),
      h('span', { className: 'hs-spacer' }),
      h('button', { type: 'button', className: cls('hs-org-pitch-btn', pitchAnchor && 'is-open'), onClick: (event) => setPitchAnchor((value) => value ? null : event.currentTarget) }, h(Icon, { name: 'eye', size: 14 }), h('span', null, `展示：${({ internal: '内部', light: '轻度', strict: '强脱敏' })[pitch] || '内部'}`), h(Icon, { name: 'chevronDown', size: 12 })),
    ),
    pitchAnchor ? h(Popover, { anchor: pitchAnchor, onClose: () => setPitchAnchor(null), width: 200, align: 'right' },
      h('h4', null, '展示口径'),
      [['internal', '内部', '完整展示内部备注与敏感信息'], ['light', '轻度', '隐藏内部备注和内部主页'], ['strict', '强脱敏', '隐藏非公开成员身份与敏感信息']].map(([id, label, hint]) => h('button', { key: id, type: 'button', className: cls('hs-org-pitch-option', pitch === id && 'is-active'), onClick: () => { setPitch(id); setPitchAnchor(null) } }, h('span', { className: 'hs-org-pitch-option-main' }, h('strong', null, label), h('span', null, hint)), pitch === id ? h(Icon, { name: 'check', size: 14 }) : null)),
    ) : null,
    view === 'tree'
      ? (!root ? h('div', { className: 'hs-empty-small' }, '暂无组织架构') : h('div', { className: 'hs-org-demo-canvas' },
          h('div', { className: cls('hs-org-demo-viewport', panning && 'is-panning'), onWheel: (event) => { event.preventDefault(); setScale((value) => Math.max(0.4, Math.min(2, Math.round((value + (event.deltaY < 0 ? 0.1 : -0.1)) * 10) / 10))) }, onMouseDown: (event) => { if (event.button !== 0 || event.target.closest('.hs-demo-card') || event.target.closest('.hs-org-demo-zoom')) return; panRef.current = { x: pan.x, y: pan.y, px: event.clientX, py: event.clientY }; setPanning(true) } },
            h('div', { className: 'hs-org-demo-stage', style: { transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})` } }, h('div', { className: 'hs-org-demo-tree' }, treeCard(treeRoot))),
          ),
          h('div', { className: 'hs-org-demo-zoom' }, h('span', null, `${Math.round(scale * 100)}%`), h('button', { type: 'button', onClick: () => { setScale(1); setPan({ x: 24, y: 0 }) } }, '重置视图')),
        ))
      : view === 'matrix' ? h(OrgMatrix, { nodes, members, edges, pitch, search, displayName, visibleProfiles, personMatch, openPerson, matrixNodeId, setMatrixNodeId, matrixGroup, setMatrixGroup, recursiveMembers, childrenOf, byId, ORG_TIERS, ORG_STATUS })
      : h(OrgDirectory, { nodes, members, edges, pitch, search, displayName, visibleProfiles, personMatch, openPerson, dirNode, setDirNode, dirTier, setDirTier, dirStatus, setDirStatus, dirSort, setDirSort, childrenOf, byId, ORG_TIERS, ORG_STATUS }),
    drawerMember ? h(OrgMemberDrawer, { api, t, entity, member: drawerMember, node: byId.get(drawerMember.node_id), nodes, members, edges, memberEdges, tab, setTab, pitch, displayName, visibleProfiles, ORG_TIERS, ORG_STATUS, ORG_EDGE_TYPES, onClose: () => setDrawer(null), onEdit: () => openMemberForm(drawerMember), onDelete: () => setConfirm({ kind: 'member', id: drawerMember.id, name: drawerMember.name }), onOpenTalent: () => drawerMember.talent_id && onOpen({ name: 'detail', type: 'talent', id: drawerMember.talent_id }), onEdgeForm: openEdgeForm, onDeleteEdge: async (id) => { await api.call('org/edge/delete', { entityId: entity.id, id }); await onChanged() } })
      : drawerNode ? h(OrgNodeDrawer, { node: drawerNode, members: nodeMembers, nodes, edges, children: childrenOf(drawerNode.id), pitch, displayName, openPerson, openNode, onAddMember: () => openMemberForm(null, drawerNode.id), onAddChild: () => openNodeForm(null, drawerNode.id), onEdit: () => openNodeForm(drawerNode), onDelete: () => setConfirm({ kind: 'node', id: drawerNode.id, name: drawerNode.name }), onEdgeForm: () => openEdgeForm({ fromType: 'node', fromId: drawerNode.id, toType: 'node', toId: '', type: 'collab', label: '' }), onCollapse: () => toggleCollapse(drawerNode), onClose: () => setDrawer(null) }) : null,
    form ? h(OrgForm, { form, setForm, nodes, members, entityId: entity.id, api, t, saveNode, saveMember, saveEdge, byId }) : null,
    confirm ? h(Confirm, { title: '确认删除', danger: true, t, onCancel: () => setConfirm(null), onConfirm: doDelete, children: confirm.kind === 'node' ? `确认删除「${confirm.name}」？下级节点、成员和关系会一并删除。` : `确认移除成员「${confirm.name}」？` }) : null,
  )
}

function OrgMatrix({ nodes, members, edges, pitch, search, displayName, visibleProfiles, personMatch, openPerson, matrixNodeId, setMatrixNodeId, matrixGroup, setMatrixGroup, recursiveMembers, childrenOf, byId, ORG_TIERS, ORG_STATUS }) {
  const candidates = nodes.filter((n) => recursiveMembers(n.id).length > 0)
  const nodeId = candidates.some((n) => n.id === matrixNodeId) ? matrixNodeId : (candidates[0]?.id || '')
  const people = nodeId ? recursiveMembers(nodeId) : []
  let lanes = []
  if (matrixGroup === 'status') lanes = Object.keys(ORG_STATUS).map((key) => ({ title: ORG_STATUS[key][0], items: people.filter((m) => m.status === key) })).filter((lane) => lane.items.length)
  else lanes = Object.keys(ORG_TIERS).map((key) => ({ title: ORG_TIERS[key].label, items: people.filter((m) => m.tier === key) })).filter((lane) => lane.items.length)
  return h('div', { className: 'hs-org-matrix-wrap' },
    h('div', { className: 'hs-row hs-wrap', style: { gap: 7, marginBottom: 10 } },
      h('div', { style: { width: 220 } }, h(Select, { value: nodeId, onChange: setMatrixNodeId, options: candidates.map((n) => ({ value: n.id, label: `${n.name} (${recursiveMembers(n.id).length}人)` })), placeholder: '选择部门' })),
      h('div', { className: 'hs-org-demo-seg' }, [['tier', '按分层'], ['status', '按状态']].map(([id, label]) => h('button', { key: id, type: 'button', className: cls(matrixGroup === id && 'is-active'), onClick: () => setMatrixGroup(id) }, label))),
      h('span', { className: 'hs-spacer' }), h('span', { className: 'hs-small hs-muted' }, `共 ${people.length} 人`),
    ),
    !nodeId ? h('div', { className: 'hs-empty-small' }, '暂无成员数据') : lanes.length === 0 ? h('div', { className: 'hs-empty-small' }, '当前部门暂无成员') : h('div', { className: 'hs-org-matrix-lanes' }, lanes.map((lane) => h('section', { key: lane.title, className: 'hs-org-lane' },
      h('div', { className: 'hs-org-lane-head' }, h('strong', null, lane.title), h('span', { className: 'hs-demo-count' }, lane.items.length)),
      h('div', { className: 'hs-org-lane-items' }, lane.items.map((m) => h('button', { key: m.id, type: 'button', className: 'hs-org-tile', onClick: () => openPerson(m) }, h('div', { className: 'hs-row' }, h('strong', null, displayName(m)), h('span', { className: cls('hs-demo-tier', `is-${m.tier}`) }, ORG_TIERS[m.tier].label)), h('div', { className: 'hs-small hs-muted' }, m.title), h('div', { className: 'hs-small hs-muted' }, (m.tags || []).join(' / ') || '—'), pitch === 'internal' ? h('div', { className: 'hs-org-tile-status' }, h('i', { className: `hs-demo-dot is-${m.status}` }), ORG_STATUS[m.status][0]) : null))),
    ))),
  )
}

function OrgDirectory({ nodes, members, edges, pitch, search, displayName, visibleProfiles, personMatch, openPerson, dirNode, setDirNode, dirTier, setDirTier, dirStatus, setDirStatus, dirSort, setDirSort, childrenOf, byId, ORG_TIERS, ORG_STATUS }) {
  const nodeIds = new Set(dirNode === 'all' ? nodes.map((n) => n.id) : (() => { const ids = new Set([dirNode]); let changed = true; while (changed) { changed = false; for (const n of nodes) if (n.parent_id && ids.has(n.parent_id) && !ids.has(n.id)) { ids.add(n.id); changed = true } } return [...ids] })())
  let rows = members.filter((m) => nodeIds.has(m.node_id) && (dirTier === 'all' || m.tier === dirTier) && (dirStatus === 'all' || m.status === dirStatus) && (!search.trim() || personMatch(m)))
  rows = [...rows].sort((a, b) => { let va = '', vb = ''; if (dirSort.key === 'tier') { va = ORG_TIERS[a.tier].order; vb = ORG_TIERS[b.tier].order } else if (dirSort.key === 'name') { va = displayName(a); vb = displayName(b) } else if (dirSort.key === 'title') { va = a.title; vb = b.title } else { va = a.status; vb = b.status } ; if (va === vb) return 0; return (va > vb ? 1 : -1) * (dirSort.asc ? 1 : -1) })
  const head = (key, label) => h('th', null, h('button', { type: 'button', className: 'hs-org-dir-sort', onClick: () => { if (dirSort.key === key) setDirSort({ ...dirSort, asc: !dirSort.asc }); else setDirSort({ key, asc: true }) } }, label, dirSort.key === key ? (dirSort.asc ? ' ↑' : ' ↓') : ''))
  return h('div', { className: 'hs-org-matrix-wrap' },
    h('div', { className: 'hs-row hs-wrap', style: { gap: 7, marginBottom: 10 } },
      h('div', { style: { width: 190 } }, h(Select, { value: dirNode, onChange: setDirNode, options: [{ value: 'all', label: '全部部门 / Pod' }, ...nodes.map((n) => ({ value: n.id, label: n.name }))] })),
      h('div', { style: { width: 120 } }, h(Select, { value: dirTier, onChange: setDirTier, options: [{ value: 'all', label: '全部分层' }, ...Object.entries(ORG_TIERS).map(([id, meta]) => ({ value: id, label: meta.label }))] })),
      h('div', { style: { width: 120 } }, h(Select, { value: dirStatus, onChange: setDirStatus, options: [{ value: 'all', label: '全部状态' }, ...Object.entries(ORG_STATUS).map(([id, meta]) => ({ value: id, label: meta[0] }))] })),
      h('span', { className: 'hs-spacer' }), h('span', { className: 'hs-small hs-muted' }, `显示 ${rows.length} / ${members.length} 人`),
    ),
    h('table', { className: 'hs-org-table' }, h('thead', null, h('tr', null, head('name', '姓名'), h('th', null, '所属部门'), head('title', '职级 / 头衔'), head('tier', '分层'), head('status', '状态'), h('th', null, '主页'), h('th', null, '标签'), h('th', null, '关系'))),
      h('tbody', null, rows.length === 0 ? h('tr', null, h('td', { colSpan: 8, className: 'hs-org-table-empty' }, '没有匹配的成员')) : rows.map((m) => { const node = byId.get(m.node_id); const rel = edges.filter((e) => (e.from_type === 'person' && e.from_id === m.id) || (e.to_type === 'person' && e.to_id === m.id)).length; return h('tr', { key: m.id, onClick: () => openPerson(m), style: { cursor: 'pointer' } }, h('td', { className: 'hs-org-table-title' }, displayName(m)), h('td', null, node?.name || '—'), h('td', null, m.title || '—'), h('td', null, h('span', { className: cls('hs-demo-tier', `is-${m.tier}`) }, ORG_TIERS[m.tier].label)), h('td', null, h('span', { className: cls('hs-org-dir-status', `is-${m.status}`) }, ORG_STATUS[m.status][0])), h('td', null, visibleProfiles(m).length ? '主' : m.homepage_meta ? '档案' : '—'), h('td', null, (m.tags || []).join(' / ') || '—'), h('td', null, rel ? `${rel} 条` : '—')) })),
    ),
    h('div', { className: 'hs-small hs-muted', style: { marginTop: 8 } }, '点击成员打开概览；主页入口在成员抽屉内。'),
  )
}

function OrgMemberDrawer({ api, t, entity, member, node, nodes, members, edges, memberEdges, tab, setTab, pitch, displayName, visibleProfiles, ORG_TIERS, ORG_STATUS, ORG_EDGE_TYPES, onClose, onEdit, onDelete, onOpenTalent, onEdgeForm, onDeleteEdge }) {
  const meta = member.homepage_meta || null
  return h('div', { className: 'hs-org-drawer-layer' }, h('div', { className: 'hs-org-drawer-backdrop', onClick: onClose }), h('aside', { className: 'hs-org-drawer' },
    h('div', { className: 'hs-org-drawer-head' }, h('div', null, h('span', { className: cls('hs-demo-tier', `is-${member.tier}`) }, ORG_TIERS[member.tier].label), h('h3', { style: { margin: '6px 0 2px' } }, displayName(member)), h('div', { className: 'hs-small hs-muted' }, [member.title, node?.name].filter(Boolean).join(' · '))), h(IconBtn, { name: 'close', label: '关闭', onClick: onClose })),
    h('div', { className: 'hs-org-drawer-tabs' }, h('button', { type: 'button', className: cls('hs-org-drawer-tab', tab === 'overview' && 'is-active'), onClick: () => setTab('overview') }, '概览与维护'), h('button', { type: 'button', className: cls('hs-org-drawer-tab', tab === 'homepage' && 'is-active'), onClick: () => setTab('homepage') }, '主页数据')),
    h('div', { className: 'hs-org-drawer-body' },
      tab === 'homepage' ? h('div', { className: 'hs-col', style: { gap: 10 } },
        visibleProfiles(member).length ? visibleProfiles(member).map((pf) => h('div', { key: pf.platform + pf.handle, className: 'hs-card', style: { padding: 9 } }, h('strong', null, pf.platform || '主页'), h('div', { className: 'hs-small' }, pf.handle || ''), pf.url ? h('a', { href: pf.url, target: '_blank', rel: 'noreferrer', className: 'hs-small' }, pf.url) : null)) : h('div', { className: 'hs-empty-small' }, '暂无主页数据或当前脱敏级别不可见'),
        meta ? h('div', { className: 'hs-card', style: { padding: 10 } }, h('strong', null, meta.summary || '主页摘要'), h('div', { className: 'hs-small hs-muted', style: { marginTop: 4 } }, [meta.location, meta.source, meta.updatedAt].filter(Boolean).join(' · ')), (meta.education || []).map((ed, i) => h('div', { key: i, className: 'hs-small' }, `${ed.school || ''} · ${ed.degree || ''} · ${ed.period || ''}`)), (meta.experience || []).map((ex, i) => h('div', { key: i, className: 'hs-small' }, `${ex.org || ''} · ${ex.role || ''} · ${ex.period || ''}`)), (meta.highlights || []).map((hl, i) => h('div', { key: i, className: 'hs-small' }, `${hl.title || ''} · ${hl.venue || ''}`))) : null,
        h(Btn, { size: 'small', icon: 'edit', onClick: onEdit }, '编辑主页数据'),
      ) : h('div', { className: 'hs-col', style: { gap: 10 } },
        h('div', { className: 'hs-org-drawer-facts' }, h('div', null, h('span', null, '所属节点'), h('strong', null, node?.name || '—')), h('div', null, h('span', null, '分层 / 状态'), h('strong', null, `${ORG_TIERS[member.tier].label} · ${pitch === 'internal' ? ORG_STATUS[member.status][0] : '已脱敏'}`))),
        (member.tags || []).length ? h('div', { className: 'hs-row hs-wrap', style: { gap: 5 } }, member.tags.map((tag) => h('span', { key: tag, className: 'hs-md-tag' }, tag))) : null,
        pitch === 'internal' && member.internal_note ? h('div', { className: 'hs-org-drawer-note' }, h('div', { className: 'hs-small hs-muted' }, '内部备注'), h('div', { className: 'hs-small', style: { whiteSpace: 'pre-wrap', marginTop: 3 } }, member.internal_note)) : null,
        member.talent_id ? h(Btn, { size: 'small', icon: 'link', onClick: onOpenTalent }, '关联人才档案') : null,
        h('div', null, h('div', { className: 'hs-small hs-muted', style: { marginBottom: 5 } }, `跨组关系 (${memberEdges.length})`), memberEdges.map((edge) => h('div', { key: edge.id, className: 'hs-row', style: { gap: 6, padding: '4px 0' } }, h('span', { className: 'hs-small' }, ORG_EDGE_TYPES[edge.type] || edge.type), h('span', { className: 'hs-small hs-muted' }, edge.label || ''), h('span', { className: 'hs-spacer' }), h(IconBtn, { name: 'trash', size: 12, label: '删除关系', onClick: () => onDeleteEdge(edge.id) }))), h(Btn, { size: 'small', icon: 'plus', onClick: () => onEdgeForm({ fromType: 'person', fromId: member.id, toType: 'node', toId: '', type: 'dotted_report', label: '' }) }, '添加虚线')),
      ),
    ),
    h('div', { className: 'hs-org-drawer-foot' }, h(Btn, { size: 'small', icon: 'edit', onClick: onEdit }, '编辑成员'), h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', variant: 'danger', onClick: onDelete }, '移除成员')),
  ))
}

function OrgNodeDrawer({ node, members, nodes, edges, children, pitch, displayName, openPerson, openNode, onAddMember, onAddChild, onEdit, onDelete, onEdgeForm, onCollapse, onClose }) {
  const rel = edges.filter((e) => (e.from_type === 'node' && e.from_id === node.id) || (e.to_type === 'node' && e.to_id === node.id))
  return h('div', { className: 'hs-org-drawer-layer' }, h('div', { className: 'hs-org-drawer-backdrop', onClick: onClose }), h('aside', { className: 'hs-org-drawer' },
    h('div', { className: 'hs-org-drawer-head' }, h('div', null, h('span', { className: 'hs-demo-tier is-anchor' }, node.is_pod ? '虚拟小组 · Pod' : '组织节点'), h('h3', { style: { margin: '6px 0 2px' } }, node.name), h('div', { className: 'hs-small hs-muted' }, `${node.lead_note || '未填写负责人'} · ${members.length} 名直属成员`)), h(IconBtn, { name: 'close', label: '关闭', onClick: onClose })),
    h('div', { className: 'hs-org-drawer-body' },
      h('div', { className: 'hs-row hs-wrap', style: { gap: 6 } }, h(Btn, { size: 'small', icon: 'plus', onClick: onAddMember }, '新增成员'), h(Btn, { size: 'small', icon: 'plus', onClick: onAddChild }, '新增子节点'), h(Btn, { size: 'small', icon: 'link', onClick: onEdgeForm }, '新增关系')),
      node.pitch_summary ? h('div', { className: 'hs-org-drawer-note' }, h('div', { className: 'hs-small hs-muted' }, 'Pitch 摘要'), h('div', { className: 'hs-small', style: { marginTop: 3 } }, node.pitch_summary)) : null,
      pitch === 'internal' && node.internal_note ? h('div', { className: 'hs-org-drawer-note' }, h('div', { className: 'hs-small hs-muted' }, '内部备注'), h('div', { className: 'hs-small', style: { whiteSpace: 'pre-wrap', marginTop: 3 } }, node.internal_note)) : null,
      h('div', null, h('div', { className: 'hs-small hs-muted', style: { marginBottom: 5 } }, `直属成员 (${members.length})`),
        members.length ? members.map((m) => h('button', { key: m.id, type: 'button', className: 'hs-org-person-row', onClick: () => openPerson(m) }, h('i', { className: `hs-demo-dot is-${m.status}` }), h('span', { style: { flex: 1, textAlign: 'left' } }, displayName(m)), h('span', { className: 'hs-small hs-muted' }, m.title))) : h('div', { className: 'hs-empty-small' }, '暂无成员'),
      ),
      children.length ? h('div', null, h('div', { className: 'hs-small hs-muted', style: { margin: '6px 0 5px' } }, `下级节点 (${children.length})`), children.map((c) => h('button', { key: c.id, type: 'button', className: 'hs-org-person-row', onClick: () => openNode(c) }, h(Icon, { name: 'flow', size: 13 }), h('span', { style: { flex: 1, textAlign: 'left' } }, c.name)))) : null,
      rel.length ? h('div', null, h('div', { className: 'hs-small hs-muted', style: { margin: '6px 0 5px' } }, `关系 (${rel.length})`), rel.map((e) => h('div', { key: e.id, className: 'hs-small' }, `${e.from_type === 'node' ? '节点' : '成员'} → ${e.to_type === 'node' ? '节点' : '成员'} · ${e.type} ${e.label || ''}`))) : null,
    ),
    h('div', { className: 'hs-org-drawer-foot' }, h(Btn, { size: 'small', icon: 'edit', onClick: onEdit }, '编辑节点'), h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', variant: 'danger', onClick: onDelete }, '删除节点及下级')),
  ))
}

function OrgForm({ form, setForm, nodes, members, entityId, api, t, saveNode, saveMember, saveEdge }) {
  const data = form.data || {}
  const set = (patch) => setForm({ ...form, data: { ...data, ...patch } })
  const field = (label, control) => h('div', { className: 'hs-field' }, h('label', null, label), control)
  if (form.kind === 'node') return h(Modal, { title: data.id ? '编辑组织节点' : '新增组织节点', onClose: () => setForm(null), footer: [h(Btn, { key: 'c', onClick: () => setForm(null) }, '取消'), h(Btn, { key: 's', variant: 'primary', onClick: () => saveNode({ id: data.id, parentId: data.parent_id ?? data.parentId ?? null, name: data.name, leadNote: data.lead_note ?? data.leadNote, pitchSummary: data.pitch_summary ?? data.pitchSummary, internalNote: data.internal_note ?? data.internalNote, isPod: data.is_pod ?? data.isPod, collapsed: data.collapsed }) }, '保存')] },
    h('div', { className: 'hs-col', style: { gap: 9 } },
      field('节点名称', h(Input, { value: data.name || '', onChange: (v) => set({ name: v }), autoFocus: true })),
      field('上级节点', h(Select, { value: data.parent_id ?? data.parentId ?? '', onChange: (v) => set({ parent_id: v || null, parentId: v || null }), options: [{ value: '', label: '无（根节点）' }, ...nodes.filter((n) => n.id !== data.id).map((n) => ({ value: n.id, label: n.name }))] })),
      field('负责人说明', h(Input, { value: data.lead_note ?? data.leadNote ?? '', onChange: (v) => set({ lead_note: v }) })),
      field('Pitch 摘要', h(TextArea, { value: data.pitch_summary ?? data.pitchSummary ?? '', onChange: (v) => set({ pitch_summary: v }), rows: 3 })),
      field('内部备注', h(TextArea, { value: data.internal_note ?? data.internalNote ?? '', onChange: (v) => set({ internal_note: v }), rows: 3 })),
      h('label', { className: 'hs-row', style: { gap: 6 } }, h('input', { type: 'checkbox', checked: Boolean(data.is_pod ?? data.isPod), onChange: (e) => set({ is_pod: e.target.checked, isPod: e.target.checked }) }), h('span', { className: 'hs-small' }, '虚拟小组（Pod）')),
    ))
  if (form.kind === 'member') return h(Modal, { title: data.id ? '编辑成员' : '新增成员', onClose: () => setForm(null), width: 720, footer: [h(Btn, { key: 'c', onClick: () => setForm(null) }, '取消'), h(Btn, { key: 's', variant: 'primary', onClick: () => { let meta = null; if (String(data.metaText || '').trim()) { try { meta = JSON.parse(data.metaText) } catch { alert('主页数据不是有效 JSON'); return } } saveMember({ id: data.id, nodeId: data.node_id || data.nodeId, name: data.name, title: data.title, tier: data.tier, status: data.status, tags: data.tagsText ?? data.tags ?? '', isPublic: Boolean(data.is_public ?? data.isPublic), internalNote: data.internal_note ?? data.internalNote ?? '', profiles: (() => { try { return JSON.parse(data.profilesText ?? JSON.stringify(data.profiles || [])) } catch { alert('主页链接不是有效 JSON'); return [] } })(), homepageMeta: meta, talentId: data.talent_id || data.talentId || null }) } }, '保存')] },
    h('div', { className: 'hs-col', style: { gap: 9 } },
      h('div', { className: 'hs-row', style: { gap: 10 } }, field('姓名', h(Input, { value: data.name || '', onChange: (v) => set({ name: v }), autoFocus: true })), field('职级 / 头衔', h(Input, { value: data.title || '', onChange: (v) => set({ title: v }) }))),
      h('div', { className: 'hs-row', style: { gap: 10 } }, field('所属节点', h(Select, { value: data.node_id || data.nodeId || '', onChange: (v) => set({ node_id: v, nodeId: v }), options: nodes.map((n) => ({ value: n.id, label: n.name })) })), field('分层', h(Select, { value: data.tier || 'core', onChange: (v) => set({ tier: v }), options: Object.entries(ORG_TIERS).map(([id, m]) => ({ value: id, label: m.label })) }))),
      h('div', { className: 'hs-row', style: { gap: 10 } }, field('跟进状态', h(Select, { value: data.status || 'uncontacted', onChange: (v) => set({ status: v }), options: Object.entries(ORG_STATUS).map(([id, m]) => ({ value: id, label: m[0] })) })), field('领域标签', h(Input, { value: data.tagsText ?? (data.tags || []).join(', '), onChange: (v) => set({ tagsText: v }) }))),
      field('内部备注', h(TextArea, { value: data.internal_note ?? data.internalNote ?? '', onChange: (v) => set({ internal_note: v }), rows: 3 })),
      field('关联人才（可选，仅关联跳转）', h(EntityRefPicker, { api, type: 'talent', value: data.talent_id ? { id: data.talent_id, label: data.talent_name || data.talent_id } : null, onChange: (v) => set({ talent_id: v && v.id ? v.id : null, talent_name: v && v.label ? v.label : '' }), t })),
      h('label', { className: 'hs-row', style: { gap: 6 } }, h('input', { type: 'checkbox', checked: Boolean(data.is_public ?? data.isPublic), onChange: (e) => set({ is_public: e.target.checked, isPublic: e.target.checked }) }), h('span', { className: 'hs-small' }, '公开人物（强脱敏保留姓名）')),
      field('主页链接 JSON', h(TextArea, { value: data.profilesText ?? JSON.stringify(data.profiles || [], null, 2), onChange: (v) => set({ profilesText: v }), rows: 3 })),
      field('主页结构化数据 JSON', h(TextArea, { value: data.metaText ?? (data.homepage_meta ? JSON.stringify(data.homepage_meta, null, 2) : ''), onChange: (v) => set({ metaText: v }), rows: 5, placeholder: '{"summary":"","location":"","education":[],"experience":[],"highlights":[]}' })),
    ))
  if (form.kind === 'edge') return h(Modal, { title: '新增关系', onClose: () => setForm(null), footer: [h(Btn, { key: 'c', onClick: () => setForm(null) }, '取消'), h(Btn, { key: 's', variant: 'primary', onClick: () => saveEdge({ id: data.id, fromType: data.from_type || data.fromType, fromId: data.from_id || data.fromId, toType: data.to_type || data.toType, toId: data.to_id || data.toId, type: data.type, label: data.label }) }, '保存')] },
    h('div', { className: 'hs-col', style: { gap: 9 } },
      field('起点', h('div', { className: 'hs-row', style: { gap: 6 } }, h(Select, { value: data.from_type || data.fromType || 'person', onChange: (v) => set({ from_type: v, fromType: v }), options: [{ value: 'person', label: '成员' }, { value: 'node', label: '节点' }] }), h(Select, { value: data.from_id || data.fromId || '', onChange: (v) => set({ from_id: v, fromId: v }), options: (data.from_type || data.fromType) === 'node' ? nodes.map((n) => ({ value: n.id, label: n.name })) : members.map((m) => ({ value: m.id, label: m.name })) }))),
      field('终点', h('div', { className: 'hs-row', style: { gap: 6 } }, h(Select, { value: data.to_type || data.toType || 'node', onChange: (v) => set({ to_type: v, toType: v }), options: [{ value: 'node', label: '节点' }, { value: 'person', label: '成员' }] }), h(Select, { value: data.to_id || data.toId || '', onChange: (v) => set({ to_id: v, toId: v }), options: (data.to_type || data.toType) === 'node' ? nodes.map((n) => ({ value: n.id, label: n.name })) : members.map((m) => ({ value: m.id, label: m.name })) }))),
      field('关系类型', h(Select, { value: data.type || 'collab', onChange: (v) => set({ type: v }), options: Object.entries(ORG_EDGE_TYPES).map(([id, label]) => ({ value: id, label })) })),
      field('关系说明', h(Input, { value: data.label || '', onChange: (v) => set({ label: v }) })),
    ))
  return null
}
