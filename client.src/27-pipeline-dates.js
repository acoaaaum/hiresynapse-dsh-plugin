/* Pipeline progress timestamps, reminders and the global reminder bell. */
const PIPELINE_EVENT_LABELS = { stage: '阶段变化', state: '状态变化', note: '备注', contact: '沟通', recommend: '推荐', feedback: '反馈', interview: '面试', offer: 'Offer', onboarding: '入职', archive: '归档', unarchive: '恢复归档', report: '报告', other: '进展' }

function notifyRemindersChanged() {
  if (typeof window !== 'undefined') window.dispatchEvent(new CustomEvent('hiresynapse:reminders-changed'))
}

function PipelineProgressDialog({ api, pipeline, mode = 'event', targetStage = '', targetLabel = '', currentLabel = '', reminder = null, presetKind = '', autoStage = '', onClose, onSaved }) {
  const isReminder = mode === 'reminder'
  const isStage = mode === 'stage'
  const isInterviewPlan = mode === 'interviewPlan'
  const kindOptions = [['contact', '沟通'], ['recommend', '推荐'], ['feedback', '反馈'], ['interview', '面试'], ['offer', 'Offer'], ['onboarding', '入职'], ['other', '其他']]
  const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1); tomorrow.setHours(10, 0, 0, 0)
  const [kind, setKind] = useState(isInterviewPlan ? 'interview' : isStage ? 'stage' : isReminder ? 'follow_up' : (presetKind || (reminder && reminder.kind === 'interview' ? 'interview' : 'contact')))
  const [round, setRound] = useState('一面')
  const [interviewer, setInterviewer] = useState('')
  const [advanceStage, setAdvanceStage] = useState(true)
  const [title, setTitle] = useState(isReminder ? (reminder && reminder.title) || '跟进这个流程' : isInterviewPlan ? '' : isStage ? `推进到${targetLabel || '新阶段'}` : '')
  const [note, setNote] = useState(isReminder ? (reminder && reminder.note) || '' : '')
  const [occurredAt, setOccurredAt] = useState(toLocalDateTimeInput())
  const [withReminder, setWithReminder] = useState(false)
  const [reminderTitle, setReminderTitle] = useState('')
  const [dueAt, setDueAt] = useState(toLocalDateTimeInput(tomorrow))
  const [leadMinutes, setLeadMinutes] = useState(() => reminder && reminder.remind_at ? Math.max(0, Math.round((new Date(reminder.due_at).getTime() - new Date(reminder.remind_at).getTime()) / 60000)) : 5)
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const setTimePreset = (offsetMs) => setOccurredAt(toLocalDateTimeInput(new Date(Date.now() + offsetMs)))
  const leadSelect = h(Select, { value: String(leadMinutes), onChange: (value) => setLeadMinutes(Number(value)), options: [{ value: '0', label: '到期时提醒' }, { value: '5', label: '提前 5 分钟' }, { value: '15', label: '提前 15 分钟' }, { value: '30', label: '提前 30 分钟' }, { value: '60', label: '提前 1 小时' }, { value: '1440', label: '提前 1 天' }] })

  const submit = async () => {
    if (!isReminder && !String(title || '').trim() && !String(note || '').trim()) { toast('请填写进展内容', 'error'); return }
    if (isReminder && !dueAt) { toast('请选择提醒时间', 'error'); return }
    setBusy(true)
    try {
      if (isReminder) {
        await api.call('pipelines/reminder/save', { id: reminder && reminder.id, pipelineId: pipeline.id, kind, title: title || '跟进这个流程', note, dueAt: new Date(dueAt).toISOString(), remindAt: null, leadMinutes })
      } else if (isInterviewPlan) {
        const noteText = [note, interviewer ? `面试官：${interviewer}` : ''].filter(Boolean).join('\n')
        await api.call('pipelines/reminder/save', { pipelineId: pipeline.id, kind: 'interview', title: title || `${round}安排`, note: noteText, dueAt: new Date(dueAt).toISOString(), remindAt: null, leadMinutes })
        if (advanceStage && !['interview', 'offer', 'onboarding'].includes(pipeline.stage)) await api.call('pipelines/move', { id: pipeline.id, stage: 'interview', note: `安排${round}，${round}时间：${dueAt.replace('T', ' ')}`, title: `安排${round}`, occurredAt: new Date().toISOString() })
      } else {
        const at = new Date(occurredAt).toISOString()
        if (isStage) await api.call('pipelines/move', { id: pipeline.id, stage: targetStage, note, title, occurredAt: at })
        else {
          await api.call('pipelines/event/save', { pipelineId: pipeline.id, kind, title, note, occurredAt: at })
          if (autoStage && pipeline.stage !== autoStage) await api.call('pipelines/move', { id: pipeline.id, stage: autoStage, note, title, occurredAt: at })
        }
        if (withReminder) {
          if (!dueAt) throw new Error('请选择提醒时间')
          await api.call('pipelines/reminder/save', { pipelineId: pipeline.id, kind: kind === 'interview' ? 'interview' : 'follow_up', title: reminderTitle || title || '跟进这个流程', note, dueAt: new Date(dueAt).toISOString(), remindAt: null, leadMinutes })
        }
      }
      notifyRemindersChanged()
      await onSaved()
      onClose()
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }

  const clearReminder = async () => {
    if (!reminder) return
    setBusy(true)
    try { await api.call('pipelines/reminder/status', { id: reminder.id, status: 'dismissed' }); notifyRemindersChanged(); await onSaved(); onClose() } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h(Modal, { title: isReminder ? (reminder ? '编辑提醒' : '添加提醒') : isInterviewPlan ? '安排面试' : isStage ? '推进阶段' : kind === 'recommend' ? '推荐进展' : '记录进展', onClose: busy ? () => {} : onClose, width: 620, footer: [isReminder && reminder ? h(Btn, { key: 'clear', variant: 'danger', onClick: clearReminder, disabled: busy }, '清除提醒') : null, h(Btn, { key: 'c', onClick: onClose, disabled: busy }, '取消'), h(Btn, { key: 's', variant: 'primary', onClick: submit, disabled: busy }, busy ? '保存中…' : isReminder ? '保存提醒' : isInterviewPlan ? '保存面试安排' : isStage ? '确认推进' : '记录进展')] },
    h('div', { className: 'hs-col hs-progress-dialog', style: { gap: 9 } },
      isStage ? h('div', { className: 'hs-progress-stage-hint' }, h(Icon, { name: 'flow', size: 15 }), h('span', null, `当前阶段：${currentLabel || pipeline.stage} → ${targetLabel}`)) : null,
      isReminder || isInterviewPlan ? null : h('div', { className: 'hs-field' },
        h('label', null, '发生时间'),
        h(Input, { type: 'datetime-local', value: occurredAt, onChange: setOccurredAt }),
        h('div', { className: 'hs-row hs-wrap', style: { gap: 4, marginTop: 5 } },
          h('button', { type: 'button', className: 'hs-progress-quick', onClick: () => setTimePreset(0) }, '现在'),
          h('button', { type: 'button', className: 'hs-progress-quick', onClick: () => setTimePreset(-3600000) }, '1 小时前'),
          h('button', { type: 'button', className: 'hs-progress-quick', onClick: () => setTimePreset(-86400000) }, '昨天'),
        ),
      ),
      isInterviewPlan ? h('div', { className: 'hs-row', style: { gap: 8 } },
        h('div', { className: 'hs-field', style: { width: 150 } }, h('label', null, '面试轮次'), h(Select, { value: round, onChange: setRound, options: ['一面', '二面', '三面', '交叉面', 'HR面'].map((value) => ({ value, label: value })) })),
        h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '面试时间 *'), h(Input, { type: 'datetime-local', value: dueAt, onChange: setDueAt })),
        h('div', { className: 'hs-field', style: { width: 150 } }, h('label', null, '面试官'), h(Input, { value: interviewer, onChange: setInterviewer, placeholder: '可选' })),
      ) : isStage ? null : h('div', { className: 'hs-row', style: { gap: 8 } },
        isReminder ? h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '提醒类型'), h(Select, { value: kind, onChange: setKind, options: [{ value: 'follow_up', label: '跟进沟通' }, { value: 'interview', label: '面试' }, { value: 'offer', label: 'Offer' }, { value: 'onboarding', label: '入职' }, { value: 'other', label: '其他' }] })) : h('div', { className: 'hs-field', style: { width: 160 } }, h('label', null, '进展类型'), h(Select, { value: kind, onChange: setKind, options: kindOptions.map(([value, label]) => ({ value, label })) })),
        h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, isReminder ? '提醒标题' : isInterviewPlan ? '面试安排标题' : '标题（可选）'), h(Input, { value: title, onChange: setTitle, placeholder: isReminder ? '跟进这个流程' : isInterviewPlan ? `${round}安排` : kind === 'feedback' ? '例如：收到客户反馈' : '给这次进展一个标题' })),
      ),
      h('div', { className: 'hs-field' }, h('label', null, '备注'), h(TextArea, { value: note, onChange: setNote, rows: 3, placeholder: '补充具体沟通内容、判断或后续事项…' })),
      isReminder ? h('div', { className: 'hs-field' }, h('label', null, '提醒时间'), h(Input, { type: 'datetime-local', value: dueAt, onChange: setDueAt }), h('div', { className: 'hs-row hs-wrap', style: { gap: 4, marginTop: 5 } }, h('button', { type: 'button', className: 'hs-progress-quick', onClick: () => setDueAt(toLocalDateTimeInput(new Date(Date.now() + 86400000))) }, '明天同一时间'), h('button', { type: 'button', className: 'hs-progress-quick', onClick: () => { const d = new Date(); d.setDate(d.getDate() + 3); d.setHours(10, 0, 0, 0); setDueAt(toLocalDateTimeInput(d)) } }, '3 天后 10:00'))) : null,
      isReminder || isInterviewPlan ? h('div', { className: 'hs-field' }, h('label', null, '提前提醒'), leadSelect) : null,
      isInterviewPlan ? h('label', { className: 'hs-row', style: { gap: 6 } }, h('input', { type: 'checkbox', checked: advanceStage, onChange: (event) => setAdvanceStage(event.target.checked) }), h('span', { className: 'hs-small' }, '同时进入「面试推进中」阶段')) : null,
      !isReminder && !isInterviewPlan ? h('div', { className: 'hs-progress-reminder' },
        h('label', { className: 'hs-row', style: { gap: 6, cursor: 'pointer' } }, h('input', { type: 'checkbox', checked: withReminder, onChange: (event) => setWithReminder(event.target.checked) }), h('span', { className: 'hs-small', style: { fontWeight: 650 } }, '同时设置下次提醒')),
        withReminder ? h('div', { className: 'hs-col', style: { gap: 7, marginTop: 7 } }, h('div', { className: 'hs-row', style: { gap: 8 } }, h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '提醒标题'), h(Input, { value: reminderTitle, onChange: setReminderTitle, placeholder: title || '跟进这个流程' })), h('div', { className: 'hs-field', style: { width: 220 } }, h('label', null, '提醒时间'), h(Input, { type: 'datetime-local', value: dueAt, onChange: setDueAt }))), h('div', { className: 'hs-field', style: { width: 160 } }, h('label', null, '提前提醒'), leadSelect)) : null,
      ) : null,
      autoStage && !isStage ? h('div', { className: 'hs-small hs-muted' }, `保存后会同时进入「${({ recommended: '已推荐', offer: 'Offer', onboarding: '待入职/保证期' })[autoStage] || autoStage}」阶段`) : null,
    ))
}

function RemindersBell({ api, t, onOpen }) {
  const [list, setList] = useState([])
  const [queueItems, setQueueItems] = useState([])
  const [anchor, setAnchor] = useState(null)
  const [busy, setBusy] = useState(false)
  const load = useCallback(async () => {
    const [reminders, queue] = await Promise.all([
      api.call('reminders/list', { status: 'pending', limit: 100 }).catch(() => []),
      api.call('queue/list', { status: 'open' }).catch(() => []),
    ])
    setList(Array.isArray(reminders) ? reminders : [])
    setQueueItems(Array.isArray(queue) ? queue : [])
  }, [api])
  useEffect(() => {
    void load()
    const timer = setInterval(load, 30000)
    const listener = () => { void load() }
    window.addEventListener('hiresynapse:reminders-changed', listener)
    window.addEventListener('hiresynapse:queue-changed', listener)
    return () => {
      clearInterval(timer)
      window.removeEventListener('hiresynapse:reminders-changed', listener)
      window.removeEventListener('hiresynapse:queue-changed', listener)
    }
  }, [load])
  const now = Date.now()
  const notifyAt = (item) => new Date(item.remind_at || item.due_at).getTime()
  const ordered = [...list].sort((a, b) => notifyAt(a) - notifyAt(b))
  const due = list.filter((item) => notifyAt(item) <= now)
  const total = list.length + queueItems.length
  const toggle = (event) => {
    if (anchor) { setAnchor(null); return }
    setAnchor(event.currentTarget)
    void load()
  }
  const act = async (action, item) => {
    if (busy) return
    setBusy(true)
    try {
      if (action === 'done') await api.call('pipelines/reminder/status', { id: item.id, status: 'done' })
      else await api.call('pipelines/reminder/status', { id: item.id, status: 'snoozed', until: new Date(Math.max(Date.now(), new Date(item.due_at).getTime()) + 86400000).toISOString() })
      notifyRemindersChanged(); await load()
    } catch (error) { try { console.warn(error) } catch {} } finally { setBusy(false) }
  }
  return h('span', { className: 'hs-reminder-bell-wrap' },
    h('button', { type: 'button', className: cls('hs-reminder-bell', anchor && 'is-open', total && 'has-due'), title: '待处理', 'aria-label': '待处理', onClick: toggle }, h(Icon, { name: 'bell', size: 16 }), total ? h('span', { className: 'hs-reminder-badge' }, total > 99 ? '99+' : total) : null),
    anchor ? h(Popover, { anchor, onClose: () => setAnchor(null), width: 420, align: 'right' },
      h('div', { className: 'hs-reminder-pop-head' }, h('strong', null, '待处理'), h('span', { className: 'hs-small hs-muted' }, `共 ${total} 项`)),
      list.length
        ? h('section', { className: 'hs-inbox-section' },
            h('div', { className: 'hs-inbox-section-title' }, h(Icon, { name: 'clock', size: 13 }), h('span', null, '流程提醒'), h('span', { className: 'hs-inbox-section-count' }, list.length)),
            h('div', { className: 'hs-reminder-pop-list' }, ordered.slice(0, 8).map((item) => {
              const overdue = notifyAt(item) <= now
              return h('div', { key: item.id, className: cls('hs-reminder-item', overdue && 'is-overdue') },
                h('button', { type: 'button', className: 'hs-reminder-open', onClick: () => { setAnchor(null); onOpen({ name: 'pipeline', id: item.pipeline_id }) } }, h('span', { className: 'hs-reminder-time' }, formatDateTime(item.due_at)), h('strong', null, item.title), h('span', { className: 'hs-small hs-muted' }, [item.talent_title, item.job_title].filter(Boolean).join(' × '))),
                h('div', { className: 'hs-reminder-actions' }, h('button', { type: 'button', onClick: () => act('done', item), disabled: busy }, '完成'), h('button', { type: 'button', onClick: () => act('snooze', item), disabled: busy }, '延后 1 天')),
              )
            })),
            list.length > 8 ? h('div', { className: 'hs-inbox-more-note' }, `还有 ${list.length - 8} 条提醒，可在流程详情中查看`) : null,
          )
        : null,
      queueItems.length
        ? h('section', { className: 'hs-inbox-section' },
            h('div', { className: 'hs-inbox-section-title' }, h(Icon, { name: 'inbox', size: 13 }), h('span', null, '文件与数据待处理'), h('span', { className: 'hs-inbox-section-count' }, queueItems.length)),
            h('div', { className: 'hs-inbox-queue-list' }, queueItems.slice(0, 6).map((item) => h('button', {
              key: item.id, type: 'button', className: 'hs-inbox-queue-item',
              onClick: () => { setAnchor(null); onOpen({ name: 'queue', focusId: item.id }) },
            },
              h('span', { className: 'hs-inbox-queue-kind' }, t(`queue.kind.${item.kind}`) || item.kind),
              h('span', { className: 'hs-inbox-queue-reason' }, item.reason || '待处理'),
              h(Icon, { name: 'chevronRight', size: 13 }),
            ))),
            queueItems.length > 6 ? h('div', { className: 'hs-inbox-more-note' }, `还有 ${queueItems.length - 6} 项`) : null,
          )
        : null,
      total === 0 ? h('div', { className: 'hs-empty-small' }, '暂无待处理事项') : null,
      total > 0 ? h('div', { className: 'hs-inbox-foot' }, h('button', { type: 'button', className: 'hs-inbox-view-all', onClick: () => { setAnchor(null); onOpen({ name: 'queue' }) } }, '进入待处理中心', h(Icon, { name: 'chevronRight', size: 13 }))) : null,
    ) : null,
  )
}

function PipelineReferenceDialog({ api, pipeline, rules, value, onClose, onSaved }) {
  const [chosen, setChosen] = useState(() => new Set(value))
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const sources = [['talent', '人才'], ['job', '职位'], ['client', '客户']]
  const toggle = (key) => setChosen((prev) => { const next = new Set(prev); if (next.has(key)) next.delete(key); else next.add(key); return next })
  const save = async () => {
    setBusy(true)
    try {
      await api.call('pipelines/update', { id: pipeline.id, data: { ref_fields: [...chosen] } })
      await onSaved(); onClose()
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h(Modal, { title: '自定义引用信息', onClose: busy ? () => {} : onClose, width: 720, footer: [h(Btn, { key: 'c', onClick: onClose, disabled: busy }, '取消'), h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, '保存')] },
    h('div', { className: 'hs-col', style: { gap: 12 } },
      h('div', { className: 'hs-small hs-muted' }, '这里只选择要展示哪些字段，不会复制字段值。被引用的人才、职位、客户信息更新后会实时同步；点击引用可跳转原档案。'),
      h('div', { className: 'hs-pipe-ref-picker' }, sources.map(([source, label]) => {
        const fields = ((rules.fields && rules.fields[source]) || []).filter((field) => field && !field.hidden && !field.archiveOnly && !['json', 'longtext'].includes(field.type))
        return h('section', { key: source, className: 'hs-pipe-ref-pick-group' },
          h('h4', null, label),
          h('div', { className: 'hs-col', style: { gap: 3 } }, fields.map((field) => {
            const key = `${source}.${field.id}`
            return h('label', { key, className: 'hs-row', style: { gap: 6, padding: '4px 2px', cursor: 'pointer' } }, h('input', { type: 'checkbox', checked: chosen.has(key), onChange: () => toggle(key) }), h('span', { className: 'hs-small' }, field.label || field.id))
          })),
        )
      })),
    ))
}


function PipelineReminderQuick({ api, pipeline, nextReminder, onChanged }) {
  const [due, setDue] = useState(() => toLocalDateTimeInput(nextReminder && nextReminder.due_at || new Date(Date.now() + 86400000)))
  const [title, setTitle] = useState('')
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  useEffect(() => {
    setDue(toLocalDateTimeInput(nextReminder && nextReminder.due_at || new Date(Date.now() + 86400000)))
    setTitle(nextReminder && nextReminder.title || '')
  }, [nextReminder && nextReminder.id, nextReminder && nextReminder.due_at, nextReminder && nextReminder.title])
  const setQuick = (value) => { setDue(toLocalDateTimeInput(value)) }
  const plusHours = (hours) => setQuick(new Date(Date.now() + hours * 3600000))
  const tomorrow10 = () => { const d = new Date(); d.setDate(d.getDate() + 1); d.setHours(10, 0, 0, 0); setQuick(d) }
  const nextMonday = () => { const d = new Date(); const diff = ((8 - d.getDay()) % 7) || 7; d.setDate(d.getDate() + diff); d.setHours(10, 0, 0, 0); setQuick(d) }
  const save = async () => {
    if (!due) { toast('请选择提醒时间', 'error'); return }
    setBusy(true)
    try {
      await api.call('pipelines/reminder/save', { id: nextReminder && nextReminder.id, pipelineId: pipeline.id, kind: nextReminder && nextReminder.kind || 'follow_up', title: title || '跟进这个流程', note: nextReminder && nextReminder.note || '', dueAt: new Date(due).toISOString(), remindAt: null })
      notifyRemindersChanged(); await onChanged(); toast('提醒已保存')
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  const clear = async () => {
    if (!nextReminder) { setTitle(''); return }
    setBusy(true)
    try { await api.call('pipelines/reminder/status', { id: nextReminder.id, status: 'dismissed' }); notifyRemindersChanged(); await onChanged(); toast('提醒已清除') } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h('div', { className: 'hs-pipe-quick-reminder' },
    h('div', { className: 'hs-pipe-quick-reminder-label' }, '下次提醒管理'),
    h('div', { className: 'hs-row hs-wrap', style: { gap: 5, marginBottom: 7 } },
      h('button', { type: 'button', className: 'hs-progress-quick', onClick: () => plusHours(2) }, '+2h'),
      h('button', { type: 'button', className: 'hs-progress-quick', onClick: tomorrow10 }, '明天10:00'),
      h('button', { type: 'button', className: 'hs-progress-quick', onClick: () => plusHours(72) }, '+3天'),
      h('button', { type: 'button', className: 'hs-progress-quick', onClick: nextMonday }, '下周一'),
      h('button', { type: 'button', className: 'hs-progress-quick', onClick: () => { const d = new Date(); d.setDate(d.getDate() + 90); d.setHours(10, 0, 0, 0); setQuick(d) } }, '过保 +90天'),
      h('button', { type: 'button', className: 'hs-progress-quick is-danger', onClick: clear, disabled: busy }, '清除'),
    ),
    h('div', { className: 'hs-row', style: { gap: 6, flexWrap: 'wrap' } },
      h('div', { style: { flex: '0 0 190px' } }, h(Input, { type: 'datetime-local', value: due, onChange: setDue })),
      h('div', { style: { flex: 1, minWidth: 160 } }, h(Input, { value: title, onChange: setTitle, placeholder: '下次提醒要做什么' })),
      h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: busy }, '保存'),
    ),
  )
}

function PipelineScheduleDialog({ api, pipeline, currentStageAt, onClose, onSaved }) {
  const [stageAt, setStageAt] = useState(toLocalDateTimeInput(currentStageAt || pipeline.data && pipeline.data.stage_since || new Date()))
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const save = async () => {
    if (!stageAt) { toast('请选择当前阶段开始时间', 'error'); return }
    setBusy(true)
    try {
      await api.call('pipelines/time/save', { pipelineId: pipeline.id, occurredAt: new Date(stageAt).toISOString() })
      await onSaved(); onClose()
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h(Modal, { title: '修改当前阶段开始时间', onClose: busy ? () => {} : onClose, width: 460, footer: [h(Btn, { key: 'c', onClick: onClose, disabled: busy }, '取消'), h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, '保存')] },
    h('div', { className: 'hs-col', style: { gap: 9 } },
      h('div', { className: 'hs-field' }, h('label', null, '当前阶段开始时间'), h(Input, { type: 'datetime-local', value: stageAt, onChange: setStageAt, autoFocus: true })),
      h('div', { className: 'hs-small hs-muted' }, '这里只修正当前阶段（及子阶段）的开始时间，不会修改提醒。'),
    ))
}

function PipelineEventTimeDialog({ api, pipeline, event, onClose, onSaved }) {
  const [at, setAt] = useState(toLocalDateTimeInput(event.occurred_at || event.at))
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const save = async () => {
    if (!at) { toast('请选择时间', 'error'); return }
    setBusy(true)
    try { await api.call('pipelines/event/time', { pipelineId: pipeline.id, eventId: event.id, occurredAt: new Date(at).toISOString() }); await onSaved(); onClose() } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h(Modal, { title: '修改阶段时间', onClose: busy ? () => {} : onClose, width: 430, footer: [h(Btn, { key: 'c', onClick: onClose, disabled: busy }, '取消'), h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, '保存')] },
    h('div', { className: 'hs-field' }, h('label', null, '发生时间'), h(Input, { type: 'datetime-local', value: at, onChange: setAt, autoFocus: true })),
  )
}
