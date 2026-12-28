/**
 * HireSynapse client — dashboard, pipeline board, files, inbox and settings.
 */

function StatCard({ label, value, hint, onClick }) {
  return h(
    'div',
    {
      className: cls('hs-card', onClick && 'hs-clickable'),
      onClick,
      role: onClick ? 'button' : undefined,
      tabIndex: onClick ? 0 : undefined,
      onKeyDown: onClick ? (event) => { if (event.key === 'Enter') onClick() } : undefined,
      style: onClick ? { cursor: 'pointer' } : undefined,
    },
    h('div', { className: 'n' }, value),
    h('div', { className: 'l' }, label),
    hint ? h('div', { className: 'hs-tiny hs-faint', style: { marginTop: 4 } }, hint) : null,
  )
}

function DashAlertCard({ label, value, hint, tone = 'info', onClick }) {
  return h('button', { type: 'button', className: cls('hs-dash-focus-card', `is-${tone}`), onClick },
    h('span', { className: 'hs-dash-focus-value' }, value),
    h('span', { className: 'hs-dash-focus-label' }, label),
    h('span', { className: 'hs-dash-focus-hint' }, hint),
  )
}

function DashboardPage({ api, t, bootstrap, onNavigate, onOpen }) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const toast = useToast()
  const load = useCallback(async () => {
    try {
      setData(await api.call('stats/overview', {}))
      setError('')
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setLoading(false)
    }
  }, [api])
  useEffect(() => {
    void load()
    const timer = setInterval(load, 30000)
    return () => clearInterval(timer)
  }, [load])
  const scanNow = async () => {
    try {
      await api.call('scan/now', {})
      toast(t('top.scanning'))
      await load()
    } catch (err) {
      toast(String(err.message || err), 'error')
    }
  }
  if (loading && !data) return h('div', { className: 'hs-page' }, h(Spinner, null))
  if (!data) {
    return h('div', { className: 'hs-page' },
      h('div', { className: 'hs-error' }, error || t('common.error')),
      h(Btn, { onClick: load, style: { marginTop: 10 } }, t('app.retry')),
    )
  }
  const stages = bootstrap.rules.stages || []
  const counting = data.counts || {}
  const week = data.newThisWeek || {}
  const stageRows = data.stageCounts || []
  const outcome = data.outcome || { active: 0, won: 0, lost: 0 }
  const stageCount = (stage) => stageRows.filter((row) => row.stage === stage.id || row.stage === stage.label).reduce((sum, row) => sum + row.count, 0)
  const maxStage = Math.max(1, ...stages.map(stageCount))
  const stageColors = { screening: '#64748b', recommended: '#0ea5e9', interview: '#8b5cf6', offer: '#d97706', onboarding: '#059669' }
  const docs = data.documents || {}
  const ready = docs.ready || 0
  const failed = (docs.failed || 0) + (docs.unsupported || 0)
  const pending = (docs.new || 0) + (docs.pending || 0) + (docs.extracting || 0) + (docs.analyzing || 0)
  const reminders = Array.isArray(data.reminders) ? data.reminders : []
  const nowMs = Date.now()
  const dayStart = new Date(); dayStart.setHours(0, 0, 0, 0)
  const dayEnd = new Date(dayStart); dayEnd.setDate(dayEnd.getDate() + 1)
  const timeOf = (item) => Date.parse(item.due_at || '') || 0
  const overdueReminders = reminders.filter((item) => timeOf(item) > 0 && timeOf(item) < nowMs).sort((a, b) => timeOf(a) - timeOf(b))
  const todayReminders = reminders.filter((item) => timeOf(item) >= nowMs && timeOf(item) < dayEnd.getTime()).sort((a, b) => timeOf(a) - timeOf(b))
  const nextReminders = reminders.filter((item) => timeOf(item) >= dayEnd.getTime() && timeOf(item) < nowMs + 3 * 864e5).sort((a, b) => timeOf(a) - timeOf(b))
  const laterReminderCount = reminders.filter((item) => timeOf(item) >= nowMs + 3 * 864e5).length
  const stageOverdue = Array.isArray(data.stageOverdue) ? data.stageOverdue : []
  const jobs = Array.isArray(data.jobs) ? data.jobs : []
  const sourcing = data.sourcing || { counts: {}, total: 0, ready: [], inPipeline: 0 }
  const sourcingStatuses = [
    { key: 'pending', label: '待联系', color: '#64748b' },
    { key: 'contacted', label: '已联系', color: '#2563eb' },
    { key: 'interested', label: '有意向', color: '#059669' },
    { key: 'not_interested', label: '不考虑', color: '#94a3b8' },
  ]
  const scrollTo = (id) => { const node = document.getElementById(id); if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const stageLabel = (id) => stages.find((entry) => entry.id === id || entry.label === id)?.label || id || ''
  const taskRow = (key, title, subtitle, metaTitle, metaDate, overdue, onClick) => h('button', { key, type: 'button', className: cls('hs-dash-task-row', overdue && 'is-danger'), onClick },
    h('span', { className: 'hs-dash-task-main' }, h('strong', null, title), h('span', { className: 'hs-dash-task-sub' }, subtitle)),
    h('span', { className: 'hs-dash-task-meta' }, h('span', { className: 'hs-dash-task-title' }, metaTitle), h('span', { className: 'hs-dash-task-date' }, metaDate)),
  )
  const reminderGroup = (label, items, tone = '') => items.length ? h('div', { className: 'hs-dash-task-group' },
    h('div', { className: 'hs-dash-task-group-head' }, h('span', { className: 'hs-dash-task-group-dot', style: { background: tone === 'danger' ? '#dc2626' : tone === 'info' ? '#2563eb' : '#64748b' } }), label, h('span', { className: 'hs-dash-task-group-count' }, items.length)),
    items.map((item) => taskRow(`rem-${item.id}`, `${item.talent_title || '?'} × ${item.job_title || '?'}`, [stageLabel(item.stage), item.ball].filter(Boolean).join(' · ') || '流程提醒', item.title || '跟进提醒', formatDateTime(item.due_at), tone === 'danger', () => onOpen({ name: 'pipeline', id: item.pipeline_id }))),
  ) : null
  const taskCount = overdueReminders.length + todayReminders.length + nextReminders.length + stageOverdue.length
  return h('div', { className: 'hs-page hs-dashboard' },
    h(PageHead, { title: t('nav.dashboard'), sub: data.source },
      h(IconBtn, { name: 'refresh', label: t('dashboard.refresh'), onClick: load }),
    ),
    h('div', { className: 'hs-dash-resource-strip' },
      [
        { key: 'talent', label: '人才', value: counting.talent || 0, route: 'talent' },
        { key: 'job', label: '职位', value: counting.job || 0, route: 'job' },
        { key: 'client', label: '公司', value: counting.client || 0, route: 'client' },
        { key: 'pipeline', label: '进行中流程', value: outcome.active || 0, route: 'pipelines' },
      ].map((item) => h('button', { key: item.key, type: 'button', className: 'hs-dash-resource-link', onClick: () => onNavigate({ name: item.route }) }, item.label, h('strong', null, item.value))),
      h('span', { className: 'hs-spacer' }),
      h('span', { className: 'hs-dash-resource-week' }, `本周新增：人才 ${week.talent || 0} · 职位 ${week.job || 0} · 公司 ${week.client || 0}`),
    ),
    h('div', { className: 'hs-dash-focus-grid' },
      h(DashAlertCard, { value: overdueReminders.length, label: '逾期提醒', hint: '已经到期，需要跟进', tone: overdueReminders.length ? 'danger' : 'good', onClick: () => scrollTo('dashboard-tasks') }),
      h(DashAlertCard, { value: todayReminders.length, label: '今天到期', hint: '今天还需要处理', tone: todayReminders.length ? 'warn' : 'good', onClick: () => scrollTo('dashboard-tasks') }),
      h(DashAlertCard, { value: stageOverdue.length, label: '阶段超期', hint: '当前阶段停留过久', tone: stageOverdue.length ? 'warn' : 'good', onClick: () => scrollTo('dashboard-tasks') }),
      h(DashAlertCard, { value: pending + failed, label: '待处理文件', hint: `${pending} 个处理中 · ${failed} 个异常`, tone: pending + failed ? 'info' : 'good', onClick: () => onNavigate({ name: 'files' }) }),
    ),
    h('div', { className: 'hs-dash-grid' },
      h('section', { id: 'dashboard-tasks', className: 'hs-dash-panel hs-dash-tasks' },
        h('div', { className: 'hs-dash-panel-head' }, h('h3', null, '今天要处理'), h('span', { className: 'hs-dash-panel-sub' }, taskCount ? `${taskCount} 项` : '暂无'), h('span', { className: 'hs-spacer' }), h('span', { className: 'hs-dash-panel-note' }, data.lastScanAt ? `扫描于 ${timeAgo(data.lastScanAt, t)}` : '')),
        taskCount === 0
          ? h('div', { className: 'hs-dash-task-empty' }, '今天没有到期的提醒或超期流程。')
          : h('div', { className: 'hs-dash-task-groups' },
              reminderGroup('已逾期', overdueReminders, 'danger'),
              reminderGroup('今天', todayReminders, 'info'),
              reminderGroup('未来 3 天', nextReminders),
              stageOverdue.length ? h('div', { className: 'hs-dash-task-group' },
                h('div', { className: 'hs-dash-task-group-head' }, h('span', { className: 'hs-dash-task-group-dot', style: { background: '#d97706' } }), '阶段超期', h('span', { className: 'hs-dash-task-group-count' }, stageOverdue.length)),
                stageOverdue.map((item) => taskRow(`stage-${item.id}`, `${item.talent_title || '?'} × ${item.job_title || '?'}`, `${stageLabel(item.stage)} · ${item.data?.ball || '待我动作'}`, `${stageLabel(item.stage)} · 停留 ${item.stayDays} 天`, `更新 ${formatDate(item.updated_at)}`, true, () => onOpen({ name: 'pipeline', id: item.id }))),
              ) : null,
              laterReminderCount ? h('div', { className: 'hs-dash-task-foot' }, `另有 ${laterReminderCount} 条更晚的提醒`) : null,
            ),
      ),
      h('div', { className: 'hs-dash-side-col' },
        h('section', { className: 'hs-dash-panel' },
          h('div', { className: 'hs-dash-panel-head' }, h('h3', null, 'Pipeline 概览'), h('span', { className: 'hs-spacer' }), h('span', { className: 'hs-dash-panel-sub' }, `进行中 ${outcome.active || 0}`)),
          h('div', { className: 'hs-dash-funnel' }, stages.map((stage) => {
            const count = stageCount(stage)
            const color = stageColors[stage.id] || '#64748b'
            return h('div', { key: stage.id, className: 'hs-dash-funnel-row' },
              h('span', { className: 'hs-dash-funnel-label' }, h('span', { className: 'hs-dash-funnel-dot', style: { background: color } }), stage.label || stage.id),
              h('span', { className: 'hs-dash-funnel-track' }, h('span', { className: 'hs-dash-funnel-bar', style: { width: `${count ? Math.max(4, count / maxStage * 100) : 0}%`, background: color } })),
              h('span', { className: 'hs-dash-funnel-count' }, count),
            )
          })),
          h('div', { className: 'hs-dash-outcome' }, `已入职 ${outcome.won || 0}  ·  已失败 ${outcome.lost || 0}`),
        ),
        h('section', { className: 'hs-dash-panel' },
          h('div', { className: 'hs-dash-panel-head' }, h('h3', null, '寻访进展'), h('span', { className: 'hs-spacer' }), h('span', { className: 'hs-dash-panel-sub' }, `共 ${sourcing.total || 0} 人`)),
          h('div', { className: 'hs-dash-sourcing-grid' }, sourcingStatuses.map((entry) => h('div', { key: entry.key, className: 'hs-dash-sourcing-item' },
            h('span', { className: 'hs-dash-sourcing-dot', style: { background: entry.color } }), h('span', null, entry.label), h('strong', null, (sourcing.counts && sourcing.counts[entry.key]) || 0),
          ))),
          h('div', { className: 'hs-dash-sourcing-foot' }, `已加入流程 ${sourcing.inPipeline || 0} 人`),
          (sourcing.ready || []).length ? h('div', { className: 'hs-dash-ready' },
            h('div', { className: 'hs-dash-ready-title' }, '有意向，尚未加入流程'),
            sourcing.ready.map((row) => h('button', { key: row.id, type: 'button', className: 'hs-dash-ready-row', onClick: () => onOpen({ name: 'detail', type: 'talent', id: row.talent_id }) }, h('span', null, row.talent_title || '?'), h('span', null, '›'), h('span', { className: 'hs-ellipsis' }, row.job_title || '?'))),
          ) : null,
        ),
      ),
    ),
    h('section', { className: 'hs-dash-panel hs-dash-jobs' },
      h('div', { className: 'hs-dash-panel-head' }, h('h3', null, '职位进展'), h('span', { className: 'hs-dash-panel-sub' }, `${jobs.length} 个开放职位`), h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', onClick: () => onNavigate({ name: 'job' }) }, '查看全部职位')),
      jobs.length === 0
        ? h('div', { className: 'hs-dash-task-empty' }, '暂无开放职位')
        : h('div', { className: 'hs-dash-job-list' }, jobs.map((job) => {
            const base = valueLabel(job.data && job.data.base_location)
            return h('button', { key: job.id, type: 'button', className: 'hs-dash-job-row', onClick: () => onOpen({ name: 'detail', type: 'job', id: job.id }) },
              h('span', { className: 'hs-dash-job-main' }, h('strong', null, job.title || '未命名职位'), h('span', { className: 'hs-dash-job-sub' }, [base, job.data?.domain ? valueLabel(job.data.domain) : ''].filter(Boolean).join(' · ') || '—')),
              job.urgency ? h('span', { className: `hs-company-job-urgency is-${job.urgency}` }, `紧急度 ${job.urgency}`) : null,
              h('span', { className: 'hs-dash-job-stats' }, `寻访 ${job.sourcing_count || 0} · 流程 ${job.pipeline_count || 0}${job.interview_count ? ` · 面试 ${job.interview_count}` : ''}${job.offer_count ? ` · Offer ${job.offer_count}` : ''}`),
              h(Icon, { name: 'chevronRight', size: 14 }),
            )
          })),
    ),
    h('section', { className: 'hs-dash-panel hs-dash-health' },
      h('div', { className: 'hs-dash-panel-head' }, h('h3', null, '数据健康'), h('span', { className: 'hs-spacer' }), h('span', { className: cls('hs-dash-health-state', (pending + failed + (data.queueOpen || 0)) === 0 && 'is-good') }, pending + failed + (data.queueOpen || 0) === 0 ? '状态正常' : '有待处理事项')),
      h('div', { className: 'hs-dash-health-row' },
        h('span', null, '可预览文档 ', h('strong', null, ready)),
        h('span', null, '处理中 ', h('strong', null, pending)),
        h('span', null, '异常 ', h('strong', null, failed)),
        h('span', null, '待确认队列 ', h('strong', null, data.queueOpen || 0)),
        h('span', { className: 'hs-spacer' }),
        h(Btn, { size: 'small', icon: 'refresh', onClick: scanNow }, t('dashboard.scanNow')),
        h(Btn, { size: 'small', icon: 'inbox', onClick: () => onNavigate({ name: 'queue' }) }, t('dashboard.goQueue')),
        h(Btn, { size: 'small', icon: 'file', onClick: () => onNavigate({ name: 'files' }) }, t('dashboard.goFiles')),
      ),
    ),
  )
}

function StageMenu({ api, t, stages, pipeline, onClose, onMoved }) {
  const toast = useToast()
  const move = async (stage) => {
    try {
      await api.call('pipelines/move', { id: pipeline.id, stage })
      onMoved()
      onClose()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  return h(
    'div',
    { className: 'hs-col', style: { minWidth: 160 } },
    stages.map((stage) =>
      h(
        'button',
        { key: stage.id, type: 'button', className: cls('hs-menu-item', (pipeline.stage === stage.id || pipeline.stage === stage.label) && 'is-active'), onClick: () => move(stage.id) },
        (pipeline.stage === stage.id || pipeline.stage === stage.label) ? h(Icon, { name: 'check', size: 14 }) : h('span', { style: { width: 14 } }),
        stage.label,
      ),
    ),
  )
}

function PipelinesPage({ api, t, rules, onOpen, onChanged }) {
  const toast = useToast()
  const [view, setView] = useState(() => {
    try { return localStorage.getItem('hiresynapse.pipelinesView') || 'board' } catch { return 'board' }
  })
  const [rows, setRows] = useState([])
  const [reminders, setReminders] = useState([])
  const [loading, setLoading] = useState(true)
  const [query, setQuery] = useState('')
  const [quick, setQuick] = useState('')
  const [jobFilter, setJobFilter] = useState(null)
  const [clientFilter, setClientFilter] = useState(null)
  const [groupBy, setGroupBy] = useState(() => { try { return localStorage.getItem('hiresynapse.pipelineGroupBy') || 'stage' } catch { return 'stage' } })
  const [collapsed, setCollapsed] = useState(() => new Set())
  const [menu, setMenu] = useState(null)
  const [dragOver, setDragOver] = useState('')
  const dragRef = useRef(false)
  const requestRef = useRef(0)
  const [createOpen, setCreateOpen] = useState(false)
  const [talent, setTalent] = useState(null)
  const [job, setJob] = useState(null)
  const [createStage, setCreateStage] = useState((rules.stages[0] || {}).id || 'screening')
  const debounced = useDebounced(query, 240)
  const stages = rules.stages || []
  const stageMap = new Map(stages.map((entry) => [entry.id, entry]))
  const stageLabel = (id) => (stageMap.get(id) || {}).label || id
  const dataOf = (row) => {
    let data = {}
    try { data = typeof row.data === 'string' ? JSON.parse(row.data || '{}') : row.data || {} } catch {}
    return data
  }
  const talentDataOf = (row) => { try { return typeof row.talent_data === 'string' ? JSON.parse(row.talent_data || '{}') : row.talent_data || {} } catch { return {} } }
  const days = (row) => {
    const at = Date.parse(dataOf(row).stage_since || row.updated_at || '')
    return Number.isFinite(at) ? Math.max(0, Math.floor((Date.now() - at) / 86400000)) : 0
  }
  const load = useCallback(async () => {
    const requestId = ++requestRef.current
    setLoading(true)
    try {
      const [page, pending] = await Promise.all([api.call('pipelines/list', { query: debounced, limit: 300 }), api.call('reminders/list', { status: 'pending', limit: 300 }).catch(() => [])])
      if (requestId !== requestRef.current) return
      setRows(page.items || [])
      setReminders(Array.isArray(pending) ? pending : [])
    } catch (error) { if (requestId === requestRef.current) toast(String(error.message || error), 'error') } finally { if (requestId === requestRef.current) setLoading(false) }
  }, [api, debounced])
  useEffect(() => { void load(); return () => { requestRef.current += 1 } }, [load])
  const switchView = (next) => {
    setView(next)
    try { localStorage.setItem('hiresynapse.pipelinesView', next) } catch {}
  }
  const isOverdue = (row) => {
    const data = dataOf(row)
    const wait = days(row)
    const threshold = pipelineStageThreshold(rules, row.stage)
    const today = new Date().toISOString().slice(0, 10)
    return (data.ball === '等客户反馈' && wait >= threshold)
      || wait > threshold
      || remindersFor(row).some((item) => new Date(item.due_at).getTime() < Date.now())
  }
  const remindersFor = (row) => reminders.filter((item) => item.pipeline_id === row.id).sort((a, b) => new Date(a.due_at).getTime() - new Date(b.due_at).getTime())
  const nextReminderFor = (row) => remindersFor(row)[0] || null
  const sameLocalDay = (value, date = new Date()) => { const d = new Date(value); return d.getFullYear() === date.getFullYear() && d.getMonth() === date.getMonth() && d.getDate() === date.getDate() }
  const inThisWeek = (value) => { const date = new Date(value); if (Number.isNaN(date.getTime())) return false; const now = new Date(); const start = new Date(now.getFullYear(), now.getMonth(), now.getDate() - ((now.getDay() + 6) % 7)); const end = new Date(start); end.setDate(start.getDate() + 7); return date >= start && date < end }
  const activeRows = rows.filter((row) => row.status !== 'archived')
  const archivedRows = rows.filter((row) => row.status === 'archived')
  const filtered = activeRows.filter((row) => {
    if (jobFilter && jobFilter.id && row.job_id !== jobFilter.id) return false
    if (clientFilter && clientFilter.id && row.client_id !== clientFilter.id) return false
    if (quick === 'today' && !remindersFor(row).some((item) => sameLocalDay(item.due_at))) return false
    if (quick === 'overdue' && !isOverdue(row)) return false
    if (quick === 'week' && !remindersFor(row).some((item) => inThisWeek(item.due_at))) return false
    return true
  })
  const moveTo = async (id, nextStage) => {
    const row = rows.find((item) => item.id === id)
    if (!row || row.stage === nextStage) return
    try {
      await api.call('pipelines/move', { id, stage: nextStage })
      setRows((prev) => prev.map((item) => item.id === id ? { ...item, stage: nextStage } : item))
      toast(`已移至「${stageLabel(nextStage)}」`)
      onChanged && onChanged()
      await load()
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const card = (row) => {
    const data = dataOf(row)
    const talentData = talentDataOf(row)
    const company = (talentData.current_company && talentData.current_company.label) || talentData.current_company || ''
    const ball = data.ball || '待我动作'
    const cardTone = ball === '等客户反馈' ? '#d97706' : ball === '等人选' ? '#2563eb' : '#dc2626'
    const cardOverdue = isOverdue(row)
    return h('div', {
      key: row.id, className: cls('hs-board-card', 'hs-pipe-card', cardOverdue && 'is-overdue'), tabIndex: 0, style: { borderLeftColor: cardTone }, draggable: true,
      onDragStart: (event) => { dragRef.current = true; try { event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', row.id) } catch {} },
      onDragEnd: () => { setTimeout(() => { dragRef.current = false }, 60) },
      onClick: () => { if (dragRef.current) return; onOpen({ name: 'pipeline', id: row.id }) },
      onKeyDown: (event) => { if (event.key === 'Enter') onOpen({ name: 'pipeline', id: row.id }) },
    },
      h('div', { className: 'hs-row', style: { gap: 6 } }, h('div', { className: 't', style: { flex: 1 } }, row.talent_title || '?')),
      h('div', { className: 'hs-tiny', style: { color: 'var(--dsw-alias-label-secondary)' } }, h('strong', null, row.client_title || '未填客户'), h('span', null, ' · '), h('span', null, row.job_title || '未填岗位')),
      company ? h('div', { className: 'hs-tiny hs-muted' }, `人选现司 · ${company}`) : null,
      h('div', { className: 'hs-row hs-wrap', style: { gap: 4, marginTop: 7 } },
        data.substage ? h(Chip, null, data.substage) : null,
        h(Chip, { tone: data.ball === '等客户反馈' ? 'warn' : data.ball === '等人选' ? 'accent' : 'bad' }, `${data.ball || '待我动作'} · ${days(row)}天`),
        nextReminderFor(row) ? h('span', { className: 'hs-tiny hs-muted' }, `下一步 · ${formatDateTime(nextReminderFor(row).due_at)}`) : null,
        h('span', { className: 'hs-spacer' }),
      ),
    )
  }
  const board = h('div', { className: 'hs-board' }, stages.map((column) => {
    const items = filtered.filter((row) => row.stage === column.id)
    return h('div', { key: column.id, className: cls('hs-board-col', dragOver === column.id && 'is-drag-over'),
      onDragOver: (event) => { event.preventDefault(); setDragOver(column.id) },
      onDragLeave: () => setDragOver((value) => (value === column.id ? '' : value)),
      onDrop: (event) => { event.preventDefault(); setDragOver(''); const id = event.dataTransfer.getData('text/plain'); if (id) void moveTo(id, column.id) },
    },
      h('h4', null, h('span', { className: 'hs-pipe-col-dot', style: { background: column.id === 'screening' ? '#64748b' : column.id === 'recommended' ? '#0ea5e9' : column.id === 'interview' ? '#8b5cf6' : column.id === 'offer' ? '#d97706' : '#059669' } }), h('span', { style: { color: column.id === 'screening' ? '#475569' : column.id === 'recommended' ? '#0284c7' : column.id === 'interview' ? '#7c3aed' : column.id === 'offer' ? '#b45309' : '#047857' } }, column.label), h('span', { className: 'hs-spacer' }), h(Chip, null, items.length)),
      items.length ? items.map(card) : h('div', { className: 'hs-empty-small' }, t('board.empty')),
    )
  }))
  const stageColors = { screening: '#64748b', recommended: '#0ea5e9', interview: '#8b5cf6', offer: '#d97706', onboarding: '#059669' }
  const groupFor = (row) => {
    if (groupBy === 'client') return { key: row.client_id || '', label: row.client_title || '未填客户' }
    if (groupBy === 'job') return { key: row.job_id || '', label: `${row.client_title || '未填客户'} · ${row.job_title || '未填岗位'}` }
    return { key: row.stage || '', label: stageLabel(row.stage) }
  }
  const grouped = new Map()
  for (const row of filtered) {
    const group = groupFor(row)
    if (!grouped.has(group.key)) grouped.set(group.key, { ...group, rows: [] })
    grouped.get(group.key).rows.push(row)
  }
  const orderedGroups = [...grouped.values()].sort((a, b) => {
    if (groupBy === 'stage') return stages.findIndex((stage) => stage.id === a.key) - stages.findIndex((stage) => stage.id === b.key)
    return String(a.label).localeCompare(String(b.label), 'zh-CN')
  })
  const toggleGroup = (key) => {
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (next.has(key)) next.delete(key); else next.add(key)
      return next
    })
  }
  const list = h('div', { className: 'hs-col', style: { gap: 10 } }, orderedGroups.map((group) => {
    const isCollapsed = collapsed.has(group.key)
    return h('div', { key: group.key || 'empty', className: 'hs-card hs-pipeline-list-group' },
      h('button', { type: 'button', className: 'hs-pipeline-list-head', onClick: () => toggleGroup(group.key) },
        h(Icon, { name: isCollapsed ? 'chevronRight' : 'chevronDown', size: 14 }),
        h('span', { style: { fontWeight: 700 } }, group.label),
        h(Chip, null, group.rows.length),
        h('span', { className: 'hs-spacer' }),
        h('span', { className: 'hs-tiny hs-muted' }, isCollapsed ? '展开' : '收起'),
      ),
      isCollapsed ? null : h('div', { className: 'hs-col' }, group.rows.map((row) => {
        const data = dataOf(row)
        const talentData = talentDataOf(row)
        const company = (talentData.current_company && talentData.current_company.label) || talentData.current_company || '—'
        const idx = Math.max(0, stages.findIndex((entry) => entry.id === row.stage))
        const ball = data.ball || '待我动作'
        const ballTone = ball === '等客户反馈' ? 'warn' : ball === '等人选' ? 'accent' : 'bad'
        return h('div', { key: row.id, className: 'hs-pipeline-list-row', tabIndex: 0, onClick: () => onOpen({ name: 'pipeline', id: row.id }), onKeyDown: (event) => { if (event.key === 'Enter') onOpen({ name: 'pipeline', id: row.id }) } },
          h('div', { className: 'hs-pipeline-list-identity' },
            h('div', { className: 'hs-pipeline-list-name' }, row.talent_title || '?'),
            h('div', { className: 'hs-tiny hs-muted' }, `现司 · ${company}`),
          ),
          h('div', { className: 'hs-pipeline-list-progress' },
            h('div', { className: 'hs-pipeline-list-target' }, h('strong', null, row.client_title || '未填客户'), h('span', null, ` · ${row.job_title || '未填岗位'}`)),
            (() => {
              const currentStage = stages[idx]
              const subs = Array.isArray(currentStage?.substages) ? currentStage.substages : []
              if (!subs.length) return null
              const currentSub = data.substage || subs[0]
              const subIdx = Math.max(0, subs.indexOf(currentSub))
              const gradient = currentStage.id === 'interview'
                ? 'linear-gradient(90deg,#6366f1,#a855f7)'
                : currentStage.id === 'offer'
                  ? 'linear-gradient(90deg,#f59e0b,#f97316)'
                  : currentStage.id === 'onboarding'
                    ? 'linear-gradient(90deg,#10b981,#06b6d4)'
                    : 'linear-gradient(90deg,#64748b,#94a3b8)'
              return h('div', { className: 'hs-pipeline-substeps', style: { '--sub-gradient': gradient } },
                h('div', { className: 'hs-substep-bars' }, subs.map((sub, index) => h('span', { key: sub, className: cls('hs-pipeline-substep', index < subIdx && 'is-done', index === subIdx && 'is-current'), title: sub }))),
              )
            })(),
          ),
          h('div', { className: 'hs-pipeline-list-right' },
            h(Chip, { tone: ballTone }, `${ball} · ${days(row)}天`),
            nextReminderFor(row) ? h('span', { className: 'hs-tiny hs-muted' }, `下一步 · ${formatDateTime(nextReminderFor(row).due_at)}`) : null,
          ),
        )
      })),
    )
  }))
  const table = h('div', { className: 'hs-table-wrap' },
    h('table', { className: 'hs-table' },
      h('thead', null, h('tr', null, ['姓名', '现司', '客户 / 岗位', '领域 / 方向', '阶段 / 子阶段', '球权', '阶段开始', '下一步提醒', '服务费', '操作'].map((label) => h('th', { key: label }, label)))),
      h('tbody', null, filtered.map((row) => {
        const data = dataOf(row)
        const talentData = talentDataOf(row)
        const company = (talentData.current_company && talentData.current_company.label) || ''
        return h('tr', { key: row.id, style: { cursor: 'pointer' }, onClick: () => onOpen({ name: 'pipeline', id: row.id }) },
          h('td', { className: 'hs-cell-title' }, row.talent_title || '—'),
          h('td', null, company || '—'),
          h('td', null, `${row.client_title || '—'} · ${row.job_title || '—'}`),
          h('td', null, [talentData.domain, ...(talentData.tags || []).map((tag) => tag.label || tag.id)].filter(Boolean).join(' / ') || '—'),
          h('td', null, `${stageLabel(row.stage)}${data.substage ? ` / ${data.substage}` : ''}`),
          h('td', null, h(Chip, { tone: data.ball === '等客户反馈' ? 'warn' : data.ball === '等人选' ? 'accent' : 'bad' }, data.ball || '待我动作')),
          h('td', null, data.stage_since ? formatDate(data.stage_since) : '—'),
          h('td', null, nextReminderFor(row) ? formatDateTime(nextReminderFor(row).due_at) : '—'),
          h('td', null, data.fee ? `¥${data.fee}万` : '—'),
          h('td', null, h(IconBtn, { name: 'chevronRight', size: 13, label: t('detail.open'), onClick: (event) => { event.stopPropagation(); onOpen({ name: 'pipeline', id: row.id }) } })),
        )
      })),
    ),
  )
  const archive = archivedRows.length
    ? h('div', { className: 'hs-table-wrap' },
        h('table', { className: 'hs-table' },
          h('thead', null, h('tr', null, ['人选 / 职位', '最终阶段', '结果 / 原因', '开始', '归档', '操作'].map((label) => h('th', { key: label }, label)))),
          h('tbody', null, archivedRows.map((row) => {
            const d = dataOf(row)
            return h('tr', { key: row.id, style: { cursor: 'pointer' }, onClick: () => onOpen({ name: 'pipeline', id: row.id }) },
              h('td', { className: 'hs-cell-title' }, h('div', null, row.talent_title || '—'), h('div', { className: 'hs-small hs-muted' }, `${row.client_title || '—'} · ${row.job_title || '—'}`)),
              h('td', null, `${stageLabel(row.stage)}${d.substage ? ` · ${d.substage}` : ''}`),
              h('td', null, [d.close_reason || row.status, d.outcome === 'won' ? '成功' : ''].filter(Boolean).join(' · ') || '—'),
              h('td', null, row.created_at ? formatDate(row.created_at) : '—'),
              h('td', null, d.archived_at ? formatDate(d.archived_at) : (row.updated_at ? formatDate(row.updated_at) : '—')),
              h('td', null, h(IconBtn, { name: 'chevronRight', size: 13, label: t('detail.open'), onClick: () => onOpen({ name: 'pipeline', id: row.id }) })),
            )
          })),
        ),
      )
    : h(Empty, { title: t('pipelines.archive'), hint: t('pipelines.noArchive') })
  return h('div', { className: 'hs-page' },
    h('div', { className: 'hs-col', style: { gap: 8, marginBottom: 12 } },
      h('div', { className: 'hs-pipeline-topbar' },
        h('div', { className: 'hs-pipeline-topbar-main' },
          [['board', t('pipelines.board')], ['list', t('pipelines.list')], ['table', t('pipelines.table')], ['archive', t('pipelines.archive')]].map(([id, label]) =>
            h('button', { key: id, type: 'button', className: cls('hs-pill is-small', view === id && 'is-primary'), onClick: () => switchView(id) }, label),
          ),
          h(SearchBox, { value: query, onChange: setQuery, t }),
          [['', '全部'], ['today', '今日待推进'], ['overdue', `超期 ${rules.pipelines?.overdueDays ?? 3} 天`], ['week', '本周面试']].map(([id, label]) =>
            h('button', { key: id, type: 'button', className: cls('hs-pill is-small', quick === id && 'is-primary'), onClick: () => setQuick(id) }, label),
          ),
        ),
        h('div', { className: 'hs-pipeline-topbar-action' }, h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: () => setCreateOpen(true) }, t('board.add'))),
      ),
      h('div', { className: 'hs-row', style: { gap: 8, flexWrap: 'wrap' } },
        view === 'list' ? h(Select, { value: groupBy, onChange: (value) => { setGroupBy(value); try { localStorage.setItem('hiresynapse.pipelineGroupBy', value) } catch {} }, options: [{ value: 'stage', label: '按阶段分组' }, { value: 'client', label: '按公司分组' }, { value: 'job', label: '按职位分组' }], className: 'is-small', style: { width: 130 } }) : null,
        clientFilter ? h(Chip, { tone: 'accent', onRemove: () => setClientFilter(null) }, `客户：${clientFilter.label}`) : h('div', { style: { width: 170 } }, h(EntityRefPicker, { api, type: 'client', value: clientFilter, onChange: (value) => setClientFilter(value && value.id ? value : null), t })),
        jobFilter ? h(Chip, { tone: 'accent', onRemove: () => setJobFilter(null) }, `职位：${jobFilter.label}`) : h('div', { style: { width: 190 } }, h(EntityRefPicker, { api, type: 'job', value: jobFilter, onChange: (value) => setJobFilter(value && value.id ? value : null), t })),
        h('span', { className: 'hs-spacer' }),
        h(IconBtn, { name: 'refresh', label: t('settings.rescan'), onClick: load }),
      ),
    ),
    loading && rows.length === 0 ? h('div', { className: 'hs-empty-small' }, t('list.loading')) : view === 'board' ? board : view === 'list' ? list : view === 'table' ? table : archive,
    menu ? h(Popover, { anchor: menu.el, onClose: () => setMenu(null), width: 200 }, h(StageMenu, { api, t, stages, pipeline: menu.pipeline, onClose: () => setMenu(null), onMoved: load })) : null,
    createOpen ? h(Modal, { title: t('board.add'), onClose: () => setCreateOpen(false), footer: [h(Btn, { key: 'c', onClick: () => setCreateOpen(false) }, t('common.cancel')), h(Btn, { key: 's', variant: 'primary', onClick: async () => { if (!talent || !job) return; try { await api.call('pipelines/create', { talentId: talent.id, jobId: job.id, stage: createStage }); setCreateOpen(false); setTalent(null); setJob(null); await load(); onChanged && onChanged() } catch (error) { toast(String(error.message || error), 'error') } } }, t('detail.save'))] },
      h('div', { className: 'hs-col' }, h('div', { className: 'hs-field' }, h('label', null, t('board.pickTalent')), h(EntityRefPicker, { api, type: 'talent', value: talent, onChange: setTalent, t, autoFocus: true })), h('div', { className: 'hs-field' }, h('label', null, t('board.pickJob')), h(EntityRefPicker, { api, type: 'job', value: job, onChange: setJob, t })), h('div', { className: 'hs-field' }, h('label', null, t('detail.stage')), h(Select, { value: createStage, onChange: setCreateStage, options: stages.map((entry) => ({ value: entry.id, label: entry.label })) }))),
    ) : null,
  )
}

function ArchivePage({ api, t, onOpen, onChanged }) {
  const [data, setData] = useState({ items: [], total: 0 })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [kind, setKind] = useState('')
  const [confirm, setConfirm] = useState(null)
  const [busy, setBusy] = useState('')
  const toast = useToast()
  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const result = await api.call('archive/list', {})
      setData(result || { items: [], total: 0 })
    } catch (err) { setError(String(err.message || err)) } finally { setLoading(false) }
  }
  useEffect(() => { void load() }, [api])
  const labelOf = (item) => item.kind === 'pipeline' ? '流程' : item.kind === 'talent' ? '人才' : item.kind === 'job' ? '职位' : '公司'
  const iconOf = (item) => item.kind === 'pipeline' ? 'flow' : item.kind === 'talent' ? 'people' : item.kind === 'job' ? 'briefcase' : 'building'
  const items = (data.items || []).filter((item) => !kind || item.kind === kind)
  const counts = { '': data.items?.length || 0, talent: 0, job: 0, client: 0, pipeline: 0 }
  for (const item of data.items || []) counts[item.kind] = (counts[item.kind] || 0) + 1
  const openItem = (item) => item.kind === 'pipeline'
    ? onOpen({ name: 'pipeline', id: item.id })
    : onOpen({ name: 'detail', type: item.kind, id: item.id })
  const restore = async (item) => {
    setBusy(item.id)
    try {
      await api.call('archive/restore', { kind: item.kind, id: item.id })
      toast('已恢复')
      setConfirm(null)
      await load()
      if (onChanged) onChanged()
    } catch (err) { toast(String(err.message || err), 'error') } finally { setBusy('') }
  }
  const remove = async (item) => {
    setBusy(item.id)
    try {
      await api.call('archive/delete', { kind: item.kind, id: item.id, cascade: item.kind === 'client' })
      toast('已移入回收站')
      setConfirm(null)
      await load()
      if (onChanged) onChanged()
    } catch (err) { toast(String(err.message || err), 'error') } finally { setBusy('') }
  }
  return h('div', { className: 'hs-page' },
    h('div', { className: 'hs-page-head' },
      h('h2', { className: 'hs-crumb-current', style: { margin: 0 } }, '归档'),
      h('span', { className: 'hs-spacer' }),
      h('span', { className: 'hs-small hs-muted' }, `${data.total || 0} 项`),
    ),
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 10 } }, '归档内容不会出现在活跃列表和检索中。点击查看原内容；可恢复，也可删除到回收站。'),
    h('div', { className: 'hs-row hs-wrap', style: { gap: 5, marginBottom: 10 } },
      [['', '全部'], ['talent', '人才'], ['job', '职位'], ['client', '公司'], ['pipeline', '流程']].map(([id, label]) =>
        h('button', { key: id, type: 'button', className: cls('hs-pill is-small', kind === id && 'is-primary'), onClick: () => setKind(id) }, `${label} ${counts[id] || 0}`),
      ),
    ),
    error ? h('div', { className: 'hs-error', style: { marginBottom: 10 } }, error) : null,
    loading ? h(Spinner, null) : items.length === 0 ? h('div', { className: 'hs-empty-small' }, kind ? `暂无已归档的${labelOf({ kind })}` : '暂无归档内容') : h('div', { className: 'hs-col', style: { gap: 6 } },
      items.map((item) => h('div', { key: `${item.kind}-${item.id}`, className: 'hs-card hs-archive-row', role: 'button', tabIndex: 0, onClick: () => openItem(item), onKeyDown: (event) => { if (event.key === 'Enter') openItem(item) } },
        h(Icon, { name: iconOf(item), size: 17 }),
        h('div', { className: 'hs-archive-main' },
          h('div', { className: 'hs-archive-title' }, item.title || '—'),
          item.subtitle ? h('div', { className: 'hs-small hs-muted' }, item.subtitle) : null,
        ),
        h(Chip, null, labelOf(item)),
        h('span', { className: 'hs-small hs-muted' }, formatDate(item.archived_at)),
        h('div', { className: 'hs-row', style: { gap: 4 } },
          h(Btn, { size: 'small', icon: 'refresh', disabled: busy === item.id, onClick: (event) => { event.stopPropagation(); void restore(item) } }, '恢复'),
          h(Btn, { size: 'small', variant: 'danger', disabled: busy === item.id, onClick: (event) => { event.stopPropagation(); setConfirm(item) } }, '删除'),
        ),
      )),
    ),
    confirm ? h(Confirm, {
      title: '删除归档内容',
      danger: true,
      t,
      onCancel: () => setConfirm(null),
      onConfirm: () => { const item = confirm; void remove(item) },
      children: `确认删除「${confirm.title || ''}」？删除后将进入回收站，可在回收站恢复。`,
    }) : null,
  )
}

function RecyclePage({ api, t, onChanged }) {
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [confirm, setConfirm] = useState(null)
  const [busy, setBusy] = useState('')
  const toast = useToast()
  const load = async () => {
    setLoading(true)
    setError('')
    try {
      setRows(await api.call('recycle/list', {}))
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setLoading(false)
    }
  }
  useEffect(() => { void load() }, [api])
  const restore = async (row) => {
    setBusy(row.id)
    try {
      const result = await api.call('recycle/restore', { id: row.id })
      toast(result.warnings && result.warnings.length ? result.warnings.join('；') : t('recycle.restored'))
      await load()
      if (onChanged) onChanged()
    } catch (err) {
      toast(String(err.message || err), 'error')
    } finally {
      setBusy('')
    }
  }
  const purge = async (row) => {
    setBusy(row.id)
    try {
      await api.call('recycle/purge', { id: row.id })
      toast(t('recycle.purged'))
      await load()
      if (onChanged) onChanged()
    } catch (err) {
      toast(String(err.message || err), 'error')
    } finally {
      setBusy('')
    }
  }
  const emptyAll = async () => {
    setBusy('*')
    try {
      await api.call('recycle/empty', {})
      toast(t('recycle.purged'))
      await load()
      if (onChanged) onChanged()
    } catch (err) {
      toast(String(err.message || err), 'error')
    } finally {
      setBusy('')
    }
  }
  const daysLeft = (row) => Math.max(0, Math.ceil((Date.parse(row.purge_at) - Date.now()) / 86400000))
  return h(
    'div',
    { className: 'hs-page' },
    h('div', { className: 'hs-page-head' }, h('h2', { className: 'hs-crumb-current', style: { margin: 0 } }, t('recycle.title')), h('span', { className: 'hs-spacer' }), rows.length ? h(Btn, { size: 'small', variant: 'danger', onClick: () => setConfirm({ kind: 'empty' }), disabled: Boolean(busy) }, t('recycle.emptyAll')) : null),
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 12 } }, t('recycle.hint')),
    error ? h('div', { className: 'hs-error', style: { marginBottom: 10 } }, error) : null,
    loading ? h(Spinner, null) : rows.length === 0 ? h('div', { className: 'hs-empty-small' }, t('recycle.empty')) : h(
      'div',
      { className: 'hs-col', style: { gap: 10 } },
      rows.map((row) => h(
        'div',
        { key: row.id, className: 'hs-card' },
        h(
          'div',
          { className: 'hs-row', style: { gap: 8, alignItems: 'flex-start' } },
          h(Icon, { name: row.entity_type === 'client' ? 'building' : row.entity_type === 'job' ? 'briefcase' : 'people', size: 18 }),
          h(
            'div',
            { style: { minWidth: 0, flex: 1 } },
            h('div', { style: { fontWeight: 700 } }, row.title),
            h('div', { className: 'hs-small hs-muted' }, `${formatDateTime(row.created_at)} · ${t('recycle.remaining', { n: daysLeft(row) })}`),
            h(
              'div',
              { className: 'hs-row hs-wrap', style: { gap: 5, marginTop: 6 } },
              String(row.entity_type || '').startsWith('org') ? h('span', null,
                row.summary.orgNodes ? h(Chip, null, `组织节点 ${row.summary.orgNodes}`) : null,
                row.summary.orgMembers ? h(Chip, null, `成员 ${row.summary.orgMembers}`) : null,
                row.summary.orgEdges ? h(Chip, null, `关系 ${row.summary.orgEdges}`) : null,
              ) : h('span', null,
                h(Chip, null, `${t('recycle.entities')} ${row.summary.entities || 0}`),
                row.summary.jobs ? h(Chip, null, `${t('recycle.jobs')} ${row.summary.jobs}`) : null,
                h(Chip, null, `${t('recycle.pipelines')} ${row.summary.pipelines || 0}`),
                h(Chip, null, `${t('recycle.documents')} ${row.summary.documents || 0}`),
                h(Chip, null, `${t('recycle.files')} ${row.summary.files || 0}`),
              ),
            ),
          ),
          h('div', { className: 'hs-row', style: { gap: 4 } },
            h(Btn, { size: 'small', icon: 'refresh', onClick: () => setConfirm({ kind: 'restore', row }), disabled: Boolean(busy) }, t('recycle.restore')),
            h(Btn, { size: 'small', variant: 'danger', onClick: () => setConfirm({ kind: 'purge', row }), disabled: Boolean(busy) }, t('recycle.purge')),
          ),
        ),
        h('div', { className: 'hs-small hs-muted', style: { marginTop: 6 } }, `${t('recycle.purgeAt')}：${formatDateTime(row.purge_at)}`),
      )),
    ),
    confirm
      ? h(Confirm, {
          title: confirm.kind === 'empty' ? t('recycle.emptyAll') : confirm.kind === 'restore' ? t('recycle.restore') : t('recycle.purge'),
          danger: confirm.kind !== 'restore',
          t,
          onCancel: () => setConfirm(null),
          onConfirm: () => {
            const current = confirm
            setConfirm(null)
            if (current.kind === 'empty') void emptyAll()
            else if (current.kind === 'restore') void restore(current.row)
            else void purge(current.row)
          },
          children: confirm.kind === 'empty' ? t('recycle.emptyConfirm') : confirm.kind === 'restore' ? t('recycle.restoreConfirm') : t('recycle.purgeConfirm'),
        })
      : null,
  )
}

function FilesPage({ api, t, onOpen }) {
  const fileColumns = [
    { id: 'name', label: t('files.name'), width: 260 },
    { id: 'status', label: t('files.status'), width: 130 },
    { id: 'entities', label: t('files.entities'), width: 220 },
    { id: 'location', label: t('files.location'), width: 320 },
    { id: 'actions', label: '', width: 104 },
  ]
  const { widthOf, resize, reset } = useColumnWidths('files', fileColumns, (column) => column.width)
  const [state, setState] = useState(() => {
    let saved = null
    try {
      saved = JSON.parse(localStorage.getItem('hiresynapse.fileFilters') || 'null')
    } catch {}
    return {
      loading: true,
      rows: [],
      total: 0,
      status: saved && typeof saved.status === 'string' ? saved.status : '',
      query: saved && typeof saved.query === 'string' ? saved.query : '',
      error: '',
    }
  })
  useEffect(() => {
    try {
      localStorage.setItem('hiresynapse.fileFilters', JSON.stringify({ status: state.status, query: state.query }))
    } catch {}
  }, [state.status, state.query])
  const [preview, setPreview] = useState(null)
  const [previewRow, setPreviewRow] = useState(null)
  const debounced = useDebounced(state.query, 260)
  const toast = useToast()
  const load = useCallback(async () => {
    setState((prev) => ({ ...prev, loading: true, error: '' }))
    try {
      const page = await api.call('documents/list', { status: state.status, query: debounced, limit: 200 })
      setState((prev) => ({ ...prev, loading: false, rows: page.items, total: page.total }))
    } catch (error) {
      setState((prev) => ({ ...prev, loading: false, error: String(error.message || error) }))
    }
  }, [api, state.status, debounced])
  useEffect(() => {
    void load()
    const refresh = () => { if (!document.hidden) void load() }
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => { window.removeEventListener('focus', refresh); document.removeEventListener('visibilitychange', refresh) }
  }, [load])
  const act = async (endpoint, payload) => {
    try {
      await api.call(endpoint, payload)
      await load()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const STATUSES = ['', 'new', 'pending', 'extracting', 'analyzing', 'ready', 'failed', 'unsupported', 'skipped']
  return h(
    'div',
    { className: 'hs-page' },
    h(
      'div',
      { className: 'hs-toolbar' },
      h(SearchBox, { value: state.query, onChange: (query) => setState((prev) => ({ ...prev, query })), t }),
      h(Select, { value: state.status, onChange: (status) => setState((prev) => ({ ...prev, status })), options: STATUSES.map((status) => ({ value: status, label: status ? t(`files.status.${status}`) : t('list.any') })), className: 'is-small' }),
      state.status || state.query ? h(Btn, { size: 'small', variant: 'ghost', icon: 'close', onClick: () => setState((prev) => ({ ...prev, status: '', query: '' })) }, t('list.clearFilters')) : null,
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', icon: 'refresh', onClick: load }, t('settings.rescan')),
    ),
    state.error ? h('div', { className: 'hs-error' }, state.error) : null,
    state.loading && state.rows.length === 0
      ? h('div', { className: 'hs-empty-small' }, t('list.loading'))
      : state.rows.length === 0
        ? h(Empty, { title: t('files.empty'), hint: t('list.emptyHint') })
        : h(
            'div',
            { className: 'hs-table-wrap' },
            h(
              'table',
              { className: 'hs-table', style: { minWidth: fileColumns.reduce((sum, column) => sum + widthOf(column), 0) } },
              h('colgroup', null, fileColumns.map((column) => h('col', { key: column.id, style: { width: widthOf(column) } }))),
              h('thead', null, h('tr', null, fileColumns.map((column) => h(ResizableTh, {
                key: column.id,
                width: widthOf(column),
                label: column.label,
                hint: t('list.resizeHint'),
                onResize: (width) => resize(column, width),
                onReset: () => reset(column),
              })))),
              h(
                'tbody',
                null,
                state.rows.map((row) =>
                  h(
                    'tr',
                    { key: row.id, tabIndex: 0, onClick: () => { setPreviewRow(row); setPreview(row.id) }, onKeyDown: (event) => { if (event.key === 'Enter') { setPreviewRow(row); setPreview(row.id) } } },
                    h('td', { className: 'hs-cell-title', title: row.name }, h('span', { className: 'hs-row', style: { gap: 8, overflow: 'hidden' } }, h(Icon, { name: 'file', size: 15 }), h('span', { className: 'hs-ellipsis', style: { minWidth: 0 } }, row.name))),
                    h('td', null, h(CellStatus, { value: t(`files.status.${row.status}`), tone: row.status === 'ready' ? 'good' : row.status === 'failed' || row.status === 'missing' ? 'bad' : row.status === 'unsupported' ? 'warn' : undefined })),
                    h('td', { className: 'hs-small', title: row.entity_titles || '' }, row.entity_titles || '—'),
                    h('td', { className: 'hs-small hs-muted hs-ellipsis', title: row.primary_path || row.rel_path || '' }, row.primary_path || row.rel_path),
                    h(
                      'td',
                      { onClick: (event) => event.stopPropagation() },
                      h(
                        'div',
                        { className: 'hs-row', style: { gap: 2, justifyContent: 'flex-end' } },
                        h(IconBtn, { name: 'folder', label: t('detail.reveal'), onClick: () => act('documents/reveal', { id: row.id }) }),
                        row.organized
                          ? h(IconBtn, { name: 'arrowLeft', label: t('detail.undoOrganize'), onClick: () => act('documents/undoOrganize', { id: row.id }) })
                          : h(IconBtn, { name: 'folder', label: t('detail.organize'), onClick: () => act('documents/organize', { id: row.id }) }),
                        h(IconBtn, { name: 'refresh', label: t('files.reprocess'), onClick: () => act('documents/reprocess', { id: row.id }) }),
                      ),
                    ),
                  ),
                ),
              ),
            ),
          ),
    preview && previewRow
      ? h(
          Modal,
          { title: previewRow.name, onClose: () => { setPreview(null); setPreviewRow(null) }, width: 760 },
          h(FilePreview, { api, t, document: previewRow, onInvalid: () => { setPreview(null); setPreviewRow(null); void load() } }),
        )
      : null,
  )
}

function QueueAssistModal({ api, t, item, onClose, onChanged }) {
  const [instruction, setInstruction] = useState('')
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const examples = [t('queue.assistExample1'), t('queue.assistExample2'), t('queue.assistExample3'), t('queue.assistExample4')]
  const run = async () => {
    const text = instruction.trim()
    if (!text) return
    setBusy(true)
    setError('')
    try {
      const value = await api.call('queue/assist', { id: item.id, instruction: text })
      setResult(value)
      if (value && value.queueResolved) onChanged()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: t('queue.assist'),
      onClose,
      width: 680,
      footer: [
        h(Btn, { key: 'cancel', onClick: onClose }, t('common.close')),
        h(Btn, { key: 'run', variant: 'primary', icon: 'sparkles', onClick: run, disabled: busy || !instruction.trim() }, busy ? t('detail.generating') : t('queue.assistRun')),
      ],
    },
    h('div', { className: 'hs-small hs-muted' }, `${t(`queue.kind.${item.kind}`)} · ${item.reason || ''}`),
    h('p', { className: 'hs-small hs-muted', style: { margin: '8px 0' } }, t('queue.assistHint')),
    h(TextArea, {
      value: instruction,
      onChange: setInstruction,
      rows: 5,
      autoFocus: true,
      placeholder: t('queue.assistPlaceholder'),
      onKeyDown: (event) => {
        if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
          event.preventDefault()
          void run()
        }
      },
    }),
    h(
      'div',
      { className: 'hs-row hs-wrap', style: { marginTop: 6, gap: 6 } },
      examples.map((example) =>
        h('span', { key: example, className: 'hs-chip', style: { cursor: 'pointer' }, onClick: () => setInstruction(example) }, example),
      ),
    ),
    result
      ? h(
          'div',
          { className: 'hs-card', style: { marginTop: 12 } },
          h(
            'div',
            { className: 'hs-row' },
            h(Chip, { tone: result.queueResolved ? 'good' : undefined }, result.queueResolved ? t('queue.assistResolved') : t('queue.assistNoChange')),
            h('span', { className: 'hs-spacer' }),
            h('span', { className: 'hs-tiny hs-muted' }, t('queue.assistAction', { action: result.action })),
          ),
          h('div', { className: 'hs-small', style: { marginTop: 6, whiteSpace: 'pre-wrap' } }, result.explanation || ''),
        )
      : null,
    error ? h('div', { className: 'hs-error', style: { marginTop: 10 } }, error) : null,
  )
}

function QueuePage({ api, t, rules, onNavigate, focusId = '' }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [rawOpen, setRawOpen] = useState({})
  const [confirmed, setConfirmed] = useState({})
  const [dictDrafts, setDictDrafts] = useState({})
  const [assistItem, setAssistItem] = useState(null)
  const toast = useToast()
  const load = useCallback(async () => {
    setLoading(true)
    try {
      setItems(await api.call('queue/list', { status: 'open' }))
      if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('hiresynapse:queue-changed'))
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setLoading(false)
    }
  }, [api])
  useEffect(() => {
    void load()
  }, [load])
  useEffect(() => {
    if (!focusId || loading || !items.some((item) => item.id === focusId)) return
    if (typeof document === 'undefined' || typeof document.getElementById !== 'function') return
    const node = document.getElementById(`hs-queue-item-${focusId}`)
    if (node && typeof node.scrollIntoView === 'function') node.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }, [focusId, loading, items])
  const resolve = async (item, action = 'done') => {
    try {
      await api.call('queue/resolve', { id: item.id, action })
      await load()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const reprocess = async (item) => {
    if (!item.ref_id) return resolve(item, 'done')
    try {
      await api.call('documents/reprocess', { id: item.ref_id })
      await resolve(item, 'done')
      toast(t('queue.reprocessQueued'))
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const reveal = async (item) => {
    if (!item.ref_id) return
    try {
      await api.call('documents/reveal', { id: item.ref_id })
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const rescan = async (item) => {
    try {
      await api.call('scan/now', {})
      await resolve(item, 'done')
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const confirmEntry = async (entry) => {
    try {
      await api.call('dict/upsert', { dict: entry.dict, id: entry.id, canonical: entry.canonical, status: 'verified' })
      setConfirmed((prev) => ({ ...prev, [entry.id]: true }))
      toast(t('settings.saved'))
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const resolveDictIssue = async (item, index, mode = 'alias') => {
    const key = `${item.id}:${index}`
    const canonical = String(dictDrafts[key] || '').trim()
    if (mode !== 'ignore' && !canonical) {
      toast(t('queue.dictStandardPlaceholder'), 'error')
      return
    }
    try {
      const result = await api.call('dict/pending/resolve', { queueId: item.id, index, mode, canonical })
      if (result && result.resumed === 'import') toast('字典已确认，导入已继续')
      else if (result && result.resumed === 'document') toast('字典已确认，正在重新解析文档')
      else toast(t('queue.dictResolved'))
      await load()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const resolveContentReview = async (item, apply) => {
    try {
      await api.call(apply ? 'content/review/apply' : 'content/review/reject', { id: item.id })
      await load()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const groups = {}
  for (const item of items) (groups[item.kind] = groups[item.kind] || []).push(item)
  const renderActions = (item) => {
    const buttons = []
    if (item.kind === 'content_review') {
      buttons.push(h(Btn, { size: 'small', onClick: () => resolveContentReview(item, false) }, t('queue.ignore')))
      buttons.push(h(Btn, { size: 'small', variant: 'primary', onClick: () => resolveContentReview(item, true) }, t('queue.resolve')))
      return h('div', { className: 'hs-row hs-wrap', style: { marginTop: 8 } }, buttons)
    }
    if (item.kind === 'wiki_review') {
      if (item.payload && item.payload.entityId) {
        buttons.push(h(Btn, { size: 'small', variant: 'primary', icon: 'user', onClick: () => onNavigate({ name: 'detail', type: 'client', id: item.payload.entityId }) }, t('queue.openRecord')))
      }
      return h('div', { className: 'hs-row hs-wrap', style: { marginTop: 8 } }, buttons)
    }
    if (item.kind === 'dict_pending') {
      buttons.push(h(Btn, { key: 'settings', size: 'small', icon: 'settings', onClick: () => onNavigate({ name: 'settings', section: 'dicts' }) }, t('queue.dictOpenSettings')))
      return h('div', { className: 'hs-row hs-wrap', style: { marginTop: 8 } }, buttons)
    }
    buttons.push(h(Btn, { key: 'assist', size: 'small', icon: 'sparkles', onClick: () => setAssistItem(item) }, t('queue.assist')))
    if (item.kind === 'extract_failed' || item.kind === 'unknown_type' || item.kind === 'low_confidence') {
      buttons.push(h(Btn, { key: 'retry', size: 'small', variant: 'primary', icon: 'refresh', onClick: () => reprocess(item) }, t('queue.retryAnalyze')))
      if (item.ref_id) buttons.push(h(Btn, { key: 'reveal', size: 'small', icon: 'folder', onClick: () => reveal(item) }, t('queue.reveal')))
    } else if (item.kind === 'organize_failed') {
      buttons.push(h(Btn, { key: 'retry', size: 'small', variant: 'primary', icon: 'folder', onClick: () => resolve(item, 'retry') }, t('queue.retryOrganize')))
      if (item.ref_id) buttons.push(h(Btn, { key: 'reveal', size: 'small', icon: 'search', onClick: () => reveal(item) }, t('queue.reveal')))
    } else if (item.kind === 'missing_file') {
      buttons.push(h(Btn, { key: 'rescan', size: 'small', variant: 'primary', icon: 'refresh', onClick: () => rescan(item) }, t('queue.rescan')))
    } else if (item.kind === 'duplicate') {
      if (item.payload && item.payload.existingEntityId) {
        buttons.push(h(Btn, {
          key: 'existing',
          size: 'small',
          icon: 'user',
          onClick: () => onNavigate({ name: 'detail', type: item.payload.existingEntityType || 'talent', id: item.payload.existingEntityId }),
        }, t('queue.openExisting')))
      }
      if (item.ref_id) buttons.push(h(Btn, { key: 'reveal', size: 'small', icon: 'folder', onClick: () => reveal(item) }, t('queue.reveal')))
      buttons.push(h(Btn, { key: 'done', size: 'small', variant: 'primary', onClick: () => resolve(item, 'done') }, t('queue.markDone')))
    } else if (item.kind === 'review') {
      if (item.payload && item.payload.entityId) {
        buttons.push(h(Btn, {
          key: 'entity',
          size: 'small',
          icon: 'user',
          onClick: () => onNavigate({ name: 'detail', type: item.payload.entityType || 'talent', id: item.payload.entityId }),
        }, t('queue.openRecord')))
      }
      if (item.ref_id) buttons.push(h(Btn, { key: 'reveal', size: 'small', icon: 'folder', onClick: () => reveal(item) }, t('queue.reveal')))
      if (item.ref_id) buttons.push(h(Btn, { key: 'retry', size: 'small', icon: 'refresh', onClick: () => reprocess(item) }, t('queue.retryAnalyze')))
      buttons.push(h(Btn, { key: 'done', size: 'small', variant: 'primary', onClick: () => resolve(item, 'done') }, t('queue.markDone')))
    } else if (item.kind === 'dict_proposed') {
      const entries = item.payload && Array.isArray(item.payload.entries) ? item.payload.entries : []
      const allConfirmed = entries.length > 0 && entries.every((entry) => confirmed[entry.id])
      buttons.push(h(Btn, { key: 'settings', size: 'small', icon: 'settings', onClick: () => onNavigate({ name: 'settings', section: 'dicts' }) }, t('queue.openSettings')))
      buttons.push(h(Btn, { key: 'done', size: 'small', variant: allConfirmed ? 'primary' : 'default', onClick: () => resolve(item, 'done') }, t('queue.dictDone')))
    }
    buttons.push(h('span', { key: 'spacer', className: 'hs-spacer' }))
    buttons.push(h(Btn, { key: 'ignore', size: 'small', variant: 'ghost', onClick: () => resolve(item, 'ignore') }, t('queue.ignore')))
    return h('div', { className: 'hs-row hs-wrap', style: { marginTop: 8 } }, buttons)
  }
  const renderPayload = (item) => {
    const payload = item.payload || {}
    const lines = []
    if (payload.relPath) lines.push(h('div', { key: 'path', className: 'hs-small hs-muted' }, payload.relPath))
    if (payload.warning) lines.push(h('div', { key: 'warning', className: 'hs-small' }, payload.warning))
    if (payload.summary) lines.push(h('div', { key: 'summary', className: 'hs-small hs-muted' }, payload.summary))
    if (item.kind === 'missing_file') lines.push(h('div', { key: 'hint', className: 'hs-small hs-muted' }, t('queue.missingHint')))
    if (item.kind === 'duplicate') {
      if (payload.existingRelPath) lines.push(h('div', { key: 'existingPath', className: 'hs-small hs-muted' }, `${t('queue.openExisting')}：${payload.existingRelPath}`))
      lines.push(h('div', { key: 'dupHint', className: 'hs-small hs-muted' }, t('queue.duplicateHint')))
    }
    if (item.kind === 'dict_proposed' && payload.entries) {
      lines.push(h('div', { key: 'hint', className: 'hs-small hs-muted', style: { marginTop: 4 } }, t('queue.entriesHint')))
      lines.push(
        h(
          'div',
          { key: 'entries', className: 'hs-col', style: { marginTop: 6, gap: 4 } },
          payload.entries.map((entry) =>
            h(
              'div',
              { key: entry.id, className: 'hs-row', style: { gap: 8 } },
              h(Chip, { tone: 'accent' }, entry.dict),
              h('span', { className: 'hs-small hs-ellipsis', style: { flex: 1 } }, entry.canonical),
              confirmed[entry.id]
                ? h(Chip, { tone: 'good' }, t('queue.confirmed'))
                : h(Btn, { size: 'small', onClick: () => confirmEntry(entry) }, t('queue.confirmEntry')),
            ),
          ),
        ),
      )
    }
    if (item.kind === 'content_review') {
      lines.push(h('div', { key: 'reviewHint', className: 'hs-small hs-muted' }, `AI 建议更新：${payload.source || '文件解析'}`))
      lines.push(h('div', { key: 'reviewAfter', className: 'hs-preview-text hs-small', style: { marginTop: 5 } }, String(payload.after || '').slice(0, 1200)))
    }
    if (item.kind === 'dict_pending' && Array.isArray(payload.issues)) {
      lines.push(h('div', { key: 'dictHint', className: 'hs-small hs-muted', style: { marginBottom: 6 } }, t('queue.dictPendingHint')))
      lines.push(h('div', { key: 'dictIssues', className: 'hs-col', style: { gap: 8 } }, payload.issues.map((issue, index) => {
        const key = `${item.id}:${index}`
        if (issue.status && issue.status !== 'open') {
          return h('div', { key: index, className: 'hs-row', style: { gap: 8 } },
            h(Chip, { tone: 'good' }, t('queue.dictResolved')),
            h('span', { className: 'hs-small' }, `${issue.fieldLabel || issue.fieldId}：${issue.raw}`),
            issue.canonical ? h('span', { className: 'hs-small hs-muted' }, `→ ${issue.canonical}`) : null,
          )
        }
        return h('div', { key: index, className: 'hs-card', style: { padding: 8 } },
          h('div', { className: 'hs-row', style: { gap: 6, marginBottom: 6 } },
            h(Chip, { tone: 'warn' }, issue.dict),
            h('span', { className: 'hs-small' }, issue.fieldLabel || issue.fieldId),
            h('span', { className: 'hs-small hs-muted' }, `原始值：${issue.raw}`),
          ),
          h('div', { className: 'hs-row hs-wrap', style: { gap: 6 } },
            h(Input, { value: dictDrafts[key] || '', onChange: (value) => setDictDrafts((prev) => ({ ...prev, [key]: value })), placeholder: t('queue.dictStandardPlaceholder'), style: { minWidth: 220, flex: 1 } }),
            h(Btn, { size: 'small', variant: 'primary', icon: 'check', onClick: () => resolveDictIssue(item, index, 'alias') }, t('queue.dictConfirmAlias')),
            h(Btn, { size: 'small', variant: 'ghost', onClick: () => resolveDictIssue(item, index, 'ignore') }, t('queue.dictIgnoreField')),
          ),
        )
      })))
    }
    if (payload.raw) {
      lines.push(
        h(
          'div',
          { key: 'raw' },
          h(Btn, { size: 'small', variant: 'ghost', onClick: () => setRawOpen((prev) => ({ ...prev, [item.id]: !prev[item.id] })) }, rawOpen[item.id] ? t('queue.hideRaw') : t('queue.viewRaw')),
          rawOpen[item.id] ? h('pre', { className: 'hs-raw' }, payload.raw) : null,
        ),
      )
    }
    return lines.length ? h('div', { style: { marginTop: 4 } }, lines) : null
  }
  return h(
    'div',
    { className: 'hs-page' },
    loading && items.length === 0
      ? h('div', { className: 'hs-empty-small' }, t('list.loading'))
      : items.length === 0
        ? h(Empty, { title: t('queue.empty') })
        : Object.keys(groups).map((kind) =>
            h(
              'div',
              { key: kind, className: 'hs-card', style: { marginBottom: 12 } },
              h('h3', null, t(`queue.kind.${kind}`), h(Chip, { tone: 'warn' }, groups[kind].length)),
              groups[kind].map((item) =>
                h(
                  'div',
                  { key: item.id, id: `hs-queue-item-${item.id}`, className: cls('hs-note', focusId === item.id && 'is-focused') },
                  h('div', { className: 'hs-note-head' }, h('span', { className: 'hs-ellipsis' }, item.reason || ''), h('span', { className: 'hs-spacer' }), h('span', null, timeAgo(item.created_at, t))),
                  renderPayload(item),
                  renderActions(item),
                ),
              ),
            ),
          ),
    assistItem ? h(QueueAssistModal, { api, t, item: assistItem, onClose: () => setAssistItem(null), onChanged: load }) : null,
  )
}

// ---------------------------------------------------------------- settings

function SettingsSection({ title, sub, children }) {
  return h('div', { className: 'hs-settings-section' }, h('h3', null, title), sub ? h('p', { className: 'hs-sub' }, sub) : null, children)
}

function useFullRules(api) {
  const [rules, setRules] = useState(null)
  const [error, setError] = useState('')
  const load = useCallback(async () => {
    setError('')
    try {
      setRules(await api.call('rules/get'))
    } catch (err) {
      setError(String(err.message || err))
    }
  }, [api])
  useEffect(() => {
    void load()
  }, [load])
  return { rules, setRules, error, reload: load }
}

const SYSTEM_PROMPT_IDS = ['parse', 'import', 'tagging']

function PromptEditor({ api, t, rules, promptMeta, promptIds = SYSTEM_PROMPT_IDS, onSaved }) {
  const [promptId, setPromptId] = useState(promptIds[0] || '')
  const [draft, setDraft] = useState(rules.prompts[promptId] ? rules.prompts[promptId].text : '')
  const toast = useToast()
  const [saving, setSaving] = useState(false)
  useEffect(() => {
    if (!promptIds.includes(promptId)) setPromptId(promptIds[0] || '')
  }, [promptId, promptIds.join('|')])
  useEffect(() => {
    setDraft(rules.prompts[promptId] ? rules.prompts[promptId].text : '')
  }, [promptId, rules])
  const save = async () => {
    setSaving(true)
    try {
      const next = JSON.parse(JSON.stringify(rules))
      next.prompts[promptId] = { ...next.prompts[promptId], text: draft }
      const result = await api.call('rules/save', { rules: next })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      toast(t('settings.rulesSaved'))
      onSaved()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setSaving(false)
    }
  }
  const meta = (promptMeta && promptMeta[promptId]) || {}
  const vars = Array.isArray(meta.vars) ? meta.vars : []
  return h(
    'div',
    null,
    h(
      'div',
      { className: 'hs-row', style: { marginBottom: 8 } },
      h(Select, { value: promptId, onChange: setPromptId, options: Object.entries(rules.prompts).filter(([id]) => promptIds.includes(id)).map(([id, prompt]) => ({ value: id, label: prompt.title || id })), className: 'is-small' }),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: saving }, t('detail.save')),
    ),
    meta.usage ? h('div', { className: 'hs-small hs-muted', style: { marginBottom: 8 } }, meta.usage) : null,
    h(TextArea, { value: draft, onChange: setDraft, rows: 16, style: { minHeight: 320 } }),
    h(
      'div',
      { className: 'hs-row hs-wrap', style: { marginTop: 6 } },
      h('span', { className: 'hs-tiny hs-muted' }, t('settings.promptVars')),
      vars.length
        ? vars.map((name) => h('span', { key: name, className: 'hs-token', onClick: () => setDraft((prev) => `${prev}{{${name}}}`) }, `{{${name}}}`))
        : h('span', { className: 'hs-small hs-muted' }, '当前提示词没有可用变量'),
    ),
  )
}

const SKILL_CATEGORIES = [
  { id: 'common', label: '通用', hint: '所有详情页都会显示' },
  { id: 'talent', label: '人才', hint: '仅在人才详情页显示' },
  { id: 'job', label: '职位', hint: '仅在职位详情页显示' },
  { id: 'client', label: '公司', hint: '仅在公司详情页显示' },
  { id: 'pipeline', label: '流程', hint: '仅在流程/寻访匹配中显示，可使用 job_json' },
]

function newSkillTemplate(category = 'common') {
  const prompt = category === 'pipeline'
    ? '对比给定的人才资料与职位资料完成分析，并输出 Markdown 正文。\n\n<talent>\n{{entity_json}}\n</talent>\n\n<job>\n{{job_json}}\n</job>\n\n<notes>\n{{notes}}\n</notes>\n\n今天：{{today}}'
    : '根据以下资料完成处理，并输出 Markdown 正文。\n\n<entity>\n{{entity_json}}\n</entity>\n\n<notes>\n{{notes}}\n</notes>\n\n<source>\n{{source_text}}\n</source>\n\n<pipelines>\n{{pipelines}}\n</pipelines>\n\n<files>\n{{files}}\n</files>\n\n今天：{{today}}'
  return {
    id: `skill_${Date.now().toString(36)}`,
    title: '',
    category,
    description: '',
    destination: 'auto',
    prompt,
  }
}

function SkillEditModal({ api, t, skill, isNew, busy, onSave, onDelete, onClose, skillVars }) {
  const [draft, setDraft] = useState(() => ({ ...skill }))
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [confirmGenerate, setConfirmGenerate] = useState(false)
  const [request, setRequest] = useState('')
  const [generating, setGenerating] = useState(false)
  const [generateError, setGenerateError] = useState('')
  const [generated, setGenerated] = useState(false)
  const update = (patch) => setDraft((previous) => ({ ...previous, ...patch }))
  const category = ['common', 'talent', 'job', 'client', 'pipeline'].includes(draft.category) ? draft.category : 'common'
  const vars = skillVars && Array.isArray(skillVars[category]) ? skillVars[category] : []
  const close = () => { if (!busy && !generating) onClose() }
  const changeCategory = (value) => {
    const previousTemplate = newSkillTemplate(category).prompt
    const previousPrompt = String(draft.prompt || '')
    const patch = { category: value }
    if (!previousPrompt.trim() || previousPrompt === previousTemplate) patch.prompt = newSkillTemplate(value).prompt
    update(patch)
  }
  const defaultPrompt = newSkillTemplate(category).prompt
  const hasEditableContent = Boolean(String(draft.title || '').trim() || String(draft.description || '').trim() || (String(draft.prompt || '').trim() && String(draft.prompt || '') !== defaultPrompt) || category !== 'common')
  const requestGenerate = () => {
    if (!request.trim() || generating) return
    if (hasEditableContent) setConfirmGenerate(true)
    else void generateDraft()
  }
  const generateDraft = async () => {
    const text = request.trim()
    if (!text || generating) return
    setGenerating(true)
    setGenerateError('')
    try {
      const result = await api.call('skills/draft', { description: text })
      const next = result && result.skill
      if (!next) throw new Error('AI 没有返回快捷技能草稿，请重试')
      setDraft((previous) => ({ ...previous, ...next, id: previous.id || next.id, destination: previous.destination || next.destination || 'auto' }))
      setGenerated(true)
    } catch (error) {
      setGenerateError(String(error.message || error))
    } finally {
      setGenerating(false)
    }
  }
  const modal = h(Modal, {
    title: isNew ? '新建快捷技能' : '快捷技能详情', onClose: close, width: 700,
    footer: [
      !isNew && onDelete ? h(Btn, { key: 'd', variant: 'danger', onClick: () => setConfirmDelete(true), disabled: busy || generating }, '删除') : null,
      h(Btn, { key: 'c', onClick: close, disabled: busy || generating }, t('common.cancel')),
      h(Btn, { key: 's', variant: 'primary', onClick: () => onSave(draft), disabled: busy || generating || !String(draft.title || '').trim() }, busy ? '保存中…' : '保存更改'),
    ].filter(Boolean),
  }, h('div', { className: 'hs-skill-editor' },
    isNew ? h('div', { className: 'hs-skill-draft' },
      h('div', { className: 'hs-skill-draft-title' }, h(Icon, { name: 'sparkles', size: 14 }), h('strong', null, '描述需求，让 AI 生成快捷技能草稿')),
      h(TextArea, {
        value: request,
        onChange: (value) => { setRequest(value); setGenerateError('') },
        rows: 4,
        maxLength: 4000,
        disabled: generating,
        placeholder: '例如：根据候选人的项目经历，提炼 3 个最有说服力的推荐亮点，每点附原文依据，并给出可追问的面试问题。',
      }),
      h('div', { className: 'hs-skill-draft-actions' },
        generateError
          ? h('span', { className: 'hs-small hs-error', title: generateError }, generateError)
          : h('span', { className: 'hs-skill-draft-note' }, generated ? '草稿已生成，请在下方检查并微调；重新生成前会确认是否覆盖当前字段。' : '生成后仍可修改；如果已填写字段，重新生成前会确认。'),
        h('span', { className: 'hs-spacer' }),
        h(Btn, { size: 'small', variant: 'primary', icon: 'sparkles', onClick: requestGenerate, disabled: generating || !request.trim() }, generating ? '生成中…' : generated ? '重新生成' : 'AI 生成草稿'),
      ),
    ) : null,
    h('div', { className: 'hs-field' }, h('label', null, '名称'), h(Input, { value: draft.title || '', onChange: (value) => update({ title: value }), placeholder: '例如：推荐评语', autoFocus: !isNew, disabled: generating })),
    h('div', { className: 'hs-field' }, h('label', null, '说明'), h(TextArea, { value: draft.description || '', onChange: (value) => update({ description: value }), rows: 2, placeholder: '这个快捷技能用来做什么', disabled: generating })),
    h('div', { className: 'hs-grid', style: { gridTemplateColumns: '1fr 1fr' } },
      h('div', { className: 'hs-field' }, h('label', null, '分类'), h(Select, { value: category, onChange: changeCategory, disabled: generating, options: SKILL_CATEGORIES.map((entry) => ({ value: entry.id, label: entry.label })) })),
      h('div', { className: 'hs-field' }, h('label', null, '输出到'), h(Select, { value: draft.destination || 'auto', onChange: (value) => update({ destination: value }), disabled: generating, options: [{ value: 'auto', label: '自动（按记录类型）' }, { value: 'record', label: '保存为 Skill 记录' }, { value: 'wiki', label: '写入公司档案' }] })),
    ),
    h('details', { className: 'hs-skill-advanced' },
      h('summary', null, '高级设置'),
      h('div', { className: 'hs-col', style: { gap: 10, marginTop: 8 } },
        h('div', { className: 'hs-field' }, h('label', null, '内部 ID'), h(Input, { value: draft.id || '', onChange: (value) => update({ id: value }), placeholder: t('settings.skillId'), disabled: generating })),
        h('div', { className: 'hs-field' }, h('label', null, '提示词'), h(TextArea, { value: draft.prompt || '', onChange: (value) => update({ prompt: value }), rows: 12, placeholder: t('settings.skillPrompt'), disabled: generating })),
        vars.length ? h('div', { className: 'hs-small hs-muted' }, `${t('settings.skillVars')}${vars.map((name) => `{{${name}}}`).join('、')}`) : null,
      ),
    ),
  ))
  return h('div', null, modal, confirmDelete ? h(Confirm, {
    title: '删除快捷技能', danger: true, t,
    onCancel: () => setConfirmDelete(false), onConfirm: () => onDelete(),
  }, `确定删除「${draft.title || draft.id}」吗？`) : null, confirmGenerate ? h(Confirm, {
    title: 'AI 生成将覆盖当前字段', t,
    onCancel: () => setConfirmGenerate(false),
    onConfirm: () => { setConfirmGenerate(false); void generateDraft() },
  }, '继续后，AI 会覆盖当前填写的名称、说明、分类和提示词。确定继续吗？') : null)
}

function SkillsEditor({ api, t, rules, onSaved, skillVars }) {
  const [busy, setBusy] = useState(false)
  const [editing, setEditing] = useState(null)
  const toast = useToast()
  const skills = Array.isArray(rules.skills) ? rules.skills : []
  const persist = async (nextSkills) => {
    setBusy(true)
    try {
      const next = JSON.parse(JSON.stringify(rules))
      next.skills = nextSkills
      const result = await api.call('rules/save', { rules: next })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      rules.skills = result.rules ? result.rules.skills : nextSkills
      toast(t('settings.rulesSaved'))
      await onSaved()
      return true
    } catch (error) { toast(String(error.message || error), 'error'); return false } finally { setBusy(false) }
  }
  const saveSkill = async (draft) => {
    if (!editing) return
    const next = skills.slice()
    if (editing.index >= 0) next[editing.index] = draft
    else next.push(draft)
    if (await persist(next)) setEditing(null)
  }
  const deleteSkill = async () => {
    if (!editing) return
    const next = skills.filter((_, index) => index !== editing.index)
    if (await persist(next)) setEditing(null)
  }
  return h('div', { className: 'hs-skills-settings' },
    h('div', { className: 'hs-row', style: { marginBottom: 10 } },
      h('span', { className: 'hs-small hs-muted' }, `共 ${skills.length} 个快捷技能`),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: () => setEditing({ index: -1, skill: newSkillTemplate() }) }, '新建快捷技能'),
    ),
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 12 } }, '快捷技能是 HireSynapse 自己的 AI 生成能力。点击一项查看名称、说明和配置；分类决定它在哪些详情页的快捷技能中显示。'),
    SKILL_CATEGORIES.map((category) => {
      const items = skills.map((skill, index) => ({ skill, index })).filter(({ skill }) => (skill.category || 'common') === category.id)
      return h('section', { key: category.id, className: 'hs-skill-group' },
        h('div', { className: 'hs-skill-group-head' },
          h('h4', null, category.label), h('span', { className: 'hs-skill-count' }, items.length), h('span', { className: 'hs-skill-group-hint' }, category.hint),
        ),
        items.length
          ? h('div', { className: 'hs-skill-rows' }, items.map(({ skill, index }) => h('button', {
              key: `${skill.id || index}`, type: 'button', className: 'hs-skill-row',
              onClick: () => setEditing({ index, skill: { ...skill } }),
            },
              h('span', { className: 'hs-skill-row-main' }, h('strong', null, skill.title || skill.id || '未命名快速技能'), h('span', { className: 'hs-skill-row-desc' }, skill.description || '—')),
              h(Icon, { name: 'chevronRight', size: 14 }),
            )))
          : h('div', { className: 'hs-skill-empty' }, '暂无'),
      )
    }),
    editing ? h(SkillEditModal, { api, t, skill: editing.skill, isNew: editing.index < 0, busy, skillVars, onSave: saveSkill, onDelete: deleteSkill, onClose: () => setEditing(null) }) : null,
  )
}

function ContentTemplatesEditor({ api, t, rules, onSaved }) {
  const [type, setType] = useState('talent')
  const [, force] = useState(0)
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const sections = rules.contentTemplates && Array.isArray(rules.contentTemplates[type]) ? rules.contentTemplates[type] : []
  const update = (index, patch) => {
    rules.contentTemplates[type][index] = { ...rules.contentTemplates[type][index], ...patch }
    force((value) => value + 1)
  }
  const add = () => {
    const slug = `custom_${Date.now()}`
    rules.contentTemplates[type] = [...sections, { slug, title: t('settings.newTemplateSection'), sort: (sections.length + 1) * 10, instruction: '', ...(type === 'job' ? { group: '职位详情' } : {}) }]
    force((value) => value + 1)
  }
  const remove = (index) => {
    rules.contentTemplates[type] = sections.filter((_, idx) => idx !== index)
    force((value) => value + 1)
  }
  const move = (index, delta) => {
    const target = index + delta
    if (target < 0 || target >= sections.length) return
    const next = sections.slice()
    const [item] = next.splice(index, 1)
    next.splice(target, 0, item)
    rules.contentTemplates[type] = next
    force((value) => value + 1)
  }
  const save = async () => {
    setBusy(true)
    try {
      const result = await api.call('rules/save', { rules: JSON.parse(JSON.stringify(rules)) })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      toast(t('settings.rulesSaved'))
      await onSaved()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  return h(
    'div',
    null,
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 10 } }, t('settings.contentTemplatesHint')),
    h('div', { className: 'hs-row hs-wrap', style: { gap: 4, marginBottom: 10 } },
      [['talent', t('nav.talent')], ['job', t('nav.job')], ['company', t('nav.client')]].map(([id, label]) =>
        h('button', { key: id, type: 'button', className: cls('hs-aside-tab', type === id && 'is-active'), onClick: () => setType(id) }, label),
      ),
    ),
    sections.map((section, index) =>
      h('div', { key: `${section.slug}-${index}`, className: 'hs-card', style: { padding: 10, marginBottom: 8 } },
        h('div', { className: 'hs-row', style: { gap: 6, marginBottom: 6 } },
          h('span', { className: 'hs-small hs-muted', style: { width: 22 } }, String(index + 1)),
          h(Input, { value: section.title || '', onChange: (value) => update(index, { title: value }), placeholder: t('settings.templateSectionTitle'), style: { flex: 1 } }),
          h(IconBtn, { name: 'chevronUp', size: 13, label: t('settings.moveUp'), onClick: () => move(index, -1) }),
          h(IconBtn, { name: 'chevronDown', size: 13, label: t('settings.moveDown'), onClick: () => move(index, 1) }),
          h(IconBtn, { name: 'trash', size: 13, label: t('common.delete'), onClick: () => remove(index) }),
        ),
        h('div', { className: 'hs-row', style: { gap: 6 } },
          type === 'job' ? h(Input, { value: section.group || '', onChange: (value) => update(index, { group: value }), placeholder: '目录分组（如 职位详情）', style: { width: 170 } }) : null,
          h(Input, { value: section.instruction || '', onChange: (value) => update(index, { instruction: value }), placeholder: t('settings.templateInstruction'), style: { flex: 1 } }),
        ),
      ),
    ),
    h('div', { className: 'hs-row', style: { marginTop: 12 } },
      h(Btn, { size: 'small', icon: 'plus', onClick: add }, t('settings.addTemplateSection')),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: busy }, t('detail.save')),
    ),
  )
}

function ReportsEditor({ api, t, rules, onSaved }) {
  const [, force] = useState(0)
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const reports = rules.reports || { nameTemplate: '', templates: [] }
  const templates = Array.isArray(reports.templates) ? reports.templates : []
  const nameTemplates = Array.isArray(reports.nameTemplates) ? reports.nameTemplates : []
  const update = (index, patch) => {
    reports.templates[index] = { ...reports.templates[index], ...patch }
    force((value) => value + 1)
  }
  const updateNameTemplate = (index, patch) => {
    reports.nameTemplates[index] = { ...reports.nameTemplates[index], ...patch }
    if (index === 0) reports.nameTemplate = reports.nameTemplates[index].template || ''
    force((value) => value + 1)
  }
  const save = async () => {
    setBusy(true)
    try {
      const result = await api.call('rules/save', { rules: JSON.parse(JSON.stringify(rules)) })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      toast(t('settings.rulesSaved'))
      await onSaved()
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h('div', null,
    h('div', { className: 'hs-field', style: { marginTop: 8 } }, h('label', null, '推荐报告命名模板（可配置多个，第一个为默认）')),
    nameTemplates.map((entry, index) => h('div', { key: entry.id || index, className: 'hs-row', style: { gap: 6, marginBottom: 6 } },
      h(Input, { value: entry.title || '', onChange: (value) => updateNameTemplate(index, { title: value }), placeholder: '模板名称', style: { width: 150 } }),
      h(Input, { value: entry.template || '', onChange: (value) => updateNameTemplate(index, { template: value }), placeholder: '{client}-{job}-{name}-{date}', style: { flex: 1 } }),
      h(IconBtn, { name: 'trash', size: 13, label: t('common.delete'), onClick: () => { if (reports.nameTemplates.length <= 1) return; reports.nameTemplates = reports.nameTemplates.filter((_, i) => i !== index); reports.nameTemplate = (reports.nameTemplates[0] || {}).template || ''; force((v) => v + 1) } }),
    )),
    h('div', { className: 'hs-row', style: { marginBottom: 6 } },
      h(Btn, { size: 'small', icon: 'plus', onClick: () => { reports.nameTemplates = [...nameTemplates, { id: `name_${Date.now()}`, title: '新命名模板', template: '{client}-{job}-{name}-{date}' }]; force((v) => v + 1) } }, '新增命名模板'),
    ),
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 8 } }, '可用变量：{client}、{job}、{name}、{talent}、{company}、{date}。日期示例：2026.12.21'),
    h('div', { className: 'hs-small hs-muted', style: { marginTop: 12, marginBottom: 6 } }, '推荐报告模版'),
    templates.map((template, index) => h('div', { key: template.id || index, className: 'hs-row', style: { gap: 6, marginBottom: 6 } },
      h(Input, { value: template.title || '', onChange: (value) => update(index, { title: value }), placeholder: '模版名称', style: { flex: 1 } }),
      h(Select, { value: template.kind || 'resume', onChange: (value) => update(index, { kind: value }), options: [{ value: 'resume', label: '复制原简历' }, { value: 'file', label: '自定义文件' }], className: 'is-small' }),
      template.kind === 'file' ? h(Input, { value: template.fileRel || '', onChange: (value) => update(index, { fileRel: value }), placeholder: '数据源内相对路径', style: { flex: 1 } }) : null,
      h(IconBtn, { name: 'trash', size: 13, label: t('common.delete'), onClick: () => { rules.reports.templates = templates.filter((_, i) => i !== index); force((v) => v + 1) } }),
    )),
    h('div', { className: 'hs-row', style: { marginTop: 8 } },
      h(Btn, { size: 'small', icon: 'plus', onClick: () => { rules.reports.templates = [...templates, { id: `report_${Date.now()}`, title: '新模版', kind: 'resume', fileRel: '' }]; force((v) => v + 1) } }, '新增模版'),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: busy }, t('detail.save')),
    ),
  )
}

function FieldsEditor({ api, t, rules, onSaved }) {
  const [type, setType] = useState('talent')
  const [, force] = useState(0)
  const [advanced, setAdvanced] = useState(false)
  const toast = useToast()
  const fields = rules.fields[type] || []
  const update = (index, patch) => { rules.fields[type][index] = { ...rules.fields[type][index], ...patch }; force((value) => value + 1) }
  const remove = (index) => { if (rules.fields[type][index].required) return; rules.fields[type] = rules.fields[type].filter((_, i) => i !== index); force((value) => value + 1) }
  const add = () => {
    const id = `custom_${Date.now().toString(36)}`
    rules.fields[type] = [...fields, { id, label: '新字段', type: 'text' }]
    force((value) => value + 1)
  }
  const move = (index, direction) => {
    let target = index + direction
    while (target >= 0 && target < fields.length && fields[target].internal) target += direction
    if (target < 0 || target >= fields.length) return
    const list = [...fields]
    ;[list[index], list[target]] = [list[target], list[index]]
    rules.fields[type] = list
    force((value) => value + 1)
  }
  const save = async () => {
    try {
      const result = await api.call('rules/save', { rules: JSON.parse(JSON.stringify(rules)) })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      toast(t('settings.rulesSaved'))
      onSaved()
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  return h('div', null,
    h('div', { className: 'hs-row', style: { marginBottom: 8 } },
      h(Select, { value: type, onChange: setType, options: ['talent', 'job', 'client', 'pipeline'].map((entry) => ({ value: entry, label: t(`nav.${entry}`) })), className: 'is-small' }),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: advanced ? 'primary' : 'default', onClick: () => setAdvanced((value) => !value) }, advanced ? '收起高级字段选项' : '高级字段选项'),
      h(Btn, { size: 'small', icon: 'plus', onClick: add }, t('settings.addField')),
      h(Btn, { size: 'small', variant: 'primary', onClick: save }, t('detail.save')),
    ),
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 8 } }, '可以直接修改显示名称、列表显示和顺序。字段 ID 和类型属于高级选项，通常不需要修改。'),
    fields.map((field, index) => field.internal ? null : h('div', { key: index, className: 'hs-field-editor' },
      h('div', { className: 'hs-row', style: { gap: 6 } },
        advanced ? h('input', { className: 'hs-input', style: { width: 120 }, value: field.id, disabled: true, title: '字段 ID 创建后不可修改', placeholder: 'id' }) : null,
        h('input', { className: 'hs-input', style: advanced ? { width: 130 } : { flex: 1, minWidth: 140 }, value: field.label, onChange: (event) => update(index, { label: event.target.value }), placeholder: t('settings.fieldLabel') }),
        advanced ? h(Select, { value: field.type, onChange: (value) => update(index, { type: value }), options: UI.fieldTypes.map((entry) => ({ value: entry, label: entry })), className: 'is-small', disabled: Boolean(field.derived) }) : null,
        advanced ? (field.type === 'ref' && !field.derived
          ? h(Select, { value: field.dict || '', onChange: (value) => update(index, { dict: value }), options: Object.keys(rules.dictionaries || {}).map((name) => ({ value: name, label: name })), className: 'is-small' })
          : field.type === 'entity'
            ? h(Select, { value: field.entity || '', onChange: (value) => update(index, { entity: value }), options: ['client', 'job', 'talent'].map((entry) => ({ value: entry, label: entry })), className: 'is-small' })
            : field.type === 'select'
              ? h('input', { className: 'hs-input', style: { flex: 1, minWidth: 120 }, value: (field.options || []).join('/'), onChange: (event) => update(index, { options: event.target.value.split('/').filter(Boolean) }), placeholder: '选项/用/斜杠' })
              : null) : null,
        field.derived
          ? h('span', { className: 'hs-small hs-muted' }, '自动计算')
          : field.required
            ? h('span', { className: 'hs-small hs-muted' }, '必须字段')
            : h('label', { className: 'hs-row hs-tiny hs-muted', style: { gap: 4 } }, h('input', { type: 'checkbox', checked: Boolean(field.list), onChange: (event) => update(index, { list: event.target.checked }) }), t('settings.fieldList')),
        h(IconBtn, { name: 'chevronLeft', label: t('common.moveUp'), size: 13, onClick: () => move(index, -1) }),
        h(IconBtn, { name: 'chevronRight', label: t('common.moveDown'), size: 13, onClick: () => move(index, 1) }),
        field.required ? null : h(IconBtn, { name: 'trash', label: t('settings.fieldRemove'), size: 13, onClick: () => remove(index) }),
      ),
    )),
  )
}

function IdentityEditor({ api, t, rules, onSaved }) {
  const [type, setType] = useState('talent')
  const [, force] = useState(0)
  const groups = rules.identity[type] || []
  const toast = useToast()
  const fields = rules.fields[type] || []
  const save = async () => {
    try {
      const result = await api.call('rules/save', { rules: JSON.parse(JSON.stringify(rules)) })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      toast(t('settings.rulesSaved'))
      onSaved()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  return h(
    'div',
    null,
    h(
      'div',
      { className: 'hs-row', style: { marginBottom: 8 } },
      h(Select, { value: type, onChange: setType, options: ['talent', 'job', 'client'].map((entry) => ({ value: entry, label: t(`nav.${entry}`) })), className: 'is-small' }),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', icon: 'plus', onClick: () => { rules.identity[type] = [...groups, []]; force((value) => value + 1) } }, t('settings.identityAdd')),
      h(Btn, { size: 'small', variant: 'primary', onClick: save }, t('detail.save')),
    ),
    h('p', { className: 'hs-small hs-muted' }, t('settings.identityHint')),
    groups.map((group, index) =>
      h(
        'div',
        { key: index, className: 'hs-field-editor hs-row', style: { flexWrap: 'wrap' } },
        h('span', { className: 'hs-tiny hs-muted' }, `#${index + 1}`),
        group.map((fieldId, fieldIndex) =>
          h(
            'span',
            { key: `${fieldId}-${fieldIndex}`, className: 'hs-row', style: { gap: 2 } },
            h(Chip, { tone: 'accent' }, (fields.find((field) => field.id === fieldId) || {}).label || fieldId),
            h(IconBtn, { name: 'close', size: 11, label: 'remove', onClick: () => { group.splice(fieldIndex, 1); force((value) => value + 1) } }),
          ),
        ),
        h('span', { className: 'hs-spacer' }),
        h(Select, {
          value: '',
          onChange: (fieldId) => {
            if (fieldId && !group.includes(fieldId)) {
              group.push(fieldId)
              force((value) => value + 1)
            }
          },
          options: fields.map((field) => ({ value: field.id, label: field.label })),
          placeholder: t('settings.addField'),
          className: 'is-small',
        }),
        h(IconBtn, { name: 'trash', label: t('settings.identityRemove'), onClick: () => { rules.identity[type].splice(index, 1); force((value) => value + 1) } }),
      ),
    ),
  )
}

function StagesEditor({ api, t, rules, onSaved }) {
  const [, force] = useState(0)
  const toast = useToast()
  const save = async () => {
    try {
      const result = await api.call('rules/save', { rules: JSON.parse(JSON.stringify(rules)) })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      toast(t('settings.rulesSaved'))
      onSaved()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  return h(
    'div',
    null,
    h(
      'div',
      { className: 'hs-row', style: { marginBottom: 8 } },
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', icon: 'plus', onClick: () => { rules.stages.push({ id: `stage_${Date.now().toString(36)}`, label: '新阶段', kind: 'active' }); force((value) => value + 1) } }, t('settings.addStage')),
      h(Btn, { size: 'small', variant: 'primary', onClick: save }, t('detail.save')),
    ),
    rules.stages.map((stage, index) =>
      h(
        'div',
        { key: index, className: 'hs-field-editor hs-row' },
        h('input', { className: 'hs-input', style: { width: 150 }, value: stage.id, disabled: true, title: '阶段 ID 创建后不可修改', onChange: () => {} }),
        h('input', { className: 'hs-input', style: { width: 150 }, value: stage.label, onChange: (event) => { stage.label = event.target.value; force((value) => value + 1) } }),
        h(Select, { value: stage.kind || 'active', onChange: (value) => { stage.kind = value; force((value2) => value2 + 1) }, options: [{ value: 'active', label: 'active' }, { value: 'won', label: 'won' }, { value: 'lost', label: 'lost' }], className: 'is-small' }),
        h('span', { className: 'hs-spacer' }),
        h(IconBtn, { name: 'trash', label: 'delete', onClick: () => { rules.stages.splice(index, 1); force((value) => value + 1) } }),
      ),
    ),
    h('div', { className: 'hs-settings-subhead' }, '阶段超期设置'),
    h('div', { className: 'hs-field' }, h('label', null, '默认超期天数'), h(Input, { type: 'number', value: rules.pipelines?.overdueDays ?? 3, onChange: (value) => { rules.pipelines = { ...(rules.pipelines || {}), overdueDays: Number(value) || 3 }; force((v) => v + 1) } })),
    h('div', { className: 'hs-field', style: { marginTop: 8 } },
      h('label', null, '各阶段停留阈值（天，留空使用默认值）'),
      h('div', { className: 'hs-pipeline-sla-grid' }, (rules.stages || []).filter((stage) => !stage.archive).map((stage) => h('label', { key: stage.id, className: 'hs-pipeline-sla-cell' },
        h('span', null, stage.label || stage.id),
        h('input', {
          type: 'number', min: 1, className: 'hs-input',
          value: rules.pipelines?.stageThresholds?.[stage.id] ?? '',
          placeholder: String(rules.pipelines?.overdueDays ?? 3),
          onChange: (event) => {
            const value = event.target.value
            rules.pipelines = { ...(rules.pipelines || {}) }
            rules.pipelines.stageThresholds = { ...(rules.pipelines.stageThresholds || {}) }
            if (value === '') delete rules.pipelines.stageThresholds[stage.id]
            else rules.pipelines.stageThresholds[stage.id] = Number(value) || 1
            force((v) => v + 1)
          },
        }),
      ))),
    ),
    h('div', { className: 'hs-field', style: { marginTop: 10 } }, h('label', null, t('settings.failReasons')), h(Input, { value: (rules.failReasons || []).join('、'), onChange: (next) => { rules.failReasons = next.split(/[、,，;；]/).map((item) => item.trim()).filter(Boolean) } })),
  )
}

function DictEditor({ api, t, rules }) {
  const [dicts, setDicts] = useState([])
  const [dict, setDict] = useState('cities')
  const [query, setQuery] = useState('')
  const [entries, setEntries] = useState([])
  const [draft, setDraft] = useState('')
  const [aliasDraft, setAliasDraft] = useState({ id: '', value: '' })
  const toast = useToast()
  const loadDicts = useCallback(async () => {
    try {
      setDicts(await api.call('dict/list'))
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }, [api])
  const loadEntries = useCallback(async () => {
    try {
      setEntries(await api.call('dict/entries', { dict, query, limit: 500 }))
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }, [api, dict, query])
  useEffect(() => {
    void loadDicts()
  }, [loadDicts])
  useEffect(() => {
    void loadEntries()
  }, [loadEntries])
  const act = async (endpoint, payload) => {
    try {
      await api.call(endpoint, payload)
      await Promise.all([loadDicts(), loadEntries()])
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  return h(
    'div',
    { className: 'hs-dict-grid' },
    h(
      'div',
      { className: 'hs-dict-list' },
      dicts.map((entry) =>
        h(
          'button',
          { key: entry.name, type: 'button', className: cls('hs-dict-item', dict === entry.name && 'is-active'), onClick: () => setDict(entry.name) },
          h('span', null, entry.label),
          h('span', { className: 'n' }, `${entry.count}${entry.proposed ? ` · ${entry.proposed}` : ''}`),
        ),
      ),
    ),
    h(
      'div',
      null,
      h(
        'div',
        { className: 'hs-row', style: { marginBottom: 8 } },
        h(Input, { value: query, onChange: setQuery, placeholder: t('settings.dictSearch') }),
        h('span', { className: 'hs-spacer' }),
        h(Input, { value: draft, onChange: setDraft, placeholder: t('settings.dictAddEntry') }),
        h(Btn, { size: 'small', icon: 'plus', onClick: () => { if (draft.trim()) { act('dict/upsert', { dict, canonical: draft.trim(), status: 'verified' }); setDraft('') } } }, t('common.add')),
      ),
      entries.length === 0
        ? h('div', { className: 'hs-empty-small' }, t('settings.dictEmpty'))
        : entries.map((entry) =>
            h(
              'div',
              { key: entry.id, className: 'hs-dict-entry' },
              h(
                'div',
                { className: 'hs-row' },
                h('strong', { className: 'hs-small' }, entry.canonical),
                h(Chip, { tone: entry.status === 'verified' ? 'good' : 'warn' }, entry.status === 'verified' ? t('settings.dictVerified') : t('settings.dictProposed')),
                h('span', { className: 'alias hs-small' }, t('settings.dictUsage', { n: entry.usage })),
                h('span', { className: 'hs-spacer' }),
                entry.status !== 'verified' ? h(Btn, { size: 'small', onClick: () => act('dict/upsert', { dict, id: entry.id, canonical: entry.canonical, status: 'verified' }) }, t('settings.dictVerify')) : null,
              ),
              h(
                'div',
                { className: 'hs-row hs-wrap', style: { marginTop: 4, gap: 4 } },
                (entry.aliases || []).map((alias) => h(Chip, { key: alias, onRemove: () => act('dict/alias/delete', { dict, alias }) }, alias)),
                h(
                  'span',
                  { className: 'hs-row', style: { gap: 4 } },
                  aliasDraft.id === entry.id
                    ? h('input', { className: 'hs-input is-small', style: { width: 140 }, value: aliasDraft.value, autoFocus: true, onChange: (event) => setAliasDraft({ id: entry.id, value: event.target.value }), onKeyDown: (event) => { if (event.key === 'Enter' && aliasDraft.value.trim()) { act('dict/alias', { dict, entryId: entry.id, alias: aliasDraft.value.trim() }); setAliasDraft({ id: '', value: '' }) } } })
                    : h('button', { type: 'button', className: 'hs-chip', style: { border: 0, cursor: 'pointer' }, onClick: () => setAliasDraft({ id: entry.id, value: '' }) }, `+ ${t('settings.dictAddAlias')}`),
                ),
              ),
            ),
          ),
    ),
  )
}

function PathsEditor({ api, t, rules, onSaved }) {
  const [, force] = useState(0)
  const toast = useToast()
  const hints = (rules.paths && Array.isArray(rules.paths.hints)) ? rules.paths.hints : []
  const bump = () => force((value) => value + 1)
  const save = async () => {
    try {
      const result = await api.call('rules/save', { rules: JSON.parse(JSON.stringify(rules)) })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      toast(t('settings.rulesSaved'))
      onSaved()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  return h(
    'div',
    null,
    h('p', { className: 'hs-small hs-muted' }, t('settings.pathsHint')),
    h(
      'div',
      { className: 'hs-row', style: { marginBottom: 8 } },
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', icon: 'plus', onClick: () => { rules.paths.hints = [...hints, { type: 'talent', match: '', where: 'any', flags: 'i' }]; bump() } }, t('settings.hintAdd')),
      h(Btn, { size: 'small', variant: 'primary', onClick: save }, t('detail.save')),
    ),
    hints.map((hint, index) =>
      h(
        'div',
        { key: index, className: 'hs-field-editor hs-row' },
        h(Select, { value: hint.type || 'talent', onChange: (value) => { hint.type = value; bump() }, options: ['talent', 'job', 'client', 'pipeline'].map((entry) => ({ value: entry, label: t(`nav.${entry}`) })), className: 'is-small' }),
        h('input', { className: 'hs-input', style: { flex: 1, minWidth: 140 }, value: hint.match || '', placeholder: '简历|resume|\\bcv\\b', onChange: (event) => { hint.match = event.target.value; bump() } }),
        h(Select, { value: hint.where || 'any', onChange: (value) => { hint.where = value; bump() }, options: [{ value: 'any', label: 'any' }, { value: 'name', label: 'name' }, { value: 'path', label: 'path' }], className: 'is-small' }),
        h(IconBtn, { name: 'trash', label: t('common.delete'), onClick: () => { rules.paths.hints.splice(index, 1); bump() } }),
      ),
    ),
  )
}

const SIDEBAR_COUNT_KEYS = ['talent', 'job', 'client', 'pipelines', 'files', 'queue']

function folderTemplatePreview(type, template, root) {
  const samples = {
    talent: { name: '张三', title: '张三', company: '字节跳动', client: '', domain: '推荐算法', tags: '推荐系统、排序', city: '北京', school: '清华大学', current_title: '算法工程师', shortId: '3f7a2c' },
    job: { name: '推荐算法工程师', title: '推荐算法工程师', company: '腾讯', client: '腾讯', domain: '推荐算法', tags: '推荐系统、排序', city: '深圳', school: '', current_title: '', shortId: '8c2d1e' },
    client: { name: '字节跳动', title: '字节跳动', company: '', client: '', domain: '', tags: '', city: '北京', school: '', current_title: '', shortId: '4a9b7d' },
  }
  const values = samples[type] || samples.talent
  let rendered = String(template || '')
  for (const [token, value] of Object.entries(values)) {
    rendered = rendered.replace(new RegExp(`\\{${token}\\}`, 'g'), value || '')
  }
  rendered = rendered.split('/').map((part) => part.replace(/^[\s\-_]+|[\s\-_]+$/g, '').replace(/[\s\-_]{2,}/g, '-')).filter(Boolean).join('/')
  return [root || '', rendered].filter(Boolean).join('/')
}

function ParseRulesPanel({ rules, onOpenSection }) {
  const groups = [
    { type: 'talent', label: '人才', templateKey: 'talent' },
    { type: 'job', label: '职位', templateKey: 'job' },
    { type: 'client', label: '公司', templateKey: 'company' },
  ]
  const fields = rules.fields || {}
  const templates = rules.contentTemplates || {}
  const countFields = (type) => (Array.isArray(fields[type]) ? fields[type] : []).filter((field) => field && !field.hidden && !field.internal).length
  const countTemplates = (type) => (Array.isArray(templates[type]) ? templates[type] : []).length
  const open = (section) => { if (typeof onOpenSection === 'function') onOpenSection(section) }
  return h('div', { className: 'hs-parse-rules' },
    h('div', { className: 'hs-settings-note' },
      h('strong', null, '解析规则由数据结构驱动'),
      h('div', null, '文件解析和资料导入会读取当前字段、档案内容模板、标签目录生成解析提示词；不需要另外复制一份规则。修改字段或模板后，下一次解析自动生效。'),
    ),
    h('div', { className: 'hs-settings-block' },
      h('h4', null, '规则来源'),
      groups.map((group) => h('div', { key: group.type, className: 'hs-parse-rule-row' },
        h('div', { className: 'hs-parse-rule-main' },
          h('strong', null, group.label),
          h('span', { className: 'hs-small hs-muted' }, `${countFields(group.type)} 个字段 · ${countTemplates(group.templateKey)} 个档案模板`),
        ),
        h('div', { className: 'hs-parse-rule-actions' },
          h(Btn, { size: 'small', onClick: () => open('fields') }, '字段'),
          h(Btn, { size: 'small', onClick: () => open('templates') }, '档案模板'),
        ),
      )),
    ),
    h('div', { className: 'hs-settings-block' },
      h('h4', null, '解析入口'),
      h('div', { className: 'hs-parse-rule-row' },
        h('div', { className: 'hs-parse-rule-main' },
          h('strong', null, '文件解析'),
          h('span', { className: 'hs-small hs-muted' }, '扫描文件后，把文档解析成结构化字段和详情档案。'),
        ),
      ),
      h('div', { className: 'hs-parse-rule-row' },
        h('div', { className: 'hs-parse-rule-main' },
          h('strong', null, '资料导入'),
          h('span', { className: 'hs-small hs-muted' }, '文本、网址、文件或图片导入时，根据同一套数据结构提取字段和档案。'),
        ),
      ),
      h('div', { className: 'hs-parse-rule-row' },
        h('div', { className: 'hs-parse-rule-main' },
          h('strong', null, '方向标签'),
          h('span', { className: 'hs-small hs-muted' }, '领域和标签是解析字段的一部分，会随同一份材料一起提取。'),
        ),
      ),
    ),
    h('div', { className: 'hs-settings-block' },
      h('div', { className: 'hs-row' },
        h('div', { className: 'hs-parse-rule-main' },
          h('strong', null, '解析提示词'),
          h('span', { className: 'hs-small hs-muted' }, '高级用户可以在「内置提示词」中查看或调整底层解析提示词。普通使用不需要修改。'),
        ),
        h(Btn, { size: 'small', onClick: () => open('prompts') }, '打开内置提示词'),
      ),
    ),
  )
}

function GlobalSkillsPanel({ api, t }) {
  const [state, setState] = useState({ loading: true, skills: [], error: '', pinned: [] })
  const load = useCallback(async () => {
    let sessionId = ''
    let pinned = []
    try { const history = JSON.parse(localStorage.getItem('hiresynapse.chatHistory.v1') || '[]'); sessionId = history[0] && history[0].sessionId ? history[0].sessionId : '' } catch {}
    try { const value = JSON.parse(localStorage.getItem('hiresynapse.agentQuickSkills.v1') || '[]'); pinned = Array.isArray(value) ? value : [] } catch {}
    if (!sessionId) {
      try { const sessions = JSON.parse(localStorage.getItem('hiresynapse.chatSessions.v2') || '{}'); sessionId = Object.values(sessions).find(Boolean) || '' } catch {}
    }
    if (!sessionId) {
      setState({ loading: false, skills: [], error: '', pinned })
      return
    }
    setState((previous) => ({ ...previous, loading: true }))
    try {
      const value = await api.call('ai/skills/list', { sessionId })
      setState({ loading: false, skills: Array.isArray(value && value.skills) ? value.skills : [], error: (value && value.error) || '', pinned })
    } catch (error) { setState({ loading: false, skills: [], error: String(error.message || error), pinned }) }
  }, [api])
  useEffect(() => { void load() }, [load])
  const sorted = [...state.skills].sort((left, right) => Number(state.pinned.includes(right.name)) - Number(state.pinned.includes(left.name)) || String(left.name).localeCompare(String(right.name)))
  return h('div', { className: 'hs-global-skills' },
    h('div', { className: 'hs-settings-note' },
      h('strong', null, '由 DeepSeek Harness 管理的全局 Skill'),
      h('div', null, 'HireSynapse 只读取并展示可用于 Agent 的全局 Skill，不直接安装或修改它们。在右上角 AI 助手里可以把它们设为快捷入口，也可以切到「创造模式」让 AI 新建全局 Skill。'),
    ),
    state.loading ? h('div', { className: 'hs-global-skills-empty' }, h(Spinner, null)) :
    state.error ? h('div', { className: 'hs-global-skills-empty' }, state.error) :
    state.skills.length === 0 ? h('div', { className: 'hs-global-skills-empty' }, '当前没有可读取的全局 Skill。打开一次右上角 AI 助手后，这里会显示当前会话可用的技能。') :
    h('div', { className: 'hs-global-skills-list' }, sorted.map((skill) => h('div', { key: skill.name, className: 'hs-global-skill-row' },
      h('div', { className: 'hs-global-skill-main' },
        h('strong', null, skill.name),
        h('span', { className: 'hs-small hs-muted' }, skill.description || skill.whenToUse || 'DSH 技能'),
      ),
      state.pinned.includes(skill.name) ? h('span', { className: 'hs-global-skill-pinned' }, '已在 Agent 中固定') : null,
    ))),
    h('div', { className: 'hs-row', style: { marginTop: 10 } }, h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', icon: 'refresh', onClick: () => void load() }, '刷新全局 Skill')),
  )
}

function SettingsPanel({ api, t, bootstrap, onChanged, pickDirectory, section, onOpenSection }) {
  const toast = useToast()
  const { rules, setRules, error: rulesError, reload: reloadRules } = useFullRules(api)
  const [settings, setSettings] = useState(bootstrap.settings || {})
  const [models, setModels] = useState({ providers: [], models: [] })
  const [busy, setBusy] = useState(false)
  const [confirmRebuild, setConfirmRebuild] = useState(false)
  const [, bumpRev] = useState(0)
  const bump = () => bumpRev((value) => value + 1)
  useEffect(() => {
    if (!rules) return
    let cancelled = false
    api
      .call('models/list', { provider: (settings.ai && settings.ai.provider) || '' })
      .then((value) => {
        if (!cancelled) setModels(value || { providers: [], models: [] })
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [api, rules, settings.ai && settings.ai.provider])
  const saveSettings = async (patch) => {
    setBusy(true)
    try {
      const next = await api.call('settings/save', { settings: patch })
      setSettings((previous) => {
        const merged = { ...previous }
        for (const key of Object.keys(patch || {})) merged[key] = next && next[key] !== undefined ? next[key] : patch[key]
        return merged
      })
      toast(t('settings.saved'))
      onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  const saveRules = async (next) => {
    try {
      const result = await api.call('rules/save', { rules: next })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      setRules(result.rules)
      toast(t('settings.rulesSaved'))
      onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const afterRulesSaved = async () => {
    await reloadRules()
    await onChanged()
  }
  const pickSource = async () => {
    let chosen = ''
    try {
      chosen = await pickDirectory()
    } catch (error) {
      toast(String(error.message || error), 'error')
      return
    }
    if (!chosen) return
    try {
      setBusy(true)
      await api.call('source/connect', { path: chosen })
      toast(t('settings.saved'))
      onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  const scanNow = async () => {
    try {
      await api.call('scan/now', {})
      toast(t('top.scanning'))
      onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const rebuild = async () => {
    try {
      const result = await api.call('documents/rebuild', {})
      setConfirmRebuild(false)
      toast(t('settings.rebuildDone', { n: result.count }))
      onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const disconnect = async () => {
    try {
      await api.call('source/disconnect', {})
      onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  if (!rules) {
    return h('div', { style: { padding: 24 } }, rulesError
      ? h('div', { className: 'hs-col', style: { gap: 10, alignItems: 'flex-start' } },
          h('div', { className: 'hs-error' }, `设置规则读取失败：${rulesError}`),
          h(Btn, { size: 'small', icon: 'refresh', onClick: () => void reloadRules() }, '重试'),
        )
      : h(Spinner, null))
  }
  const organize = rules.organize || {}
  const scanRules = rules.scan || {}
  const ai = settings.ai || {}
  const display = settings.display || {}
  const sidebarCounts = (settings.sidebar && settings.sidebar.counts) || {}
  const setAllCounts = (value) => {
    const counts = {}
    for (const key of SIDEBAR_COUNT_KEYS) counts[key] = value
    setSettings((prev) => ({ ...prev, sidebar: { ...(prev.sidebar || {}), counts } }))
  }
  return h(
    'div',
    null,
    section === 'source'
      ? h(
          SettingsSection,
          { title: t('settings.source') },
          h('div', { className: 'hs-card' },
            h('div', { className: 'hs-grid' },
              h('div', { className: 'hs-kv' }, h('span', { className: 'k' }, t('settings.sourcePath')), h('span', { className: 'v hs-ellipsis' }, bootstrap.source ? bootstrap.source.path : '—')),
              h('div', { className: 'hs-kv' }, h('span', { className: 'k' }, t('settings.pluginData')), h('span', { className: 'v hs-ellipsis' }, bootstrap.dataDir || '—')),
              h('div', { className: 'hs-kv' }, h('span', { className: 'k' }, t('settings.workspace')), h('span', { className: 'v hs-ellipsis' }, bootstrap.source ? bootstrap.source.stateDir : '—')),
              h('div', { className: 'hs-kv' }, h('span', { className: 'k' }, t('dashboard.documents')), h('span', { className: 'v' }, `${bootstrap.stats.documents} · ${t('dashboard.ready')} ${bootstrap.stats.ready}`)),
            ),
            h('div', { className: 'hs-row hs-wrap', style: { marginTop: 12 } },
              h(Btn, { size: 'small', icon: 'folder', onClick: pickSource, disabled: busy }, t('settings.sourceChange')),
              h(Btn, { size: 'small', icon: 'refresh', onClick: scanNow }, t('settings.rescan')),
              h(Btn, { size: 'small', onClick: () => setConfirmRebuild(true) }, t('settings.rebuild')),
              h('span', { className: 'hs-spacer' }),
              h(Btn, { size: 'small', variant: 'danger', onClick: disconnect }, t('settings.disconnect')),
            ),
          ),
        )
      : null,
    (section === 'scan' || section === 'manage')
      ? h(
          SettingsSection,
          { title: section === 'manage' ? '扫描与整理' : t('settings.scan') },
          h('div', { className: 'hs-card' },
            h('div', { className: 'hs-grid' },
              h('div', { className: 'hs-field' }, h('label', null, t('settings.scanMinutes')), h(Input, { type: 'number', value: settings.scan ? settings.scan.autoScanMinutes : 1, onChange: (value) => setSettings((prev) => ({ ...prev, scan: { ...(prev.scan || {}), autoScanMinutes: Number(value) || 0 } })) })),
              h('div', { className: 'hs-field' }, h('label', null, t('settings.maxPerRun')), h(Input, { type: 'number', value: settings.scan ? settings.scan.maxAnalysisPerRun : 20, onChange: (value) => setSettings((prev) => ({ ...prev, scan: { ...(prev.scan || {}), maxAnalysisPerRun: Number(value) || 1 } })) })),
            ),
            h('div', { className: 'hs-row', style: { marginTop: 12 } }, h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', variant: 'primary', onClick: () => saveSettings({ scan: settings.scan }), disabled: busy }, t('detail.save'))),
          ),
          h(
            'div',
            { className: 'hs-card', style: { marginTop: 12 } },
            h('h3', null, t('settings.scanRules')),
            h('div', { className: 'hs-field' }, h('label', null, t('settings.scanInclude')), h(DraftInput, { value: (scanRules.include || []).join(' '), onCommit: (value) => { rules.scan.include = value.split(/\s+/).map((entry) => entry.trim()).filter(Boolean); bump() } })),
            h('div', { className: 'hs-field' }, h('label', null, t('settings.scanExclude')), h(DraftArea, { value: (scanRules.exclude || []).join('\n'), rows: 5, onCommit: (value) => { rules.scan.exclude = value.split('\n').map((entry) => entry.trim()).filter(Boolean); bump() } })),
            h('div', { className: 'hs-row' }, h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', variant: 'primary', onClick: () => saveRules(JSON.parse(JSON.stringify(rules))) }, t('detail.save'))),
          ),
        )
      : null,
    (section === 'display' || section === 'interface')
      ? h(
          SettingsSection,
          { title: section === 'interface' ? '界面' : t('settings.display') },
          h(
            'div',
            { className: 'hs-card' },
            h(
              'div',
              { className: 'hs-row' },
              h('span', { className: 'hs-small' }, t('settings.showRecordTimes')),
              h('span', { className: 'hs-spacer' }),
              h(Switch, {
                checked: display.showRecordTimes !== false,
                label: t('settings.showRecordTimes'),
                onChange: (checked) => setSettings((prev) => ({ ...prev, display: { ...(prev.display || {}), showRecordTimes: checked } })),
              }),
            ),
            h('div', { className: 'hs-small hs-muted', style: { marginTop: 4 } }, t('settings.showRecordTimesHint')),
            h('div', { className: 'hs-small hs-muted', style: { marginTop: 12 } }, '详情页的其余操作统一收在右上角「更多」菜单中，导入入口位于右侧备注与快捷技能旁边。'),
            h(
              'div',
              { className: 'hs-row', style: { marginTop: 12 } },
              h('span', { className: 'hs-spacer' }),
              h(Btn, { size: 'small', variant: 'primary', onClick: () => saveSettings({ display: settings.display || {} }), disabled: busy }, t('detail.save')),
            ),
          ),
        )
      : null,
    (section === 'nav' || section === 'interface')
      ? h(
          SettingsSection,
          { title: t('settings.sidebar'), sub: t('settings.sidebarHint') },
          h(
            'div',
            { className: 'hs-card' },
            SIDEBAR_COUNT_KEYS.map((key) =>
              h(
                'div',
                { key, className: 'hs-row', style: { padding: '6px 0', borderBottom: '1px solid var(--dsw-alias-border-l1)' } },
                h('span', null, t(key === 'pipelines' ? 'nav.pipeline' : `nav.${key}`)),
                h('span', { className: 'hs-spacer' }),
                h(Switch, {
                  checked: sidebarCounts[key] !== false,
                  label: t('settings.showCount'),
                  onChange: (checked) =>
                    setSettings((prev) => ({
                      ...prev,
                      sidebar: {
                        ...(prev.sidebar || {}),
                        counts: { ...((prev.sidebar && prev.sidebar.counts) || {}), [key]: checked },
                      },
                    })),
                }),
              ),
            ),
            h(
              'div',
              { className: 'hs-row', style: { marginTop: 12 } },
              h(Btn, { size: 'small', onClick: () => setAllCounts(true) }, t('settings.showAll')),
              h(Btn, { size: 'small', onClick: () => setAllCounts(false) }, t('settings.hideAll')),
              h('span', { className: 'hs-spacer' }),
              h(Btn, { size: 'small', variant: 'primary', onClick: () => saveSettings({ sidebar: settings.sidebar || {} }), disabled: busy }, t('detail.save')),
            ),
          ),
        )
      : null,
    (section === 'organize' || section === 'manage')
      ? h(
          SettingsSection,
          { title: t('settings.organize'), sub: t('settings.templatesHint') },
          h('div', { className: 'hs-card' },
            h('div', { className: 'hs-row' }, h('span', { className: 'hs-small' }, t('settings.organizeEnabled')), h('span', { className: 'hs-spacer' }), h(Switch, { checked: organize.enabled !== false, label: t('settings.organizeEnabled'), onChange: (checked) => { rules.organize.enabled = checked; bump() } })),
            h('div', { className: 'hs-row', style: { marginTop: 8 } }, h('span', { className: 'hs-small' }, t('settings.watchRoot')), h('span', { className: 'hs-spacer' }), h(Switch, { checked: organize.watchSourceRoot !== false, label: t('settings.watchRoot'), onChange: (checked) => { rules.organize.watchSourceRoot = checked; bump() } })),
            h('div', { className: 'hs-grid', style: { marginTop: 10 } },
              h('div', { className: 'hs-field' }, h('label', null, t('settings.inbox')), h(Input, { value: organize.inbox || '', onChange: (value) => { rules.organize.inbox = value } })),
              h('div', { className: 'hs-field' }, h('label', null, t('settings.distribute')), h(Select, { value: organize.distribute || 'copy', onChange: (value) => { rules.organize.distribute = value; bump() }, options: [{ value: 'copy', label: t('settings.distribute.copy') }, { value: 'primary', label: t('settings.distribute.primary') }] })),
            ),
            h('div', { className: 'hs-grid', style: { marginTop: 8 } },
              ['talent', 'job', 'client'].map((type) => {
                const template = organize.templates && organize.templates[type] ? organize.templates[type] : ''
                const placeholder = t(`settings.templatePlaceholder${type[0].toUpperCase()}${type.slice(1)}`)
                return h('div', { key: type, className: 'hs-field' }, h('label', null, `${t(`nav.${type}`)} ${t('settings.roots')}`),
                  h(Input, { value: organize.roots && organize.roots[type] ? organize.roots[type] : '', onChange: (value) => { rules.organize.roots = { ...(rules.organize.roots || {}), [type]: value }; bump() } }),
                  h(Input, { value: template, onChange: (value) => { rules.organize.templates = { ...(rules.organize.templates || {}), [type]: value }; bump() }, placeholder }),
                  h('div', { className: 'hs-tiny hs-muted', style: { marginTop: 4 } }, `${t('settings.templatePreview')}：${folderTemplatePreview(type, template || placeholder, organize.roots && organize.roots[type])}`),
                )
              }),
            ),
            h('div', { className: 'hs-small hs-muted', style: { marginTop: 10 } }, t('settings.templatesHint')),
            h('div', { className: 'hs-small hs-muted', style: { marginTop: 4 } }, t('settings.templateExisting')),
            h('div', { className: 'hs-small hs-muted', style: { marginTop: 14 } }, t('settings.fileNames')),
            h('div', { className: 'hs-small hs-muted', style: { marginTop: 2, marginBottom: 6 } }, t('settings.fileNamesHint')),
            h('div', { className: 'hs-grid' },
              ['talent', 'job', 'client'].map((type) =>
                h('div', { key: `file-${type}`, className: 'hs-field' },
                  h('label', null, t(`settings.fileName${type[0].toUpperCase()}${type.slice(1)}`)),
                  h(Input, {
                    value: organize.fileNames && organize.fileNames[type] ? organize.fileNames[type] : '',
                    onChange: (value) => { rules.organize.fileNames = { ...(rules.organize.fileNames || {}), [type]: value }; bump() },
                    placeholder: type === 'talent' ? '{name}-{company}-{domain}-{tags}' : '{original}',
                  }),
                ),
              ),
            ),
            h('div', { className: 'hs-field', style: { marginTop: 8 } },
              h('label', null, t('settings.duplicateFolder')),
              h(Input, { value: organize.duplicateFolder || '重复文件', onChange: (value) => { rules.organize.duplicateFolder = value }, placeholder: '重复文件' }),
            ),
            h('div', { className: 'hs-small hs-muted', style: { marginTop: 2 } }, t('settings.duplicateFolderHint')),
            h('div', { className: 'hs-row', style: { marginTop: 12 } }, h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', variant: 'primary', onClick: () => saveRules(JSON.parse(JSON.stringify(rules))) }, t('detail.save'))),
          ),
        )
      : null,
    section === 'ai'
      ? h(
          SettingsSection,
          { title: t('settings.ai'), sub: t('settings.aiCurrent', { model: bootstrap.model ? `${bootstrap.model.provider}/${bootstrap.model.model}` : '—' }) },
          h('div', { className: 'hs-card' },
            h('div', { className: 'hs-row' }, h('span', { className: 'hs-small' }, t('settings.aiFollow')), h('span', { className: 'hs-spacer' }), h(Switch, { checked: !ai.provider, label: t('settings.aiFollow'), onChange: (checked) => setSettings((prev) => ({ ...prev, ai: checked ? { provider: '', model: '', reasoningEffort: '' } : { ...(prev.ai || {}), provider: models.providers[0] ? models.providers[0].id : '', model: '' } })) })),
            ai.provider
              ? h('div', { className: 'hs-grid', style: { marginTop: 10 } },
                  h('div', { className: 'hs-field' }, h('label', null, t('settings.aiProvider')), h(Select, { value: ai.provider, onChange: (value) => setSettings((prev) => ({ ...prev, ai: { ...(prev.ai || {}), provider: value, model: '' } })), options: models.providers.map((provider) => ({ value: provider.id, label: provider.name || provider.id })) })),
                  h('div', { className: 'hs-field' }, h('label', null, t('settings.aiModel')), h(Select, { value: ai.model || '', onChange: (value) => setSettings((prev) => ({ ...prev, ai: { ...(prev.ai || {}), model: value } })), options: models.models.map((model) => ({ value: model.id, label: model.name })), placeholder: t('common.select') })),
                )
              : null,
            h('div', { className: 'hs-row', style: { marginTop: 12 } }, h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', variant: 'primary', onClick: () => saveSettings({ ai: settings.ai }), disabled: busy }, t('detail.save'))),
          ),
        )
      : null,
    section === 'parseRules' ? h(SettingsSection, { title: '解析规则', sub: '解析规则由当前数据结构、字段说明、档案模板和标签目录共同决定。' }, h(ParseRulesPanel, { rules, onOpenSection })) : null,
    section === 'globalSkills' ? h(SettingsSection, { title: '全局 Skill', sub: '由 DeepSeek Harness 安装和管理，HireSynapse 只读取并展示当前可用的全局 Skill。' }, h(GlobalSkillsPanel, { api, t })) : null,
    section === 'skills' ? h(SettingsSection, { title: t('settings.skills'), sub: t('settings.skillsHint') }, h(SkillsEditor, { api, t, rules, onSaved: afterRulesSaved, skillVars: bootstrap.rules && bootstrap.rules.skillVars })) : null,
    section === 'prompts' ? h(SettingsSection, { title: '内置提示词', sub: '高级用户可调整系统处理实际使用的提示词；下方会显示每个提示词的用途和可用变量。' }, h('div', { className: 'hs-card' }, h(PromptEditor, { api, t, rules, promptMeta: bootstrap.rules && bootstrap.rules.prompts, onSaved: afterRulesSaved }))) : null,
    section === 'talentProfile' ? h(SettingsSection, { title: '人才档案排版', sub: '用于人才详情中重新排版简历；章节结构来自「档案内容模板 → 人才」。' }, h('div', { className: 'hs-card' }, h(PromptEditor, { api, t, rules, promptMeta: bootstrap.rules && bootstrap.rules.prompts, promptIds: ['profile_talent'], onSaved: afterRulesSaved }))) : null,
    section === 'fields' ? h(SettingsSection, { title: '字段与结构化数据', sub: '字段决定系统保存哪些核心信息；字段 ID 和类型可在高级字段选项中调整。' }, h(FieldsEditor, { api, t, rules, onSaved: afterRulesSaved })) : null,
    section === 'templates' ? h(SettingsSection, { title: '档案内容模板', sub: '配置人才、职位、公司的详情档案章节、目录分组和解析说明。' }, h(ContentTemplatesEditor, { api, t, rules, onSaved: afterRulesSaved })) : null,
    section === 'reports' ? h(SettingsSection, { title: '推荐报告' }, h(ReportsEditor, { api, t, rules, onSaved: afterRulesSaved })) : null,
    section === 'paths' ? h(SettingsSection, { title: t('settings.paths') }, h(PathsEditor, { api, t, rules, onSaved: afterRulesSaved })) : null,
    section === 'identity' ? h(SettingsSection, { title: t('settings.identity') }, h(IdentityEditor, { api, t, rules, onSaved: afterRulesSaved })) : null,
    section === 'stages' ? h(SettingsSection, { title: t('settings.stages') }, h(StagesEditor, { api, t, rules, onSaved: afterRulesSaved })) : null,
    section === 'dicts' ? h(SettingsSection, { title: t('settings.dicts') }, h(DictEditor, { api, t, rules })) : null,
    section === 'logs' ? h('div', { className: 'hs-settings-embedded-page' }, h(LogsPage, { api, t })) : null,
    section === 'recycle' ? h('div', { className: 'hs-settings-embedded-page' }, h(RecyclePage, { api, t, onChanged })) : null,
    section === 'about'
      ? h(
          SettingsSection,
          { title: t('settings.about') },
          h('div', { className: 'hs-card' },
            h('div', { className: 'hs-grid' },
              h('div', { className: 'hs-kv' }, h('span', { className: 'k' }, t('settings.version')), h('span', { className: 'v' }, bootstrap.version || '—')),
              h('div', { className: 'hs-kv' }, h('span', { className: 'k' }, t('settings.pluginData')), h('span', { className: 'v hs-ellipsis' }, bootstrap.dataDir || '—')),
              h('div', { className: 'hs-kv' }, h('span', { className: 'k' }, t('settings.workspace')), h('span', { className: 'v hs-ellipsis' }, bootstrap.source ? bootstrap.source.stateDir : '—')),
            ),
            h('p', { className: 'hs-small hs-muted', style: { marginTop: 10 } }, t('settings.privacy')),
          ),
        )
      : null,
    confirmRebuild
      ? h(Confirm, { title: t('settings.rebuild'), t, onCancel: () => setConfirmRebuild(false), onConfirm: rebuild, children: t('settings.rebuildConfirm') })
      : null,
  )
}

const SETTINGS_GROUPS = [
  { title: '工作台', items: ['source', 'manage', 'interface'] },
  { title: 'AI', items: ['ai', 'parseRules'] },
  { title: '生成与输出', items: ['skills', 'talentProfile', 'globalSkills', 'reports'] },
  { title: '数据结构', items: ['fields', 'templates', 'stages'] },
  { title: '字典', items: ['dicts'] },
  { title: '高级设置', items: ['prompts', 'identity', 'paths'] },
  { title: '系统', items: ['logs', 'recycle', 'about'] },
]

const SETTINGS_SECTION_LABELS = {
  source: '数据源',
  manage: '扫描与整理',
  interface: '界面',
  ai: 'AI 模型',
  parseRules: '解析规则',
  fields: '字段与结构化数据',
  templates: '档案内容模板',
  skills: '快捷技能',
  talentProfile: '人才档案排版',
  globalSkills: '全局 Skill',
  reports: '推荐报告',
  stages: '招聘流程',
  dicts: '字典与选项',
  prompts: '内置提示词',
  identity: '重复识别规则',
  paths: '路径解析规则',
  logs: '运行日志',
  recycle: '回收站',
  about: '关于与维护',
}

function normalizeSettingsSection(id) {
  if (id === 'scan' || id === 'organize') return 'manage'
  if (id === 'display' || id === 'nav') return 'interface'
  return id
}

function SettingsDialog({ api, t, bootstrap, onChanged, pickDirectory, initialSection, onClose }) {
  const [section, setSection] = useState(() => normalizeSettingsSection(initialSection || 'source'))
  const [query, setQuery] = useState('')
  const label = (id) => SETTINGS_SECTION_LABELS[id] || t(`settings.${id}`)
  const needle = query.trim().toLowerCase()
  const visibleGroups = SETTINGS_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter((id) => !needle || `${group.title} ${label(id)}`.toLowerCase().includes(needle)),
  })).filter((group) => group.items.length)
  return h(
    Modal,
    { title: t('settings.title'), onClose, className: 'hs-settings-modal', bodyClassName: 'hs-settings-body' },
    h(
      'aside',
      { className: 'hs-settings-side' },
      h('div', { className: 'hs-settings-search' },
        h(Icon, { name: 'search', size: 14 }),
        h('input', {
          className: 'hs-settings-search-input', type: 'search', value: query,
          placeholder: '搜索设置', 'aria-label': '搜索设置',
          onChange: (event) => setQuery(event.target.value),
        }),
      ),
      visibleGroups.length === 0
        ? h('div', { className: 'hs-settings-empty' }, '没有找到相关设置')
        : visibleGroups.map((group) =>
            h(
              'div',
              { key: group.title, className: 'hs-settings-group' },
              h('div', { className: 'hs-settings-group-title' }, group.title),
              group.items.map((id) =>
                h(
                  'button',
                  {
                    key: id,
                    type: 'button',
                    className: cls('hs-settings-item', section === id && 'is-active'),
                    onClick: () => setSection(id),
                  },
                  label(id),
                ),
              ),
            ),
          ),
      h('div', { className: 'hs-settings-side-foot' }, bootstrap.source ? `当前数据源 · ${bootstrap.source.name || bootstrap.source.path}` : '未连接数据源'),
    ),
    h('div', { className: 'hs-settings-content' }, h(SettingsPanel, { api, t, bootstrap, onChanged, pickDirectory, section, onOpenSection: setSection })),
  )
}

function tagSlug(label, prefix) {
  const slug = String(label || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return `${prefix}${slug ? `-${slug}` : ''}-${Date.now().toString(36)}`
}

function TagDomainModal({ t, domain, onSave, onDelete, canDelete = true, onClose }) {
  const [label, setLabel] = useState(domain ? domain.label : '')
  const [color, setColor] = useState(domain && domain.color ? domain.color : '#1D9BF0')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const save = async () => {
    if (!label.trim()) return
    setBusy(true)
    setError('')
    try {
      await onSave({
        id: domain ? domain.id : tagSlug(label, 'domain'),
        label: label.trim(),
        color,
        order: domain ? domain.order : 999,
        children: domain && Array.isArray(domain.children) ? domain.children : [],
      })
      onClose()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: domain ? t('tags.editDomain') : t('tags.addDomain'),
      onClose,
      footer: [
        domain && onDelete ? h(Btn, { key: 'd', variant: 'danger', onClick: onDelete, disabled: busy || !canDelete, title: canDelete ? '' : '至少保留一个标签领域' }, '删除领域') : null,
        h(Btn, { key: 'c', onClick: onClose }, t('common.cancel')),
        h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy || !label.trim() }, t('detail.save')),
      ].filter(Boolean),
    },
    h('div', { className: 'hs-field' }, h('label', null, t('tags.label')), h(Input, { value: label, onChange: setLabel, autoFocus: true })),
    h(
      'div',
      { className: 'hs-field' },
      h('label', null, t('tags.color')),
      h('input', { type: 'color', value: color, onChange: (event) => setColor(event.target.value), style: { width: 56, height: 32, border: '0', background: 'transparent' } }),
    ),
    error ? h('div', { className: 'hs-error' }, error) : null,
  )
}

function TagNodeModal({ t, domain, node, onSave, onDelete, onClose }) {
  const [label, setLabel] = useState(node ? node.label : '')
  const [summary, setSummary] = useState(node ? node.summary || '' : '')
  const [definition, setDefinition] = useState(node ? node.definition || '' : '')
  const [aliases, setAliases] = useState(node && Array.isArray(node.aliases) ? node.aliases.join('、') : '')
  const [archived, setArchived] = useState(Boolean(node && node.archived))
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const save = async () => {
    if (!label.trim() || !summary.trim()) return
    setBusy(true)
    setError('')
    try {
      await onSave({
        id: node ? node.id : `${domain.id}.${tagSlug(label, 'node')}`,
        label: label.trim(),
        summary: summary.trim(),
        definition: definition.trim(),
        aliases: aliases.split(/[、,，;；]/).map((entry) => entry.trim()).filter(Boolean),
        order: node ? node.order : 999,
        archived,
      })
      onClose()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: node ? t('tags.editNode') : t('tags.addNode'),
      onClose,
      width: 760,
      footer: [
        node && onDelete ? h(Btn, { key: 'd', variant: 'danger', onClick: onDelete, disabled: busy }, '删除标签') : null,
        h(Btn, { key: 'c', onClick: onClose }, t('common.cancel')),
        h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy || !label.trim() || !summary.trim() }, t('detail.save')),
      ].filter(Boolean),
    },
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 10 } }, `${domain.label} · ${node ? node.id : t('tags.addNode')}`),
    h('div', { className: 'hs-field' }, h('label', null, t('tags.label')), h(Input, { value: label, onChange: setLabel, autoFocus: true })),
    h('div', { className: 'hs-field' }, h('label', null, t('tags.summary')), h(Input, { value: summary, onChange: setSummary, placeholder: '一句话说明这个方向做什么' })),
    h('div', { className: 'hs-field' }, h('label', null, t('tags.aliases')), h(Input, { value: aliases, onChange: setAliases, placeholder: '训练框架、分布式训练' })),
    h('div', { className: 'hs-field' }, h('label', null, t('tags.definition')), h(TextArea, { value: definition, rows: 14, onChange: setDefinition, placeholder: '## 定义\n…\n\n## 纳入标准\n- …' })),
    h('div', { className: 'hs-row' }, h('span', { className: 'hs-small hs-muted' }, t('tags.archive')), h('span', { className: 'hs-spacer' }), h(Switch, { checked: archived, label: t('tags.archive'), onChange: setArchived })),
    error ? h('div', { className: 'hs-error', style: { marginTop: 8 } }, error) : null,
  )
}

function TagImportModal({ t, onSave, onClose }) {
  const [text, setText] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const save = async () => {
    setBusy(true)
    setError('')
    try {
      const parsed = JSON.parse(text)
      const taxonomy = parsed && Array.isArray(parsed.domains) ? parsed : parsed && parsed.taxonomy
      if (!taxonomy || !Array.isArray(taxonomy.domains)) throw new Error('JSON 里没有 domains 数组')
      await onSave(taxonomy)
      onClose()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: t('tags.import'),
      onClose,
      width: 760,
      footer: [
        h(Btn, { key: 'c', onClick: onClose }, t('common.cancel')),
        h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy || !text.trim() }, t('tags.importApply')),
      ],
    },
    h('p', { className: 'hs-small hs-muted' }, t('tags.importHint')),
    h(TextArea, { value: text, rows: 16, onChange: setText, placeholder: '{"version":1,"domains":[…]}' }),
    error ? h('div', { className: 'hs-error', style: { marginTop: 8 } }, error) : null,
  )
}

const TAG_TABLE_COLUMNS = {
  talent: ['name', 'current_company', 'current_title', 'city', 'domain', 'tags', 'highest_degree', 'top_school', 'email'],
  job: ['title', 'client', 'domain', 'tags', 'base_location', 'status', 'urgency'],
}
const TAG_TABLE_WIDTHS = {
  name: 170, title: 260, current_company: 150, current_title: 180, city: 96, domain: 140,
  tags: 220, highest_degree: 96, top_school: 170, email: 200, client: 160,
  base_location: 130, status: 90, urgency: 80,
}

function TagRecordTable({ type, rows, total, loading, error, rules, t, onOpen }) {
  const fields = ((rules && rules.fields && rules.fields[type]) || [])
  const columns = (TAG_TABLE_COLUMNS[type] || []).map((id) => fields.find((field) => field.id === id)).filter(Boolean)
  const widthOf = (field) => TAG_TABLE_WIDTHS[field.id] || 140
  const totalWidth = columns.reduce((sum, field) => sum + widthOf(field), 0)
  const count = Number.isFinite(Number(total)) ? Number(total) : rows.length
  return h('div', { className: 'hs-tag-related' },
    error ? h('div', { className: 'hs-error' }, error) : null,
    loading && rows.length === 0
      ? h('div', { className: 'hs-empty-small' }, h(Spinner, null))
      : rows.length === 0
        ? h('div', { className: 'hs-tag-related-empty' },
            h('strong', null, t(type === 'talent' ? 'tags.relatedTalentEmpty' : 'tags.relatedJobEmpty')),
            h('span', { className: 'hs-small hs-muted' }, t('tags.relatedEmpty')),
          )
        : h(React.Fragment, null,
            h('div', { className: 'hs-table-wrap hs-tag-related-wrap' },
              h('table', { className: 'hs-table', style: { minWidth: totalWidth } },
                h('colgroup', null, columns.map((field) => h('col', { key: field.id, style: { width: widthOf(field) } }))),
                h('thead', null, h('tr', null, columns.map((field) => h('th', { key: field.id, title: field.label }, field.label)))),
                h('tbody', null, rows.map((row) => h('tr', {
                  key: row.id,
                  tabIndex: 0,
                  onClick: () => { if (onOpen) onOpen({ name: 'detail', type, id: row.id }) },
                  onKeyDown: (event) => {
                    if (event.key === 'Enter' && onOpen) onOpen({ name: 'detail', type, id: row.id })
                  },
                }, columns.map((field, index) => h('td', {
                  key: field.id,
                  className: index === 0 ? 'hs-cell-title' : undefined,
                  title: field.label,
                },
                index === 0
                  ? h('span', { className: 'hs-ellipsis', style: { fontWeight: 600 }, title: row.title }, row.title)
                  : h(EntityCell, { field, value: row.data ? row.data[field.id] : undefined, t, taxonomy: rules.taxonomy, primaryDomain: row.data ? row.data.domain : '' }) || h('span', { className: 'hs-cell-empty' }, '—'),
                )))),
              ),
            ),
            ),
            h('div', { className: 'hs-list-foot' },
              h('span', { className: 'hs-list-count' }, t('list.foot', { total: count, shown: rows.length })),
            ),
          ),
  )
}

function TagDetailPage({ api, t, rules, route, onBack, onOpen, onChanged }) {
  const tagId = (route && route.tagId) || ''
  const taxonomy = (rules && rules.taxonomy) || { domains: [] }
  const found = taxNodeMap(taxonomy).get(tagId)
  const node = found ? found.node : null
  const domain = found ? found.domain : null
  const [tab, setTab] = useState('talent')
  const [state, setState] = useState({ loading: true, error: '', talents: [], jobs: [], talentTotal: 0, jobTotal: 0 })
  const [editOpen, setEditOpen] = useState(false)
  const [deleteConfirm, setDeleteConfirm] = useState(false)
  const toast = useToast()
  const load = useCallback(async () => {
    setState((previous) => ({ ...previous, loading: true, error: '' }))
    try {
      const filter = [{ field: 'tags', op: 'contains', value: tagId }]
      const [talents, jobs] = await Promise.all([
        api.call('entities/list', { type: 'talent', filters: filter, limit: 200, sort: { field: 'updated_at', dir: 'desc' } }),
        api.call('entities/list', { type: 'job', filters: filter, limit: 200, sort: { field: 'updated_at', dir: 'desc' } }),
      ])
      setState({ loading: false, error: '', talents: talents.items || [], jobs: jobs.items || [], talentTotal: talents.total || 0, jobTotal: jobs.total || 0 })
    } catch (error) {
      setState((previous) => ({ ...previous, loading: false, error: String(error.message || error) }))
    }
  }, [api, tagId])
  useEffect(() => { void load() }, [load])
  if (!node || !domain) {
    return h('div', { className: 'hs-page' },
      h('div', { className: 'hs-error' }, '标签不存在或已被删除'),
      h(Btn, { onClick: onBack }, '返回标签'),
    )
  }
  const saveNode = async (nextNode) => {
    const next = JSON.parse(JSON.stringify(rules))
    const target = (next.taxonomy.domains || []).find((entry) => entry.id === domain.id)
    if (!target) throw new Error('领域不存在')
    target.children = Array.isArray(target.children) ? target.children : []
    const index = target.children.findIndex((entry) => entry.id === nextNode.id)
    if (index >= 0) target.children[index] = nextNode
    else target.children.push(nextNode)
    const result = await api.call('rules/save', { rules: next })
    if (!result.ok) throw new Error((result.errors || []).join('\n'))
    if (onChanged) await onChanged()
  }
  const removeNode = async () => {
    try {
      await api.call('tags/delete', { kind: 'node', id: node.id })
      setDeleteConfirm(false)
      toast('已删除')
      if (onChanged) await onChanged()
      onBack()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const usedCount = state.talentTotal + state.jobTotal
  const tabs = [
    { value: 'talent', label: `${t('tags.relatedTalent')} ${state.talentTotal}` },
    { value: 'job', label: `${t('tags.relatedJob')} ${state.jobTotal}` },
    { value: 'about', label: t('tags.about') },
  ]
  const about = h('div', { className: 'hs-tag-about' },
    h('div', { className: 'hs-card' },
      h('div', { className: 'hs-tag-about-head' },
        h('span', { className: 'hs-tag-detail-dot', style: { background: domain.color || 'var(--hs-accent)' } }),
        h('div', { style: { minWidth: 0 } },
          h('div', { className: 'hs-small hs-muted' }, t('tags.ownerDomain')),
          h('strong', null, domain.label),
        ),
        h('span', { className: 'hs-spacer' }),
        h(Chip, { tone: 'accent' }, t('tags.direction')),
      ),
      h('p', { className: 'hs-tag-about-summary' }, node.summary || '—'),
    ),
    h('div', { className: 'hs-card', style: { marginTop: 12 } },
      node.definition
        ? h('div', { className: 'hs-prose' }, renderMarkdown(node.definition))
        : h('div', { className: 'hs-small hs-muted' }, '暂无详细定义'),
    ),
  )
  return h('div', { className: 'hs-page hs-tag-detail' },
    h('div', { className: 'hs-page-head' },
      h('div', { style: { minWidth: 0, flex: 1 } },
        h('div', { className: 'hs-crumb' },
          h('button', { type: 'button', className: 'hs-crumb-back', onClick: onBack },
            h(Icon, { name: 'arrowLeft', size: 13 }),
            h('span', null, t('nav.tags')),
          ),
          h('span', { className: 'hs-spacer' }),
          h(Btn, { size: 'small', icon: 'edit', onClick: () => setEditOpen(true) }, t('tags.relatedEdit')),
          h(IconBtn, { name: 'close', label: '关闭', onClick: onBack }),
        ),
        h('div', { className: 'hs-tag-detail-title' },
          h('span', { className: 'hs-tag-detail-dot', style: { background: domain.color || 'var(--hs-accent)' } }),
          h('h2', { className: 'hs-crumb-current' }, node.label),
        ),
        h('div', { className: 'hs-sub', style: { marginTop: 4 } }, `${domain.label} · ${node.summary || '—'}`),
      ),
    ),
    h(Tabs, { items: tabs, value: tab, onChange: setTab }),
    tab === 'talent'
      ? h(TagRecordTable, { type: 'talent', rows: state.talents, total: state.talentTotal, loading: state.loading, error: state.error, rules, t, onOpen })
      : tab === 'job'
        ? h(TagRecordTable, { type: 'job', rows: state.jobs, total: state.jobTotal, loading: state.loading, error: state.error, rules, t, onOpen })
        : about,
    editOpen ? h(TagNodeModal, {
      t, domain, node, onSave: saveNode,
      onDelete: () => { setEditOpen(false); setDeleteConfirm(true) },
      onClose: () => setEditOpen(false),
    }) : null,
    deleteConfirm ? h(Confirm, {
      title: '删除标签', danger: true, t,
      onCancel: () => setDeleteConfirm(false),
      onConfirm: removeNode,
    }, `确定删除「${node.label}」吗？${usedCount ? `该标签正被 ${usedCount} 条人才/职位记录使用，删除后会同时从这些记录中移除。` : '删除后不会出现在标签系统中。'}此操作无法撤销。`) : null,
  )
}

function TagBoard({ groups, t, countFor, needle, usedOnly, onUse }) {
  return h('div', { className: 'hs-tag-board' },
    groups.length
      ? groups.map((group) => h('section', { key: group.domain.id, className: 'hs-tag-domain' },
          h('div', { className: 'hs-tag-domain-head' },
            h('span', { className: 'hs-tag-domain-dot', style: { background: group.domain.color || 'var(--hs-accent)' } }),
            h('span', { className: 'hs-tag-domain-title' }, group.domain.label),
            h('span', { className: 'hs-tag-domain-count' }, group.nodes.length),
          ),
          group.nodes.length
            ? group.nodes.map((node) => h('button', {
                key: node.id, type: 'button', className: 'hs-tag-node',
                onClick: () => onUse(group.domain, node),
              },
              h('div', { className: 'hs-tag-node-name' }, node.label),
              node.summary ? h('div', { className: 'hs-tag-node-summary' }, node.summary) : null,
              h('div', { className: 'hs-tag-node-counts' }, t('tags.usage', { talent: countFor('talent', node.id), job: countFor('job', node.id) })),
            ))
            : h('div', { className: 'hs-tag-empty' }, needle || usedOnly ? t('tags.emptyFiltered') : '这个领域还没有方向'),
        ))
      : h('div', { className: 'hs-tag-empty' }, needle || usedOnly ? t('tags.emptyFiltered') : t('tags.noDomains')),
  )
}

function TagsPage({ api, t, bootstrap, onChanged, onOpen }) {
  const { rules, error: rulesError, reload } = useFullRules(api)
  const toast = useToast()
  const [stats, setStats] = useState({ talent: {}, job: {} })
  const [domainModal, setDomainModal] = useState(null)
  const [nodeModal, setNodeModal] = useState(null)
  const [deleteConfirm, setDeleteConfirm] = useState(null)
  const [importOpen, setImportOpen] = useState(false)
  const [backfilling, setBackfilling] = useState(false)
  const [query, setQuery] = useState('')
  const [usedOnly, setUsedOnly] = useState(false)
  const [sort, setSort] = useState('order')
  const [layout, setLayout] = useState(() => {
    try { return localStorage.getItem('hiresynapse.tagLayout') === 'board' ? 'board' : 'list' } catch { return 'list' }
  })
  useEffect(() => {
    try { localStorage.setItem('hiresynapse.tagLayout', layout) } catch {}
  }, [layout])
  const loadStats = useCallback(async () => {
    try {
      setStats(await api.call('tags/stats', {}))
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }, [api])
  useEffect(() => {
    void loadStats()
  }, [loadStats])
  const saveTaxonomy = async (taxonomy) => {
    const next = JSON.parse(JSON.stringify(rules))
    next.taxonomy = taxonomy
    const result = await api.call('rules/save', { rules: next })
    if (!result.ok) throw new Error((result.errors || []).join('\n'))
    await reload()
    onChanged()
    await loadStats()
  }
  const saveDomain = async (domain) => {
    const next = JSON.parse(JSON.stringify(rules.taxonomy))
    const index = next.domains.findIndex((entry) => entry.id === domain.id)
    if (index >= 0) next.domains[index] = domain
    else next.domains.push(domain)
    await saveTaxonomy(next)
  }
  const saveNode = async (domain, node) => {
    const next = JSON.parse(JSON.stringify(rules.taxonomy))
    const target = next.domains.find((entry) => entry.id === domain.id)
    if (!target) throw new Error('领域不存在')
    target.children = Array.isArray(target.children) ? target.children : []
    const index = target.children.findIndex((entry) => entry.id === node.id)
    if (index >= 0) target.children[index] = node
    else target.children.push(node)
    await saveTaxonomy(next)
  }
  const deleteTaxonomyItem = async (kind, id) => {
    try {
      await api.call('tags/delete', { kind, id })
      await reload()
      onChanged()
      await loadStats()
      toast('已删除')
      return true
    } catch (error) {
      toast(String(error.message || error), 'error')
      return false
    }
  }
  const confirmDelete = async () => {
    if (!deleteConfirm) return
    const target = deleteConfirm
    const ok = await deleteTaxonomyItem(target.kind, target.item.id)
    if (ok) setDeleteConfirm(null)
  }

  const backfill = async () => {
    setBackfilling(true)
    try {
      let result = { processed: 0, tagged: 0, remaining: null }
      let previous = Number.POSITIVE_INFINITY
      for (let round = 0; round < 10; round += 1) {
        result = await api.call('tags/backfill', { limit: 5 })
        if (!result.processed) break
        if (result.remaining === 0) break
        if (Number.isFinite(previous) && result.remaining >= previous) break
        previous = result.remaining
      }
      toast(t('tags.backfillDone', result))
      await loadStats()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBackfilling(false)
    }
  }
  if (!rules) return h('div', { className: 'hs-page is-wide' }, rulesError ? h('div', { className: 'hs-error' }, rulesError) : h(Spinner, null))
  const taxonomy = rules.taxonomy || { domains: [] }
  const domains = (taxonomy.domains || []).filter((domain) => !domain.archived)
  const countFor = (type, id) => (stats[type] && stats[type][id]) || 0
  const usageFor = (domain) =>
    (Array.isArray(domain.children) ? domain.children : []).reduce(
      (sum, node) => ({ talent: sum.talent + countFor('talent', node.id), job: sum.job + countFor('job', node.id) }),
      { talent: 0, job: 0 },
    )
  const needle = query.trim().toLowerCase()
  const nodesFor = (domain) =>
    (Array.isArray(domain.children) ? domain.children : [])
      .filter((node) => !node.archived)
      .filter((node) => !usedOnly || countFor('talent', node.id) + countFor('job', node.id) > 0)
      .filter((node) => !needle || [node.label, node.summary, ...(Array.isArray(node.aliases) ? node.aliases : [])].join(' ').toLowerCase().includes(needle))
      .sort((left, right) => {
        if (sort === 'usage') {
          const leftUse = countFor('talent', left.id) + countFor('job', left.id)
          const rightUse = countFor('talent', right.id) + countFor('job', right.id)
          return rightUse - leftUse
        }
        return Number(left.order || 0) - Number(right.order || 0)
      })
  const groups = domains.map((domain) => ({ domain, nodes: nodesFor(domain) }))
  const visibleGroups = groups.filter((group) => group.nodes.length > 0 || (!needle && !usedOnly))
  const renderRow = (domain, node) =>
    h(
      'div',
      {
        key: node.id,
        className: 'hs-tag-row',
        role: 'button',
        tabIndex: 0,
        onClick: () => { if (onOpen) onOpen({ name: 'tagDetail', tagId: node.id }) },
        onKeyDown: (event) => {
          if (event.key === 'Enter' && onOpen) onOpen({ name: 'tagDetail', tagId: node.id })
        },
      },
      h('span', { className: 'hs-tag-row-name', title: node.label }, node.label),
      h('span', { className: 'hs-tag-row-summary', title: node.summary || '' }, node.summary || '—'),
      h('span', { className: 'hs-tag-row-num' }, countFor('talent', node.id)),
      h('span', { className: 'hs-tag-row-num' }, countFor('job', node.id)),
      h('span', { className: 'hs-tag-row-op' },
        h('button', { type: 'button', className: 'hs-icon-btn', title: t('tags.relatedEdit'), 'aria-label': t('tags.relatedEdit'), onClick: (event) => { event.stopPropagation(); setNodeModal({ domain, node }) } }, h(Icon, { name: 'edit', size: 13 })),
        h('button', { type: 'button', className: 'hs-icon-btn', title: '删除标签', 'aria-label': '删除标签', onClick: (event) => { event.stopPropagation(); setDeleteConfirm({ kind: 'node', item: node, domain }) } }, h(Icon, { name: 'trash', size: 13 })),
        h(Icon, { name: 'chevronRight', size: 14 }),
      ),
    )
  const tagBoard = h(TagBoard, {
    groups: visibleGroups,
    t,
    countFor,
    needle,
    usedOnly,
    onUse: (domain, node) => { if (onOpen) onOpen({ name: 'tagDetail', tagId: node.id }) },
  })
  return h(
    'div',
    { className: 'hs-page is-wide' },
    h(
      'div',
      { className: 'hs-page-head' },
      h('div', null,
        h('h2', null, t('nav.tags')),
        h('div', { className: 'hs-sub' }, t('tags.hint')),
      ),
    ),
    h(
      'div',
      { className: 'hs-toolbar' },
      h(SearchBox, { value: query, onChange: setQuery, t }),
      h(Btn, { size: 'small', icon: 'filter', variant: usedOnly ? 'primary' : 'default', onClick: () => setUsedOnly((value) => !value) }, t('tags.usedOnly')),
      h(Select, { value: sort, onChange: setSort, options: [{ value: 'order', label: t('tags.sortOrder') }, { value: 'usage', label: t('tags.sortUsage') }], className: 'is-small' }),
      h('div', { className: 'hs-tag-view-toggle' },
        h(Btn, { size: 'small', variant: layout === 'list' ? 'primary' : 'default', onClick: () => setLayout('list') }, t('tags.listView')),
        h(Btn, { size: 'small', variant: layout === 'board' ? 'primary' : 'default', onClick: () => setLayout('board') }, t('tags.boardView')),
      ),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: () => setDomainModal({ domain: null }) }, t('tags.addDomain')),
      h(Btn, { size: 'small', icon: 'refresh', onClick: backfill, disabled: backfilling }, backfilling ? t('detail.generating') : t('tags.backfill')),
      h(Btn, { size: 'small', icon: 'copy', onClick: () => { void copyText(JSON.stringify(taxonomy, null, 2)); toast(t('detail.copied')) } }, t('tags.export')),
      h(Btn, { size: 'small', icon: 'upload', onClick: () => setImportOpen(true) }, t('tags.import')),
    ),
    h(
      'div',
      { className: 'hs-tag-main' },
      layout === 'board' ? tagBoard : h(
        'div',
        { className: 'hs-tag-table' },
        h(
          'div',
          { className: 'hs-tag-table-head' },
          h('span', null, t('tags.direction')),
          h('span', null, t('tags.summary')),
          h('span', { style: { textAlign: 'right' } }, t('tags.talentCol')),
          h('span', { style: { textAlign: 'right' } }, t('tags.jobCol')),
          h('span', null, ''),
        ),
        visibleGroups.length > 0
          ? visibleGroups.map((group) => [
              h(
                'div',
                { key: `${group.domain.id}-head`, className: 'hs-tag-group-head' },
                h('span', { className: 'hs-tag-side-dot', style: { background: group.domain.color || 'var(--hs-accent)' } }),
                h('span', { className: 'hs-tag-group-title' }, group.domain.label),
                h('span', { className: 'hs-tag-group-meta' }, t('tags.usage', usageFor(group.domain))),
                h('span', { className: 'hs-spacer' }),
                h(IconBtn, { name: 'edit', size: 13, label: t('tags.editDomain'), onClick: () => setDomainModal({ domain: group.domain }) }),
                h(IconBtn, { name: 'plus', size: 13, label: t('tags.addNode'), onClick: () => setNodeModal({ domain: group.domain, node: null }) }),
              ),
              ...(group.nodes.length
                ? group.nodes.map((node) => renderRow(group.domain, node))
                : [h('div', { key: 'empty', className: 'hs-tag-empty' }, needle || usedOnly ? t('tags.emptyFiltered') : '这个领域还没有方向')]),
            ])
          : h('div', { className: 'hs-tag-empty' }, needle || usedOnly ? t('tags.emptyFiltered') : t('tags.noDomains')),
      ),
    ),
    domainModal ? h(TagDomainModal, {
      t, domain: domainModal.domain, onSave: saveDomain,
      canDelete: domains.length > 1,
      onDelete: domainModal.domain ? () => { setDeleteConfirm({ kind: 'domain', item: domainModal.domain }); setDomainModal(null) } : null,
      onClose: () => setDomainModal(null),
    }) : null,
    nodeModal ? h(TagNodeModal, {
      t, domain: nodeModal.domain, node: nodeModal.node, onSave: (node) => saveNode(nodeModal.domain, node),
      onDelete: nodeModal.node ? () => { setDeleteConfirm({ kind: 'node', item: nodeModal.node, domain: nodeModal.domain }); setNodeModal(null) } : null,
      onClose: () => setNodeModal(null),
    }) : null,
    deleteConfirm ? (() => {
      const usage = deleteConfirm.kind === 'domain' ? usageFor(deleteConfirm.item) : { talent: countFor('talent', deleteConfirm.item.id), job: countFor('job', deleteConfirm.item.id) }
      const used = (usage.talent || 0) + (usage.job || 0)
      const label = deleteConfirm.item.label || deleteConfirm.item.id
      return h(Confirm, {
        title: deleteConfirm.kind === 'domain' ? '删除标签领域' : '删除标签', danger: true, t,
        onCancel: () => setDeleteConfirm(null), onConfirm: confirmDelete,
      }, `确定删除「${label}」吗？${used ? `该标签正被 ${used} 条人才/职位记录使用，删除后会同时从这些记录的标签中移除。` : '删除后不会出现在标签系统中。'}此操作无法撤销。`)
    })() : null,
    importOpen ? h(TagImportModal, { t, onSave: saveTaxonomy, onClose: () => setImportOpen(false) }) : null,
  )
}

function logClock(iso) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return String(iso || '')
  const now = new Date()
  const sameDay = date.getFullYear() === now.getFullYear() && date.getMonth() === now.getMonth() && date.getDate() === now.getDate()
  const time = `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}:${String(date.getSeconds()).padStart(2, '0')}`
  if (sameDay) return time
  return `${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')} ${time}`
}

function logDay(iso, t) {
  const date = new Date(iso)
  if (Number.isNaN(date.getTime())) return ''
  const now = new Date()
  const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime()
  const day = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()
  if (day === start) return t('logs.today')
  if (day === start - 86400000) return t('logs.yesterday')
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
}

function logDetailText(detail) {
  if (!detail) return ''
  const parts = []
  if (detail.path) parts.push(String(detail.path))
  if (detail.error) parts.push(String(detail.error))
  if (detail.entities !== undefined) parts.push(`实体 ${detail.entities}`)
  if (detail.pipelines !== undefined) parts.push(`流程 ${detail.pipelines}`)
  if (detail.domain) parts.push(`领域 ${detail.domain}`)
  if (Array.isArray(detail.tags) && detail.tags.length) parts.push(`标签 ${detail.tags.join('、')}`)
  if (detail.reason) parts.push(`原因 ${detail.reason}`)
  if (Array.isArray(detail.errors) && detail.errors.length) parts.push(`错误 ${detail.errors.length}`)
  if (!parts.length) {
    try {
      const text = JSON.stringify(detail)
      return text === '{}' ? '' : text.slice(0, 240)
    } catch {
      return ''
    }
  }
  return parts.join(' · ').slice(0, 260)
}

function LogsPage({ api, t }) {
  const [items, setItems] = useState([])
  const [scan, setScan] = useState(null)
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [paused, setPaused] = useState(false)
  const [level, setLevel] = useState('')
  const [kind, setKind] = useState('')
  const [query, setQuery] = useState('')
  const [hasMore, setHasMore] = useState(false)
  const [loadingMore, setLoadingMore] = useState(false)
  const busy = useRef(false)
  const firstLoad = useRef(true)
  const toast = useToast()
  const refresh = useCallback(
    async ({ silent = false } = {}) => {
      if (busy.current) return
      busy.current = true
      try {
        const [activity, status] = await Promise.all([api.call('activity/list', { limit: 120 }), api.call('scan/status', {})])
        setItems((prev) => {
          const merged = new Map([...prev, ...(activity.items || [])].map((item) => [item.id, item]))
          return [...merged.values()].sort((left, right) => right.id - left.id).slice(0, 600)
        })
        if (firstLoad.current) {
          setHasMore(Boolean(activity.hasMore))
          firstLoad.current = false
        }
        setScan(status.scan || null)
        setStats(status.stats || null)
      } catch (error) {
        if (!silent) toast(String(error.message || error), 'error')
      } finally {
        busy.current = false
        setLoading(false)
      }
    },
    [api, toast],
  )
  useEffect(() => {
    void refresh()
  }, [refresh])
  useEffect(() => {
    if (paused) return undefined
    const timer = setInterval(() => {
      void refresh({ silent: true })
    }, 2000)
    return () => clearInterval(timer)
  }, [paused, refresh])
  const loadMore = async () => {
    const oldest = items[items.length - 1]
    if (!oldest) return
    setLoadingMore(true)
    try {
      const page = await api.call('activity/list', { limit: 120, beforeId: oldest.id })
      setItems((prev) => {
        const merged = new Map([...prev, ...(page.items || [])].map((item) => [item.id, item]))
        return [...merged.values()].sort((left, right) => right.id - left.id).slice(0, 600)
      })
      setHasMore(Boolean(page.hasMore))
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setLoadingMore(false)
    }
  }
  const needle = query.trim().toLowerCase()
  const filtered = items.filter((item) => {
    if (level && item.level !== level) return false
    if (kind && item.kind !== kind) return false
    if (!needle) return true
    return `${item.message || ''} ${JSON.stringify(item.detail || {})}`.toLowerCase().includes(needle)
  })
  const rows = []
  let lastDay = ''
  for (const item of filtered) {
    const day = logDay(item.at, t)
    if (day && day !== lastDay) {
      rows.push(h('div', { key: `day-${day}-${item.id}`, className: 'hs-log-day' }, day))
      lastDay = day
    }
    const detail = logDetailText(item.detail)
    rows.push(
      h(
        'div',
        { key: item.id, className: cls('hs-log-item', item.level === 'warn' && 'is-warn', item.level === 'error' && 'is-error') },
        h('span', { className: 'hs-log-time' }, logClock(item.at)),
        h('span', { className: cls('hs-log-dot', item.level === 'warn' && 'is-warn', item.level === 'error' && 'is-error') }),
        h(
          'div',
          { className: 'hs-log-body' },
          h(
            'div',
            { className: 'hs-log-line' },
            h('span', { className: 'hs-log-kind' }, t(`logs.kind.${item.kind}`) || item.kind),
            item.level !== 'info' ? h('span', { className: 'hs-log-kind' }, t(`logs.${item.level}`) || item.level) : null,
            h('span', { className: 'hs-log-message' }, item.message || ''),
          ),
          detail ? h('div', { className: 'hs-log-detail', title: detail }, detail) : null,
        ),
      ),
    )
  }
  const current = (scan && scan.progress && scan.progress.current) || ''
  const scanning = Boolean(scan && scan.scanning)
  const processing = Boolean(scan && (scan.processing || current || scan.state === 'processing'))
  const progress = (scan && scan.progress) || {}
  const total = Number(progress.total || 0)
  const done = Number(progress.done || 0)
  const percent = total > 0 ? Math.max(4, Math.min(100, Math.round((done / total) * 100))) : scanning ? 30 : 0
  const lastScan = scan && scan.lastScanAt ? timeAgo(scan.lastScanAt, t) : '—'
  const statusTitle = scanning ? t('logs.scanning') : processing ? (current ? `${t('logs.processing')}：${current}` : t('logs.processing')) : t('logs.idle')
  return h(
    'div',
    { className: 'hs-page is-wide' },
    h(
      'div',
      { className: 'hs-toolbar' },
      h(SearchBox, { value: query, onChange: setQuery, placeholder: t('logs.search'), t }),
      h(Select, {
        value: level,
        onChange: setLevel,
        options: [{ value: '', label: t('logs.allLevels') }, { value: 'info', label: t('logs.info') }, { value: 'warn', label: t('logs.warn') }, { value: 'error', label: t('logs.error') }],
        className: 'is-small',
      }),
      h(Select, {
        value: kind,
        onChange: setKind,
        options: [
          { value: '', label: t('logs.allKinds') },
          { value: 'scan', label: t('logs.kind.scan') },
          { value: 'parse', label: t('logs.kind.parse') },
          { value: 'analyze', label: t('logs.kind.analyze') },
          { value: 'organize', label: t('logs.kind.organize') },
          { value: 'ai', label: t('logs.kind.ai') },
          { value: 'queue', label: t('logs.kind.queue') },
          { value: 'system', label: t('logs.kind.system') },
        ],
        className: 'is-small',
      }),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', icon: paused ? 'play' : 'pause', onClick: () => setPaused((value) => !value), variant: paused ? 'primary' : 'default' }, paused ? t('logs.resume') : t('logs.pause')),
      h(IconBtn, { name: 'refresh', label: t('logs.refresh'), onClick: () => void refresh() }),
    ),
    h(
      'div',
      { className: 'hs-log-status' },
      h(
        'div',
        { className: 'hs-log-status-head' },
        h('span', { className: cls('hs-log-status-dot', (scanning || processing) && 'is-live') }),
        h('span', { className: 'hs-log-status-title' }, statusTitle),
        h('span', { className: 'hs-spacer' }),
        paused ? h(Chip, { tone: 'warn' }, t('logs.paused')) : null,
        processing || scanning ? h('span', { className: 'hs-tiny hs-muted' }, t('logs.progress', { done, total })) : null,
      ),
      h(
        'div',
        { className: 'hs-log-status-sub' },
        `${t('logs.lastScan')} ${lastScan}`,
        scan && scan.autoScanMinutes ? ` · ${t('logs.autoScan')} ${scan.autoScanMinutes} 分钟` : '',
        stats && stats.queueOpen ? ` · ${t('logs.queueOpen', { n: stats.queueOpen })}` : '',
      ),
      total > 0 || scanning ? h('div', { className: 'hs-log-progress' }, h('div', { className: 'hs-log-progress-bar', style: { width: `${percent}%` } })) : null,
    ),
    h(
      'div',
      { className: 'hs-log-list' },
      loading && items.length === 0
        ? h('div', { className: 'hs-log-empty' }, h(Spinner, null))
        : rows.length > 0
          ? rows
          : h('div', { className: 'hs-log-empty' }, t('logs.empty')),
    ),
    hasMore
      ? h('div', { className: 'hs-log-more' }, h(Btn, { size: 'small', onClick: loadMore, disabled: loadingMore }, loadingMore ? t('detail.generating') : t('logs.loadMore')))
      : null,
  )
}
