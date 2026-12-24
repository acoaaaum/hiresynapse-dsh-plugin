/* Organisation chart — rebuilt from the reference Demo: nodes, independent members and relation edges. */
const ORG_STATUS = { focus: ['重点目标', '#f59e0b', '#fef3c7', '#92400e'], connected: ['已建联', '#10b981', '#d1fae5', '#065f46'], engaged: ['沟通中', '#3b82f6', '#dbeafe', '#1e40af'], source: ['信息源', '#8b5cf6', '#ede9fe', '#5b21b6'], uncontacted: ['未触达', '#94a3b8', '#f1f5f9', '#475569'], paused: ['暂缓', '#cbd5e1', '#f8fafc', '#64748b'] }
const ORG_EDGE_TYPES = { dotted_report: '虚线汇报', collab: '业务协同', bridge: '关键人联动' }

function orgNormalizeLinkUrl(value) {
  const raw = String(value || '').trim()
  if (!raw) return ''
  return /^[a-z][a-z0-9+.-]*:/i.test(raw) ? raw : `https://${raw}`
}

function orgHomepageBackground(meta) {
  if (!meta || typeof meta !== 'object') return ''
  const stored = String(meta.background || '').trim()
  if (stored) return stored
  const lines = []
  for (const entry of Array.isArray(meta.education) ? meta.education : []) {
    const line = [entry && entry.school, entry && entry.degree, entry && entry.period].filter(Boolean).join(' · ')
    if (line) lines.push(`- 教育：${line}`)
  }
  for (const entry of Array.isArray(meta.experience) ? meta.experience : []) {
    const line = [entry && entry.org, entry && entry.role, entry && entry.period].filter(Boolean).join(' · ')
    if (line) lines.push(`- 经历：${line}`)
  }
  for (const entry of Array.isArray(meta.highlights) ? meta.highlights : []) {
    const line = [entry && entry.title, entry && entry.venue].filter(Boolean).join(' · ')
    if (line) lines.push(`- 亮点：${line}`)
  }
  return lines.join('\n')
}

function orgLeadMember(node, members) {
  return node && node.lead_member_id ? (members || []).find((member) => member.id === node.lead_member_id) || null : null
}

function orgTalentLabel(data) {
  if (!data || !data.talent_id) return ''
  return data.talent_name || data.talent_title || '关联人才不可用'
}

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
  const [drawerHistory, setDrawerHistory] = useState([])
  const [preview, setPreview] = useState(null)
  const [previewHistory, setPreviewHistory] = useState([])
  const [form, setForm] = useState(null)
  const [leadBusy, setLeadBusy] = useState(false)
  const [confirm, setConfirm] = useState(null)
  const [matrixNodeId, setMatrixNodeId] = useState('')
  const [dirNode, setDirNode] = useState('all')
  const [dirStatus, setDirStatus] = useState('all')
  const [dirSort, setDirSort] = useState({ key: 'name', asc: true })
  const [expanded, setExpanded] = useState(() => new Set())
  const [scale, setScale] = useState(1)
  const [pan, setPan] = useState({ x: 24, y: 0 })
  const [panning, setPanning] = useState(false)
  const [pitchAnchor, setPitchAnchor] = useState(null)
  const [fullscreen, setFullscreen] = useState(false)
  const orgRootRef = useRef(null)
  const panRef = useRef(null)
  const clickTimerRef = useRef(null)
  const collapseBusyRef = useRef(new Set())
  useEffect(() => {
    const onChange = () => setFullscreen(window.document.fullscreenElement === orgRootRef.current)
    window.document.addEventListener('fullscreenchange', onChange)
    return () => window.document.removeEventListener('fullscreenchange', onChange)
  }, [])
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
  useEffect(() => () => {
    if (clickTimerRef.current) {
      clearTimeout(clickTimerRef.current)
      clickTimerRef.current = null
    }
  }, [])

  const byId = new Map(nodes.map((n) => [n.id, n]))
  const leadOf = (node) => orgLeadMember(node, members)
  const leadMemberIds = new Set(nodes.map((node) => node.lead_member_id).filter(Boolean))
  const directReportsOf = (node) => { const lead = leadOf(node); return lead ? members.filter((member) => member.manager_member_id === lead.id) : [] }
  const activeTarget = preview || drawer
  const openDrawer = (next) => {
    if (!next) return
    cancelPendingEdit()
    if (drawer && drawer.kind === next.kind && drawer.id === next.id) return
    if (drawer) setDrawerHistory((history) => [...history, drawer].slice(-30))
    setDrawer(next)
  }
  const backDrawer = () => {
    if (!drawerHistory.length) return
    cancelPendingEdit()
    setDrawer(drawerHistory[drawerHistory.length - 1])
    setDrawerHistory(drawerHistory.slice(0, -1))
  }
  const closeInspector = () => { cancelPendingEdit(); setDrawer(null); setDrawerHistory([]); setForm(null) }
  const openPreview = (next) => {
    if (!next) return
    cancelPendingEdit()
    if (preview && preview.kind === next.kind && preview.id === next.id) return
    if (preview) setPreviewHistory((history) => [...history, preview].slice(-30))
    setPreview(next)
  }
  const backPreview = () => {
    if (!previewHistory.length) return
    cancelPendingEdit()
    setPreview(previewHistory[previewHistory.length - 1])
    setPreviewHistory(previewHistory.slice(0, -1))
  }
  const closePreview = () => { setPreview(null); setPreviewHistory([]) }
  const editPreview = () => {
    if (!preview) return
    const target = preview
    setPreview(null); setPreviewHistory([])
    openDrawer(target)
  }
  const childrenOf = (id) => nodes.filter((n) => (n.parent_id || null) === (id || null))
  const recursiveMembers = (id) => {
    const ids = new Set([id]); let changed = true
    while (changed) { changed = false; for (const n of nodes) if (n.parent_id && ids.has(n.parent_id) && !ids.has(n.id)) { ids.add(n.id); changed = true } }
    return members.filter((m) => ids.has(m.node_id))
  }
  const qualifies = (m) => filter === 'all' ? true : filter === 'arch' ? false : filter === 'lead' ? leadMemberIds.has(m.id) : filter === 'focus' ? m.status === 'focus' : m.status === 'connected'
  const smartMembers = (list) => {
    const sorted = [...list.filter(qualifies)].sort((a, b) => Number(leadMemberIds.has(b.id)) - Number(leadMemberIds.has(a.id)))
    return sorted.slice(0, 5)
  }
  const shownName = (m) => pitch !== 'strict' || m.is_public ? m.name : `${String(m.title || '成员').split('·')[0]} · ${String.fromCharCode(65 + (members.indexOf(m) % 26))}`
  const visibleProfiles = (m) => pitch === 'internal' ? (m.profiles || []) : pitch === 'light' ? (m.profiles || []).filter((p) => !p.internalOnly) : m.is_public ? (m.profiles || []).filter((p) => !p.internalOnly) : []
  const personMatch = (m) => {
    const q = search.trim().toLowerCase(); if (!q) return false
    const text = [shownName(m), m.title, ...(m.tags || []), byId.get(m.node_id)?.name, pitch === 'internal' ? m.internal_note : '', ...visibleProfiles(m).map((p) => `${p.platform} ${p.handle}`)]
    const meta = m.homepage_meta
    if (meta && (pitch !== 'strict' || m.is_public)) text.push(meta.summary, meta.location, meta.background, ...(meta.education || []).flatMap((e) => [e.school, e.degree]), ...(meta.experience || []).flatMap((e) => [e.org, e.role]), ...(meta.highlights || []).flatMap((h) => [h.title, h.venue]))
    return text.filter(Boolean).join(' ').toLowerCase().includes(q)
  }
  const nodeMatch = (n) => { const lead = leadOf(n); return Boolean(search.trim()) && [n.name, lead && shownName(lead), lead && lead.title, n.lead_note, n.pitch_summary, pitch === 'internal' ? n.internal_note : ''].filter(Boolean).join(' ').toLowerCase().includes(search.trim().toLowerCase()) }
  const treeMembersOf = (node) => {
    if (!node) return []
    const result = []
    const seen = new Set()
    for (const member of [...directReportsOf(node), ...members.filter((m) => m.node_id === node.id)]) {
      if (seen.has(member.id)) continue
      seen.add(member.id)
      result.push(member)
    }
    return result
  }
  const branchHasHit = (id, seen = new Set()) => {
    if (seen.has(id)) return false; seen.add(id)
    const n = byId.get(id); if (!n) return false
    if (nodeMatch(n) || treeMembersOf(n).some(personMatch)) return true
    return childrenOf(id).some((c) => branchHasHit(c.id, seen))
  }
  const visibleTree = (id) => {
    const n = byId.get(id); if (!n) return null
    const searching = Boolean(search.trim())
    if (searching && !branchHasHit(id)) return null
    const kids = n.collapsed && !searching ? [] : childrenOf(id).map((c) => visibleTree(c.id)).filter(Boolean)
    return { node: n, children: kids }
  }
  const roots = nodes.filter((n) => !n.parent_id || !byId.has(n.parent_id))
  const treeRoots = roots.map((n) => visibleTree(n.id)).filter(Boolean)

  const saveNode = async (payload) => {
    let saved
    try {
      saved = await api.call('org/node/save', { entityId: entity.id, ...payload })
    } catch (e) { toast(String(e.message || e), 'error'); return }
    if (!saved || !saved.id) { toast('保存节点失败：没有返回节点信息', 'error'); return }
    const previousParent = payload.id ? (byId.get(payload.id)?.parent_id || null) : null
    const parentWasCollapsed = Boolean((!payload.id || previousParent !== (payload.parentId || null)) && payload.parentId && byId.get(payload.parentId)?.collapsed)
    setForm(null)
    openDrawer({ kind: 'node', id: saved.id })
    toast(Object.prototype.hasOwnProperty.call(payload, 'newLeadName') ? '节点已保存，并已新增负责人' : '节点已保存')
    const problems = []
    if (parentWasCollapsed) {
      try { await api.call('org/node/collapse', { entityId: entity.id, id: payload.parentId, collapsed: false }) } catch (e) { problems.push(String(e.message || e)) }
    }
    try { if (await onChanged() === false) problems.push('详情刷新失败') } catch (e) { problems.push(String(e.message || e)) }
    if (problems.length) toast(`节点已保存，但刷新组织架构失败：${problems[0]}`, 'error')
  }
  const saveMember = async (payload) => {
    let saved
    try {
      saved = await api.call('org/member/save', { entityId: entity.id, ...payload })
    } catch (e) { toast(String(e.message || e), 'error'); return }
    if (!saved || !saved.id) { toast('保存成员失败：没有返回成员信息', 'error'); return }
    setForm(null)
    openDrawer({ kind: 'member', id: saved.id })
    toast('成员已保存')
    try { if (await onChanged() === false) throw new Error('详情刷新失败') } catch (e) { toast(`成员已保存，但刷新组织架构失败：${String(e.message || e)}`, 'error') }
  }
  const saveEdge = async (payload) => {
    try {
      await api.call('org/edge/save', { entityId: entity.id, ...payload })
    } catch (e) { toast(String(e.message || e), 'error'); return }
    toast('关系已保存')
    setForm(null)
    try { if (await onChanged() === false) throw new Error('详情刷新失败') } catch (e) { toast(`关系已保存，但刷新组织架构失败：${String(e.message || e)}`, 'error') }
  }
  const doDelete = async () => {
    try {
      if (confirm.kind === 'node') await api.call('org/node/delete', { entityId: entity.id, id: confirm.id })
      else await api.call('org/member/delete', { entityId: entity.id, id: confirm.id })
      setConfirm(null); closeInspector(); await onChanged(); toast('已删除')
    } catch (e) { toast(String(e.message || e), 'error') }
  }
  const toggleCollapse = async (node) => {
    if (!node || collapseBusyRef.current.has(node.id)) return
    collapseBusyRef.current.add(node.id)
    try { await api.call('org/node/collapse', { entityId: entity.id, id: node.id, collapsed: !node.collapsed }); await onChanged() } catch (e) { toast(String(e.message || e), 'error') } finally { collapseBusyRef.current.delete(node.id) }
  }
  const promoteLead = async (node) => {
    if (leadBusy) return
    setLeadBusy(true)
    try {
      const result = await api.call('org/node/promoteLead', { entityId: entity.id, id: node.id })
      await onChanged()
      openDrawer({ kind: 'node', id: node.id })
      toast(result && result.created ? '已新增成员并设为负责人' : '已关联负责人成员')
    } catch (e) { toast(String(e.message || e), 'error') } finally { setLeadBusy(false) }
  }
  const canSwitchInspector = () => {
    if (!form) return true
    toast('请先保存或取消当前编辑')
    return false
  }
  function cancelPendingEdit() {
    if (!clickTimerRef.current) return
    clearTimeout(clickTimerRef.current)
    clickTimerRef.current = null
  }
  const queueItemEdit = (target, event) => {
    if (event && event.detail > 1) { cancelPendingEdit(); return }
    if (!canSwitchInspector()) return
    cancelPendingEdit()
    clickTimerRef.current = setTimeout(() => {
      clickTimerRef.current = null
      openDrawer(target)
    }, 400)
  }
  const previewItem = (target) => {
    cancelPendingEdit()
    if (!canSwitchInspector()) return
    if (drawer && drawer.kind === target.kind && drawer.id === target.id) {
      setDrawer(null)
      setDrawerHistory([])
    }
    openPreview(target)
  }
  const openPerson = (m, event) => queueItemEdit({ kind: 'member', id: m.id }, event)
  const openNode = (n, event) => queueItemEdit({ kind: 'node', id: n.id }, event)
  const showMemberPreview = (m) => previewItem({ kind: 'member', id: m.id })
  const showNodePreview = (n) => previewItem({ kind: 'node', id: n.id })
  const drawerNode = drawer && drawer.kind === 'node' ? byId.get(drawer.id) : null
  const drawerMember = drawer && drawer.kind === 'member' ? members.find((m) => m.id === drawer.id) : null
  const previewNode = preview && preview.kind === 'node' ? byId.get(preview.id) : null
  const previewMember = preview && preview.kind === 'member' ? members.find((m) => m.id === preview.id) : null
  const nodeDirectReports = drawerNode ? directReportsOf(drawerNode) : []
  const nodeOtherMembers = drawerNode ? members.filter((m) => m.node_id === drawerNode.id && m.id !== drawerNode.lead_member_id && !nodeDirectReports.some((report) => report.id === m.id)) : []
  const memberEdges = drawerMember ? edges.filter((e) => (e.from_type === 'person' && e.from_id === drawerMember.id) || (e.to_type === 'person' && e.to_id === drawerMember.id)) : []
  const displayName = (m) => shownName(m)

  const openNodeForm = (n, parentId = '') => { cancelPendingEdit(); setForm({ kind: 'node', data: n ? { ...n } : { name: '', parentId, lead_member_id: '', leadNote: '', pitchSummary: '', internalNote: '', isPod: false } }) }
  const openMemberForm = (m, nodeId = '') => { cancelPendingEdit(); setForm({ kind: 'member', data: m ? { ...m, tagsText: (m.tags || []).join(', '), talent_name: m.talent_title || m.talent_name || '', homepage: { ...(m.homepage_meta || {}), background: orgHomepageBackground(m.homepage_meta) }, links: (m.profiles || []).map((entry) => ({ ...entry })) } : { name: '', title: '', nodeId, manager_member_id: orgLeadMember(byId.get(nodeId), members)?.id || '', status: 'uncontacted', tagsText: '', isPublic: false, internalNote: '', homepage: { summary: '', background: '', location: '' }, links: [] } }) }
  const openEdgeForm = (edge) => { cancelPendingEdit(); setForm({ kind: 'edge', data: edge ? { ...edge } : { fromType: 'person', fromId: drawerMember?.id || '', toType: 'node', toId: '', type: 'dotted_report', label: '' } }) }

  const treeCard = (item, depth = 0, rootLabel = '') => {
    if (!item) return null
    const n = item.node
    const direct = directReportsOf(n)
    const shown = smartMembers(direct)
    const hiddenHits = search.trim() ? treeMembersOf(n).filter((m) => personMatch(m) && !shown.some((s) => s.id === m.id)) : []
    const childCount = childrenOf(n.id).length
    const totalCount = recursiveMembers(n.id).length
    const lead = leadOf(n)
    const leadText = lead ? `负责人：${displayName(lead)}` : (!n.lead_member_id && n.lead_note ? `原负责人记录：${n.lead_note}` : '')
    const sub = pitch === 'internal' ? (leadText || n.pitch_summary) : (n.pitch_summary || leadText)
    return h('div', { key: n.id, className: cls('hs-demo-branch', item.children.length && 'has-children') },
      h('div', { className: cls('hs-demo-card', n.is_pod && 'is-pod', nodeMatch(n) && 'is-hit', activeTarget && activeTarget.kind === 'node' && activeTarget.id === n.id && 'is-selected'), onClick: (event) => openNode(n, event), onDoubleClick: () => showNodePreview(n) },
        h('div', { className: 'hs-demo-card-top' },
          h('span', null, rootLabel || (n.is_pod ? '虚拟小组 · Pod' : '正式部门')),
          h('span', { className: 'hs-demo-count' }, `${rootLabel === '公司' ? '全公司' : '共'} ${totalCount} 人${childCount ? ` · ${childCount} 部门` : ''}`),
        ),
        h('h3', null, n.name),
        h('div', { className: 'hs-demo-meta' },
          sub ? h('span', { className: 'hs-demo-sub' }, sub) : null,
          sub ? h('span', { className: 'hs-demo-meta-sep' }, '·') : null,
          h('span', { className: 'hs-demo-direct' }, `直属 ${direct.length} 人`),
        ),
        shown.length ? h('div', { className: 'hs-demo-member-list' }, shown.map((m) => h('button', { key: m.id, type: 'button', className: cls('hs-demo-member', personMatch(m) && 'is-hit', activeTarget && activeTarget.kind === 'member' && activeTarget.id === m.id && 'is-selected'), onClick: (event) => { event.stopPropagation(); openPerson(m, event) }, onDoubleClick: (event) => { event.stopPropagation(); showMemberPreview(m) } },
          h('span', { className: cls('hs-demo-dot', `is-${m.status}`) }),
          h('span', { className: 'hs-demo-m-name' }, displayName(m)),
          h('span', { className: 'hs-demo-m-role' }, m.title),
        ))) : null,
        hiddenHits.length ? h('div', { className: 'hs-demo-hits' }, h('div', null, `命中隐藏成员 ${hiddenHits.length}`), hiddenHits.slice(0, 3).map((m) => h('button', { key: m.id, type: 'button', onClick: (event) => { event.stopPropagation(); openPerson(m, event) }, onDoubleClick: (event) => { event.stopPropagation(); showMemberPreview(m) } }, displayName(m)))) : null,
        childCount ? h('div', { className: 'hs-demo-card-actions' }, horizontalBar(n)) : null,
      ),
      item.children.length ? h('div', { className: 'hs-demo-children' }, item.children.map((c) => treeCard(c, depth + 1))) : null,
    )
  }
  function horizontalBar(n) {
    return h('button', {
      type: 'button', className: 'hs-demo-collapse',
      'aria-expanded': !n.collapsed,
      title: n.collapsed ? '展开下级部门' : '收起下级部门',
      onClick: (event) => { event.stopPropagation(); if (event.detail > 1) return; void toggleCollapse(n) },
      onDoubleClick: (event) => { event.stopPropagation() },
    }, h('span', null, n.collapsed ? '展开' : '收起'), h(Icon, { name: n.collapsed ? 'chevronRight' : 'chevronDown', size: 12 }))
  }

  // ---- tree build helpers for member smart list don't exist? fallback plain ----
  const toggleFullscreen = async () => {
    try {
      if (window.document.fullscreenElement) await window.document.exitFullscreen()
      else if (orgRootRef.current) await orgRootRef.current.requestFullscreen()
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const inspectorOpen = Boolean(form || drawerMember || drawerNode)
  return h('div', { ref: orgRootRef, className: cls('hs-org-demo', fullscreen && 'is-fullscreen') },
    h('div', { className: 'hs-org-toolbar' },
      h('div', { className: 'hs-org-toolbar-group' }, h('div', { className: 'hs-org-demo-seg' }, [['tree', '架构树'], ['matrix', '聚焦矩阵'], ['directory', '人员名录']].map(([id, label]) => h('button', { key: id, type: 'button', className: cls(view === id && 'is-active'), onClick: () => setView(id) }, label)))),
      h('div', { className: 'hs-org-demo-search' }, h(Icon, { name: 'search', size: 14 }), h(Input, { value: search, onChange: setSearch, placeholder: '搜姓名 / 标签 / 主页 / 学校…' })),
      h('span', { className: 'hs-org-toolbar-divider' }),
      h('div', { className: 'hs-org-toolbar-filters' },
        h('span', { className: 'hs-org-toolbar-label' }, '成员'),
        [['all', '全部'], ['lead', '仅负责人'], ['focus', '仅重点'], ['connected', '已建联'], ['arch', '纯架构']].map(([id, label]) => h('button', { key: id, type: 'button', className: cls('hs-org-demo-pill', filter === id && 'is-active'), onClick: () => setFilter(id) }, label)),
      ),
      h('span', { className: 'hs-spacer' }),
      h('button', { type: 'button', className: cls('hs-org-pitch-btn', pitchAnchor && 'is-open'), onClick: (event) => setPitchAnchor((value) => value ? null : event.currentTarget) }, h(Icon, { name: 'eye', size: 14 }), h('span', null, `展示：${({ internal: '内部', light: '轻度', strict: '强脱敏' })[pitch] || '内部'}`), h(Icon, { name: 'chevronDown', size: 12 })),
      h('span', { className: 'hs-org-toolbar-divider' }),
      h(Btn, { size: 'small', variant: 'ghost', icon: fullscreen ? 'shrink' : 'expand', title: fullscreen ? '退出全屏' : '全屏显示组织架构', onClick: () => void toggleFullscreen() }, fullscreen ? '退出全屏' : '全屏'),
    ),
    pitchAnchor ? h(Popover, { anchor: pitchAnchor, onClose: () => setPitchAnchor(null), width: 200, align: 'right' },
      h('h4', null, '展示口径'),
      [['internal', '内部', '完整展示内部备注与敏感信息'], ['light', '轻度', '隐藏内部备注和内部主页'], ['strict', '强脱敏', '隐藏非公开成员身份与敏感信息']].map(([id, label, hint]) => h('button', { key: id, type: 'button', className: cls('hs-org-pitch-option', pitch === id && 'is-active'), onClick: () => { setPitch(id); setPitchAnchor(null) } }, h('span', { className: 'hs-org-pitch-option-main' }, h('strong', null, label), h('span', null, hint)), pitch === id ? h(Icon, { name: 'check', size: 14 }) : null)),
    ) : null,
    h('div', { className: cls('hs-org-workbench', inspectorOpen && 'has-inspector') },
      h('div', { className: 'hs-org-main' },
    view === 'tree'
      ? (!treeRoots.length ? h('div', { className: 'hs-empty-small' }, search.trim() ? '没有匹配的节点或成员' : '暂无组织架构') : h('div', { className: 'hs-org-demo-canvas' },
          h('div', { className: cls('hs-org-demo-viewport', panning && 'is-panning'), onWheel: (event) => { event.preventDefault(); setScale((value) => Math.max(0.4, Math.min(2, Math.round((value + (event.deltaY < 0 ? 0.1 : -0.1)) * 10) / 10))) }, onMouseDown: (event) => { if (event.button !== 0 || event.target.closest('.hs-demo-card') || event.target.closest('.hs-org-demo-zoom')) return; panRef.current = { x: pan.x, y: pan.y, px: event.clientX, py: event.clientY }; setPanning(true) } },
            h('div', { className: 'hs-org-demo-stage', style: { transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})` } }, h('div', { className: cls('hs-org-demo-tree', treeRoots.length > 1 && 'is-forest') }, treeRoots.map((item) => treeCard(item, 0, treeRoots.length === 1 ? '公司' : '根节点')))),
          ),
          h('div', { className: 'hs-org-demo-zoom' }, h('span', null, `${Math.round(scale * 100)}%`), h('button', { type: 'button', onClick: () => { setScale(1); setPan({ x: 24, y: 0 }) } }, '重置视图')),
        ))
      : view === 'matrix' ? h(OrgMatrix, { nodes, members, edges, pitch, search, displayName, visibleProfiles, personMatch, openPerson, showMemberPreview, matrixNodeId, setMatrixNodeId, recursiveMembers, childrenOf, byId, ORG_STATUS })
      : h(OrgDirectory, { nodes, members, edges, pitch, search, displayName, visibleProfiles, personMatch, openPerson, showMemberPreview, dirNode, setDirNode, dirStatus, setDirStatus, dirSort, setDirSort, childrenOf, byId, ORG_STATUS }),
      ),
      inspectorOpen ? h('aside', { className: 'hs-org-inspector', 'aria-label': '组织架构检查器' },
        form
          ? h(OrgForm, { form, setForm, nodes, members, entityId: entity.id, api, t, saveNode, saveMember, saveEdge, byId })
          : drawerMember
            ? h(OrgMemberDrawer, { api, t, entity, member: drawerMember, node: byId.get(drawerMember.node_id), nodes, members, edges, memberEdges, pitch, displayName, visibleProfiles, ORG_STATUS, ORG_EDGE_TYPES, canGoBack: drawerHistory.length > 0, onBack: backDrawer, onClose: closeInspector, onEdit: () => openMemberForm(drawerMember), onDelete: () => setConfirm({ kind: 'member', id: drawerMember.id, name: drawerMember.name }), onOpenTalent: () => drawerMember.talent_id && onOpen({ name: 'detail', type: 'talent', id: drawerMember.talent_id }), onOpenNode: (event) => { const owner = byId.get(drawerMember.node_id); if (owner) openNode(owner, event) }, onPreviewNode: () => { const owner = byId.get(drawerMember.node_id); if (owner) showNodePreview(owner) }, onEdgeForm: openEdgeForm, onDeleteEdge: async (id) => { await api.call('org/edge/delete', { entityId: entity.id, id }); await onChanged() } })
            : drawerNode
              ? h(OrgNodeDrawer, { node: drawerNode, members: nodeDirectReports, otherMembers: nodeOtherMembers, allMembers: members, nodes, edges, childNodes: childrenOf(drawerNode.id), pitch, displayName, openPerson, showMemberPreview, openNode, showNodePreview, onAddMember: () => openMemberForm(null, drawerNode.id), onAddChild: () => openNodeForm(null, drawerNode.id), onEdit: () => openNodeForm(drawerNode), onDelete: () => setConfirm({ kind: 'node', id: drawerNode.id, name: drawerNode.name }), onEdgeForm: () => openEdgeForm({ fromType: 'node', fromId: drawerNode.id, toType: 'node', toId: '', type: 'collab', label: '' }), onCollapse: () => toggleCollapse(drawerNode), onPromoteLead: () => promoteLead(drawerNode), leadBusy, canGoBack: drawerHistory.length > 0, onBack: backDrawer, onClose: closeInspector })
              : null
      ) : null,
    ),
    !form && previewNode ? h(OrgNodePreview, {
      node: previewNode, members, nodes, edges, pitch, displayName, canGoBack: previewHistory.length > 0, onBack: backPreview,
      onOpenNode: (entry) => openPreview({ kind: 'node', id: entry.id }), onOpenMember: (entry) => openPreview({ kind: 'member', id: entry.id }),
      onEdit: editPreview, onClose: closePreview,
    }) : !form && previewMember ? h(OrgMemberPreview, {
      member: previewMember, node: byId.get(previewMember.node_id), nodes, members, edges, pitch, displayName, visibleProfiles,
      canGoBack: previewHistory.length > 0, onBack: backPreview,
      onOpenNode: (entry) => openPreview({ kind: 'node', id: entry.id }), onOpenMember: (entry) => openPreview({ kind: 'member', id: entry.id }),
      onOpenTalent: previewMember.talent_id ? () => { const talentId = previewMember.talent_id; closePreview(); onOpen({ name: 'detail', type: 'talent', id: talentId }) } : undefined,
      onEdit: editPreview, onClose: closePreview,
    }) : null,
    confirm ? h(Confirm, { title: '确认删除', danger: true, t, onCancel: () => setConfirm(null), onConfirm: doDelete, children: confirm.kind === 'node' ? `确认删除「${confirm.name}」？下级节点、成员和关系会一并删除。` : `确认移除成员「${confirm.name}」？` }) : null,
  )
}

function OrgPreviewBack({ canGoBack, onBack }) {
  if (!canGoBack) return null
  return h('button', { type: 'button', className: 'hs-org-preview-back', onClick: onBack }, h(Icon, { name: 'chevronLeft', size: 14 }), '返回')
}

function OrgNodePreview({ node, members, nodes, edges, pitch, displayName, canGoBack, onBack, onOpenNode, onOpenMember, onEdit, onClose }) {
  const lead = orgLeadMember(node, members)
  const legacyLead = !lead && !node.lead_member_id ? String(node.lead_note || '').trim() : ''
  const parent = node.parent_id ? nodes.find((entry) => entry.id === node.parent_id) : null
  const direct = lead ? members.filter((member) => member.manager_member_id === lead.id) : []
  const directIds = new Set(direct.map((member) => member.id))
  const otherMembers = members.filter((member) => member.node_id === node.id && member.id !== node.lead_member_id && !directIds.has(member.id))
  const childNodes = nodes.filter((entry) => (entry.parent_id || null) === node.id)
  const relations = edges.filter((edge) => (edge.from_type === 'node' && edge.from_id === node.id) || (edge.to_type === 'node' && edge.to_id === node.id))
  const parentLead = parent ? orgLeadMember(parent, members) : null
  const leadManager = lead && lead.manager_member_id ? members.find((member) => member.id === lead.manager_member_id) : null
  const leadMismatch = Boolean(lead && parentLead && lead.id !== parentLead.id && lead.manager_member_id !== parentLead.id)
  const endpoint = (type, id) => type === 'node'
    ? ((nodes.find((entry) => entry.id === id) || {}).name || '节点')
    : (() => { const member = members.find((entry) => entry.id === id); return member ? displayName(member) : '成员' })()
  return h(Modal, {
    title: '节点预览', onClose, width: 640,
    className: 'hs-org-preview-modal', bodyClassName: 'hs-org-preview-body',
    footer: h(Btn, { size: 'small', variant: 'primary', icon: 'edit', onClick: onEdit }, '编辑节点'),
  },
    h(OrgPreviewBack, { canGoBack, onBack }),
    h('div', { className: 'hs-org-preview-hero' },
      h('div', { className: 'hs-org-preview-kicker' }, !node.parent_id ? '公司' : node.is_pod ? '虚拟小组 · Pod' : '部门'),
      h('h2', { className: 'hs-org-preview-name' }, node.name),
      h('div', { className: 'hs-org-preview-sub' }, `${direct.length} 名直属汇报 · ${childNodes.length} 个下级部门`),
      parent ? h('button', { type: 'button', className: 'hs-org-preview-quiet-link', onClick: () => onOpenNode(parent) }, `上级节点：${parent.name}`) : null,
    ),
    lead ? h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '负责人'),
      h('button', { type: 'button', className: 'hs-org-person-row', onClick: () => onOpenMember(lead) },
        h('i', { className: `hs-demo-dot is-${lead.status}` }),
        h('span', { style: { flex: 1, textAlign: 'left' } }, displayName(lead)),
        h('span', { className: 'hs-small hs-muted' }, lead.title || '成员'),
      ),
    ) : legacyLead ? h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '原负责人记录'),
      h('div', { className: 'hs-org-section-empty', style: { textAlign: 'left' } }, legacyLead),
    ) : null,
    leadMismatch ? h('div', { className: 'hs-org-line-warning' }, leadManager ? `负责人未直接向 ${displayName(parentLead)} 汇报` : lead.manager_member_id ? '负责人的直属上级成员暂不可用' : `负责人尚未设置直属上级（上级负责人：${displayName(parentLead)}）`) : null,
    node.pitch_summary ? h('div', { className: 'hs-org-preview-note' }, node.pitch_summary) : null,
    pitch === 'internal' && node.internal_note ? h('div', { className: 'hs-org-preview-note' }, h('div', { className: 'hs-small hs-muted' }, '内部备注'), h('div', { className: 'hs-small', style: { whiteSpace: 'pre-wrap', marginTop: 3 } }, node.internal_note)) : null,
    h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '直属汇报'),
      direct.length ? h('div', { className: 'hs-org-preview-list' }, direct.map((member) => h('button', { key: member.id, type: 'button', className: 'hs-org-person-row', onClick: () => onOpenMember(member) },
        h('i', { className: `hs-demo-dot is-${member.status}` }),
        h('span', { style: { flex: 1, textAlign: 'left' } }, displayName(member)),
        h('span', { className: 'hs-small hs-muted' }, member.title || '成员'),
      ))) : h('div', { className: 'hs-org-section-empty' }, '暂无直属汇报'),
    ),
    otherMembers.length ? h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '其他归属成员'),
      h('div', { className: 'hs-org-preview-list' }, otherMembers.map((member) => h('button', { key: member.id, type: 'button', className: 'hs-org-person-row', onClick: () => onOpenMember(member) },
        h('i', { className: `hs-demo-dot is-${member.status}` }),
        h('span', { style: { flex: 1, textAlign: 'left' } }, displayName(member)),
        h('span', { className: 'hs-small hs-muted' }, member.title || '成员'),
      ))),
    ) : null,
    h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '下级部门'),
      childNodes.length ? h('div', { className: 'hs-org-preview-list' }, childNodes.map((child) => { const childLead = orgLeadMember(child, members); return h('button', { key: child.id, type: 'button', className: 'hs-org-person-row', onClick: () => onOpenNode(child) },
        h(Icon, { name: 'flow', size: 13 }),
        h('span', { style: { flex: 1, textAlign: 'left' } }, child.name),
        h('span', { className: 'hs-small hs-muted' }, childLead ? `负责人 ${displayName(childLead)}` : '未指定负责人'),
      ) })) : h('div', { className: 'hs-org-section-empty' }, '暂无下级部门'),
    ),
    relations.length ? h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '关系'),
      relations.map((edge) => h('div', { key: edge.id, className: 'hs-org-preview-relation' }, `${endpoint(edge.from_type, edge.from_id)} → ${endpoint(edge.to_type, edge.to_id)}`, edge.label ? ` · ${edge.label}` : '')),
    ) : null,
  )
}

function OrgMemberPreview({ member, node, nodes, members, edges, pitch, displayName, visibleProfiles, canGoBack, onBack, onOpenNode, onOpenMember, onOpenTalent, onEdit, onClose }) {
  const meta = member.homepage_meta || null
  const summary = String((meta && meta.summary) || '').trim()
  const background = orgHomepageBackground(meta)
  const links = visibleProfiles(member)
  const leadingNodes = nodes.filter((entry) => entry.lead_member_id === member.id)
  const manager = member.manager_member_id ? members.find((entry) => entry.id === member.manager_member_id) : null
  const directReports = members.filter((entry) => entry.manager_member_id === member.id)
  const memberEdges = edges.filter((edge) => (edge.from_type === 'person' && edge.from_id === member.id) || (edge.to_type === 'person' && edge.to_id === member.id))
  const endpoint = (type, id) => type === 'node'
    ? ((nodes.find((entry) => entry.id === id) || {}).name || '节点')
    : (() => { const person = members.find((entry) => entry.id === id); return person ? displayName(person) : '成员' })()
  const status = ORG_STATUS[member.status] ? ORG_STATUS[member.status][0] : ''
  return h(Modal, {
    title: '成员预览', onClose, width: 640,
    className: 'hs-org-preview-modal', bodyClassName: 'hs-org-preview-body',
    footer: h(React.Fragment, null,
      member.talent_id ? h(Btn, { size: 'small', icon: 'link', onClick: onOpenTalent }, '查看人才档案') : null,
      h(Btn, { size: 'small', variant: 'primary', icon: 'edit', onClick: onEdit }, '编辑成员'),
    ),
  },
    h(OrgPreviewBack, { canGoBack, onBack }),
    h('div', { className: 'hs-org-preview-hero' },
      h('div', { className: 'hs-org-preview-kicker' }, [node?.name, status].filter(Boolean).join(' · ') || '组织成员'),
      h('h2', { className: 'hs-org-preview-name' }, displayName(member)),
      h('div', { className: 'hs-org-preview-sub' }, member.title || '未填写头衔'),
      h('div', { className: 'hs-org-preview-links' },
        node ? h('button', { type: 'button', className: 'hs-org-preview-quiet-link', onClick: () => onOpenNode(node) }, `所属节点：${node.name}`) : null,
        leadingNodes.map((entry) => h('button', { key: entry.id, type: 'button', className: 'hs-org-preview-quiet-link', onClick: () => onOpenNode(entry) }, `负责：${entry.name}`)),
      ),
    ),
    h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '汇报关系'),
      h('div', { className: 'hs-org-preview-report-line' },
        h('span', { className: 'hs-org-preview-label' }, '直属上级'),
        manager ? h('button', { type: 'button', className: 'hs-org-preview-quiet-link', onClick: () => onOpenMember(manager) }, displayName(manager))
          : h('span', { className: 'hs-small hs-muted' }, member.manager_member_id ? '直属上级成员不可用' : '未设置'),
      ),
      directReports.length ? h('div', { className: 'hs-org-preview-report-line' },
        h('span', { className: 'hs-org-preview-label' }, `直属下属 ${directReports.length} 人`),
        h('span', { className: 'hs-small hs-muted' }, directReports.map((entry) => displayName(entry)).join('、')),
      ) : h('div', { className: 'hs-org-preview-report-line' }, h('span', { className: 'hs-org-preview-label' }, '直属下属'), h('span', { className: 'hs-small hs-muted' }, '暂无')),
    ),
    summary ? h('div', { className: 'hs-org-member-summary' }, summary) : null,
    (member.tags || []).length ? h('div', { className: 'hs-row hs-wrap', style: { gap: 5 } }, member.tags.map((tag) => h('span', { key: tag, className: 'hs-md-tag' }, tag))) : null,
    links.length ? h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '主页'),
      h('div', { className: 'hs-org-homepage-links' }, links.map((profile, index) => profile.url
        ? h('a', { key: index, href: profile.url, target: '_blank', rel: 'noreferrer', className: 'hs-org-homepage-link' }, h(Icon, { name: 'link', size: 12 }), h('span', null, profile.platform || profile.url))
        : h('span', { key: index, className: 'hs-org-homepage-link' }, h(Icon, { name: 'link', size: 12 }), h('span', null, profile.platform || '主页')),
      )),
    ) : null,
    background || (meta && meta.location) ? h('details', { className: 'hs-org-preview-more' },
      h('summary', null, '更多背景'),
      h('div', { className: 'hs-org-homepage-more-body' },
        meta && meta.location ? h('div', { className: 'hs-small hs-muted' }, meta.location) : null,
        background ? h('div', { className: 'hs-small', style: { whiteSpace: 'pre-wrap' } }, background) : null,
      ),
    ) : null,
    pitch === 'internal' && member.internal_note ? h('div', { className: 'hs-org-preview-note' }, h('div', { className: 'hs-small hs-muted' }, '内部备注'), h('div', { className: 'hs-small', style: { whiteSpace: 'pre-wrap', marginTop: 3 } }, member.internal_note)) : null,
    memberEdges.length ? h('section', { className: 'hs-org-preview-section' },
      h('strong', null, '关系'),
      memberEdges.map((edge) => h('div', { key: edge.id, className: 'hs-org-preview-relation' }, `${ORG_EDGE_TYPES[edge.type] || edge.type} → ${endpoint(edge.from_type === 'person' && edge.from_id === member.id ? edge.to_type : edge.from_type, edge.from_type === 'person' && edge.from_id === member.id ? edge.to_id : edge.from_id)}`, edge.label ? ` · ${edge.label}` : '')),
    ) : null,
  )
}

function OrgMatrix({ nodes, members, edges, pitch, search, displayName, visibleProfiles, personMatch, openPerson, showMemberPreview, matrixNodeId, setMatrixNodeId, recursiveMembers, childrenOf, byId, ORG_STATUS }) {
  const candidates = nodes.filter((n) => recursiveMembers(n.id).length > 0)
  const nodeId = candidates.some((n) => n.id === matrixNodeId) ? matrixNodeId : (candidates[0]?.id || '')
  const people = nodeId ? recursiveMembers(nodeId) : []
  const lanes = Object.keys(ORG_STATUS).map((key) => ({ title: ORG_STATUS[key][0], items: people.filter((m) => m.status === key) })).filter((lane) => lane.items.length)
  return h('div', { className: 'hs-org-matrix-wrap' },
    h('div', { className: 'hs-row hs-wrap', style: { gap: 7, marginBottom: 10 } },
      h('div', { style: { width: 220 } }, h(Select, { value: nodeId, onChange: setMatrixNodeId, options: candidates.map((n) => ({ value: n.id, label: `${n.name} (${recursiveMembers(n.id).length}人)` })), placeholder: '选择部门' })),
      h('span', { className: 'hs-spacer' }), h('span', { className: 'hs-small hs-muted' }, `共 ${people.length} 人`),
    ),
    !nodeId ? h('div', { className: 'hs-empty-small' }, '暂无成员数据') : lanes.length === 0 ? h('div', { className: 'hs-empty-small' }, '当前部门暂无成员') : h('div', { className: 'hs-org-matrix-lanes' }, lanes.map((lane) => h('section', { key: lane.title, className: 'hs-org-lane' },
      h('div', { className: 'hs-org-lane-head' }, h('strong', null, lane.title), h('span', { className: 'hs-demo-count' }, lane.items.length)),
      h('div', { className: 'hs-org-lane-items' }, lane.items.map((m) => h('button', { key: m.id, type: 'button', className: 'hs-org-tile', onClick: (event) => openPerson(m, event), onDoubleClick: () => showMemberPreview(m) }, h('div', { className: 'hs-row' }, h('strong', null, displayName(m))), h('div', { className: 'hs-small hs-muted' }, m.title), h('div', { className: 'hs-small hs-muted' }, (m.tags || []).join(' / ') || '—'), pitch === 'internal' ? h('div', { className: 'hs-org-tile-status' }, h('i', { className: `hs-demo-dot is-${m.status}` }), ORG_STATUS[m.status][0]) : null))),
    ))),
  )
}

function OrgDirectory({ nodes, members, edges, pitch, search, displayName, visibleProfiles, personMatch, openPerson, showMemberPreview, dirNode, setDirNode, dirStatus, setDirStatus, dirSort, setDirSort, childrenOf, byId, ORG_STATUS }) {
  const nodeIds = new Set(dirNode === 'all' ? nodes.map((n) => n.id) : (() => { const ids = new Set([dirNode]); let changed = true; while (changed) { changed = false; for (const n of nodes) if (n.parent_id && ids.has(n.parent_id) && !ids.has(n.id)) { ids.add(n.id); changed = true } } return [...ids] })())
  let rows = members.filter((m) => nodeIds.has(m.node_id) && (dirStatus === 'all' || m.status === dirStatus) && (!search.trim() || personMatch(m)))
  rows = [...rows].sort((a, b) => { let va = '', vb = ''; if (dirSort.key === 'name') { va = displayName(a); vb = displayName(b) } else if (dirSort.key === 'title') { va = a.title; vb = b.title } else { va = a.status; vb = b.status } ; if (va === vb) return 0; return (va > vb ? 1 : -1) * (dirSort.asc ? 1 : -1) })
  const head = (key, label) => h('th', null, h('button', { type: 'button', className: 'hs-org-dir-sort', onClick: () => { if (dirSort.key === key) setDirSort({ ...dirSort, asc: !dirSort.asc }); else setDirSort({ key, asc: true }) } }, label, dirSort.key === key ? (dirSort.asc ? ' ↑' : ' ↓') : ''))
  return h('div', { className: 'hs-org-matrix-wrap' },
    h('div', { className: 'hs-row hs-wrap', style: { gap: 7, marginBottom: 10 } },
      h('div', { style: { width: 190 } }, h(Select, { value: dirNode, onChange: setDirNode, options: [{ value: 'all', label: '全部部门 / Pod' }, ...nodes.map((n) => ({ value: n.id, label: n.name }))] })),
      h('div', { style: { width: 120 } }, h(Select, { value: dirStatus, onChange: setDirStatus, options: [{ value: 'all', label: '全部状态' }, ...Object.entries(ORG_STATUS).map(([id, meta]) => ({ value: id, label: meta[0] }))] })),
      h('span', { className: 'hs-spacer' }), h('span', { className: 'hs-small hs-muted' }, `显示 ${rows.length} / ${members.length} 人`),
    ),
    h('table', { className: 'hs-org-table' }, h('thead', null, h('tr', null, head('name', '姓名'), h('th', null, '所属部门'), head('title', '职级 / 头衔'), head('status', '状态'), h('th', null, '主页'), h('th', null, '标签'), h('th', null, '关系'))),
      h('tbody', null, rows.length === 0 ? h('tr', null, h('td', { colSpan: 7, className: 'hs-org-table-empty' }, '没有匹配的成员')) : rows.map((m) => { const node = byId.get(m.node_id); const rel = edges.filter((e) => (e.from_type === 'person' && e.from_id === m.id) || (e.to_type === 'person' && e.to_id === m.id)).length; return h('tr', { key: m.id, onClick: (event) => openPerson(m, event), onDoubleClick: () => showMemberPreview(m), style: { cursor: 'pointer' } }, h('td', { className: 'hs-org-table-title' }, displayName(m)), h('td', null, node?.name || '—'), h('td', null, m.title || '—'), h('td', null, h('span', { className: cls('hs-org-dir-status', `is-${m.status}`) }, ORG_STATUS[m.status][0])), h('td', null, visibleProfiles(m).length ? '主' : m.homepage_meta ? '档案' : '—'), h('td', null, (m.tags || []).join(' / ') || '—'), h('td', null, rel ? `${rel} 条` : '—')) })),
    ),
    h('div', { className: 'hs-small hs-muted', style: { marginTop: 8 } }, '点击成员打开右侧检查器。'),
  )
}

function OrgMemberDrawer({ api, t, entity, member, node, nodes, members, edges, memberEdges, pitch, displayName, visibleProfiles, ORG_STATUS, ORG_EDGE_TYPES, canGoBack, onBack, onClose, onEdit, onDelete, onOpenTalent, onOpenNode, onPreviewNode, onEdgeForm, onDeleteEdge }) {
  const meta = member.homepage_meta || null
  const summary = String((meta && meta.summary) || '').trim()
  const background = orgHomepageBackground(meta)
  const links = visibleProfiles(member)
  const hasHomepage = Boolean(summary || background || (meta && meta.location) || links.length)
  const manager = member.manager_member_id ? (members || []).find((entry) => entry.id === member.manager_member_id) : null
  const directReports = (members || []).filter((entry) => entry.manager_member_id === member.id)
  const [menuAnchor, setMenuAnchor] = useState(null)
  const closeMenu = () => setMenuAnchor(null)
  const afterMenu = (action) => () => { closeMenu(); action() }
  const otherEnd = (edge) => {
    const other = edge.from_type === 'person' && edge.from_id === member.id
      ? { type: edge.to_type, id: edge.to_id }
      : { type: edge.from_type, id: edge.from_id }
    if (other.type === 'node') return (nodes.find((entry) => entry.id === other.id) || {}).name || '节点'
    const person = (members || []).find((entry) => entry.id === other.id)
    return person ? displayName(person) : '成员'
  }
  return h(React.Fragment, null,
    h('div', { className: 'hs-org-inspector-head' },
      canGoBack ? h('button', { type: 'button', className: 'hs-org-inspector-back', onClick: onBack }, h(Icon, { name: 'chevronLeft', size: 14 }), '返回') : null,
      h('div', { className: 'hs-org-inspector-head-main' },
        h('h3', null, displayName(member)),
        h('div', { className: 'hs-small hs-muted' }, [member.title, node?.name].filter(Boolean).join(' · ')),
      ),
      h('div', { className: 'hs-org-inspector-actions' },
        h(IconBtn, { name: 'more', label: '成员操作', active: Boolean(menuAnchor), onClick: (event) => setMenuAnchor(menuAnchor ? null : event.currentTarget) }),
        h(IconBtn, { name: 'close', label: '关闭', onClick: onClose }),
      ),
    ),
    menuAnchor ? h(Popover, { anchor: menuAnchor, onClose: closeMenu, width: 190, align: 'right' },
      h('button', { type: 'button', className: 'hs-menu-item', onClick: afterMenu(onEdit) }, h(Icon, { name: 'edit', size: 14 }), '编辑成员'),
      h('button', { type: 'button', className: 'hs-menu-item is-danger', onClick: afterMenu(onDelete) }, h(Icon, { name: 'trash', size: 14 }), '移除成员'),
    ) : null,
    h('div', { className: 'hs-org-inspector-body' },
      h('div', { className: 'hs-col', style: { gap: 12 } },
        summary ? h('div', { className: 'hs-org-member-summary' }, summary) : null,
        h('div', { className: 'hs-org-drawer-facts' },
          h('div', null, h('span', null, '所属节点'), node ? h('button', { type: 'button', className: 'hs-org-linkbtn', onClick: (event) => onOpenNode(event), onDoubleClick: onPreviewNode }, node.name) : h('strong', null, '—')),
          h('div', null, h('span', null, '状态'), h('strong', null, pitch === 'internal' ? ORG_STATUS[member.status][0] : '已脱敏')),
          h('div', null, h('span', null, '直属上级'), manager ? h('strong', null, displayName(manager)) : h('strong', null, member.manager_member_id ? '成员不可用' : '—')),
          h('div', null, h('span', null, '直属下属'), h('strong', null, `${directReports.length} 人`)),
        ),
        (member.tags || []).length ? h('div', { className: 'hs-row hs-wrap', style: { gap: 5 } }, member.tags.map((tag) => h('span', { key: tag, className: 'hs-md-tag' }, tag))) : null,
        links.length ? h('section', { className: 'hs-org-inspector-section' },
          h('div', { className: 'hs-org-section-head' },
            h('strong', null, '主页'), h('span', { className: 'hs-org-count-badge' }, links.length), h('span', { className: 'hs-spacer' }),
            h(Btn, { size: 'small', icon: 'edit', onClick: onEdit }, '编辑'),
          ),
          h('div', { className: 'hs-org-homepage-links' }, links.map((pf, index) => pf.url
            ? h('a', { key: index, href: pf.url, target: '_blank', rel: 'noreferrer', className: 'hs-org-homepage-link', title: pf.url }, h(Icon, { name: 'link', size: 12 }), h('span', null, pf.platform || pf.url))
            : h('span', { key: index, className: 'hs-org-homepage-link' }, h(Icon, { name: 'link', size: 12 }), h('span', null, pf.platform || '主页')),
          )),
        ) : null,
        background || (meta && meta.location) ? h('details', { className: 'hs-org-homepage-more' },
          h('summary', null, '更多背景'),
          h('div', { className: 'hs-org-homepage-more-body' },
            meta && meta.location ? h('div', { className: 'hs-small hs-muted' }, meta.location) : null,
            background ? h('div', { className: 'hs-small', style: { whiteSpace: 'pre-wrap' } }, background) : null,
          ),
        ) : null,
        hasHomepage ? null : h('button', { type: 'button', className: 'hs-org-linkbtn', onClick: onEdit }, '补充主页档案'),
        pitch === 'internal' && member.internal_note ? h('div', { className: 'hs-org-drawer-note' }, h('div', { className: 'hs-small hs-muted' }, '内部备注'), h('div', { className: 'hs-small', style: { whiteSpace: 'pre-wrap', marginTop: 3 } }, member.internal_note)) : null,
        member.talent_id ? h(Btn, { size: 'small', icon: 'link', onClick: onOpenTalent }, '关联人才档案') : null,
        h('section', { className: 'hs-org-inspector-section' },
          h('div', { className: 'hs-org-section-head' },
            h('strong', null, '跨组关系'), h('span', { className: 'hs-org-count-badge' }, memberEdges.length), h('span', { className: 'hs-spacer' }),
            h(Btn, { size: 'small', icon: 'plus', onClick: () => onEdgeForm({ fromType: 'person', fromId: member.id, toType: 'node', toId: '', type: 'dotted_report', label: '' }) }, '添加关系'),
          ),
          memberEdges.length ? memberEdges.map((edge) => h('div', { key: edge.id, className: 'hs-org-edge-row' },
            h('span', { className: 'hs-small' }, `${ORG_EDGE_TYPES[edge.type] || edge.type} → ${otherEnd(edge)}`),
            edge.label ? h('span', { className: 'hs-small hs-muted' }, edge.label) : null,
            h('span', { className: 'hs-spacer' }),
            h(IconBtn, { name: 'trash', size: 12, label: '删除关系', onClick: () => onDeleteEdge(edge.id) }),
          )) : h('div', { className: 'hs-org-section-empty' }, '暂无跨组关系'),
        ),
      ),
    ),
  )
}

function OrgNodeDrawer({ node, members, otherMembers = [], allMembers, nodes, edges, childNodes, pitch, displayName, openPerson, showMemberPreview, openNode, showNodePreview, onAddMember, onAddChild, onEdit, onDelete, onEdgeForm, onCollapse, onPromoteLead, leadBusy, canGoBack, onBack, onClose }) {
  const [menuAnchor, setMenuAnchor] = useState(null)
  const closeMenu = () => setMenuAnchor(null)
  const afterMenu = (action) => () => { closeMenu(); action() }
  const rel = edges.filter((e) => (e.from_type === 'node' && e.from_id === node.id) || (e.to_type === 'node' && e.to_id === node.id))
  const parentNode = node.parent_id ? nodes.find((entry) => entry.id === node.parent_id) : null
  const leadMember = orgLeadMember(node, (allMembers && allMembers.length) ? allMembers : members)
  const legacyLead = !leadMember && !node.lead_member_id ? String(node.lead_note || '').trim() : ''
  const leadSummary = leadMember ? `负责人：${displayName(leadMember)}` : (node.lead_member_id ? '负责人成员暂不可用' : legacyLead ? `原负责人：${legacyLead}` : '未指定负责人')
  const parentLead = parentNode ? orgLeadMember(parentNode, allMembers || members) : null
  const leadManager = leadMember && leadMember.manager_member_id ? (allMembers || members || []).find((member) => member.id === leadMember.manager_member_id) : null
  const leadMismatch = Boolean(leadMember && parentLead && leadMember.id !== parentLead.id && leadMember.manager_member_id !== parentLead.id)
  const endpointName = (type, id) => {
    if (type === 'node') return (nodes.find((entry) => entry.id === id) || {}).name || '节点'
    const person = (allMembers || members || []).find((entry) => entry.id === id)
    return person ? displayName(person) : '成员'
  }
  return h(React.Fragment, null,
    h('div', { className: 'hs-org-inspector-head' },
      canGoBack ? h('button', { type: 'button', className: 'hs-org-inspector-back', onClick: onBack }, h(Icon, { name: 'chevronLeft', size: 14 }), '返回') : null,
      h('div', { className: 'hs-org-inspector-head-main' },
        h('span', { className: 'hs-org-node-kind' }, !node.parent_id ? '公司' : node.is_pod ? '虚拟小组 · Pod' : '部门'),
        h('h3', null, node.name),
        h('div', { className: 'hs-small hs-muted' }, `${leadSummary} · ${members.length} 名直属汇报`),
        parentNode ? h('button', { type: 'button', className: 'hs-org-parent-link', onClick: (event) => openNode(parentNode, event), onDoubleClick: () => showNodePreview(parentNode) }, `上级节点：${parentNode.name}`) : null,
      ),
      h('div', { className: 'hs-org-inspector-actions' },
        h(IconBtn, { name: 'more', label: '节点操作', active: Boolean(menuAnchor), onClick: (event) => setMenuAnchor(menuAnchor ? null : event.currentTarget) }),
        h(IconBtn, { name: 'close', label: '关闭', onClick: onClose }),
      ),
    ),
    menuAnchor ? h(Popover, { anchor: menuAnchor, onClose: closeMenu, width: 190, align: 'right' },
      h('button', { type: 'button', className: 'hs-menu-item', onClick: afterMenu(onEdit) }, h(Icon, { name: 'edit', size: 14 }), '编辑节点'),
      h('button', { type: 'button', className: 'hs-menu-item', onClick: afterMenu(onCollapse) }, h(Icon, { name: 'flow', size: 14 }), node.collapsed ? '展开下级' : '收起下级'),
      h('button', { type: 'button', className: 'hs-menu-item is-danger', onClick: afterMenu(onDelete) }, h(Icon, { name: 'trash', size: 14 }), '删除节点及下级'),
    ) : null,
    h('div', { className: 'hs-org-inspector-body' },
      h('section', { className: 'hs-org-inspector-section' },
        h('div', { className: 'hs-org-section-head' },
          h('strong', null, '负责人'), h('span', { className: 'hs-spacer' }),
          h(Btn, { size: 'small', icon: 'edit', onClick: onEdit }, leadMember ? '更换' : '选择'),
        ),
        leadMember ? h('button', { type: 'button', className: 'hs-org-person-row', onClick: (event) => openPerson(leadMember, event), onDoubleClick: () => showMemberPreview(leadMember) },
          h('i', { className: `hs-demo-dot is-${leadMember.status}` }),
          h('span', { style: { flex: 1, textAlign: 'left' } }, displayName(leadMember)),
          h('span', { className: 'hs-small hs-muted' }, leadMember.title || '成员'),
        ) : node.lead_member_id ? h('div', { className: 'hs-org-section-empty' }, '负责人成员暂不可用，可重新选择')
          : legacyLead ? h('div', { className: 'hs-org-lead-legacy' },
            h('div', { className: 'hs-org-lead-legacy-text' },
              h('div', { className: 'hs-small hs-muted' }, '原负责人记录'),
              h('strong', { className: 'hs-small' }, legacyLead),
            ),
            h(Btn, { size: 'small', icon: 'plus', onClick: onPromoteLead, disabled: leadBusy }, leadBusy ? '处理中…' : '转为负责人成员'),
          ) : h('div', { className: 'hs-org-section-empty' }, '未指定负责人'),
        leadMismatch ? h('div', { className: 'hs-org-line-warning' }, leadManager ? `负责人未直接向 ${displayName(parentLead)} 汇报` : leadMember.manager_member_id ? '负责人的直属上级成员暂不可用' : `负责人尚未设置直属上级（上级负责人：${displayName(parentLead)}）`) : null,
      ),
      h('div', { className: 'hs-org-inspector-notes' },
        node.pitch_summary ? h('div', { className: 'hs-org-drawer-note' }, h('div', { className: 'hs-small hs-muted' }, 'Pitch 摘要'), h('div', { className: 'hs-small', style: { marginTop: 3 } }, node.pitch_summary)) : null,
        pitch === 'internal' && node.internal_note ? h('div', { className: 'hs-org-drawer-note' }, h('div', { className: 'hs-small hs-muted' }, '内部备注'), h('div', { className: 'hs-small', style: { whiteSpace: 'pre-wrap', marginTop: 3 } }, node.internal_note)) : null,
      ),
      h('section', { className: 'hs-org-inspector-section' },
        h('div', { className: 'hs-org-section-head' },
          h('strong', null, '直属汇报'), h('span', { className: 'hs-org-count-badge' }, members.length), h('span', { className: 'hs-spacer' }),
          h(Btn, { size: 'small', icon: 'plus', onClick: onAddMember }, '添加成员'),
        ),
        members.length ? members.map((m) => h('button', { key: m.id, type: 'button', className: 'hs-org-person-row', onClick: (event) => openPerson(m, event), onDoubleClick: () => showMemberPreview(m) }, h('i', { className: `hs-demo-dot is-${m.status}` }), h('span', { style: { flex: 1, textAlign: 'left' } }, displayName(m)), h('span', { className: 'hs-small hs-muted' }, m.title))) : h('div', { className: 'hs-org-section-empty' }, '暂无直属汇报'),
      ),
      otherMembers.length ? h('section', { className: 'hs-org-inspector-section' },
        h('div', { className: 'hs-org-section-head' },
          h('strong', null, '其他归属成员'), h('span', { className: 'hs-org-count-badge' }, otherMembers.length), h('span', { className: 'hs-spacer' }),
        ),
        otherMembers.map((m) => h('button', { key: m.id, type: 'button', className: 'hs-org-person-row', onClick: (event) => openPerson(m, event), onDoubleClick: () => showMemberPreview(m) }, h('i', { className: `hs-demo-dot is-${m.status}` }), h('span', { style: { flex: 1, textAlign: 'left' } }, displayName(m)), h('span', { className: 'hs-small hs-muted' }, m.title || '成员'))),
      ) : null,
      h('section', { className: 'hs-org-inspector-section' },
        h('div', { className: 'hs-org-section-head' },
          h('strong', null, '下级部门'), h('span', { className: 'hs-org-count-badge' }, childNodes.length), h('span', { className: 'hs-spacer' }),
          h(Btn, { size: 'small', icon: 'plus', onClick: onAddChild }, '添加子节点'),
        ),
        childNodes.length ? childNodes.map((c) => { const childLead = orgLeadMember(c, allMembers || members); return h('button', { key: c.id, type: 'button', className: 'hs-org-person-row', onClick: (event) => openNode(c, event), onDoubleClick: () => showNodePreview(c) }, h(Icon, { name: 'flow', size: 13 }), h('span', { style: { flex: 1, textAlign: 'left' } }, c.name), h('span', { className: 'hs-small hs-muted' }, childLead ? `负责人 ${displayName(childLead)}` : '未指定负责人')) }) : h('div', { className: 'hs-org-section-empty' }, '暂无下级部门'),
      ),
      h('section', { className: 'hs-org-inspector-section' },
        h('div', { className: 'hs-org-section-head' },
          h('strong', null, '关系'), h('span', { className: 'hs-org-count-badge' }, rel.length), h('span', { className: 'hs-spacer' }),
          h(Btn, { size: 'small', icon: 'link', onClick: onEdgeForm }, '新增关系'),
        ),
        rel.length ? rel.map((e) => h('div', { key: e.id, className: 'hs-org-edge-row' },
          h('span', { className: 'hs-small' }, `${endpointName(e.from_type, e.from_id)} → ${endpointName(e.to_type, e.to_id)}`),
          h('span', { className: 'hs-small hs-muted' }, `${ORG_EDGE_TYPES[e.type] || e.type}${e.label ? ` · ${e.label}` : ''}`),
        )) : h('div', { className: 'hs-org-section-empty' }, '暂无关系'),
      ),
    ),
  )
}

function OrgForm({ form, setForm, nodes, members, entityId, api, t, saveNode, saveMember, saveEdge, byId }) {
  const data = form.data || {}
  const set = (patch) => setForm({ ...form, data: { ...data, ...patch } })
  const field = (label, control) => h('div', { className: 'hs-field' }, h('label', null, label), control)
  const creatingLead = Object.prototype.hasOwnProperty.call(data, 'newLeadName')
  const leadValue = data.lead_member_id ?? data.leadMemberId ?? ''
  const leadOptions = [
    { value: '', label: '未指定' },
    { value: '__new__', label: '＋ 新增负责人…' },
    ...members.map((member) => ({ value: member.id, label: [member.name, member.title, byId.get(member.node_id)?.name].filter(Boolean).join(' · ') })),
    ...(leadValue && !members.some((member) => member.id === leadValue) ? [{ value: leadValue, label: '负责人成员不可用' }] : []),
  ]
  const changeLead = (value) => {
    const nextData = { ...data, lead_member_id: value === '__new__' ? null : (value || null), leadMemberId: value === '__new__' ? null : (value || null) }
    if (value === '__new__') {
      nextData.newLeadName = ''
      nextData.newLeadTitle = ''
    } else {
      delete nextData.newLeadName
      delete nextData.newLeadTitle
    }
    setForm({ ...form, data: nextData })
  }
  const managerValue = data.manager_member_id ?? data.managerMemberId ?? ''
  const managerOptions = [
    { value: '', label: '未指定' },
    ...members.filter((member) => member.id !== data.id).map((member) => ({ value: member.id, label: [member.name, member.title, byId.get(member.node_id)?.name].filter(Boolean).join(' · ') })),
    ...(managerValue && !members.some((member) => member.id === managerValue) ? [{ value: managerValue, label: '直属上级成员不可用' }] : []),
  ]
  const toast = useToast()
  const [busy, setBusy] = useState(false)
  const [summaryBusy, setSummaryBusy] = useState(false)
  const homepage = data.homepage && typeof data.homepage === 'object' ? data.homepage : {}
  const links = Array.isArray(data.links) ? data.links : []
  const changeMemberNode = (value) => {
    const nextLead = orgLeadMember(byId.get(value), members)?.id || ''
    const patch = { node_id: value, nodeId: value }
    if (!data.id && nextLead) patch.manager_member_id = nextLead
    set(patch)
  }
  const updateHomepage = (patch) => set({ homepage: { ...homepage, ...patch } })
  const updateLink = (index, patch) => set({ links: links.map((entry, i) => i === index ? { ...(entry || {}), ...patch } : entry) })
  const addLink = () => set({ links: [...links, { platform: '', url: '' }] })
  const removeLink = (index) => set({ links: links.filter((_, i) => i !== index) })
  const cancel = () => { if (!busy && !summaryBusy) setForm(null) }
  const submit = async () => {
    if (busy || summaryBusy) return
    if (form.kind === 'node') {
      const newLeadName = String(data.newLeadName || '').trim()
      if (creatingLead && !newLeadName) { toast('请先填写新负责人姓名，或把负责人改回已有成员', 'error'); return }
      const nodePayload = {
        id: data.id,
        parentId: data.parent_id ?? data.parentId ?? null,
        name: data.name,
        leadNote: data.lead_note ?? data.leadNote,
        leadMemberId: creatingLead ? null : (data.lead_member_id ?? data.leadMemberId ?? null),
        pitchSummary: data.pitch_summary ?? data.pitchSummary,
        internalNote: data.internal_note ?? data.internalNote,
        isPod: data.is_pod ?? data.isPod,
        collapsed: data.collapsed,
      }
      if (creatingLead) {
        nodePayload.newLeadName = newLeadName
        nodePayload.newLeadTitle = String(data.newLeadTitle || '').trim()
      }
      setBusy(true)
      try { await saveNode(nodePayload) } finally { setBusy(false) }
      return
    }
    if (form.kind === 'edge') {
      setBusy(true)
      try { await saveEdge({ id: data.id, fromType: data.from_type || data.fromType, fromId: data.from_id || data.fromId, toType: data.to_type || data.toType, toId: data.to_id || data.toId, type: data.type, label: data.label }) } finally { setBusy(false) }
      return
    }
    const homepage = data.homepage && typeof data.homepage === 'object' ? data.homepage : {}
    const summary = String(homepage.summary || '').trim()
    const homepageMeta = {
      ...homepage,
      summary,
      background: String(homepage.background || '').trim(),
      location: String(homepage.location || '').trim(),
    }
    if (summary) {
      homepageMeta.summary_source = homepage.summary_source || 'manual'
      homepageMeta.summary_confirmed_at = new Date().toISOString()
    } else {
      delete homepageMeta.summary_source
      delete homepageMeta.summary_source_url
      delete homepageMeta.summary_talent_id
      delete homepageMeta.summary_generated_at
      delete homepageMeta.summary_confirmed_at
    }
    const homepageHasContent = Object.entries(homepageMeta).some(([key, value]) => !key.startsWith('summary_') && value !== '' && value !== null && value !== undefined && (!Array.isArray(value) || value.length > 0))
    const homepageMetaPayload = homepageHasContent ? homepageMeta : null
    const profiles = []
    for (const entry of Array.isArray(data.links) ? data.links : (Array.isArray(data.profiles) ? data.profiles : [])) {
      const platform = String((entry && entry.platform) || '').trim()
      const rawUrl = String((entry && entry.url) || '').trim()
      if (!platform && !rawUrl) continue
      const url = orgNormalizeLinkUrl(rawUrl)
      if (url && !/^https?:\/\//i.test(url)) { toast('主页链接需为 http 或 https 地址', 'error'); return }
      profiles.push({ ...(entry || {}), platform, url })
    }
    setBusy(true)
    try {
      await saveMember({
        id: data.id, nodeId: data.node_id || data.nodeId, name: data.name, title: data.title, status: data.status,
        tags: data.tagsText ?? data.tags ?? '', isPublic: Boolean(data.is_public ?? data.isPublic), internalNote: data.internal_note ?? data.internalNote ?? '',
        profiles, homepageMeta: homepageMetaPayload, talentId: data.talent_id || data.talentId || null, managerMemberId: data.manager_member_id ?? data.managerMemberId ?? null,
      })
    } finally { setBusy(false) }
  }
  const generateSummary = async () => {
    if (summaryBusy || busy) return
    if (!String(data.name || '').trim()) { toast('请先填写成员姓名', 'error'); return }
    setSummaryBusy(true)
    try {
      const result = await api.call('org/member/summary', {
        entityId,
        member: {
          name: data.name,
          title: data.title || '',
          nodeId: data.node_id || data.nodeId || '',
          tags: String(data.tagsText ?? (data.tags || []).join(', ') ?? '').split(/[,，、\n]/).map((tag) => tag.trim()).filter(Boolean),
          internalNote: data.internal_note ?? data.internalNote ?? '',
          talentId: data.talent_id || data.talentId || null,
          profiles: (Array.isArray(data.links) ? data.links : []).filter((entry) => entry && (entry.platform || entry.url)).map((entry) => ({ ...entry, url: orgNormalizeLinkUrl(entry.url) })),
        },
      })
      const generated = String((result && result.summary) || '').trim()
      if (!generated) throw new Error('AI 没有返回有效简介')
      setForm((previous) => {
        if (!previous || previous.kind !== 'member') return previous
        const current = previous.data || {}
        const currentHomepage = current.homepage && typeof current.homepage === 'object' ? current.homepage : {}
        return {
          ...previous,
          data: {
            ...current,
            homepage: {
              ...currentHomepage,
              summary: generated,
              summary_source: result.source || 'role',
              summary_source_url: result.sourceUrl || '',
              summary_talent_id: result.sourceTalentId || '',
              summary_generated_at: result.generatedAt || new Date().toISOString(),
              summary_confirmed_at: null,
            },
          },
        }
      })
      toast('简介已生成，可继续修改')
    } catch (error) {
      toast(String((error && error.message) || error), 'error')
    } finally { setSummaryBusy(false) }
  }
  const owningNode = form.kind === 'node' ? byId.get(data.parent_id ?? data.parentId) : form.kind === 'member' ? byId.get(data.node_id || data.nodeId) : null
  const title = form.kind === 'node'
    ? (data.id ? '编辑组织节点' : '新增子节点')
    : form.kind === 'member'
      ? (data.id ? '编辑成员' : '新增成员')
      : '新增关系'
  const subtitle = form.kind === 'node'
    ? (owningNode ? `上级节点：${owningNode.name}` : (data.id ? '公司（无上级）' : '不设上级，将创建公司'))
    : form.kind === 'member'
      ? (owningNode ? `所属节点：${owningNode.name}` : '请选择所属节点')
      : '关系保存后会显示在当前对象的关系列表中'
  return h(React.Fragment, null,
    h('div', { className: 'hs-org-inspector-head' },
      h('button', { type: 'button', className: 'hs-org-inspector-back', onClick: cancel, disabled: busy || summaryBusy }, h(Icon, { name: 'chevronLeft', size: 14 }), '返回'),
      h('div', { className: 'hs-org-inspector-head-main' }, h('h3', null, title), h('div', { className: 'hs-small hs-muted' }, subtitle)),
    ),
    h('div', { className: 'hs-org-inspector-body' },
      form.kind === 'node' ? h('div', { className: 'hs-org-form' },
        field('节点名称', h(Input, { value: data.name || '', onChange: (v) => set({ name: v }), autoFocus: true })),
        field('负责人', h('div', { className: 'hs-org-lead-picker' },
          h(Select, { value: creatingLead ? '__new__' : leadValue, onChange: changeLead, options: leadOptions }),
          creatingLead ? h('div', { className: 'hs-org-new-lead' },
            h('div', { className: 'hs-org-new-lead-fields' },
              h(Input, { value: data.newLeadName || '', onChange: (v) => set({ newLeadName: v }), placeholder: '新负责人姓名（必填）', autoFocus: true }),
              h(Input, { value: data.newLeadTitle || '', onChange: (v) => set({ newLeadTitle: v }), placeholder: '职务 / 头衔（可选）' }),
            ),
            h('div', { className: 'hs-org-new-lead-foot' },
              h('span', { className: 'hs-tiny hs-muted' }, '保存节点时会同时创建这位成员，并设为负责人。'),
              h('span', { className: 'hs-spacer' }),
              h('button', { type: 'button', className: 'hs-org-linkbtn', onClick: () => changeLead('') }, '取消新增'),
            ),
          ) : null,
        )),
        field('上级节点', h(Select, { value: data.parent_id ?? data.parentId ?? '', onChange: (v) => set({ parent_id: v || null, parentId: v || null }), options: [{ value: '', label: '无（根节点）' }, ...nodes.filter((n) => n.id !== data.id).map((n) => ({ value: n.id, label: n.name }))] })),
        h('details', { className: 'hs-org-form-advanced', open: Boolean(data.pitch_summary || data.pitchSummary || data.internal_note || data.internalNote || data.is_pod || data.isPod) },
          h('summary', null, '补充信息（Pitch / 内部备注）'),
          h('div', { className: 'hs-col', style: { gap: 9, marginTop: 8 } },
            field('Pitch 摘要', h(TextArea, { value: data.pitch_summary ?? data.pitchSummary ?? '', onChange: (v) => set({ pitch_summary: v }), rows: 3 })),
            field('内部备注', h(TextArea, { value: data.internal_note ?? data.internalNote ?? '', onChange: (v) => set({ internal_note: v }), rows: 3 })),
            h('label', { className: 'hs-row', style: { gap: 6 } }, h('input', { type: 'checkbox', checked: Boolean(data.is_pod ?? data.isPod), onChange: (e) => set({ is_pod: e.target.checked, isPod: e.target.checked }) }), h('span', { className: 'hs-small' }, '虚拟小组（Pod）')),
          ),
        ),
      ) : form.kind === 'member' ? h('div', { className: 'hs-org-form' },
        h('div', { className: 'hs-row', style: { gap: 10 } }, field('姓名', h(Input, { value: data.name || '', onChange: (v) => set({ name: v }), autoFocus: true })), field('职级 / 头衔', h(Input, { value: data.title || '', onChange: (v) => set({ title: v }) }))),
        field('所属节点', h(Select, { value: data.node_id || data.nodeId || '', onChange: changeMemberNode, options: nodes.map((n) => ({ value: n.id, label: n.name })) })),
        field('直属上级', h(Select, { value: managerValue, onChange: (v) => set({ manager_member_id: v || null, managerMemberId: v || null }), options: managerOptions })),
        h('div', { className: 'hs-row', style: { gap: 10 } }, field('跟进状态', h(Select, { value: data.status || 'uncontacted', onChange: (v) => set({ status: v }), options: Object.entries(ORG_STATUS).map(([id, m]) => ({ value: id, label: m[0] })) })), field('领域标签', h(Input, { value: data.tagsText ?? (data.tags || []).join(', '), onChange: (v) => set({ tagsText: v }) }))),
        h('div', { className: 'hs-org-form-section' },
          h('div', { className: 'hs-org-form-section-head' },
            h('label', null, '一句话介绍'),
            h('span', { className: 'hs-spacer' }),
            h(Btn, { size: 'small', icon: 'sparkles', onClick: generateSummary, disabled: summaryBusy || busy || !String(data.name || '').trim() }, summaryBusy ? '生成中…' : (String(homepage.summary || '').trim() ? '重新生成' : 'AI 生成简介')),
          ),
          h(TextArea, { value: homepage.summary || '', onChange: (v) => updateHomepage({ summary: v }), rows: 3, disabled: summaryBusy, placeholder: '一句话说明他是谁、负责什么' }),
        ),
        h('datalist', { id: 'hs-org-profile-platforms' }, ['LinkedIn', '脉脉', 'GitHub', '公司主页', '个人主页'].map((platform) => h('option', { key: platform, value: platform }))),
        h('div', { className: 'hs-org-form-section' },
          h('div', { className: 'hs-org-form-section-head' },
            h('label', null, '主页链接'),
            h('span', { className: 'hs-spacer' }),
            h(Btn, { size: 'small', icon: 'plus', onClick: addLink }, '添加链接'),
          ),
          links.length ? h('div', { className: 'hs-org-link-rows' }, links.map((entry, index) => h('div', { key: index, className: 'hs-org-link-row' },
            h(Input, { value: entry.platform || '', onChange: (v) => updateLink(index, { platform: v }), placeholder: '平台', list: 'hs-org-profile-platforms' }),
            h(Input, { value: entry.url || '', onChange: (v) => updateLink(index, { url: v }), placeholder: 'https://…' }),
            h(IconBtn, { name: 'trash', size: 12, label: '删除链接', onClick: () => removeLink(index) }),
          ))) : null,
        ),
        h('details', { className: 'hs-org-form-advanced', open: Boolean(homepage.location || homepage.background) },
          h('summary', null, '更多背景'),
          h('div', { className: 'hs-col', style: { gap: 9, marginTop: 8 } },
            field('所在地', h(Input, { value: homepage.location || '', onChange: (v) => updateHomepage({ location: v }) })),
            field('背景摘要', h(TextArea, { value: homepage.background || '', onChange: (v) => updateHomepage({ background: v }), rows: 4, placeholder: '教育、经历、关注亮点等' })),
          ),
        ),
        field('内部备注', h(TextArea, { value: data.internal_note ?? data.internalNote ?? '', onChange: (v) => set({ internal_note: v }), rows: 3 })),
        field('关联人才', h(EntityRefPicker, { api, type: 'talent', value: data.talent_id ? { id: data.talent_id, label: orgTalentLabel(data) } : null, onChange: (v) => set({ talent_id: v && v.id ? v.id : null, talent_name: v && v.label ? v.label : '' }), t })),
        h('details', { className: 'hs-org-form-advanced', open: Boolean(data.is_public ?? data.isPublic) },
          h('summary', null, '展示设置'),
          h('label', { className: 'hs-row', style: { gap: 6, marginTop: 8 } }, h('input', { type: 'checkbox', checked: Boolean(data.is_public ?? data.isPublic), onChange: (e) => set({ is_public: e.target.checked, isPublic: e.target.checked }) }), h('span', { className: 'hs-small' }, '公开人物（强脱敏保留姓名）')),
        ),
      ) : h('div', { className: 'hs-org-form' },
        field('起点', h('div', { className: 'hs-row', style: { gap: 6 } }, h(Select, { value: data.from_type || data.fromType || 'person', onChange: (v) => set({ from_type: v, fromType: v }), options: [{ value: 'person', label: '成员' }, { value: 'node', label: '节点' }] }), h(Select, { value: data.from_id || data.fromId || '', onChange: (v) => set({ from_id: v, fromId: v }), options: (data.from_type || data.fromType) === 'node' ? nodes.map((n) => ({ value: n.id, label: n.name })) : members.map((m) => ({ value: m.id, label: m.name })) }))),
        field('终点', h('div', { className: 'hs-row', style: { gap: 6 } }, h(Select, { value: data.to_type || data.toType || 'node', onChange: (v) => set({ to_type: v, toType: v }), options: [{ value: 'node', label: '节点' }, { value: 'person', label: '成员' }] }), h(Select, { value: data.to_id || data.toId || '', onChange: (v) => set({ to_id: v, toId: v }), options: (data.to_type || data.toType) === 'node' ? nodes.map((n) => ({ value: n.id, label: n.name })) : members.map((m) => ({ value: m.id, label: m.name })) }))),
        field('关系类型', h(Select, { value: data.type || 'collab', onChange: (v) => set({ type: v }), options: Object.entries(ORG_EDGE_TYPES).map(([id, label]) => ({ value: id, label })) })),
        field('关系说明', h(Input, { value: data.label || '', onChange: (v) => set({ label: v }) })),
      ),
    ),
    h('div', { className: 'hs-org-inspector-foot' },
      h(Btn, { size: 'small', onClick: cancel, disabled: busy || summaryBusy }, '取消'),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: 'primary', onClick: submit, disabled: busy || summaryBusy }, busy ? '保存中…' : '保存'),
    ),
  )
}
