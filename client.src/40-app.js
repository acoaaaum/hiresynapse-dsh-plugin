/**
 * HireSynapse client — app shell, setup wizard, AI workbench and slot wiring.
 */

function createChatBridge(ctx) {
  let scope
  let dispose = null
  if (ctx && typeof ctx.inject === 'function') {
    try {
      dispose = ctx.inject(['sessions', 'uiSession', 'uiWorkspace', 'workspaces'], (child) => {
        scope = child
        return () => {
          scope = undefined
        }
      })
    } catch {
      dispose = null
    }
  }
  const workspaceItems = () => {
    try {
      const source = (scope && scope.workspaces && scope.workspaces.list)
        || (scope && scope.uiWorkspace && scope.uiWorkspace.workspaces && scope.uiWorkspace.workspaces.list)
      const snapshot = source && typeof source.getSnapshot === 'function' ? source.getSnapshot() : null
      return snapshot && Array.isArray(snapshot.items) ? snapshot.items : []
    } catch {
      return []
    }
  }
  return {
    available() {
      return Boolean(scope)
    },
    dispose() {
      if (typeof dispose === 'function') {
        try {
          dispose()
        } catch {}
      }
    },
    defaultChatWorkspace() {
      try {
        const items = workspaceItems()
        const byId = (scope.sessions.list.getSnapshot() || {}).byId || {}
        const mainSessionId = (scope.uiWorkspace && scope.uiWorkspace.mainReference && scope.uiWorkspace.mainReference.sessionId)
          || Object.keys(byId).find((sessionId) => Boolean(byId[sessionId] && byId[sessionId].retainedBy && byId[sessionId].retainedBy.mainView))
        const current = mainSessionId && items.find((workspace) => Array.isArray(workspace.sessionIds) && workspace.sessionIds.includes(mainSessionId))
        if (current) return current.workspaceId
        const preferred = items.find((workspace) => workspace.title === 'default-workspace' || /(?:^|\/)default-workspace$/.test(workspace.path || ''))
        return (preferred || items[0] || {}).workspaceId
      } catch {
        return ''
      }
    },
    listWorkspaces() {
      try {
        return workspaceItems().map((workspace) => ({
          id: workspace.workspaceId,
          title: workspace.title || String(workspace.path || '').split('/').filter(Boolean).pop() || workspace.workspaceId,
          path: workspace.path || '',
        }))
      } catch {
        return []
      }
    },
    workspaceOf(sessionId) {
      try {
        const items = workspaceItems()
        const found = items.find((workspace) => Array.isArray(workspace.sessionIds) && workspace.sessionIds.includes(sessionId))
        return found ? found.workspaceId : ''
      } catch {
        return ''
      }
    },
    presetOf(sessionId) {
      try {
        const row = scope && scope.sessions.list.getSnapshot().byId[sessionId]
        return (row && row.projectionValues && row.projectionValues.agentPreset) || ''
      } catch {
        return ''
      }
    },
    sessionHasMessages(sessionId) {
      try {
        const row = scope && scope.sessions.list.getSnapshot().byId[sessionId]
        return row && typeof row.blank === 'boolean' ? row.blank === false : null
      } catch {
        return null
      }
    },
    async openChat({ workspaceId, sessionId, agentPreset }) {
      if (!scope) throw new Error('对话服务尚未就绪')
      if (!workspaceId && !sessionId) throw new Error('请先打开一个工作区')
      const workspaces = workspaceItems()
      if (workspaceId && !workspaces.some((workspace) => workspace.workspaceId === workspaceId)) throw new Error('请先打开一个工作区')
      const id = sessionId || (await scope.sessions.create({ workspaceId, ...(agentPreset ? { agentPreset } : {}) }))
      const reference = scope.sessions.retain(id, { source: 'hiresynapse', facets: { conversation: true } })
      const ask = async (text) => {
        const binding = reference.binding || (reference.ready ? await reference.ready : null)
        const target = binding && binding.session
        if (!target || typeof target.prompt !== 'function') throw new Error('当前 Harness 版本不支持任务发送')
        const result = await target.prompt([{ type: 'text', text }], 'queue')
        if (result && result.ok === false) throw new Error(String((result.error && result.error.message) || '任务发送失败'))
        return true
      }
      return { sessionId: id, reference, ask, release: () => { try { reference.release() } catch {} } }
    },
  }
}

function NativeChat(props) {
  const { sessionId, useSession, useConversation, useSessions, renderFactorySlot, onActivity } = props
  const session = useSession((value) => value)
  const conversation = useConversation((value) => value)
  const blank = useSessions((value) => (value.byId[sessionId] ? value.byId[sessionId].blank : undefined))
  const active = conversation.activeTargets.size > 0 || (!session.blank && !session.awaitingFirstTurn) || session.running
  useEffect(() => { if (typeof onActivity === 'function') onActivity(active) }, [active, onActivity])
  const settling = !active && session.openState === 'loading' && blank !== true
  const hero = !active && (session.openState === 'open' || blank === true)
  return renderFactorySlot(
    'conversation.content',
    { variant: 'embedded', phase: settling ? 'settling' : hero ? 'hero' : 'active', hero },
    { slots: { views: ChatView } },
  )
}

function ChatView({ renderSlot }) {
  return renderSlot('conversation.session', { view: 'chat' })
}

function NativeConversation(props) {
  if (!props.renderFactorySlot || !props.useSession || !props.useConversation || !props.useSessions) {
    return h('div', { className: 'hs-empty small' }, h('div', { className: 'hs-small hs-muted' }, '当前 Harness 版本不支持内嵌对话 / Embedded conversation is unavailable'))
  }
  return h(NativeChat, props)
}

const NAVIGATION_STORAGE = 'hiresynapse.navigation.v1'
const NAV_ROUTES = new Set(['dashboard', 'talent', 'job', 'client', 'pipelines', 'archive', 'tags', 'files', 'recycle', 'queue', 'logs', 'tagDetail'])
function readSavedNavigation() {
  try {
    const saved = JSON.parse(localStorage.getItem(NAVIGATION_STORAGE) || 'null')
    const valid = (route) => route && typeof route === 'object' && (
      NAV_ROUTES.has(route.name)
      && (route.name !== 'tagDetail' || (typeof route.tagId === 'string' && route.tagId))
      || (route.name === 'detail' && ['talent', 'job', 'client'].includes(route.type) && typeof route.id === 'string' && route.id)
      || (route.name === 'pipeline' && typeof route.id === 'string' && route.id)
    )
    if (!saved || !valid(saved.route)) return { route: { name: 'dashboard' }, stack: [] }
    return {
      route: saved.route,
      stack: Array.isArray(saved.stack) ? saved.stack.filter(valid) : [],
    }
  } catch {
    return { route: { name: 'dashboard' }, stack: [] }
  }
}

const CHAT_STORAGE = 'hiresynapse.chatSessions.v2'
const ASIDE_WIDTH = 'hiresynapse.asideWidth.v1'
const AGENT_PRESET = 'hiresynapse.agentPreset.v1'
const AGENT_PRESETS = ['standard', 'cordis']

function readAgentPreset() {
  try {
    const value = localStorage.getItem(AGENT_PRESET)
    return AGENT_PRESETS.includes(value) ? value : 'standard'
  } catch {
    return 'standard'
  }
}

function writeAgentPreset(value) {
  try {
    if (AGENT_PRESETS.includes(value)) localStorage.setItem(AGENT_PRESET, value)
  } catch {}
}

function readChatSessions() {
  try {
    const value = JSON.parse(localStorage.getItem(CHAT_STORAGE) || '{}')
    return value && typeof value === 'object' ? value : {}
  } catch {
    return {}
  }
}

function writeChatSessions(sessions) {
  try {
    localStorage.setItem(CHAT_STORAGE, JSON.stringify(sessions))
  } catch {}
}

function pageKeyOf(route) {
  if (!route) return 'workbench'
  if (route.name === 'detail') return `${route.type}:${route.id}`
  if (route.name === 'pipeline') return `pipeline:${route.id}`
  if (route.name === 'tagDetail') return `tag:${route.tagId}`
  return `${route.name}`
}

function pagePayloadOf(route) {
  if (!route) return null
  if (route.name === 'detail') return { type: route.type, id: route.id }
  if (route.name === 'pipeline') return { type: 'pipeline', id: route.id }
  return null
}

const CHAT_HISTORY = 'hiresynapse.chatHistory.v1'
const AGENT_QUICK_SKILLS = 'hiresynapse.agentQuickSkills.v1'
function readPinnedSkills() {
  try { const value = JSON.parse(localStorage.getItem(AGENT_QUICK_SKILLS) || '[]'); return Array.isArray(value) ? value.filter((item) => typeof item === 'string') : [] } catch { return [] }
}
function writePinnedSkills(list) { try { localStorage.setItem(AGENT_QUICK_SKILLS, JSON.stringify(list)) } catch {} }

function readChatHistory() {
  try { const value = JSON.parse(localStorage.getItem(CHAT_HISTORY) || '[]'); return Array.isArray(value) ? value : [] } catch { return [] }
}
function writeChatHistory(list) {
  try { localStorage.setItem(CHAT_HISTORY, JSON.stringify(list.slice(0, 16))) } catch {}
}
function pushChatHistory(entry) {
  try {
    const list = readChatHistory().filter((item) => item.sessionId !== entry.sessionId)
    list.unshift(entry)
    writeChatHistory(list)
  } catch {}
}
function isCompanyResearchSkill(skill) {
  return /(新客户|客户调研|调研建档|公司调研|company research|new client)/i.test(`${skill.name} ${skill.description || ''} ${skill.whenToUse || ''}`)
}
function buildSkillPrompt(skill, form, contextLabel, includeContext) {
  const lines = [`请使用 DSH 全局 Skill「${skill.name}」完成以下任务。`, '']
  if (includeContext && contextLabel) lines.push(`当前页面上下文：${contextLabel}。请先读取该会话中已附加的页面资料。`)
  if (isCompanyResearchSkill(skill)) {
    lines.push(`公司名称：${form.company || '（待确认）'}`)
    if (form.website) lines.push(`公司官网：${form.website}`)
    if (form.city) lines.push(`所在城市：${form.city}`)
    if (form.focus) lines.push(`关注方向：${form.focus}`)
    if (form.notes) lines.push(`补充说明：${form.notes}`)
    lines.push('', '请联网检索公开信息，按 HireSynapse 公司档案模板整理成草稿。没有可靠来源的字段请明确标注待确认，不要编造。涉及创建或修改 HireSynapse 数据时，先展示将要创建或修改的内容，等我确认后再执行。')
  } else {
    if (form.task) lines.push(`任务要求：${form.task}`)
    if (form.notes) lines.push(`补充说明：${form.notes}`)
    lines.push('', '请按该 Skill 的完整流程执行。涉及创建或修改 HireSynapse 数据时，先展示变更预览，等我确认后再执行。')
  }
  return lines.join('\n')
}

function SkillTaskDialog({ skill, t, contextLabel, busy, onCancel, onSubmit }) {
  const research = isCompanyResearchSkill(skill)
  const [form, setForm] = useState(research ? { company: '', website: '', city: '', focus: '', notes: '', task: '' } : { company: '', website: '', city: '', focus: '', notes: '', task: '' })
  const [includeContext, setIncludeContext] = useState(Boolean(contextLabel))
  const set = (patch) => setForm((value) => ({ ...value, ...patch }))
  const canSubmit = research ? Boolean(form.company.trim()) : true
  return h(Modal, {
    title: `${t('top.aiSkillRun')} · ${skill.name}`,
    onClose: busy ? () => {} : onCancel,
    width: 560,
    footer: [h(Btn, { key: 'cancel', onClick: onCancel, disabled: busy }, t('detail.cancel')), h(Btn, { key: 'run', variant: 'primary', disabled: busy || !canSubmit, onClick: () => onSubmit({ ...form, includeContext }) }, busy ? t('detail.generating') : t('top.aiSkillRun'))],
  },
    h('div', { className: 'hs-col', style: { gap: 9 } },
      h('div', { className: 'hs-ai-dialog-skill' }, h(Icon, { name: 'sparkles', size: 14 }), h('div', null, h('strong', null, skill.name), skill.description ? h('div', { className: 'hs-small hs-muted' }, skill.description) : null)),
      contextLabel ? h('label', { className: 'hs-row', style: { gap: 6 } }, h('input', { type: 'checkbox', checked: includeContext, onChange: (e) => setIncludeContext(e.target.checked) }), h('span', { className: 'hs-small' }, `${t('top.aiSkillContext')} · ${contextLabel}`)) : null,
      research ? h('div', { className: 'hs-col', style: { gap: 8 } },
        h('div', { className: 'hs-field' }, h('label', null, `${t('top.aiResearchCompany')} *`), h(Input, { value: form.company, onChange: (value) => set({ company: value }), placeholder: '例如：太乙机器人', autoFocus: true })),
        h('div', { className: 'hs-row', style: { gap: 8 } }, h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, t('top.aiResearchWebsite')), h(Input, { value: form.website, onChange: (value) => set({ website: value }), placeholder: 'https://…' })), h('div', { className: 'hs-field', style: { width: 150 } }, h('label', null, t('top.aiResearchCity')), h(Input, { value: form.city, onChange: (value) => set({ city: value }), placeholder: '上海' }))),
        h('div', { className: 'hs-field' }, h('label', null, t('top.aiResearchFocus')), h(Input, { value: form.focus, onChange: (value) => set({ focus: value }), placeholder: '例如：人形机器人、具身智能' })),
        h('div', { className: 'hs-field' }, h('label', null, t('top.aiResearchNotes')), h(TextArea, { value: form.notes, onChange: (value) => set({ notes: value }), rows: 3, placeholder: '补充想重点关注的方向…' })),
      ) : h('div', { className: 'hs-col', style: { gap: 8 } },
        h('div', { className: 'hs-field' }, h('label', null, t('top.aiSkillTask')), h(TextArea, { value: form.task, onChange: (value) => set({ task: value }), rows: 4, placeholder: '描述需要完成的调研、分析或处理…' })),
        h('div', { className: 'hs-field' }, h('label', null, t('top.aiResearchNotes')), h(TextArea, { value: form.notes, onChange: (value) => set({ notes: value }), rows: 2 })),
      ),
      h('div', { className: 'hs-small hs-muted' }, t('top.aiSkillWriteNote')),
    ),
  )
}

function SkillPickerDialog({ skills, pinned, t, onClose, onTogglePin, onPick, onRefresh, refreshing, onCreateGlobalSkill }) {
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const sorted = [...skills].sort((a, b) => {
    const ap = pinned.includes(a.name) ? 0 : 1, bp = pinned.includes(b.name) ? 0 : 1
    return ap - bp || String(a.name).localeCompare(String(b.name))
  }).filter((skill) => !q || `${skill.name} ${skill.description || ''} ${skill.whenToUse || ''}`.toLowerCase().includes(q))
  return h(Modal, {
    title: t('top.aiSkillsPick'),
    onClose,
    width: 620,
    footer: [
      h(Btn, { key: 'create', icon: 'plus', onClick: onCreateGlobalSkill }, t('top.aiSkillsCreateGlobal')),
      h(Btn, { key: 'close', onClick: onClose }, t('detail.cancel')),
    ],
  },
    h('div', { className: 'hs-col', style: { gap: 9 } },
      h('div', { className: 'hs-row', style: { gap: 6 } },
        h('div', { style: { flex: 1, minWidth: 0 } }, h(Input, { value: query, onChange: setQuery, placeholder: t('top.aiSkillsSearch'), autoFocus: true })),
        h(IconBtn, { name: 'refresh', label: t('top.aiSkillsRefresh'), onClick: onRefresh, disabled: refreshing }),
      ),
      h('div', { className: 'hs-row', style: { gap: 7 } }, h('span', { className: 'hs-small hs-muted' }, t('top.aiSkillsPinnedCount', { n: pinned.filter((name) => skills.some((skill) => skill.name === name)).length, total: skills.length }))),
      h('div', { className: 'hs-ai-picker-list' }, sorted.length === 0 ? h('div', { className: 'hs-empty-small' }, t('top.aiSkillsSearchEmpty')) : sorted.map((skill) => {
        const isPinned = pinned.includes(skill.name)
        return h('div', { key: skill.name, className: cls('hs-ai-picker-row', isPinned && 'is-pinned') },
          h('button', { type: 'button', className: 'hs-ai-picker-main', onClick: () => onPick(skill), title: skill.whenToUse || skill.description || skill.name }, h('span', { className: 'hs-ai-skill-icon' }, h(Icon, { name: 'sparkles', size: 13 })), h('span', { className: 'hs-ai-picker-copy' }, h('strong', null, skill.name), h('span', { className: 'hs-ai-picker-desc' }, skill.description || skill.whenToUse || 'DSH 技能'))),
          h('button', { type: 'button', className: cls('hs-ai-pin-btn', isPinned && 'is-active'), onClick: () => onTogglePin(skill.name), title: isPinned ? t('top.aiSkillsUnpin') : t('top.aiSkillsPin'), 'aria-label': isPinned ? t('top.aiSkillsUnpin') : t('top.aiSkillsPin') }, h('Icon', { name: 'star', size: 14 }), isPinned ? t('top.aiSkillsUnpin') : t('top.aiSkillsPin')),
        )
      })),
      h('div', { className: 'hs-small hs-muted' }, t('top.aiSkillsPickerHint')),
    ),
  )
}

function GlobalSkillDialog({ t, busy, onClose, onSubmit }) {
  const [request, setRequest] = useState('')
  const canSubmit = Boolean(request.trim()) && !busy
  return h(Modal, {
    title: t('top.aiCreateGlobalSkill'),
    onClose: busy ? () => {} : onClose,
    width: 560,
    footer: [
      h(Btn, { key: 'cancel', onClick: onClose, disabled: busy }, t('detail.cancel')),
      h(Btn, { key: 'submit', variant: 'primary', disabled: !canSubmit, onClick: () => onSubmit(request.trim()) }, busy ? t('detail.generating') : t('top.aiCreateGlobalSkillSubmit')),
    ],
  },
    h('div', { className: 'hs-col', style: { gap: 10 } },
      h('div', { className: 'hs-small hs-muted' }, t('top.aiCreateGlobalSkillHint')),
      h('div', { className: 'hs-field' }, h('label', null, t('top.aiCreateGlobalSkillLabel')), h(TextArea, { value: request, onChange: setRequest, rows: 5, placeholder: t('top.aiCreateGlobalSkillPlaceholder'), autoFocus: true })),
      h('div', { className: 'hs-small hs-muted' }, t('top.aiCreateGlobalSkillDirectory')),
    ),
  )
}

const CONTEXT_SECTION_LABEL_KEYS = {
  fields: 'top.aiContextFields',
  talentFields: 'top.aiContextTalentFields',
  jobFields: 'top.aiContextJobFields',
  pipelines: 'top.aiContextPipelines',
  notes: 'top.aiContextNotes',
  files: 'top.aiContextFiles',
}

function contextSectionLabel(t, key) {
  const label = CONTEXT_SECTION_LABEL_KEYS[key]
  return label ? t(label) : key
}

function contextSummaryLine(t, info) {
  const parts = (info.sections || []).map((section) => `${contextSectionLabel(t, section.key)} ${section.count}`)
  const base = parts.length ? parts.join(' · ') : t('top.aiContextBasicOnly')
  return info.truncated ? `${base} · ${t('top.aiContextTruncatedShort')}` : base
}

function ContextDialog({ t, info, text, contextLabel, onClose }) {
  const sections = info.sections || []
  return h(Modal, {
    title: t('top.aiContextDetailsTitle'),
    onClose,
    width: 640,
    footer: [h(Btn, { key: 'close', onClick: onClose }, t('detail.cancel'))],
  },
    h('div', { className: 'hs-col', style: { gap: 12 } },
      h('div', { className: 'hs-ai-context-dialog-head' },
        h('div', { className: 'hs-ai-context-dialog-title' },
          h('span', { className: 'hs-ai-context-label' }, contextLabel || info.pageType),
          h('strong', null, info.title || ''),
        ),
        h('span', { className: 'hs-small hs-muted' }, [info.meta, t('top.aiContextChars', { n: info.chars })].filter(Boolean).join(' · ')),
      ),
      h('div', { className: 'hs-small hs-muted' }, t('top.aiContextDetailsHint')),
      sections.length ? h('div', { className: 'hs-ai-context-sections' }, sections.map((section) => {
        const inline = ['fields', 'talentFields', 'jobFields'].includes(section.key)
        return h('section', { key: section.key, className: 'hs-ai-context-section' },
          h('div', { className: 'hs-ai-context-section-head' },
            h('strong', null, contextSectionLabel(t, section.key)),
            h('span', { className: 'hs-ai-context-section-count' }, section.count),
          ),
          h('div', { className: 'hs-ai-context-section-items' },
            inline
              ? h('div', null, (section.items || []).join('、'))
              : (section.items || []).map((item, index) => h('div', { key: index }, item)),
          ),
        )
      })) : h('div', { className: 'hs-small hs-muted' }, t('top.aiContextBasicOnly')),
      info.truncated ? h('div', { className: 'hs-ai-context-warn' }, t('top.aiContextTruncated')) : null,
      text ? h('details', { className: 'hs-ai-context-raw' },
        h('summary', null, t('top.aiContextShowRaw')),
        h('pre', null, text),
      ) : null,
    ),
  )
}

const CompanionSlotContext = React.createContext(null)

function CompanionInputDock() {
  const slot = React.useContext(CompanionSlotContext)
  if (!slot) return null
  const { t, contextInfo, contextNotice, contextTitle, contextSummary, openContext, quickSkills, skillsBusy, skillsError, skillBusy, openSkill } = slot
  const showContext = Boolean(contextInfo || contextNotice)
  const showSkills = skillsBusy || Boolean(skillsError) || quickSkills.length > 0
  if (!showContext && !showSkills) return null
  return h('div', { className: 'hs-ai-dock' },
    showSkills ? h('div', { className: 'hs-ai-dock-skills' },
      skillsBusy ? h('span', { className: 'hs-ai-dock-skill-note' }, t('top.aiSkillsLoading')) :
        skillsError ? h('span', { className: 'hs-ai-dock-skill-note', title: skillsError }, t('top.aiSkillsError')) :
          quickSkills.map((skill) => h('button', {
            key: skill.name,
            type: 'button',
            className: 'hs-ai-dock-skill',
            title: skill.description || skill.whenToUse || skill.name,
            disabled: skillBusy,
            onClick: () => openSkill(skill),
          }, skill.name)),
    ) : null,
    showContext ? h('div', { className: 'hs-ai-dock-context' },
      h('span', { className: 'hs-ai-context-label', title: contextTitle }, contextTitle),
      h('span', { className: 'hs-ai-dock-summary', title: contextSummary }, contextSummary),
      contextInfo ? h('button', { type: 'button', className: 'hs-ai-context-view', onClick: openContext }, t('top.aiContextView')) : null,
    ) : null,
  )
}

function Companion({ api, t, chat, SessionProvider, renderSlot, route }) {
  const pageKey = pageKeyOf(route)
  const [session, setSession] = useState(null)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [width, setWidth] = useState(() => {
    try {
      const saved = Number(localStorage.getItem(ASIDE_WIDTH))
      return Number.isFinite(saved) && saved > 0 ? Math.min(680, Math.max(320, saved)) : 430
    } catch { return 430 }
  })
  const [skills, setSkills] = useState([])
  const [skillsBusy, setSkillsBusy] = useState(false)
  const [skillsError, setSkillsError] = useState('')
  const [pinnedSkills, setPinnedSkills] = useState(() => readPinnedSkills())
  const [skillPickerOpen, setSkillPickerOpen] = useState(false)
  const [skillDialog, setSkillDialog] = useState(null)
  const [skillBusy, setSkillBusy] = useState(false)
  const [agentPreset, setAgentPreset] = useState(readAgentPreset)
  const agentPresetRef = useRef(agentPreset)
  agentPresetRef.current = agentPreset
  const [workspaceId, setWorkspaceId] = useState('')
  const [skillsRefresh, setSkillsRefresh] = useState(0)
  const [globalSkillDialog, setGlobalSkillDialog] = useState(false)
  const [globalSkillBusy, setGlobalSkillBusy] = useState(false)
  const [menuAnchor, setMenuAnchor] = useState(null)
  const [menuScreen, setMenuScreen] = useState('root')
  const [history, setHistory] = useState(() => readChatHistory())
  const [notice, setNotice] = useState('')
  const sessionRef = useRef(null)
  const pageRef = useRef(pageKey)
  const generationRef = useRef(0)
  const contextRequestRef = useRef(0)

  const contextLabel = pagePayloadOf(route) ? (route.name === 'pipeline' ? t('nav.pipeline') : `${t(`nav.${route.type}`)}`) : ''

  const release = useCallback(() => {
    contextRequestRef.current += 1
    const active = sessionRef.current
    sessionRef.current = null
    if (active) active.release()
  }, [])

  const [contextNotice, setContextNotice] = useState('')
  const [contextInfo, setContextInfo] = useState(null)
  const [contextText, setContextText] = useState('')
  const [contextOpen, setContextOpen] = useState(false)
  const reportContext = useCallback(async (sessionId) => {
    const page = pagePayloadOf(route)
    const requestId = ++contextRequestRef.current
    if (!sessionId) {
      setContextInfo(null)
      setContextText('')
      return
    }
    try {
      const result = await api.call('ai/context', { sessionId, page })
      if (requestId !== contextRequestRef.current) return
      if (result && result.ok !== false && result.summary) {
        setContextNotice('')
        setContextInfo(result.summary)
        setContextText(String(result.text || ''))
      } else if (result && result.ok !== false && !page) {
        setContextNotice('')
        setContextInfo(null)
        setContextText('')
      } else {
        setContextNotice(t('top.aiNoContext'))
        setContextInfo(null)
        setContextText('')
      }
      setContextOpen(false)
    } catch {
      if (requestId !== contextRequestRef.current) return
      setContextNotice(t('top.aiNoContext'))
      setContextInfo(null)
      setContextText('')
      setContextOpen(false)
    }
  }, [api, route, t])
  const refreshSkills = useCallback(() => setSkillsRefresh((value) => value + 1), [])
  const rememberTask = useCallback((sessionId, titleOverride = '') => {
    if (!sessionId) return
    const existing = readChatHistory().find((item) => item.sessionId === sessionId)
    const title = titleOverride || existing?.title || contextLabel || t('top.aiNew')
    pushChatHistory({ sessionId, title, contextLabel, at: Date.now() })
    setHistory(readChatHistory())
  }, [contextLabel, t])
  const pruneHistory = useCallback(() => {
    const list = readChatHistory()
    const kept = list.filter((entry) => {
      if (!chat || typeof chat.sessionHasMessages !== 'function') return true
      return chat.sessionHasMessages(entry.sessionId) !== false
    })
    if (kept.length !== list.length) {
      writeChatHistory(kept)
      setHistory(kept)
    }
  }, [chat])
  const handleActivity = useCallback((active) => {
    if (active && session && session.sessionId) rememberTask(session.sessionId)
  }, [session, rememberTask])

  const start = useCallback(async (fresh = false, options = {}) => {
    if (!SessionProvider || typeof renderSlot !== 'function') { setError(t('top.aiUnsupported')); return null }
    for (let attempt = 0; attempt < 12 && (!chat || !chat.available()); attempt += 1) await new Promise((resolve) => setTimeout(resolve, 150))
    if (!chat || !chat.available()) { setError(t('top.aiWorkspaceMissing')); return null }
    const generation = generationRef.current + 1
    generationRef.current = generation
    setBusy(true); setError(''); setNotice('')
    release()
    try {
      const saved = readChatSessions()
      const existing = options.sessionId || (fresh ? '' : saved[pageKey] || '')
      const requestedPreset = options.agentPreset || agentPresetRef.current || 'standard'
      const targetWorkspaceId = options.workspaceId || chat.defaultChatWorkspace()
      const opened = await chat.openChat({ workspaceId: targetWorkspaceId, sessionId: existing || undefined, agentPreset: existing ? undefined : requestedPreset })
      if (generation !== generationRef.current) { opened.release(); return null }
      sessionRef.current = opened
      const sessions = readChatSessions(); sessions[pageKey] = opened.sessionId; writeChatSessions(sessions)
      setSession({ reference: opened.reference, sessionId: opened.sessionId, ask: opened.ask })
      setWorkspaceId(((existing && chat.workspaceOf && chat.workspaceOf(opened.sessionId)) || targetWorkspaceId))
      const nextPreset = existing ? (chat.presetOf ? chat.presetOf(opened.sessionId) : '') : requestedPreset
      if (AGENT_PRESETS.includes(nextPreset)) { setAgentPreset(nextPreset); writeAgentPreset(nextPreset) }
      await reportContext(opened.sessionId)
      return opened
    } catch (err) { setError(String(err.message || err)); return null } finally { if (generation === generationRef.current) setBusy(false) }
  }, [SessionProvider, renderSlot, chat, pageKey, release, reportContext, t, contextLabel])

  useEffect(() => {
    if (pageRef.current === pageKey) return
    pageRef.current = pageKey
    contextRequestRef.current += 1
    setContextInfo(null)
    setContextText('')
    setContextOpen(false)
    setContextNotice('')
    // Each page has its own conversation. Do not carry the previous page's
    // transcript (and its DSH task list) into another page's Agent panel.
    void start(false)
  }, [pageKey, start])

  useEffect(() => {
    void start(false)
    return () => {
      generationRef.current += 1
      contextRequestRef.current += 1
      const active = sessionRef.current; sessionRef.current = null
      if (active) { try { api.call('ai/context/clear', { sessionId: active.sessionId }).catch(() => {}) } catch {} active.release() }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!session || !session.sessionId) return undefined
    let cancelled = false
    setSkillsBusy(true); setSkillsError('')
    api.call('ai/skills/list', { sessionId: session.sessionId }).then((res) => {
      if (cancelled) return
      setSkills(Array.isArray(res && res.skills) ? res.skills : [])
      setSkillsError(String((res && res.error) || ''))
    }).catch((err) => { if (!cancelled) { setSkills([]); setSkillsError(String(err.message || err)) } }).finally(() => { if (!cancelled) setSkillsBusy(false) })
    return () => { cancelled = true }
  }, [api, session, skillsRefresh])

  useEffect(() => {
    if (!session) return undefined
    pruneHistory()
    const timer = setTimeout(pruneHistory, 1200)
    return () => clearTimeout(timer)
  }, [session, pruneHistory])

  const close = () => {
    generationRef.current += 1
    contextRequestRef.current += 1
    const active = sessionRef.current; sessionRef.current = null
    if (active) { try { api.call('ai/context/clear', { sessionId: active.sessionId }).catch(() => {}) } catch {} active.release() }
    setSession(null)
    if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('hiresynapse:close-companion'))
  }

  const onSplitDown = (event) => {
    event.preventDefault()
    const startX = event.clientX
    const startWidth = width
    let latest = startWidth
    const move = (moveEvent) => { latest = Math.min(680, Math.max(320, startWidth + (startX - moveEvent.clientX))); setWidth(latest) }
    const up = () => {
      document.removeEventListener('pointermove', move); document.removeEventListener('pointerup', up)
      try { localStorage.setItem(ASIDE_WIDTH, String(latest)) } catch {}
    }
    document.addEventListener('pointermove', move); document.addEventListener('pointerup', up)
  }

  const runSkill = async (form) => {
    const skill = skillDialog && skillDialog.skill
    if (!skill || skillBusy) return
    setSkillBusy(true); setError(''); setNotice('')
    try {
      const opened = await start(true, { title: skill.name, workspaceId: workspaceId || undefined })
      if (!opened) return
      const prompt = buildSkillPrompt(skill, form, contextLabel, form.includeContext)
      await opened.ask(prompt)
      setSkillDialog(null)
      rememberTask(opened.sessionId, skill.name)
      setNotice(t('top.aiTaskSent'))
    } catch (err) { setError(String(err.message || err)) } finally { setSkillBusy(false) }
  }

  const changeAgentPreset = (next) => {
    if (!AGENT_PRESETS.includes(next) || next === agentPreset || busy || skillBusy) return
    void start(true, { title: t('top.aiNew'), agentPreset: next, workspaceId: workspaceId || undefined })
  }

  const runCreateGlobalSkill = async (request) => {
    if (globalSkillBusy) return
    setGlobalSkillBusy(true); setError(''); setNotice('')
    try {
      const opened = await start(true, { title: t('top.aiCreateGlobalSkill'), agentPreset: 'cordis', workspaceId: workspaceId || undefined })
      if (!opened) return
      await opened.ask(t('top.aiCreateGlobalSkillPrompt', { request }))
      setGlobalSkillDialog(false)
      rememberTask(opened.sessionId, t('top.aiCreateGlobalSkill'))
      setNotice(t('top.aiCreateGlobalSkillStarted'))
    } catch (err) { setError(String(err.message || err)) } finally { setGlobalSkillBusy(false) }
  }

  const quickSkills = pinnedSkills.map((name) => skills.find((skill) => skill.name === name)).filter(Boolean).slice(0, 6)
  const visibleHistory = chat && typeof chat.sessionHasMessages === 'function'
    ? history.filter((entry) => chat.sessionHasMessages(entry.sessionId) !== false)
    : history
  const recent = visibleHistory.slice(0, 8)
  const contextTitle = contextLabel ? `${contextLabel}${contextInfo && contextInfo.title ? ` · ${contextInfo.title}` : ''}` : t('app.title')
  const contextSummary = contextNotice || (contextInfo ? contextSummaryLine(t, contextInfo) : (contextLabel ? t('top.aiContextLoading') : t('top.aiNoPageContext')))
  const togglePinned = (name) => { const next = pinnedSkills.includes(name) ? pinnedSkills.filter((item) => item !== name) : [...pinnedSkills, name]; setPinnedSkills(next); writePinnedSkills(next) }
  const workspaces = chat && typeof chat.listWorkspaces === 'function' ? chat.listWorkspaces() : []
  const closeMenu = useCallback(() => { setMenuAnchor(null); setMenuScreen('root') }, [])
  const openMenu = (event) => {
    if (menuAnchor) closeMenu()
    else {
      setMenuAnchor(event.currentTarget)
      setMenuScreen('root')
    }
  }
  const openNewTask = () => {
    closeMenu()
    void start(true, { title: t('top.aiNew'), workspaceId: workspaceId || undefined })
  }
  const selectWorkspace = (id) => {
    if (!id || id === workspaceId) {
      closeMenu()
      return
    }
    closeMenu()
    void start(true, { title: t('top.aiNew'), workspaceId: id })
  }
  const selectHistory = (id) => {
    closeMenu()
    void start(false, { sessionId: id })
  }
  const menuHeader = (title) => h('div', { className: 'hs-ai-menu-head' },
    h('button', { type: 'button', className: 'hs-ai-menu-back', 'aria-label': t('top.aiMenuBack'), onClick: () => setMenuScreen('root') }, h(Icon, { name: 'chevronLeft', size: 14 })),
    h('strong', null, title),
  )
  let menuBody = null
  if (menuAnchor) {
    if (menuScreen === 'root') {
      menuBody = [
        h('button', { key: 'new', type: 'button', className: 'hs-ai-menu-item', disabled: busy, onClick: openNewTask },
          h(Icon, { name: 'plus', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t('top.aiNew'))),
        h('button', { key: 'history', type: 'button', className: 'hs-ai-menu-item', onClick: () => setMenuScreen('history') },
          h(Icon, { name: 'clock', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t('top.aiHistory')), h(Icon, { name: 'chevronRight', size: 13 })),
        h('button', { key: 'skills', type: 'button', className: 'hs-ai-menu-item', onClick: () => setMenuScreen('skills') },
          h(Icon, { name: 'sparkles', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t('top.aiMenuSkills')), h(Icon, { name: 'chevronRight', size: 13 })),
        h('button', { key: 'mode', type: 'button', className: 'hs-ai-menu-item', onClick: () => setMenuScreen('mode') },
          h(Icon, { name: 'settings', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t('top.aiMenuMode')), h(Icon, { name: 'chevronRight', size: 13 })),
        h('button', { key: 'workspace', type: 'button', className: 'hs-ai-menu-item', onClick: () => setMenuScreen('workspace') },
          h(Icon, { name: 'folder', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t('top.aiMenuWorkspace')), h(Icon, { name: 'chevronRight', size: 13 })),
      ]
    } else if (menuScreen === 'history') {
      menuBody = [
        menuHeader(t('top.aiHistory')),
        ...(visibleHistory.length
          ? visibleHistory.slice(0, 16).map((item) => h('button', {
            key: item.sessionId,
            type: 'button',
            className: cls('hs-ai-menu-item', session && session.sessionId === item.sessionId && 'is-active'),
            onClick: () => selectHistory(item.sessionId),
          }, h(Icon, { name: 'clock', size: 14 }), h('span', { className: 'hs-ai-menu-label' }, item.title || item.contextLabel || t('top.aiNew'))))
          : [h('div', { key: 'empty', className: 'hs-ai-menu-empty' }, t('top.aiNoHistory'))]),
      ]
    } else if (menuScreen === 'skills') {
      menuBody = [
        menuHeader(t('top.aiMenuSkills')),
        h('button', { type: 'button', className: 'hs-ai-menu-item', onClick: () => { closeMenu(); setSkillPickerOpen(true) } },
          h(Icon, { name: 'sparkles', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t('top.aiSkillsPick'))),
        h('button', { type: 'button', className: 'hs-ai-menu-item', onClick: () => { closeMenu(); setGlobalSkillDialog(true) } },
          h(Icon, { name: 'plus', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t('top.aiSkillsCreateGlobal'))),
        h('button', { type: 'button', className: 'hs-ai-menu-item', onClick: () => { closeMenu(); refreshSkills() } },
          h(Icon, { name: 'refresh', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t('top.aiSkillsRefresh'))),
      ]
    } else if (menuScreen === 'mode') {
      menuBody = [
        menuHeader(t('top.aiMenuMode')),
        ...AGENT_PRESETS.map((preset) => h('button', {
          key: preset,
          type: 'button',
          className: cls('hs-ai-menu-item', agentPreset === preset && 'is-active'),
          disabled: busy || skillBusy,
          title: preset === 'cordis' ? t('top.aiModeCreatorHint') : t('top.aiModeStandardHint'),
          onClick: () => { closeMenu(); if (agentPreset !== preset) changeAgentPreset(preset) },
        }, h(Icon, { name: preset === 'cordis' ? 'sparkles' : 'agent', size: 15 }), h('span', { className: 'hs-ai-menu-label' }, t(preset === 'cordis' ? 'top.aiModeCreator' : 'top.aiModeStandard')), agentPreset === preset ? h(Icon, { name: 'check', size: 14 }) : null)),
      ]
    } else if (menuScreen === 'workspace') {
      menuBody = [
        menuHeader(t('top.aiMenuWorkspace')),
        h('div', { className: 'hs-ai-menu-note' }, t('top.aiMenuWorkspaceNote')),
        ...(workspaces.length
          ? workspaces.map((workspace) => h('button', {
            key: workspace.id,
            type: 'button',
            className: cls('hs-ai-menu-item', workspaceId === workspace.id && 'is-active'),
            title: workspace.path,
            disabled: busy,
            onClick: () => selectWorkspace(workspace.id),
          }, h(Icon, { name: 'folder', size: 14 }), h('span', { className: 'hs-ai-menu-label' }, workspace.title), workspaceId === workspace.id ? h(Icon, { name: 'check', size: 14 }) : null))
          : [h('div', { key: 'empty', className: 'hs-ai-menu-empty' }, t('top.aiMenuWorkspaceEmpty'))]),
      ]
    }
  }

  const dockContext = {
    t,
    contextInfo,
    contextNotice,
    contextTitle,
    contextSummary,
    openContext: () => setContextOpen(true),
    quickSkills,
    skillsBusy,
    skillsError,
    skillBusy,
    openSkill: (skill) => setSkillDialog({ skill }),
  }

  return h(
    'aside', { className: 'hs-aside hs-ai-shell', style: { '--hs-aside-width': `${width}px` } },
    h('div', { className: 'hs-resize', onPointerDown: onSplitDown, role: 'separator', 'aria-orientation': 'vertical', 'aria-label': t('top.ai') }),
    h('div', { className: 'hs-ai-head' },
      h('div', { className: 'hs-ai-brand' },
        h('span', { className: 'hs-ai-brand-mark' }, h(DeepSeekMark, { size: 22 })),
        h('div', null, h('strong', null, t('top.ai')), h('span', null, agentPreset === 'cordis' ? t('top.aiModeCreator') : t('top.aiModeStandard'))),
      ),
      h('span', { className: 'hs-spacer' }),
      h(IconBtn, { name: 'moreVertical', label: t('top.aiMenu'), active: Boolean(menuAnchor), onClick: openMenu }),
      h(IconBtn, { name: 'close', label: t('top.aiClose'), onClick: close }),
    ),
    notice ? h('div', { className: 'hs-ai-notice' }, notice) : null,
    h('div', { className: 'hs-ai-chat-body' },
      error
        ? h('div', { className: 'hs-empty' }, h('div', { className: 'hs-error' }, error), h(Btn, { size: 'small', onClick: () => start(false) }, t('app.retry')))
        : busy || !session || !SessionProvider || typeof renderSlot !== 'function'
          ? h('div', { className: 'hs-empty' }, h(Spinner, { size: 18 }), h('span', { className: 'hs-muted hs-small' }, t('top.aiLoading')))
          : h('div', { className: 'hs-aside-slot' },
            h(SessionProvider, { session: session.reference, key: session.sessionId },
              h(CompanionSlotContext.Provider, { value: dockContext },
                renderSlot('hiresynapse.chat', { onActivity: handleActivity }),
              ),
            )),
    ),
    menuAnchor ? h(Popover, { anchor: menuAnchor, onClose: closeMenu, width: 260, align: 'right' }, h('div', { className: 'hs-ai-menu' }, menuBody)) : null,
    skillPickerOpen ? h(SkillPickerDialog, { skills, pinned: pinnedSkills, t, onClose: () => setSkillPickerOpen(false), onTogglePin: togglePinned, onRefresh: refreshSkills, refreshing: skillsBusy, onCreateGlobalSkill: () => { setSkillPickerOpen(false); setGlobalSkillDialog(true) }, onPick: (skill) => { setSkillPickerOpen(false); setSkillDialog({ skill }) } }) : null,
    skillDialog ? h(SkillTaskDialog, { skill: skillDialog.skill, t, contextLabel, busy: skillBusy, onCancel: () => { if (!skillBusy) setSkillDialog(null) }, onSubmit: runSkill }) : null,
    globalSkillDialog ? h(GlobalSkillDialog, { t, busy: globalSkillBusy, onClose: () => { if (!globalSkillBusy) setGlobalSkillDialog(false) }, onSubmit: runCreateGlobalSkill }) : null,
    contextOpen && contextInfo ? h(ContextDialog, { t, info: contextInfo, text: contextText, contextLabel, onClose: () => setContextOpen(false) }) : null,
  )
}

function SetupWizard({ api, t, bootstrap, pickDirectory, onConnected }) {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [pathValue, setPathValue] = useState('')
  const recent = bootstrap.recentSources || []
  const connect = async (path) => {
    if (!path) return
    setBusy(true)
    setError('')
    try {
      await api.call('source/connect', { path })
      onConnected()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  const choose = async () => {
    try {
      const path = await pickDirectory()
      if (path) await connect(path)
    } catch (err) {
      setError(String(err.message || err))
    }
  }
  return h(
    'div',
    { style: { display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100%' } },
      h(
        'div',
        { style: { maxWidth: 560, padding: 24, width: '100%' } },
        h(
          'div',
          { style: { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, textAlign: 'center', marginBottom: 22 } },
          h('div', { style: { width: 72, height: 72, borderRadius: 20, background: 'rgba(29,155,240,.12)', display: 'flex', alignItems: 'center', justifyContent: 'center' } }, h(Logo, { size: 44 })),
          h('h2', { style: { margin: 0, fontSize: 22, fontWeight: 800, letterSpacing: '-.02em' } }, t('setup.title')),
          h('p', { className: 'hs-small hs-muted', style: { margin: 0 } }, t('setup.body')),
        ),
        h(
          'button',
          { type: 'button', className: 'hs-file-picker', onClick: choose, disabled: busy },
          h(Icon, { name: 'folder', size: 18 }),
          h('div', { style: { marginTop: 6 } }, busy ? t('setup.connecting') : t('setup.choose')),
        ),
        h('div', { style: { marginTop: 10 } }, h(Input, { value: pathValue, onChange: setPathValue, placeholder: t('setup.pathPlaceholder'), onKeyDown: (event) => { if (event.key === 'Enter') void connect(pathValue.trim()) } })),
        h(
          'div',
          { className: 'hs-row', style: { marginTop: 8 } },
          h('span', { className: 'hs-tiny hs-muted' }, t('setup.noPicker')),
          h('span', { className: 'hs-spacer' }),
          h(Btn, { size: 'small', variant: 'primary', onClick: () => connect(pathValue.trim()), disabled: busy || !pathValue.trim() }, t('setup.connect')),
        ),
        error ? h('div', { className: 'hs-error', style: { marginTop: 10 } }, error) : null,
        recent.length
          ? h(
              'div',
              { style: { marginTop: 22 } },
              h('h4', { className: 'hs-small hs-muted', style: { margin: '0 0 8px' } }, t('setup.recent')),
              recent.map((entry) =>
                h(
                  'button',
                  { key: entry.path, type: 'button', className: 'hs-menu-item', onClick: () => connect(entry.path) },
                  h(Icon, { name: 'folder', size: 15 }),
                  h('span', { className: 'hs-ellipsis' }, entry.path),
                ),
              ),
            )
          : null,
      ),
  )
}

function PanelShell(props) {
  const { api, t, chat, locale, pickDirectory, SessionProvider, renderSlot } = props
  const [boot, setBoot] = useState({ loading: true, error: '', data: null })
  const [savedNavigation] = useState(readSavedNavigation)
  const [route, setRoute] = useState(savedNavigation.route)
  const [stack, setStack] = useState(savedNavigation.stack)
  const [companionOpen, setCompanionOpen] = useState(false)
  const [settingsDialog, setSettingsDialog] = useState(null)
  const [toasts, setToasts] = useState([])
  const [scan, setScan] = useState(null)
  const [navCollapsed, setNavCollapsed] = useState(() => {
    try {
      return localStorage.getItem('hiresynapse.navCollapsed') === '1'
    } catch {
      return false
    }
  })
  const bootRef = useRef(null)
  const toggleNav = useCallback(() => {
    setNavCollapsed((previous) => {
      const next = !previous
      try {
        localStorage.setItem('hiresynapse.navCollapsed', next ? '1' : '0')
      } catch {}
      return next
    })
  }, [])
  const toast = useCallback((text, tone) => {
    const id = `${Date.now()}-${Math.random().toString(16).slice(2)}`
    setToasts((prev) => [...prev, { id, text: String(text), tone }])
    setTimeout(() => setToasts((prev) => prev.filter((entry) => entry.id !== id)), 4200)
  }, [])
  const loadBoot = useCallback(async () => {
    setBoot((prev) => ({ ...prev, loading: !prev.data, error: '' }))
    try {
      const data = await api.call('bootstrap', {})
      bootRef.current = data
      setBoot({ loading: false, error: '', data })
      setScan(data.scan || null)
    } catch (error) {
      setBoot({ loading: false, error: String(error.message || error), data: bootRef.current })
    }
  }, [api])
  useEffect(() => {
    void loadBoot()
  }, [loadBoot])
  useEffect(() => {
    if (!boot.data || !boot.data.connected) return undefined
    const timer = setInterval(async () => {
      try {
        const value = await api.call('scan/status', {})
        setScan(value.scan || null)
        if (value.stats) setBoot((prev) => (prev.data ? { ...prev, data: { ...prev.data, stats: value.stats } } : prev))
      } catch {}
    }, 4000)
    return () => clearInterval(timer)
  }, [api, boot.data && boot.data.connected])
  useEffect(() => {
    const handler = () => setCompanionOpen(false)
    window.addEventListener('hiresynapse:close-companion', handler)
    return () => window.removeEventListener('hiresynapse:close-companion', handler)
  }, [])
  useEffect(() => {
    try {
      localStorage.setItem(NAVIGATION_STORAGE, JSON.stringify({ route, stack }))
    } catch {}
  }, [route, stack])
  const navigate = useCallback((next) => {
    if (next && next.name === 'settings') {
      setSettingsDialog({ section: next.section || 'source' })
      return
    }
    setStack((prev) => [...prev, route])
    setRoute(next)
  }, [route])
  const back = useCallback(() => {
    setStack((prev) => {
      if (prev.length === 0) {
        setRoute({ name: 'dashboard' })
        return prev
      }
      setRoute(prev[prev.length - 1])
      return prev.slice(0, -1)
    })
  }, [])
  const open = useCallback((next) => navigate(next), [navigate])
  const data = boot.data
  const connected = Boolean(data && data.connected)
  const stats = data ? data.stats : {}
  const scanChip = (() => {
    if (!scan) return null
    if (scan.scanning) return { text: t('top.scanning'), tone: 'accent' }
    if (scan.processing) {
      const progress = scan.progress || {}
      const done = progress.done || 0
      const total = Math.max(progress.total || 0, done)
      return { text: t('top.processing', { done, total }), tone: 'warn' }
    }
    return { text: scan.lastScanAt ? timeAgo(scan.lastScanAt, t) : t('top.idle'), tone: '' }
  })()
  const sidebarCounts = (data && data.settings && data.settings.sidebar && data.settings.sidebar.counts) || {}
  const showCount = (key, value) => (sidebarCounts[key] === false ? null : value)
  const navItems = [
    { name: 'dashboard', icon: 'dashboard', label: t('nav.dashboard') },
    { name: 'talent', icon: 'people', label: t('nav.talent'), count: showCount('talent', stats.talent) },
    { name: 'job', icon: 'briefcase', label: t('nav.job'), count: showCount('job', stats.job) },
    { name: 'client', icon: 'building', label: t('nav.client'), count: showCount('client', stats.client) },
    { name: 'pipelines', icon: 'flow', label: t('nav.pipeline'), count: showCount('pipelines', stats.pipeline) },
    { name: 'archive', icon: 'folder', label: t('nav.archive') },
    { name: 'tags', icon: 'tag', label: t('nav.tags') },
    { name: 'files', icon: 'file', label: t('nav.files'), count: showCount('files', stats.documents) },
  ]
  const navGroups = [
    { id: 'workbench', title: t('nav.groupWorkbench'), items: navItems.slice(0, 5) },
    { id: 'library', title: t('nav.groupLibrary'), items: navItems.slice(5, 8) },
  ]
  const utilityNavItems = navItems.slice(8)
  const activeNav = ['detail'].includes(route.name) ? route.type : ['pipeline'].includes(route.name) ? 'pipelines' : route.name === 'tagDetail' ? 'tags' : route.name
  const content = !data
    ? h('div', { className: 'hs-empty' }, boot.error ? h('div', { className: 'hs-error' }, `${t('app.error')} · ${boot.error}`) : h(Spinner, { size: 20 }), h(Btn, { size: 'small', onClick: loadBoot }, t('app.retry')))
    : !connected
      ? h(SetupWizard, { api, t, bootstrap: data, pickDirectory, onConnected: loadBoot })
      : route.name === 'dashboard'
        ? h(DashboardPage, { api, t, bootstrap: data, onNavigate: navigate, onOpen: open })
        : route.name === 'talent' || route.name === 'job' || route.name === 'client'
          ? h(EntityListPage, { key: route.name, api, t, type: route.name, rules: data.rules, views: data.views, onOpen: open, onChanged: loadBoot })
          : route.name === 'pipelines'
            ? h(PipelinesPage, { api, t, rules: data.rules, onOpen: open, onChanged: loadBoot })
            : route.name === 'archive'
              ? h(ArchivePage, { api, t, onOpen: open, onChanged: loadBoot })
            : route.name === 'tags'
              ? h(TagsPage, { api, t, bootstrap: data, onChanged: loadBoot, onOpen: open })
              : route.name === 'tagDetail'
                ? h(TagDetailPage, { key: `tag:${route.tagId}`, api, t, rules: data.rules, route, onBack: back, onOpen: open, onChanged: loadBoot })
              : route.name === 'files'
                ? h(FilesPage, { api, t, onOpen: open })
                : route.name === 'recycle'
                  ? h(RecyclePage, { api, t, onChanged: loadBoot })
                  : route.name === 'queue'
                    ? h(QueuePage, { api, t, rules: data.rules, onNavigate: navigate, focusId: route.focusId || '' })
                    : route.name === 'logs'
                    ? h(LogsPage, { api, t })
                    : route.name === 'detail' && route.type === 'talent'
                      ? h(TalentDetail, { key: `talent:${route.id}`, api, t, rules: data.rules, bootstrap: data, route, onBack: back, onOpen: open, onChanged: loadBoot, companionOpen, onNavigate: navigate })
                      : route.name === 'detail' && route.type === 'job'
                        ? h(JobDetail, { key: `job:${route.id}`, api, t, rules: data.rules, settings: data.settings, route, onBack: back, onOpen: open, onChanged: loadBoot, companionOpen })
                        : route.name === 'detail' && route.type === 'client'
                          ? h(CompanyDetail, { key: `client:${route.id}`, api, t, rules: data.rules, settings: data.settings, route, onBack: back, onOpen: open, onChanged: loadBoot, companionOpen })
                          : route.name === 'pipeline'
                            ? h(PipelineDetail, { key: `pipeline:${route.id}`, api, t, rules: data.rules, settings: data.settings, route, onBack: back, onOpen: open, onChanged: loadBoot, companionOpen })
                            : null
  return h(
    ToastContext.Provider,
    { value: toast },
    h(
      'div',
      { className: 'hs-root' },
      h(
        'div',
        { className: 'hs-topbar' },
        h('div', { className: 'hs-topbar-gutter' }),
        h('span', { className: 'hs-spacer' }),
        h(GenerationIndicator, { t }),
        connected && scanChip ? h(Chip, { tone: scanChip.tone || undefined, title: t('top.scanNow') }, h(Icon, { name: 'clock', size: 12 }), scanChip.text) : null,
        connected ? h(IconBtn, { name: 'refresh', label: t('top.scanNow'), onClick: async () => { try { await api.call('scan/now', {}) } catch (error) { toast(String(error.message || error), 'error') } } }) : null,
        connected ? h(RemindersBell, { api, t, onOpen: open }) : null,
        connected ? h(IconBtn, { name: 'agent', size: 18, className: 'hs-ai-entry', label: t('top.ai'), active: companionOpen, onClick: () => setCompanionOpen((prev) => !prev) }) : null,
        connected ? h(IconBtn, { name: 'settings', label: t('nav.settings'), onClick: () => navigate({ name: 'settings' }) }) : null,
      ),
      h(
        'div',
        { className: 'hs-body' },
        connected
          ? h(
              'nav',
              { className: cls('hs-nav', navCollapsed && 'is-collapsed'), 'aria-label': '主导航' },
              h(
                'div',
                { className: 'hs-nav-head' },
                h(Logo, { size: 22 }),
                h('span', { className: 'hs-nav-brand' }, t('app.title')),
                h(
                  'button',
                  {
                    type: 'button',
                    className: 'hs-nav-toggle',
                    onClick: toggleNav,
                    title: navCollapsed ? t('nav.expand') : t('nav.collapse'),
                    'aria-label': navCollapsed ? t('nav.expand') : t('nav.collapse'),
                  },
                  h(Icon, { name: 'panelLeft', size: 16 }),
                ),
              ),
              navGroups.map((group) =>
                h(
                  'div',
                  { key: group.id, className: 'hs-nav-group' },
                  h('div', { className: 'hs-nav-group-title' }, group.title),
                  group.items.map((item) =>
                    h(
                      'button',
                      { key: item.name, type: 'button', className: cls('hs-nav-item', activeNav === item.name && 'is-active'), onClick: () => navigate({ name: item.name }) },
                      h(Icon, { name: item.icon, size: 17 }),
                      h('span', { className: 'label' }, item.label),
                      item.count ? h('span', { className: 'hs-count' }, item.count) : null,
                    ),
                  ),
                ),
              ),
              utilityNavItems.length
                ? h('div', { className: 'hs-nav-utility', role: 'group', 'aria-label': '系统入口' },
                    utilityNavItems.map((item) =>
                      h('button', {
                        key: item.name, type: 'button',
                        className: cls('hs-nav-utility-item', activeNav === item.name && 'is-active'),
                        title: item.label, 'aria-label': item.label,
                        onClick: () => navigate({ name: item.name }),
                      },
                        h(Icon, { name: item.icon, size: 17 }),
                        item.count ? h('span', { className: 'hs-nav-utility-count' }, item.count) : null,
                      ),
                    ),
                  )
                : null,
            )
          : null,
        h('div', { className: 'hs-main' }, h('div', { className: 'hs-content' }, content)),
        companionOpen && connected
          ? h(Companion, { api, t, chat, SessionProvider, renderSlot, route })
          : null,
      ),
      h(Toasts, { toasts }),
      settingsDialog && connected && data
        ? h(SettingsDialog, {
            api,
            t,
            bootstrap: data,
            onChanged: loadBoot,
            pickDirectory,
            initialSection: settingsDialog.section,
            onClose: () => setSettingsDialog(null),
          })
        : null,
    ),
  )
}

function createPickDirectory(ctx) {
  const workspace = (() => {
    try {
      return ctx.get && ctx.get('uiWorkspace')
    } catch {
      return null
    }
  })()
  return async () => {
    if (!workspace || typeof workspace.pickDirectory !== 'function') {
      throw new Error('当前环境没有文件夹选择器，请手动输入绝对路径')
    }
    return workspace.pickDirectory()
  }
}

function apply(ctx) {
  let translate = makeTranslator(null)
  let locale = null
  try {
    locale = (ctx.get && ctx.get('locale')) || ctx.locale || null
  } catch {
    locale = null
  }
  if (locale && typeof locale.register === 'function') {
    ctx.effect(() => {
      let disposeLocale = null
      try {
        disposeLocale = locale.register(NS, { zh: TEXT.zh, en: TEXT.en })
        translate = makeTranslator(locale.bind(NS))
      } catch (error) {
        console.warn('[hiresynapse] locale registration skipped', error)
        translate = makeTranslator(null)
      }
      return () => {
        if (typeof disposeLocale === 'function') {
          try {
            disposeLocale()
          } catch {}
        }
        translate = makeTranslator(null)
      }
    }, 'hiresynapse: locale')
  }
  const api = createApi(ctx)
  const chat = createChatBridge(ctx)
  const pickDirectory = createPickDirectory(ctx)
  ctx.effect(() => {
    ensureStyle()
    const offSidebar = ctx.slots.inject('sidebar.panellist', () =>
      ctx.slots.register({ name: 'sidebar.panellist', id: PANEL_ID, order: 30, label: () => translate('panel.title') }, SidebarIcon),
    )
    const offMain = ctx.slots.inject('main', () =>
      ctx.slots.register(
        {
          name: 'main',
          key: PANEL_ID,
          children: { 'hiresynapse.chat': { kind: 'single', scope: 'session' } },
          inject: () => ({ api, t: translate, locale, chat, pickDirectory }),
        },
        PanelShell,
      ),
    )
    const offChat = ctx.slots.inject('hiresynapse.chat', () => ctx.slots.register({ name: 'hiresynapse.chat' }, NativeConversation))
    const offInputDock = ctx.slots.inject('conversation.input.dock', () =>
      ctx.slots.register({ name: 'conversation.input.dock', id: 'hiresynapse-context', order: 40 }, CompanionInputDock),
    )
    return () => {
      offInputDock()
      offChat()
      offMain()
      offSidebar()
      removeStyle()
      chat.dispose()
    }
  }, 'hiresynapse.slots')
}
