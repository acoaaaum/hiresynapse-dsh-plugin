/**
 * HireSynapse client — record detail pages, notes, AI outputs and files.
 */

function currentFields(rules, type, fallback) {
  const fields = rules && rules.fields && rules.fields[type]
  return Array.isArray(fields) && fields.length ? fields : fallback || []
}

function recordTimesEnabled(settings) {
  return !(settings && settings.display && settings.display.showRecordTimes === false)
}

function RecordTimestamps({ t, createdAt, updatedAt, className }) {
  if (!createdAt && !updatedAt) return null
  return h(
    'div',
    { className: cls('hs-record-times', className) },
    createdAt
      ? h('span', { title: new Date(createdAt).toLocaleString() }, h(Icon, { name: 'clock', size: 11 }), t('detail.created', { value: formatDateTime(createdAt) }))
      : null,
    createdAt && updatedAt ? h('span', { className: 'hs-record-times-sep' }, '·') : null,
    updatedAt
      ? h('span', { title: new Date(updatedAt).toLocaleString() }, h(Icon, { name: 'clock', size: 11 }), t('detail.updated', { value: formatDateTime(updatedAt) }))
      : null,
  )
}

function changeValue(value) {
  if (value === undefined || value === null) return '—'
  if (typeof value === 'object') return valueLabel(value) || JSON.stringify(value)
  return String(value)
}

function EntityActivityTimeline({ api, t, entityId, fields, version }) {
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const toast = useToast()
  useEffect(() => {
    let cancelled = false
    setLoading(true)
    api.call('entities/changes', { id: entityId })
      .then((value) => { if (!cancelled) setItems((value && value.items) || []) })
      .catch((error) => { if (!cancelled) toast(String(error.message || error), 'error') })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [api, entityId, version])
  const labelOf = (fieldId) => {
    const field = (fields || []).find((entry) => entry.id === fieldId)
    return field ? field.label : fieldId
  }
  const sourceLabel = (source) => t(`detail.source.${source}`)
  const sourceTone = (source) => ({ file: 'accent', manual: 'warn', ai: 'accent', note: 'good', merge: 'warn', pipeline: 'accent', import: 'accent', wiki: 'accent' }[source] || undefined)
  const changesOf = (item) => (Array.isArray(item.changes) ? item.changes : [])
  const renderChanges = (item) => {
    const changes = changesOf(item)
    if (changes.length) {
      return changes.map((change) =>
        h(
          'div',
          { key: change.field, className: 'hs-change-field' },
          h('span', { className: 'k' }, `${labelOf(change.field)}：`),
          h('span', { className: 'v' }, `${changeValue(change.before)} → ${changeValue(change.after)}`),
        ),
      )
    }
    if (item.action === 'entity.update' && Array.isArray(item.fields) && item.fields.length) {
      return h('div', { className: 'hs-change-field' }, h('span', { className: 'k' }, `${t('detail.logFields')}：`), h('span', { className: 'v' }, item.fields.map(labelOf).join('、')))
    }
    return null
  }
  const renderBody = (item) => {
    if (item.action === 'note.add' || item.action === 'note.delete') {
      return h('div', { className: 'hs-change-field' }, h('span', { className: 'v' }, item.body || item.reason || '—'))
    }
    if (item.action === 'note.update') {
      return h(
        'div',
        { className: 'hs-change-field' },
        h('span', { className: 'v' }, `${item.before || ''} → ${item.after || ''}`),
      )
    }
    if (item.action === 'entity.ai.merge') return renderChanges(item)
    if (item.action === 'entity.ai.create') {
      return h('div', { className: 'hs-change-field' }, h('span', { className: 'k' }, `${t('detail.logFields')}：`), h('span', { className: 'v' }, (item.fields || []).map(labelOf).join('、')))
    }
    if (item.action === 'entity.update') return renderChanges(item)
    if (item.action === 'entity.merge') return h('div', { className: 'hs-change-meta' }, '已合并另一个记录')
    if (item.action === 'company.wiki.update') return h('div', { className: 'hs-change-field' }, h('span', { className: 'v' }, item.title || ''))
    if (item.action === 'entity.import') return h('div', { className: 'hs-change-field' }, h('span', { className: 'v' }, item.source || ''))
    if (item.action === 'document.analyzed') {
      return h('div', { className: 'hs-change-meta' }, `生成 ${item.entities || 0} 个实体${item.model ? ` · ${item.model}` : ''}`)
    }
    if (item.action === 'document.organize') {
      return h('div', { className: 'hs-change-field' }, h('span', { className: 'v' }, item.location || ''))
    }
    if (item.action === 'pipeline.event') {
      const stages = [item.fromStage || '创建', item.toStage || ''].filter(Boolean).join(' → ')
      return h(
        'div',
        { className: 'hs-change-body' },
        item.pipelineLabel ? h('div', { className: 'hs-change-meta' }, item.pipelineLabel) : null,
        h('div', { className: 'hs-change-field' }, h('span', { className: 'v' }, stages)),
        item.note ? h('div', { className: 'hs-change-field' }, h('span', { className: 'v' }, item.note)) : null,
      )
    }
    return null
  }
  if (loading) return h(Spinner, { size: 18 })
  if (!items.length) return h('div', { className: 'hs-empty-small' }, t('detail.activityEmpty'))
  return h(
    'div',
    { className: 'hs-change-log' },
    items.map((item) => {
      const source = item.source || 'system'
      return h(
        'div',
        { key: item.id, className: 'hs-change-item' },
        h(
          'div',
          { className: 'hs-change-head' },
          h(Chip, { tone: sourceTone(source) }, sourceLabel(source)),
          h('span', { className: 'hs-change-title' }, t(`detail.action.${item.action}`)),
          h('span', { className: 'hs-spacer' }),
          h('span', { className: 'hs-change-meta' }, formatDateTime(item.at)),
        ),
        item.documentName
          ? h('div', { className: 'hs-change-meta', style: { marginTop: 3 } }, t('detail.activityDocument', { name: item.documentName }))
          : item.documentPath
            ? h('div', { className: 'hs-change-meta', style: { marginTop: 3 } }, t('detail.activityDocument', { name: item.documentPath }))
            : null,
        h('div', { className: 'hs-change-body' }, renderBody(item)),
      )
    }),
  )
}

function DetailShell({ api, t, type, data, onBack, onOpen, onChanged, titleNode, hero, toc, children, aside, actions, error, showRecordTimes = true }) {
  const [asideOpen, setAsideOpen] = useState(true)
  return h(
    'div',
    { className: 'hs-page' },
    h(
      'div',
      { className: 'hs-page-head' },
      h(IconBtn, { name: 'arrowLeft', label: t('detail.back'), onClick: onBack }),
      titleNode ? h('div', { style: { minWidth: 0 } }, titleNode) : null,
      h('span', { className: 'hs-spacer' }),
      aside ? h(Btn, { size: 'small', icon: 'columns', variant: asideOpen ? 'primary' : 'default', onClick: () => setAsideOpen((value) => !value), title: t('detail.aside') }, t('detail.aside')) : null,
      actions,
    ),
    error ? h('div', { className: 'hs-error', style: { marginBottom: 10 } }, error) : null,
    hero,
    showRecordTimes
      ? h(RecordTimestamps, {
          t,
          createdAt: data && data.entity ? data.entity.created_at : data && data.pipeline ? data.pipeline.created_at : null,
          updatedAt: data && data.entity ? data.entity.updated_at : data && data.pipeline ? data.pipeline.updated_at : null,
        })
      : null,
    h(
      'div',
      { className: 'hs-detail', style: { marginTop: 20 } },
      toc && toc.length
        ? h(
            'nav',
            { className: 'hs-detail-toc', 'aria-label': 'sections' },
            toc.map((item) =>
              h(
                'a',
                {
                  key: item.id,
                  href: `#hs-section-${item.id}`,
                  onClick: (event) => {
                    event.preventDefault()
                    document.getElementById(`hs-section-${item.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  },
                },
                item.label,
              ),
            ),
          )
        : null,
      h('div', { className: 'hs-detail-main' }, children),
      aside && asideOpen ? h('div', { className: 'hs-detail-aside' }, aside) : null,
    ),
  )
}

function HeroCard({ name, subtitle, chips, actions, children }) {
  return h(
    'div',
    { className: 'hs-card', style: { marginBottom: 18, padding: '18px 20px' } },
    h(
      'div',
      { className: 'hs-hero' },
      h(
        'div',
        { className: 'hs-hero-main' },
        h('h2', null, name),
        subtitle ? h('div', { className: 'hs-hero-sub' }, subtitle) : null,
        chips && chips.length ? h('div', { className: 'hs-chips' }, chips) : null,
        children,
      ),
      h('div', { className: 'hs-row', style: { gap: 6, alignItems: 'flex-start' } }, actions),
    ),
  )
}

function FieldGrid({ fields, data, t, onOpen, related, taxonomy }) {
  const visible = fields.filter((field) => !field.hidden && field.type !== 'json' && field.type !== 'longtext')
  if (!visible.length) return h('div', { className: 'hs-muted hs-small' }, t('detail.emptyFields'))
  return h(
    'div',
    { className: 'hs-grid' },
    visible.map((field) => {
      const value = data ? data[field.id] : undefined
      const text = formatFieldValue(field, value)
      let display = text || h('span', { className: 'hs-faint' }, '—')
      if (field.type === 'taxonomy_domain') display = value ? h(DomainPill, { taxonomy, value }) : h('span', { className: 'hs-faint' }, '—')
      if (field.type === 'taxonomy') display = value && value.length ? h(TaxonomyPills, { taxonomy, value, showDomain: false, primaryDomain: data && data.domain }) : h('span', { className: 'hs-faint' }, '—')
      if (field.type === 'entity' && value && value.id && onOpen) {
        display = h('a', { className: 'hs-clickable', style: { color: 'var(--hs-accent)' }, onClick: () => onOpen({ name: 'detail', type: field.entity, id: value.id }) }, text)
      }
      return h('div', { key: field.id, className: 'hs-kv' }, h('span', { className: 'k' }, field.label), h('span', { className: 'v' }, display))
    }),
  )
}

function LongText({ value }) {
  if (!value) return null
  return h('div', { className: 'hs-prose' }, renderMarkdown(String(value)))
}

function ExperienceList({ items, t }) {
  if (!Array.isArray(items) || items.length === 0) return h('div', { className: 'hs-empty-small' }, t('common.none'))
  return h(
    'div',
    { className: 'hs-timeline' },
    items.map((item, index) => {
      if (typeof item === 'string') return h('div', { key: index, className: 'hs-small' }, item)
      const title = item.company || item.school || item.name || item.title || ''
      const sub = [item.title, item.major, item.role].filter(Boolean).join(' · ')
      const period = [item.start, item.end].filter(Boolean).join(' – ')
      return h(
        'div',
        { key: index, className: 'hs-timeline-item' },
        h('span', { className: 'dot' }),
        h(
          'div',
          { style: { minWidth: 0 } },
          h(
            'div',
            { className: 'hs-row', style: { flexWrap: 'wrap', gap: 6 } },
            h('strong', { className: 'hs-small' }, title),
            sub ? h('span', { className: 'hs-small hs-muted' }, sub) : null,
            h('span', { className: 'hs-spacer' }),
            period ? h('span', { className: 'hs-tiny hs-muted hs-nowrap' }, period) : null,
          ),
          item.summary ? h('div', { className: 'hs-small', style: { marginTop: 3 } }, item.summary) : null,
          item.description ? h('div', { className: 'hs-small', style: { marginTop: 3 } }, item.description) : null,
        ),
      )
    }),
  )
}

function NoteComposer({ api, t, scopeType, scopeId, onAdded, hideKind = false }) {
  const [kind, setKind] = useState('communication')
  const [body, setBody] = useState('')
  const [saving, setSaving] = useState(false)
  const toast = useToast()
  const submit = async () => {
    const text = body.trim()
    if (!text || saving) return
    setSaving(true)
    try {
      await api.call('notes/add', { scopeType, scopeId, kind, body: text })
      setBody('')
      toast(t('settings.saved'))
      onAdded()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setSaving(false)
    }
  }
  return h(
    'div',
    { className: 'hs-col' },
    hideKind ? null : h(Select, {
      value: kind,
      onChange: setKind,
      options: UI.noteKinds.map((entry) => ({ value: entry, label: t(`detail.noteKind.${entry}`) })),
      className: 'is-small',
    }),
    h(TextArea, {
      value: body,
      onChange: setBody,
      rows: 3,
      placeholder: t('detail.notePlaceholder'),
      onKeyDown: (event) => {
        if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
          event.preventDefault()
          void submit()
        }
      },
    }),
    h(
      'div',
      { className: 'hs-row' },
      h('span', { className: 'hs-tiny hs-faint' }, '⌘/Ctrl + Enter'),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: 'primary', onClick: submit, disabled: saving || !body.trim() }, saving ? t('common.loading') : t('detail.addNote')),
    ),
  )
}

function NotesPanel({ api, t, scopeType, scopeId, notes, onChanged, hideTitle = false, unified = false }) {
  const [editing, setEditing] = useState(null)
  const [draft, setDraft] = useState('')
  const [confirmNote, setConfirmNote] = useState(null)
  const toast = useToast()
  const remove = async (note) => {
    try {
      await api.call('notes/delete', { id: note.id })
      onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const save = async () => {
    try {
      await api.call('notes/update', { id: editing.id, body: draft })
      setEditing(null)
      onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  return h(
    'div',
    { className: 'hs-card' },
    hideTitle ? null : h('h3', null, t('detail.notes')),
    h(NoteComposer, { api, t, scopeType, scopeId, onAdded: onChanged, hideKind: unified }),
    h('div', { style: { marginTop: 12 } }, notes && notes.length
      ? notes.map((note) =>
          h(
            'div',
            { key: note.id, className: 'hs-note' },
            h(
              'div',
              { className: 'hs-note-head' },
              unified ? null : h(Chip, null, note.kind === 'other' ? t('detail.noteKind.other') : t('detail.noteKind.communication')),
              h('span', null, formatDate(note.created_at)),
              h('span', { className: 'hs-spacer' }),
              h(IconBtn, { name: 'edit', size: 13, label: t('common.rename'), onClick: () => { setEditing(note); setDraft(note.body) } }),
              h(IconBtn, { name: 'trash', size: 13, label: t('common.delete'), onClick: () => setConfirmNote(note) }),
            ),
            h('div', { className: 'hs-note-body' }, note.body),
          ),
        )
      : h('div', { className: 'hs-empty-small' }, t('detail.noNotes'))),
    editing
      ? h(
          Modal,
          {
            title: t('detail.notes'),
            onClose: () => setEditing(null),
            footer: [
              h(Btn, { key: 'c', onClick: () => setEditing(null) }, t('common.cancel')),
              h(Btn, { key: 's', variant: 'primary', onClick: save }, t('detail.save')),
            ],
          },
          h(TextArea, { value: draft, onChange: setDraft, rows: 5, autoFocus: true }),
        )
      : null,
    confirmNote
      ? h(Confirm, {
          title: t('common.delete'),
          danger: true,
          t,
          onCancel: () => setConfirmNote(null),
          onConfirm: () => { remove(confirmNote); setConfirmNote(null) },
          children: t('detail.deleteNoteConfirm'),
        })
      : null,
  )
}

function AiPanel({ api, t, scopeType, scopeId, skills, outputs, onChanged }) {
  const [skillId, setSkillId] = useState(skills[0] ? skills[0].id : '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [confirmOutput, setConfirmOutput] = useState(null)
  const toast = useToast()
  const skill = skills.find((entry) => entry.id === skillId) || null
  useEffect(() => {
    if (skills.some((entry) => entry.id === skillId)) return
    setSkillId(skills[0] ? skills[0].id : '')
  }, [skills, skillId])
  const skillLabel = (id) => {
    const found = skills.find((entry) => entry.id === id)
    if (found) return found.title || found.id
    return UI.aiLabels[id] ? t(UI.aiLabels[id]) : id
  }
  const generate = async () => {
    if (!skillId) return
    setBusy(true)
    setError('')
    try {
      await api.call('ai/generate', { scopeType, scopeId, kind: skillId })
      await onChanged()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  const remove = async (output) => {
    try {
      await api.call('ai/output/delete', { id: output.id })
      await onChanged()
    } catch (err) {
      toast(String(err.message || err), 'error')
    }
  }
  const copy = (output) => {
    void copyText(output.content)
    toast(t('detail.copied'))
  }
  if (!skills.length) {
    return h('div', { className: 'hs-card' },
      h('h3', null, t('detail.skill')),
      h('div', { className: 'hs-empty-small' }, '还没有流程快捷技能。请到「设置 → 快捷技能」新建，并把分类选为「流程」。'),
    )
  }
  return h(
    'div',
    { className: 'hs-card' },
    h('h3', null, t('detail.skill')),
    h(
      'div',
      { className: 'hs-row', style: { marginBottom: 10 } },
      h(Select, { value: skillId, onChange: setSkillId, options: skills.map((entry) => ({ value: entry.id, label: entry.title || entry.id })), className: 'is-small' }),
      h(Btn, { size: 'small', variant: 'primary', icon: 'sparkles', onClick: generate, disabled: busy || !skillId }, busy ? t('detail.generating') : t('detail.generate')),
    ),
    skill && skill.description ? h('div', { className: 'hs-small hs-muted', style: { marginBottom: 10 } }, skill.description) : null,
    error ? h('div', { className: 'hs-error', style: { marginBottom: 8 } }, error) : null,
    outputs && outputs.length
      ? outputs.map((output) =>
          h(
            'div',
            { key: output.id, className: 'hs-ai-output' },
            h(
              'div',
              { className: 'hs-ai-meta' },
              h(Chip, { tone: 'accent' }, skillLabel(output.kind)),
              h('span', null, formatDate(output.created_at)),
              output.model ? h('span', { className: 'hs-faint hs-ellipsis' }, output.model) : null,
              h('span', { className: 'hs-spacer' }),
              h(IconBtn, { name: 'copy', size: 13, label: t('detail.copy'), onClick: () => copy(output) }),
              h(IconBtn, { name: 'trash', size: 13, label: t('common.delete'), onClick: () => setConfirmOutput(output) }),
            ),
            h('div', { className: 'hs-prose' }, renderMarkdown(output.content)),
          ),
        )
      : h('div', { className: 'hs-empty-small' }, t('detail.noOutput')),
    confirmOutput
      ? h(Confirm, {
          title: t('common.delete'),
          danger: true,
          t,
          onCancel: () => setConfirmOutput(null),
          onConfirm: () => { remove(confirmOutput); setConfirmOutput(null) },
          children: t('detail.deleteOutputConfirm'),
        })
      : null,
  )
}

function useFilePreview(api, documentId, enabled) {
  const [state, setState] = useState({ loading: false, url: '', mime: '', text: '', error: '' })
  useEffect(() => {
    let cancelled = false
    let url = ''
    if (!enabled || !documentId) return undefined
    setState({ loading: true, url: '', mime: '', text: '', error: '' })
    api
      .call('documents/bytes', { id: documentId, variant: 'preview' })
      .then((result) => {
        if (cancelled) return
        if (!result) throw new Error('empty')
        if (result.mime && result.mime.startsWith('text/')) {
          const binary = atob(result.base64)
          const bytes = new Uint8Array(binary.length)
          for (let index = 0; index < binary.length; index += 1) bytes[index] = binary.charCodeAt(index)
          const text = new TextDecoder('utf-8').decode(bytes)
          setState({ loading: false, url: '', mime: result.mime, text, error: '' })
          return
        }
        const blob = base64ToBlob(result.base64, result.mime)
        url = URL.createObjectURL(blob)
        setState({ loading: false, url, mime: result.mime, text: '', error: '' })
      })
      .catch((error) => {
        if (!cancelled) setState({ loading: false, url: '', mime: '', text: '', error: String(error.message || error) })
      })
    return () => {
      cancelled = true
      if (url) URL.revokeObjectURL(url)
    }
  }, [api, documentId, enabled])
  return state
}

const OFFICE_PREVIEW_EXT = new Set(['doc', 'docx', 'odt', 'rtf', 'xls', 'xlsx', 'ods', 'ppt', 'pptx', 'odp'])

function FilePreview({ api, t, document, documents = null, onSelect = null, onInvalid = null }) {
  const state = useFilePreview(api, document ? document.id : '', Boolean(document))
  const toast = useToast()
  const invalidNotifiedRef = useRef(false)
  useEffect(() => { invalidNotifiedRef.current = false }, [document && document.id])
  useEffect(() => {
    if (!state.error || invalidNotifiedRef.current) return
    invalidNotifiedRef.current = true
    if (typeof onInvalid === 'function') onInvalid()
  }, [state.error, onInvalid])
  const rootRef = useRef(null)
  const [fullscreen, setFullscreen] = useState(false)
  const [textMode, setTextMode] = useState(false)
  const [textLoading, setTextLoading] = useState(false)
  const [text, setText] = useState('')
  const [downloading, setDownloading] = useState(false)
  useEffect(() => {
    const onChange = () => setFullscreen(window.document.fullscreenElement === rootRef.current)
    window.document.addEventListener('fullscreenchange', onChange)
    return () => window.document.removeEventListener('fullscreenchange', onChange)
  }, [])
  useEffect(() => {
    setTextMode(false)
    setText('')
    setTextLoading(false)
  }, [document && document.id])
  if (!document) return null
  const ext = String(document.ext || '').toLowerCase()
  const canText = state.mime === 'application/pdf' || OFFICE_PREVIEW_EXT.has(ext)
  const open = async () => {
    try {
      await api.call('documents/open', { id: document.id })
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const download = async () => {
    setDownloading(true)
    try {
      const result = await api.call('documents/bytes', { id: document.id, variant: 'original' })
      const blob = base64ToBlob(result.base64, result.mime)
      const url = URL.createObjectURL(blob)
      const link = window.document.createElement('a')
      link.href = url
      link.download = result.name || document.name
      window.document.body.appendChild(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setDownloading(false)
    }
  }
  const toggleFullscreen = async () => {
    try {
      if (window.document.fullscreenElement) await window.document.exitFullscreen()
      else if (rootRef.current) await rootRef.current.requestFullscreen()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const loadText = async () => {
    if (textMode) {
      setTextMode(false)
      return
    }
    if (text) {
      setTextMode(true)
      return
    }
    setTextLoading(true)
    try {
      const result = await api.call('documents/text', { id: document.id })
      const value = String((result && result.text) || '')
      if (!value.trim()) {
        toast(t('detail.noText'))
        return
      }
      setText(value)
      setTextMode(true)
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setTextLoading(false)
    }
  }
  let body
  if (state.loading) body = h('div', { className: 'hs-empty-small' }, h(Spinner, null))
  else if (state.error) body = h('div', { className: 'hs-empty-small' }, state.error)
  else if (textMode) body = textLoading ? h('div', { className: 'hs-empty-small' }, h(Spinner, null)) : h('div', { className: 'hs-preview-text' }, text || t('detail.noText'))
  else if (state.mime === 'application/pdf' && state.url) body = h('iframe', { src: `${state.url}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`, title: document.name })
  else if (state.mime && state.mime.startsWith('image/') && state.url) body = h('img', { src: state.url, alt: document.name })
  else body = h('div', { className: 'hs-preview-text' }, state.text || t('detail.previewUnavailable'))
  return h(
    'div',
    { ref: rootRef, className: 'hs-doc-preview' },
    h(
      'div',
      { className: 'hs-doc-toolbar' },
      h(
        'div',
        { className: 'hs-doc-name' },
        h(Icon, { name: 'file', size: 13 }),
        h('span', { title: document.name }, document.name),
      ),
      Array.isArray(documents) && documents.length > 1 && onSelect
        ? h(Select, {
            value: document.id,
            onChange: onSelect,
            options: documents.map((entry) => ({ value: entry.id, label: entry.name })),
            className: 'is-small',
            title: t('detail.switchPreview'),
          })
        : null,
      canText
        ? h(IconBtn, {
            name: 'eye',
            label: textMode ? t('detail.originalView') : t('detail.textView'),
            active: textMode,
            onClick: loadText,
            disabled: textLoading,
          })
        : null,
      h(IconBtn, { name: 'external', label: t('detail.open'), onClick: open }),
      h(IconBtn, { name: 'download', label: t('detail.download'), onClick: download, disabled: downloading }),
      h(IconBtn, {
        name: fullscreen ? 'shrink' : 'expand',
        label: fullscreen ? t('detail.exitFullscreen') : t('detail.fullscreen'),
        onClick: toggleFullscreen,
      }),
    ),
    h('div', { className: 'hs-doc-body' }, body),
  )
}

function FilesSection({ api, t, detail, onChanged, allowPreview = true, scopeType, scopeId }) {
  const documents = detail.documents || []
  const [previewId, setPreviewId] = useState('')
  const [expandedOthers, setExpandedOthers] = useState(() => new Set())
  const toast = useToast()
  const ownerType = scopeType || (detail.entity && detail.entity.type) || (detail.pipeline && 'pipeline') || ''
  const ownerId = scopeId || (detail.entity && detail.entity.id) || (detail.pipeline && detail.pipeline.id) || ''
  useEffect(() => {
    if (allowPreview && documents.length && !previewId) setPreviewId(documents[0].id)
  }, [documents, previewId, allowPreview])
  const previewDoc = documents.find((doc) => doc.id === previewId) || documents[0] || null
  const locationsFor = (doc) => (detail.locations && detail.locations[doc.id]) || []
  const act = async (endpoint, payload) => {
    try {
      await api.call(endpoint, payload)
      await onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const toggleOthers = (docId) => {
    setExpandedOthers((prev) => {
      const next = new Set(prev)
      if (next.has(docId)) next.delete(docId); else next.add(docId)
      return next
    })
  }
  return h(
    'div',
    null,
    documents.length === 0
      ? h('div', { className: 'hs-empty-small' }, t('detail.noFiles'))
      : documents.map((doc) => {
          const locations = locationsFor(doc)
          let primary = locations.find((location) => location.kind === 'primary') || (doc.primary_path ? { rel_path: doc.primary_path, kind: 'primary' } : null)
          const own = ownerId ? locations.filter((location) => location.scope_type === ownerType && location.scope_id === ownerId) : []
          const ownPrimary = own.find((location) => location.kind === 'primary') || null
          const ownDistributed = own.filter((location) => location.kind === 'distributed')
          const otherDistributed = locations.filter((location) => location.kind === 'distributed' && !own.includes(location))
          const expanded = expandedOthers.has(doc.id)
          return h(
            'div',
            { key: doc.id, style: { marginBottom: 10 } },
            h(
              'div',
              { className: 'hs-file-card' },
              h(Icon, { name: 'file', size: 18 }),
              h(
                'div',
                { className: 'hs-file-main' },
                h('div', { className: 'hs-file-name' }, doc.name),
                h(
                  'div',
                  { className: 'hs-file-sub' },
                  [primary ? primary.rel_path : doc.rel_path, doc.status !== 'ready' ? t(`files.status.${doc.status}`) : ''].filter(Boolean).join(' · '),
                ),
              ),
              allowPreview ? h(IconBtn, { name: 'eye', label: t('detail.preview'), onClick: () => setPreviewId(doc.id), active: previewDoc && previewDoc.id === doc.id }) : null,
              h(IconBtn, { name: 'folder', label: t('detail.reveal'), onClick: () => act('documents/reveal', { id: doc.id }) }),
              h(IconBtn, { name: 'external', label: t('detail.open'), onClick: () => act('documents/open', { id: doc.id }) }),
              h(IconBtn, { name: 'copy', label: t('detail.copyPath'), onClick: () => void copyText(primary ? primary.rel_path : doc.rel_path).then(() => toast(t('detail.copied'))) }),
              doc.organized ? h(IconBtn, { name: 'arrowLeft', label: t('detail.undoOrganize'), onClick: () => act('documents/undoOrganize', { id: doc.id }) }) : h(IconBtn, { name: 'folder', label: t('detail.organize'), onClick: () => act('documents/organize', { id: doc.id }) }),
              h(IconBtn, { name: 'refresh', label: t('detail.reprocess'), onClick: () => act('documents/reprocess', { id: doc.id }) }),
            ),
            (own.length || primary || otherDistributed.length)
              ? h(
                  'div',
                  { className: 'hs-col', style: { marginTop: 6, gap: 5 } },
                  own.length || primary
                    ? h(
                        'div',
                        { className: 'hs-row hs-wrap', style: { gap: 6 } },
                        ownPrimary ? h(Chip, { tone: 'accent' }, `${t('detail.primary')} · ${ownPrimary.rel_path}`) : null,
                        !ownPrimary && primary ? h(Chip, { tone: 'accent' }, `${t('detail.primary')} · ${primary.rel_path}`) : null,
                        ownDistributed.map((location) => h(Chip, { key: location.id || location.rel_path }, `${t('detail.ownLocation')} · ${location.rel_path}`)),
                      )
                    : null,
                  otherDistributed.length
                    ? h(
                        'div',
                        null,
                        h('button', { type: 'button', className: 'hs-pill is-small', onClick: () => toggleOthers(doc.id) }, `${expanded ? '收起' : '查看'}其他关联位置 ${otherDistributed.length} 处`),
                        expanded ? h(
                          'div',
                          { className: 'hs-row hs-wrap', style: { gap: 6, marginTop: 5 } },
                          otherDistributed.map((location) => h(Chip, { key: location.id || location.rel_path }, `${t('detail.relatedLocation')} · ${location.rel_path}`)),
                        ) : null,
                      )
                    : null,
                )
              : null,
          )
        }),
    allowPreview && previewDoc ? h(FilePreview, { api, t, document: previewDoc, onInvalid: onChanged }) : null,
  )
}

const PIPELINE_LIST_STAGE_COLORS = { screening: '#64748b', recommended: '#0ea5e9', interview: '#8b5cf6', offer: '#d97706', onboarding: '#059669' }

function ProcessList({ api, t, pipelines, onOpen, rules, context = 'job' }) {
  const allRows = Array.isArray(pipelines) ? pipelines : []
  const stages = (rules && rules.stages) || []
  const [filter, setFilter] = useState('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('smart')
  const parseTalentData = (row) => {
    const data = row.talent_data
    if (data && typeof data === 'object') return data
    if (typeof data === 'string') { try { return JSON.parse(data) } catch {} }
    return {}
  }
  const enriched = allRows.map((row) => {
    const data = row.data && typeof row.data === 'object' ? row.data : {}
    const talentData = parseTalentData(row)
    const since = data.stage_since || row.stage_since || row.created_at || row.updated_at
    const sinceTime = Date.parse(since)
    const stayDays = Number.isFinite(sinceTime) ? Math.max(0, Math.floor((Date.now() - sinceTime) / 86400000)) : 0
    const threshold = pipelineStageThreshold(rules || {}, row.stage)
    const ball = data.ball || ''
    const stageOverdue = (ball === '等客户反馈' && stayDays >= threshold) || stayDays > threshold
    const nextReminder = row.next_reminder && row.next_reminder.due_at ? row.next_reminder : null
    const reminderOverdue = Boolean(nextReminder && Date.parse(nextReminder.due_at) < Date.now())
    const domainLabel = valueLabel(talentData.domain)
    const tagsText = Array.isArray(talentData.tags) ? talentData.tags.map((tag) => valueLabel(tag)).join(' ') : ''
    const searchText = [row.talent_title, row.job_title, row.client_title, ...(context === 'job' ? [domainLabel, tagsText] : [])].filter(Boolean).join(' ').toLowerCase()
    return { ...row, data, talentData, stayDays, threshold, stageOverdue, nextReminder, reminderOverdue, searchText }
  })
  const activeRows = enriched.filter((row) => row.status !== 'archived')
  const archivedRows = enriched.filter((row) => row.status === 'archived')
  const needle = query.trim().toLowerCase()
  const stageOrder = new Map(stages.map((stage, index) => [stage.id, index]))
  const sortRows = (rows) => rows.slice().sort((left, right) => {
    if (sort === 'stage') {
      const diff = (stageOrder.get(left.stage) ?? 99) - (stageOrder.get(right.stage) ?? 99)
      if (diff) return diff
      return right.stayDays - left.stayDays
    }
    if (sort === 'stay') return right.stayDays - left.stayDays
    if (sort === 'updated') return Date.parse(right.updated_at || '') - Date.parse(left.updated_at || '')
    const leftUrgent = left.reminderOverdue || left.stageOverdue ? 0 : 1
    const rightUrgent = right.reminderOverdue || right.stageOverdue ? 0 : 1
    if (leftUrgent !== rightUrgent) return leftUrgent - rightUrgent
    const leftDue = left.nextReminder ? Date.parse(left.nextReminder.due_at) : Number.POSITIVE_INFINITY
    const rightDue = right.nextReminder ? Date.parse(right.nextReminder.due_at) : Number.POSITIVE_INFINITY
    if (leftDue !== rightDue) return leftDue - rightDue
    return right.stayDays - left.stayDays
  })
  const filtered = (filter === 'archived' ? archivedRows : (filter === 'all' ? activeRows : activeRows.filter((row) => row.stage === filter)))
    .filter((row) => !needle || row.searchText.includes(needle))
  const visible = sortRows(filtered)
  const stageItems = [{ value: 'all', label: '全部', count: activeRows.length, color: '#64748b' }, ...stages.map((stage) => ({ value: stage.id, label: stage.label || stage.id, count: activeRows.filter((row) => row.stage === stage.id).length, color: PIPELINE_LIST_STAGE_COLORS[stage.id] || '#64748b' }))]
  if (archivedRows.length) stageItems.push({ value: 'archived', label: '已归档', count: archivedRows.length, color: '#94a3b8' })
  const stageLabel = (row) => stages.find((stage) => stage.id === row.stage)?.label || row.stage || ''
  const subLabel = (row) => (row.data && row.data.substage) || ''
  const personInfo = (row) => {
    if (context === 'job') {
      const data = row.talentData || {}
      const parts = [valueLabel(data.current_title), valueLabel(data.current_company), valueLabel(data.city)].filter(Boolean)
      return { title: row.talent_title || '未命名人才', subtitle: parts.join(' · '), data }
    }
    return { title: row.job_title || '未命名职位', subtitle: [row.client_title].filter(Boolean).join(' · ') }
  }
  return h('div', { className: 'hs-pipe-list' },
    h('div', { className: 'hs-pipe-list-toolbar' },
      h('div', { className: 'hs-pipe-stage-filter' }, stageItems.map((item) => h('button', {
        key: item.value, type: 'button', className: cls('hs-pipe-stage-filter-btn', filter === item.value && 'is-active'), onClick: () => setFilter(item.value),
      }, h('span', { className: 'hs-pipe-stage-filter-dot', style: { background: item.color } }), item.label, h('span', { className: 'hs-pipe-stage-filter-count' }, item.count)))),
      h('span', { className: 'hs-spacer' }),
      h(Input, { value: query, onChange: setQuery, placeholder: context === 'job' ? '搜索人选' : '搜索职位', className: 'hs-pipe-list-search', 'aria-label': '搜索流程' }),
      h(Select, { value: sort, onChange: setSort, options: [
        { value: 'smart', label: '优先处理' },
        { value: 'stage', label: '按阶段' },
        { value: 'stay', label: '按停留时间' },
        { value: 'updated', label: '按更新时间' },
      ], className: 'is-small hs-pipe-list-sort' }),
    ),
    visible.length === 0
      ? h('div', { className: 'hs-pipe-list-empty' }, allRows.length === 0 ? '还没有流程人选' : (needle ? '没有匹配的流程人选' : '该阶段暂无流程人选'))
      : h('div', { className: 'hs-pipe-list-rows' }, visible.map((row) => {
          const info = personInfo(row)
          const stageColor = PIPELINE_LIST_STAGE_COLORS[row.stage] || '#64748b'
          const tags = context === 'job' && Array.isArray(row.talentData.tags) ? row.talentData.tags.slice(0, 3) : []
          return h('article', {
            key: row.id, className: cls('hs-pipe-list-row', (row.stageOverdue || row.reminderOverdue) && 'is-attention'), role: 'button', tabIndex: 0,
            onClick: () => onOpen({ name: 'pipeline', id: row.id }),
            onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') onOpen({ name: 'pipeline', id: row.id }) },
          },
            h('div', { className: 'hs-pipe-list-person' },
              h('strong', { className: 'hs-pipe-list-name' }, info.title),
              h('span', { className: 'hs-pipe-list-sub' }, info.subtitle || '—'),
              context === 'job' ? h('div', { className: 'hs-pipe-list-chips' },
                row.talentData.domain ? h(DomainPill, { taxonomy: rules && rules.taxonomy, value: row.talentData.domain }) : null,
                tags.length ? h(TaxonomyPills, { taxonomy: rules && rules.taxonomy, value: tags, showDomain: false, primaryDomain: row.talentData.domain, max: 3 }) : null,
              ) : null,
            ),
            h('div', { className: 'hs-pipe-list-stage' },
              h('span', { className: 'hs-pipe-stage-badge', style: { '--stage-color': stageColor } }, stageLabel(row)),
              subLabel(row) ? h('span', { className: 'hs-pipe-substage' }, subLabel(row)) : null,
            ),
            h('div', { className: 'hs-pipe-list-status' },
              h('span', { className: 'hs-pipe-ball' }, row.data.ball || '待我动作'),
              h('span', { className: cls('hs-pipe-stay', row.stageOverdue && 'is-overdue') }, `停留 ${row.stayDays} 天`),
            ),
            h('div', { className: 'hs-pipe-list-reminder' },
              row.nextReminder
                ? h('span', { className: cls('hs-pipe-reminder', row.reminderOverdue && 'is-overdue'), title: row.nextReminder.title || '' }, h(Icon, { name: 'clock', size: 12 }), `${formatDateTime(row.nextReminder.due_at)}${row.nextReminder.title ? ` · ${row.nextReminder.title}` : ''}`)
                : h('span', { className: 'hs-pipe-no-reminder' }, '无提醒'),
              h('span', { className: 'hs-pipe-list-updated' }, `更新 ${formatDate(row.updated_at)}`),
            ),
            h(Icon, { name: 'chevronRight', size: 14 }),
          )
        })),
  )
}

function useDetail(api, kind, id) {
  const [state, setState] = useState({ loading: true, error: '', data: null })
  const requestRef = useRef(0)
  const load = useCallback(async () => {
    const requestId = ++requestRef.current
    setState((prev) => ({ ...prev, loading: !prev.data, error: '' }))
    try {
      const data = kind === 'pipeline' ? await api.call('pipelines/get', { id }) : await api.call('entities/get', { id })
      if (requestId !== requestRef.current) return false
      if (!data) {
        setState({ loading: false, error: '记录不存在或已被删除', data: null })
        return false
      }
      setState({ loading: false, error: '', data })
      return true
    } catch (error) {
      if (requestId !== requestRef.current) return false
      setState((prev) => ({ loading: false, error: String(error.message || error), data: prev.data }))
      return false
    }
  }, [api, kind, id])
  useEffect(() => {
    void load()
    const refresh = () => { if (!document.hidden) void load() }
    window.addEventListener('focus', refresh)
    document.addEventListener('visibilitychange', refresh)
    return () => { requestRef.current += 1; window.removeEventListener('focus', refresh); document.removeEventListener('visibilitychange', refresh) }
  }, [load])
  return { ...state, reload: load }
}

function EditFieldsModal({ api, t, entity, fields, rules, onClose, onSaved, createType }) {
  const creating = Boolean(createType)
  const [draft, setDraft] = useState(() => {
    const initial = {}
    for (const field of fields) initial[field.id] = entity && entity.data ? entity.data[field.id] : undefined
    return initial
  })
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const save = async () => {
    const visibleFields = fields.filter((field) => !field.hidden)
    const missing = visibleFields.filter((field) => {
      if (!field.required) return false
      const value = draft[field.id]
      return value === undefined || value === null || (typeof value === 'string' && value.trim() === '') || (Array.isArray(value) && value.length === 0)
    })
    if (missing.length) { toast(t('list.requiredMissing', { fields: missing.map((field) => field.label).join('、') }), 'error'); return }
    setBusy(true)
    try {
      const payload = {}
      for (const field of visibleFields) {
        payload[field.id] = draft[field.id] === undefined ? null : draft[field.id]
      }
      if (creating) {
        const created = await api.call('entities/create', { type: createType, data: payload })
        onSaved(created)
      } else {
        await api.call('entities/update', { id: entity.id, data: payload })
        onSaved()
      }
      onClose()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: creating ? t('list.createTitle', { type: t(`nav.${createType}`) }) : t('detail.editFields'),
      onClose,
      width: creating ? 720 : 640,
      footer: [
        h(Btn, { key: 'c', onClick: onClose }, t('detail.cancel')),
        h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, busy ? t('detail.saving') : creating ? t('list.createSave') : t('detail.save')),
      ],
    },
    creating ? h('div', { className: 'hs-small hs-muted', style: { marginBottom: 12 } }, t('list.createHint')) : null,
    h(
      'div',
      { className: 'hs-grid', style: { gridTemplateColumns: '1fr 1fr' } },
      fields.filter((field) => !field.hidden).map((field) =>
        h(
          'div',
          { key: field.id, className: 'hs-field' },
          h('label', null, field.label),
          h(FieldEditor, {
            field,
            value: draft[field.id],
            onChange: (value) => setDraft((prev) => ({ ...prev, [field.id]: value })),
            rules: rules || {},
            api,
            t,
          }),
        ),
      ),
    ),
  )
}

function MergeModal({ api, t, type, currentId, currentTitle = '', onClose, onMerged }) {
  const [query, setQuery] = useState('')
  const [rows, setRows] = useState([])
  const [busy, setBusy] = useState(false)
  const [selected, setSelected] = useState(null)
  const debounced = useDebounced(query, 240)
  const toast = useToast()
  useEffect(() => {
    let cancelled = false
    api
      .call('entities/search', { type, query: debounced, limit: 12 })
      .then((list) => {
        if (!cancelled) setRows((list || []).filter((row) => row.id !== currentId))
      })
      .catch(() => {})
    return () => { cancelled = true }
  }, [api, type, debounced, currentId])
  const merge = async (target) => {
    setBusy(true)
    try {
      await api.call('entities/merge', { fromId: currentId, intoId: target.id })
      onMerged(target)
      onClose()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  const subtitleOf = (row) => {
    const data = row.data || {}
    if (type === 'talent') return [valueLabel(data.current_company), valueLabel(data.current_title), valueLabel(data.city)].filter(Boolean).join(' · ')
    if (type === 'job') return [valueLabel(data.client), valueLabel(data.city)].filter(Boolean).join(' · ')
    return [valueLabel(data.industry), valueLabel(data.city)].filter(Boolean).join(' · ')
  }
  const footer = selected
    ? [
        h(Btn, { key: 'back', onClick: () => setSelected(null), disabled: busy }, '返回'),
        h(Btn, { key: 'confirm', variant: 'danger', onClick: () => void merge(selected), disabled: busy }, busy ? '合并中…' : '确认合并'),
      ]
    : [h(Btn, { key: 'c', onClick: onClose, disabled: busy }, t('detail.cancel'))]
  return h(
    Modal,
    { title: selected ? '确认合并记录' : t('detail.merge'), onClose, footer },
    selected
      ? h('div', { className: 'hs-col', style: { gap: 12 } },
          h('div', { style: { lineHeight: 1.7 } }, h('span', null, '将 '), h('strong', null, currentTitle || '当前记录'), h('span', null, ' 合并到 '), h('strong', null, selected.title), h('span', null, '。')),
          subtitleOf(selected) ? h('div', { className: 'hs-small hs-muted' }, `目标记录：${subtitleOf(selected)}`) : null,
          h('div', { className: 'hs-small', style: { color: 'var(--dsw-alias-state-error-primary)', lineHeight: 1.65 } }, '合并会把原记录的备注、文档、流程等关联迁移到目标记录，并永久删除原记录，无法从回收站恢复。'),
        )
      : h('div', null,
          h('div', { className: 'hs-small hs-muted', style: { marginBottom: 8 } }, t('detail.mergeHint')),
          h(Input, { value: query, onChange: setQuery, placeholder: t('common.search'), autoFocus: true }),
          h('div', { style: { marginTop: 10 } },
            rows.length === 0
              ? h('div', { className: 'hs-empty-small' }, t('detail.mergeEmpty'))
              : rows.map((row) => h('button', {
                  key: row.id, type: 'button', className: 'hs-menu-item', onClick: () => setSelected(row), disabled: busy,
                  style: { alignItems: 'flex-start', textAlign: 'left' },
                },
                  h('span', { className: 'hs-col', style: { gap: 2, alignItems: 'flex-start', minWidth: 0 } },
                    h('strong', null, row.title),
                    subtitleOf(row) ? h('span', { className: 'hs-small hs-muted' }, subtitleOf(row)) : null,
                  ),
                  h(Icon, { name: 'merge', size: 14 }),
                )),
          ),
        ),
  )
}

function AddPipelineModal({ api, t, rules, mode, fixed, onClose, onCreated }) {
  const [talent, setTalent] = useState(mode === 'talent' ? fixed : null)
  const [job, setJob] = useState(mode === 'job' ? fixed : null)
  const [stage, setStage] = useState((rules.stages[0] || {}).id || 'screening')
  const [generateReport, setGenerateReport] = useState(true)
  const [reportName, setReportName] = useState('')
  const [templateId, setTemplateId] = useState((rules.reports?.templates?.[0] || {}).id || 'resume')
  const [nameTemplateId, setNameTemplateId] = useState('')
  const [sourceDocumentId, setSourceDocumentId] = useState('')
  const [reportOptions, setReportOptions] = useState(null)
  const [optionsLoading, setOptionsLoading] = useState(false)
  const [optionsError, setOptionsError] = useState('')
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const nameTouched = useRef(false)
  const templates = (reportOptions && reportOptions.templates) || rules.reports?.templates || []
  const usableTemplates = templates.filter((entry) => entry.kind !== 'file' || entry.exists !== false)
  const sourceDocuments = reportOptions?.sourceDocuments || []
  const nameTemplates = reportOptions?.nameTemplates || []
  const selectedTemplate = usableTemplates.find((entry) => entry.id === templateId) || usableTemplates[0] || null
  useEffect(() => {
    if (!talent || !job) { setReportOptions(null); return undefined }
    let cancelled = false
    setOptionsLoading(true); setOptionsError(''); nameTouched.current = false
    api.call('pipelines/report/options', { talentId: talent.id, jobId: job.id }).then((options) => {
      if (cancelled) return
      setReportOptions(options || null)
      setNameTemplateId((options && (options.defaultNameTemplateId || (options.nameTemplates?.[0] && options.nameTemplates[0].id))) || '')
      if (options && options.name !== undefined) setReportName(options.name)
      const usable = ((options && options.templates) || []).filter((entry) => entry.kind !== 'file' || entry.exists !== false)
      setTemplateId((prev) => usable.some((entry) => entry.id === prev) ? prev : ((usable[0] && usable[0].id) || 'resume'))
      setSourceDocumentId((options && (options.defaultSourceDocumentId || (options.sourceDocuments?.[0] && options.sourceDocuments[0].id))) || '')
      if (options && !options.sourceDocuments?.length) setOptionsError('该人才还没有可用的原简历文件')
    }).catch((error) => { if (!cancelled) setOptionsError(String(error.message || error)) }).finally(() => { if (!cancelled) setOptionsLoading(false) })
    return () => { cancelled = true }
  }, [api, talent && talent.id, job && job.id])
  const create = async () => {
    if (!talent || !job) return
    if (generateReport && !sourceDocuments.length) { toast('请先为该人才能添加可用的原简历文件', 'error'); return }
    setBusy(true)
    try {
      const created = await api.call('pipelines/create', { talentId: talent.id, jobId: job.id, stage })
      if (generateReport) {
        try {
          await api.call('pipelines/report/generate', { pipelineId: created.pipeline?.id, talentId: talent.id, jobId: job.id, templateId: selectedTemplate ? selectedTemplate.id : templateId, name: reportName.trim() || (reportOptions && reportOptions.name) || '', sourceDocumentId })
        } catch (error) {
          toast(`流程已创建，但推荐报告生成失败：${error.message || error}`, 'error')
        }
      }
      toast(t('board.created'))
      onCreated()
      onClose()
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h(Modal, { title: t('detail.addToPipeline'), onClose, width: 560, footer: [h(Btn, { key: 'c', onClick: onClose }, t('detail.cancel')), h(Btn, { key: 's', variant: 'primary', onClick: create, disabled: busy || !talent || !job || (generateReport && optionsLoading) }, t('detail.save'))] },
    h('div', { className: 'hs-col', style: { gap: 9 } },
      h('div', { className: 'hs-field' }, h('label', null, t('board.pickTalent')), talent ? h(Chip, { onRemove: () => setTalent(null) }, talent.label) : h(EntityRefPicker, { api, type: 'talent', value: talent, onChange: setTalent, t, autoFocus: true })),
      h('div', { className: 'hs-field' }, h('label', null, t('board.pickJob')), job ? h(Chip, { onRemove: () => setJob(null) }, job.label) : h(EntityRefPicker, { api, type: 'job', value: job, onChange: setJob, t })),
      h('div', { className: 'hs-field' }, h('label', null, '阶段'), h(Select, { value: stage, onChange: setStage, options: rules.stages.map((entry) => ({ value: entry.id, label: entry.label })) })),
      h('label', { className: 'hs-row', style: { gap: 7 } }, h('input', { type: 'checkbox', checked: generateReport, onChange: (event) => setGenerateReport(event.target.checked) }), h('span', { className: 'hs-small' }, '生成推荐报告')),
      generateReport ? h('div', { className: 'hs-col', style: { gap: 8 } },
        h('div', { className: 'hs-field' },
          h('label', null, '1. 原始简历（用于生成推荐报告）'),
          sourceDocuments.length
            ? h(Select, { value: sourceDocumentId || sourceDocuments[0].id, onChange: setSourceDocumentId, options: sourceDocuments.map((doc) => ({ value: doc.id, label: `${doc.id === (reportOptions && reportOptions.defaultSourceDocumentId) ? '默认 · ' : ''}${doc.name || doc.id}` })) })
            : h('div', { className: 'hs-small hs-muted' }, optionsLoading ? '正在读取可用简历…' : '没有可用的原简历文件'),
        ),
        h('div', { className: 'hs-field' },
          h('label', null, '2. 推荐模版'),
          usableTemplates.length > 1
            ? h(Select, { value: templateId, onChange: setTemplateId, options: usableTemplates.map((entry) => ({ value: entry.id, label: `${entry.title || entry.id}${entry.kind === 'file' ? '（按模版生成）' : '（复制原文件）'}` })) })
            : h(Input, { value: selectedTemplate ? `${selectedTemplate.title || selectedTemplate.id}${selectedTemplate.kind === 'file' ? '' : '（默认：复制原文件）'}` : '复制原简历（默认）', disabled: true }),
          h('div', { className: 'hs-small hs-muted', style: { marginTop: 3 } }, usableTemplates.length > 1 ? '选择原简历模版则直接复制原文件；选择自定义模版则结合简历和模版重新生成文档。' : '当前只有默认模版：直接复制原简历，不重新生成内容。'),
        ),
        h('div', { className: 'hs-field' },
          h('label', null, '3. 命名模板'),
          nameTemplates.length > 1
            ? h(Select, { value: nameTemplateId, onChange: (next) => { setNameTemplateId(next); const picked = nameTemplates.find((entry) => entry.id === next); if (picked) { nameTouched.current = false; setReportName(picked.sample || '') } }, options: nameTemplates.map((entry) => ({ value: entry.id, label: `${entry.title || entry.id} · ${entry.template || ''}` })) })
            : h(Input, { value: nameTemplates[0] ? `${nameTemplates[0].title || '默认命名'}：${nameTemplates[0].template || ''}` : '默认命名', disabled: true }),
          h('div', { className: 'hs-small hs-muted', style: { marginTop: 3 } }, '命名模板来自后台「推荐报告命名模板」配置。'),
        ),
        h('div', { className: 'hs-field' },
          h('label', null, '4. 推荐报告文件名'),
          h(Input, { value: reportName, onChange: (value) => { nameTouched.current = true; setReportName(value) }, placeholder: '客户-职位-姓名-日期' }),
          h('div', { className: 'hs-small hs-muted', style: { marginTop: 3 } }, `默认命名：客户-职位-姓名-日期；日期示例：${reportOptions && reportOptions.date || '2026.12.21'}。可自行修改。`),
        ),
        optionsError ? h('div', { className: 'hs-small hs-error' }, optionsError) : null,
        optionsLoading ? h('div', { className: 'hs-small hs-muted' }, '正在载入简历与推荐模版…') : null,
      ) : null,
    ))
}

function PipelineReportDialog({ api, rules, pipeline, onClose, onSaved }) {
  const toast = useToast()
  const [options, setOptions] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [sourceDocumentId, setSourceDocumentId] = useState('')
  const [templateId, setTemplateId] = useState((rules.reports?.templates?.[0] || {}).id || 'resume')
  const [nameTemplateId, setNameTemplateId] = useState('')
  const [name, setName] = useState('')
  const [busy, setBusy] = useState(false)
  const nameTouched = useRef(false)
  useEffect(() => {
    let cancelled = false
    api.call('pipelines/report/options', { talentId: pipeline.talent_id, jobId: pipeline.job_id }).then((value) => {
      if (cancelled) return
      setOptions(value || null); setSourceDocumentId(value?.defaultSourceDocumentId || value?.sourceDocuments?.[0]?.id || '')
      setNameTemplateId(value?.defaultNameTemplateId || value?.nameTemplates?.[0]?.id || '')
      setName(value?.name || '')
      const usable = (value?.templates || []).filter((entry) => entry.kind !== 'file' || entry.exists !== false)
      setTemplateId((prev) => usable.some((entry) => entry.id === prev) ? prev : (usable[0]?.id || 'resume'))
      if (value && !value.sourceDocuments?.length) setError('该人才还没有可用的原简历文件')
    }).catch((err) => { if (!cancelled) setError(String(err.message || err)) }).finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [api, pipeline.talent_id, pipeline.job_id])
  const templates = (options?.templates || []).filter((entry) => entry.kind !== 'file' || entry.exists !== false)
  const docs = options?.sourceDocuments || []
  const nameTemplates = options?.nameTemplates || []
  const submit = async () => {
    if (!docs.length) { toast('请先添加可用的原简历文件', 'error'); return }
    setBusy(true)
    try {
      await api.call('pipelines/report/generate', { pipelineId: pipeline.id, talentId: pipeline.talent_id, jobId: pipeline.job_id, sourceDocumentId, templateId: templates.find((entry) => entry.id === templateId)?.id || templateId, name: name.trim() || options?.name || '' })
      await onSaved(); onClose(); toast('推荐报告已生成')
    } catch (err) { toast(String(err.message || err), 'error') } finally { setBusy(false) }
  }
  return h(Modal, { title: '生成推荐报告', onClose: busy ? () => {} : onClose, width: 560, footer: [h(Btn, { key: 'c', onClick: onClose, disabled: busy }, '取消'), h(Btn, { key: 's', variant: 'primary', onClick: submit, disabled: busy || loading || !docs.length }, '生成')] },
    h('div', { className: 'hs-col', style: { gap: 9 } },
      h('div', { className: 'hs-field' }, h('label', null, '1. 原始简历'), docs.length ? h(Select, { value: sourceDocumentId || docs[0].id, onChange: setSourceDocumentId, options: docs.map((doc) => ({ value: doc.id, label: `${doc.id === options?.defaultSourceDocumentId ? '默认 · ' : ''}${doc.name || doc.id}` })) }) : h('div', { className: 'hs-small hs-muted' }, loading ? '正在读取…' : '没有可用简历')),
      h('div', { className: 'hs-field' }, h('label', null, '2. 推荐模板'),
        templates.length > 1 ? h(Select, { value: templateId, onChange: setTemplateId, options: templates.map((entry) => ({ value: entry.id, label: `${entry.title || entry.id}${entry.kind === 'file' ? '（按模板生成）' : '（复制原文件）'}` })) }) : h(Input, { value: templates[0] ? `${templates[0].title || templates[0].id}（默认：复制原文件）` : '复制原简历（默认）', disabled: true }),
        h('div', { className: 'hs-small hs-muted', style: { marginTop: 3 } }, templates.length > 1 ? '选择原简历模板直接复制原文件；选择自定义模板则结合简历和模板生成新文档。' : '当前只有默认模板：直接复制原简历，不重新生成内容。'),
      ),
      h('div', { className: 'hs-field' }, h('label', null, '3. 命名模板'),
        nameTemplates.length > 1
          ? h(Select, { value: nameTemplateId, onChange: (next) => { setNameTemplateId(next); const picked = nameTemplates.find((entry) => entry.id === next); if (picked) { nameTouched.current = false; setName(picked.sample || '') } }, options: nameTemplates.map((entry) => ({ value: entry.id, label: `${entry.title || entry.id} · ${entry.template || ''}` })) })
          : h(Input, { value: nameTemplates[0] ? `${nameTemplates[0].title || '默认命名'}：${nameTemplates[0].template || ''}` : '默认命名', disabled: true }),
        h('div', { className: 'hs-small hs-muted', style: { marginTop: 3 } }, '命名模板来自后台「推荐报告命名模板」配置。'),
      ),
      h('div', { className: 'hs-field' }, h('label', null, '4. 推荐报告文件名'), h(Input, { value: name, onChange: (value) => { nameTouched.current = true; setName(value) }, placeholder: '客户-职位-姓名-日期' })),
      error ? h('div', { className: 'hs-small hs-error' }, error) : null,
      loading ? h('div', { className: 'hs-small hs-muted' }, '正在载入简历与推荐模板…') : null,
    ))
}

function profileHasValue(value) {
  if (value === undefined || value === null) return false
  if (typeof value === 'string') return value.trim() !== ''
  if (Array.isArray(value)) return value.length > 0
  if (typeof value === 'object') return Object.keys(value).length > 0
  return true
}

function splitProfileSections(markdown) {
  const lines = String(markdown || '').split('\n')
  const sections = []
  let current = null
  const preamble = []
  for (const line of lines) {
    const heading = /^##\s+(.+?)\s*$/.exec(line)
    if (heading) {
      current = { title: heading[1].trim(), lines: [] }
      sections.push(current)
    } else if (current) {
      current.lines.push(line)
    } else {
      preamble.push(line)
    }
  }
  const result = []
  const intro = preamble.join('\n').replace(/^#\s+.*$/m, '').trim()
  if (intro) result.push({ title: '个人简介', content: intro })
  for (const section of sections) {
    const content = section.lines.join('\n').trim()
    if (content) result.push({ title: section.title, content })
  }
  return result
}

const TALENT_CARD_SECTIONS = [
  { key: 'self', titleKey: 'profile.self' },
  { key: 'education', titleKey: 'profile.education' },
  { key: 'work', titleKey: 'profile.work' },
  { key: 'projects', titleKey: 'profile.projects' },
  { key: 'other', titleKey: 'profile.other' },
]

const TALENT_SELF_TITLE = /自我评价|个人评价|个人简介|自我介绍|个人总结|个人陈述|个人简述|总结|概述|简介|核心优势|个人优势|个人亮点|个人能力|个人特征|个人特点|个人标签|个人概况|职业概况|职业总结|职业优势|能力优势|核心竞争力|优势|亮点|竞争力|关于我|自我描述|自我认知|综合素质|综合能力|整体评价|综合评价|self|summary|profile|about|strength/i

function talentSectionKey(title) {
  const text = String(title || '').trim()
  if (/^(基本信息|联系方式|联系信息)(?:$|\s)/i.test(text)) return null
  if (/教育|学历|education/i.test(text)) return 'education'
  if (/工作经历|工作经验|职业经历|工作背景|工作简介|experience/i.test(text)) return 'work'
  if (/项目经历|项目经验|项目简介|项目|project/i.test(text)) return 'projects'
  if (/技能|证书|语言|获奖|其他信息|补充|other|skill/i.test(text)) return 'other'
  if (TALENT_SELF_TITLE.test(text)) return 'self'
  return 'other'
}

function talentBasicFieldIds(fields) {
  return (fields || [])
    .filter((field) => !field.hidden && !['default_resume', 'profile_cards'].includes(field.id))
    .map((field) => field.id)
}

function talentBasicCard(t, fields) {
  return { id: 'talent-basic', type: 'facts', title: t('profile.basic'), fields: talentBasicFieldIds(fields), origin: 'system' }
}

function talentNarrativeCards(sections, t) {
  const buckets = new Map()
  for (const section of sections || []) {
    const key = talentSectionKey(section.title)
    const content = String(section.content || '').trim()
    if (!key || !content) continue
    const current = buckets.get(key) || { content: '', origin: 'ai' }
    current.content = current.content ? `${current.content}\n\n${content}` : content
    if (section.origin === 'user') current.origin = 'user'
    buckets.set(key, current)
  }
  const cards = []
  for (const section of TALENT_CARD_SECTIONS) {
    const bucket = buckets.get(section.key)
    if (!bucket || !bucket.content) continue
    cards.push({
      id: `talent-${section.key}`,
      type: 'markdown',
      title: t(section.titleKey),
      content: bucket.content,
      origin: bucket.origin,
    })
  }
  return cards
}

function normalizeTalentCards(stored, fields, profileMarkdown, t) {
  if (!Array.isArray(stored) || stored.length === 0) return stored
  const newIds = new Set(['talent-basic', ...TALENT_CARD_SECTIONS.map((section) => `talent-${section.key}`)])
  if (stored.some((card) => newIds.has(card.id))) return stored
  const sections = stored
    .filter((card) => card.type === 'markdown' || card.type === 'field')
    .map((card) => ({ title: card.title, content: card.type === 'field' ? '' : card.content, origin: card.origin }))
    .filter((section) => section.content)
  if (!sections.length) {
    sections.push(...splitProfileSections(profileMarkdown).map((section) => ({ ...section, origin: 'ai' })))
  }
  return [talentBasicCard(t, fields), ...talentNarrativeCards(sections, t)]
}

function talentTemplateCards(sections, template, t) {
  if (!Array.isArray(template) || template.length === 0) return []
  const source = Array.isArray(sections) ? sections : []
  const cards = []
  for (const section of template) {
    if (!section || !section.title) continue
    const found = source.find((item) => String(item.title || '').trim() === String(section.title).trim())
      || source.find((item) => String(item.title || '').includes(String(section.title).trim()))
    const content = found ? String(found.content || '').trim() : ''
    if (!content) continue
    cards.push({
      id: `talent-${section.slug || section.title}`,
      type: 'markdown',
      title: section.title,
      content,
      origin: 'ai',
    })
  }
  return cards
}

function defaultProfileCards({ type, entity, fields, data, outputs, profileMarkdown, rules, t }) {
  const fieldMap = new Map((fields || []).map((field) => [field.id, field]))
  const factCard = (id, title, ids) => ({
    id,
    type: 'facts',
    title,
    fields: ids.filter((fieldId) => fieldMap.has(fieldId)),
    origin: 'system',
  })
  const markdownCard = (id, title, content, origin = 'user') => ({
    id,
    type: 'markdown',
    title,
    content: String(content || ''),
    origin,
  })
  const fieldCard = (id, title, fieldId) => ({ id, type: 'field', title, fieldId, origin: 'system' })
  const summary = (kind) => (outputs || []).find((output) => output.kind === kind)
  if (type === 'talent') {
    const profileSections = splitProfileSections(profileMarkdown).map((section) => ({ ...section, origin: 'ai' }))
    const templates = rules && rules.contentTemplates && Array.isArray(rules.contentTemplates.talent)
      ? rules.contentTemplates.talent
      : null
    return [
      talentBasicCard(t, fields),
      ...(templates ? talentTemplateCards(profileSections, templates, t) : talentNarrativeCards(profileSections, t)),
    ]
  }
  if (type === 'job') {
    const templates = (rules && rules.contentTemplates && Array.isArray(rules.contentTemplates.job))
      ? rules.contentTemplates.job
      : []
    const storedCards = Array.isArray(data.profile_cards) ? data.profile_cards : null
    if (storedCards && storedCards.length) return storedCards
    return [
      factCard('job-basic', t('profile.jobInfo'), ['client', 'base_location', 'status', 'urgency', 'domain', 'tags']),
      ...templates.map((section, index) => markdownCard(`job-${section.slug || index}`, section.title || '未命名章节', '', 'system')),
    ]
  }
  return [
    factCard('facts-client', t('profile.clientInfo'), ['name', 'industry', 'relationship', 'website', 'funding_stage', 'headquarters']),
    markdownCard('client-overview', t('profile.overview'), (summary('summary_client') || {}).content || '', 'ai'),
    factCard('facts-contacts', t('profile.contacts'), ['contacts']),
    fieldCard('client-note', t('profile.note'), 'note'),
  ]
}

function profileHeaderFieldIds(type, rules) {
  if (type === 'talent') {
    const configured = (rules && rules.headerFields && rules.headerFields.talent) || ['domain', 'tags', 'city']
    return new Set(['name', 'current_company', 'current_title', ...configured])
  }
  if (type === 'job') {
    const configured = (rules && rules.headerFields && rules.headerFields.job) || ['domain', 'tags', 'base_location', 'status', 'urgency']
    return new Set(['title', 'client', ...configured])
  }
  if (type === 'client') return new Set(['name', 'industry', 'relationship', 'website', 'funding_stage', 'headquarters'])
  return new Set()
}

function profileCardHasContent(card, data, excluded = new Set()) {
  if (!card) return false
  if (card.type === 'facts') return (card.fields || []).some((fieldId) => !excluded.has(fieldId) && profileHasValue(data[fieldId]))
  if (card.type === 'field') return profileHasValue(data[card.fieldId])
  return String(card.content || '').trim().length > 0
}

function ProfileFactsBody({ fields, data, taxonomy, single = false, excluded = new Set() }) {
  const rows = (fields || []).filter((field) => !excluded.has(field.id) && profileHasValue(data[field.id]))
  if (!rows.length) return h('div', { className: 'hs-profile-card-empty' }, '—')
  return h(
    'div',
    { className: cls('hs-profile-facts', single && 'is-single') },
    rows.map((field) => {
      const value = data[field.id]
      let display
      if (field.type === 'taxonomy_domain') display = h(DomainPill, { taxonomy, value })
      else if (field.type === 'taxonomy') display = h(TaxonomyPills, { taxonomy, value: Array.isArray(value) ? value : [], showDomain: false, primaryDomain: data && data.domain, max: 3 })
      else if (field.type === 'json') display = h('pre', null, JSON.stringify(value, null, 2))
      else display = formatFieldValue(field, value)
      return h(
        'div',
        { key: field.id, className: 'hs-profile-fact' },
        h('span', { className: 'label' }, field.label),
        h('div', { className: 'value' }, display || '—'),
      )
    }),
  )
}

function CardMarkdownModal({ t, title, content, onSave, onClose }) {
  const [draftTitle, setDraftTitle] = useState(title || '')
  const [draft, setDraft] = useState(content || '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const toast = useToast()
  const save = async () => {
    if (!draftTitle.trim()) {
      setError(t('profile.cardTitle'))
      return
    }
    setBusy(true)
    setError('')
    try {
      await onSave({ title: draftTitle.trim(), content: draft })
      onClose()
    } catch (err) {
      setError(String(err.message || err))
      toast(String(err.message || err), 'error')
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: t('profile.editCard'),
      onClose,
      width: 960,
      footer: [
        h(Btn, { key: 'c', onClick: onClose }, t('detail.cancel')),
        h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, t('detail.save')),
      ],
    },
    h(
      'div',
      { className: 'hs-col', style: { gap: 8 } },
      h('div', { className: 'hs-field' }, h('label', null, t('profile.cardTitle')), h(Input, { value: draftTitle, onChange: setDraftTitle, autoFocus: true })),
      error ? h('div', { className: 'hs-error' }, error) : null,
      h(
        'div',
        { className: 'hs-profile-editor' },
        h('div', { className: 'hs-col' }, h('span', { className: 'hs-small hs-muted' }, t('profile.cardContent')), h(TextArea, { value: draft, onChange: setDraft, rows: 18 })),
        h('div', { className: 'hs-col' }, h('span', { className: 'hs-small hs-muted' }, t('profile.preview')), h('div', { className: 'hs-profile-preview hs-prose' }, renderMarkdown(draft) || h('span', { className: 'hs-faint' }, '—'))),
      ),
    ),
  )
}

function CardInlineEditor({ t, card, title, content, isNew, onSave, onCancel }) {
  const [draftTitle, setDraftTitle] = useState(title || '')
  const [draftContent, setDraftContent] = useState(content || '')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const save = async () => {
    if (card.type !== 'field' && !draftTitle.trim()) {
      setError(t('profile.cardTitle'))
      return
    }
    if (isNew && !draftContent.trim()) {
      setError('内容不能为空')
      return
    }
    setBusy(true)
    setError('')
    try {
      await onSave({ title: draftTitle.trim() || card.title, content: draftContent })
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  const onKeyDown = (event) => {
    if ((event.metaKey || event.ctrlKey) && event.key === 'Enter') {
      event.preventDefault()
      void save()
    } else if (event.key === 'Escape') {
      event.preventDefault()
      onCancel()
    }
  }
  return h(
    'div',
    { className: 'hs-profile-inline-editor' },
    card.type !== 'field'
      ? h(
          'div',
          { className: 'hs-field' },
          h('label', null, t('profile.cardTitle')),
          h(Input, { value: draftTitle, onChange: setDraftTitle }),
        )
      : null,
    error ? h('div', { className: 'hs-error' }, error) : null,
    h(
      'div',
      { className: 'hs-profile-inline-panes' },
      h(
        'div',
        { className: 'hs-col', style: { minWidth: 0 } },
        h('span', { className: 'hs-small hs-muted' }, t('profile.cardContent')),
        h(TextArea, { value: draftContent, onChange: setDraftContent, onKeyDown, rows: 10, autoFocus: true }),
      ),
      h(
        'div',
        { className: 'hs-col', style: { minWidth: 0 } },
        h('span', { className: 'hs-small hs-muted' }, t('profile.preview')),
        h('div', { className: 'hs-profile-inline-preview hs-prose' }, renderMarkdown(draftContent) || h('span', { className: 'hs-faint' }, '—')),
      ),
    ),
    h(
      'div',
      { className: 'hs-profile-inline-actions' },
      h('span', { className: 'hs-profile-inline-hint' }, '⌘/Ctrl + Enter 保存 · Esc 取消'),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', onClick: onCancel }, t('detail.cancel')),
      h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: busy }, t('detail.save')),
    ),
  )
}

function ProfileCards({ api, t, type, entity, fields, data, outputs, profileMarkdown, rules, onChanged }) {
  const rawStored = Array.isArray(data.profile_cards) ? data.profile_cards : null
  const stored = rawStored && type === 'talent' ? normalizeTalentCards(rawStored, fields, profileMarkdown, t) : rawStored
  const defaultCards = defaultProfileCards({ type, entity, fields, data, outputs, profileMarkdown, rules, t })
  let cards = stored !== null ? stored : defaultCards
  if (type === 'job' && stored !== null) {
    const byId = new Map(stored.map((card) => [card.id, card]))
    const merged = defaultCards.map((card) => byId.get(card.id) || card)
    for (const card of stored) {
      if (!defaultCards.some((entry) => entry.id === card.id) && (card.origin === 'user' || card.origin === 'ai' || !card.origin)) merged.push(card)
    }
    cards = merged
  }
  const excluded = profileHeaderFieldIds(type, rules)
  const jobSystemCardIds = new Set(type === 'job' ? defaultCards.filter((card) => card.origin === 'system').map((card) => card.id) : [])
  const visibleCards = cards.filter((card) => {
    if (card.type === 'field' && excluded.has(card.fieldId)) return false
    if (profileCardHasContent(card, data, excluded)) return true
    return type === 'job' && card.origin === 'system' && jobSystemCardIds.has(card.id)
  })
  const [inlineEdit, setInlineEdit] = useState(null)
  const [editingFacts, setEditingFacts] = useState(null)
  const [deleteCard, setDeleteCard] = useState(null)
  const [dragId, setDragId] = useState('')
  const [overId, setOverId] = useState('')
  const toast = useToast()
  const saveCards = async (next) => {
    await api.call('entities/update', { id: entity.id, data: { profile_cards: next } })
    await onChanged()
  }
  const startInline = (card) => {
    setInlineEdit({
      card,
      isNew: false,
      title: card.title,
      content: card.type === 'field' ? String(data[card.fieldId] || '') : card.content || '',
    })
  }
  const openEdit = (card) => {
    if (card.type === 'facts') setEditingFacts(card)
    else startInline(card)
  }
  const addCard = () => {
    setInlineEdit({
      isNew: true,
      card: { id: `custom-${Date.now()}`, type: 'markdown', title: t('profile.addContent'), content: '', origin: 'user' },
      title: t('profile.addContent'),
      content: '',
    })
  }
  const saveInline = async ({ title, content }) => {
    const card = inlineEdit.card
    if (card.type === 'field') {
      await api.call('entities/update', { id: entity.id, data: { [card.fieldId]: content } })
      await onChanged()
      setInlineEdit(null)
      return
    }
    const nextCard = { ...card, title, content, origin: 'user', updatedAt: new Date().toISOString() }
    const next = inlineEdit.isNew ? [...cards, nextCard] : cards.map((item) => (item.id === card.id ? nextCard : item))
    await saveCards(next)
    setInlineEdit(null)
  }
  const reorder = async (sourceId, targetId) => {
    if (!sourceId || !targetId || sourceId === targetId) return
    const next = cards.slice()
    const from = next.findIndex((card) => card.id === sourceId)
    const to = next.findIndex((card) => card.id === targetId)
    if (from < 0 || to < 0) return
    const [moved] = next.splice(from, 1)
    next.splice(to, 0, moved)
    try {
      await saveCards(next)
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const cardFields = (card) => (card.fields || []).map((id) => (fields || []).find((field) => field.id === id)).filter(Boolean)
  const draft = inlineEdit && inlineEdit.isNew ? inlineEdit : null
  return h(
    'div',
    { className: 'hs-profile' },
    h(
      'div',
      { className: 'hs-profile-grid' },
      visibleCards.map((card) => {
        const wide = card.type === 'markdown' || card.type === 'field' || (type === 'talent' && card.id === 'talent-basic') || (type === 'job' && card.id === 'job-basic')
        const isEditing = inlineEdit && !inlineEdit.isNew && inlineEdit.card.id === card.id
        const body = isEditing
          ? h(CardInlineEditor, {
              t,
              card,
              title: inlineEdit.title,
              content: inlineEdit.content,
              isNew: false,
              onSave: saveInline,
              onCancel: () => setInlineEdit(null),
            })
          : card.type === 'facts'
            ? h(ProfileFactsBody, { fields: cardFields(card), data, taxonomy: rules && rules.taxonomy, single: type === 'talent' && card.id === 'talent-basic', excluded })
            : card.type === 'field'
              ? (data[card.fieldId]
                  ? card.fieldId === 'original_jd'
                    ? h('div', { className: 'hs-job-jd' }, String(data[card.fieldId]))
                    : h('div', { className: 'hs-prose' }, renderMarkdown(String(data[card.fieldId])))
                  : h('div', { className: 'hs-profile-card-empty' }, t('profile.emptyCard')))
              : card.content
                ? h('div', { className: 'hs-prose' }, renderMarkdown(card.content))
                : h('div', { className: 'hs-profile-card-empty' }, t('profile.emptyCard'))
        return h(
          'article',
          {
            key: card.id,
            className: cls('hs-profile-card', wide && 'is-wide', dragId === card.id && 'is-dragging', overId === card.id && 'is-drag-over'),
            onDragOver: (event) => {
              event.preventDefault()
              setOverId(card.id)
            },
            onDragLeave: () => setOverId((value) => (value === card.id ? '' : value)),
            onDrop: (event) => {
              event.preventDefault()
              let source = ''
              try {
                source = event.dataTransfer.getData('text/plain')
              } catch {}
              void reorder(source || dragId, card.id)
              setDragId('')
              setOverId('')
            },
          },
          h(
            'div',
            { className: 'hs-profile-card-head' },
            h(
              'span',
              {
                className: 'hs-profile-card-grip',
                title: t('profile.dragHint'),
                draggable: true,
                onDragStart: (event) => {
                  setDragId(card.id)
                  try {
                    event.dataTransfer.effectAllowed = 'move'
                    event.dataTransfer.setData('text/plain', card.id)
                  } catch {}
                },
                onDragEnd: () => {
                  setDragId('')
                  setOverId('')
                },
              },
              h(Icon, { name: 'grip', size: 14 }),
            ),
            h('span', { className: 'hs-profile-card-title', title: card.title }, card.title),
            card.origin === 'ai' || card.origin === 'user'
              ? h('span', { className: 'hs-profile-card-origin' }, card.origin === 'ai' ? t('profile.ai') : t('profile.manual'))
              : null,
            h(
              'div',
              { className: 'hs-profile-card-actions' },
              h(IconBtn, { name: 'edit', size: 13, label: t('profile.editCard'), onClick: () => openEdit(card) }),
              h(IconBtn, { name: 'trash', size: 13, label: t('profile.deleteCard'), onClick: () => setDeleteCard(card) }),
            ),
          ),
          h(
            'div',
            {
              className: 'hs-profile-card-body',
              onClick: (event) => {
                if (isEditing || card.type === 'facts') return
                if (event.target.closest('button, a, input, textarea')) return
                const selection = window.getSelection && window.getSelection()
                if (selection && !selection.isCollapsed && String(selection).trim()) return
                startInline(card)
              },
            },
            body,
          ),
        )
      }),
    ),
    draft
      ? h(
          'article',
          { className: 'hs-profile-card is-wide', style: { marginTop: 12 } },
          h(
            'div',
            { className: 'hs-profile-card-head' },
            h('span', { className: 'hs-profile-card-title' }, t('profile.addContent')),
          ),
          h(
            'div',
            { className: 'hs-profile-card-body' },
            h(CardInlineEditor, {
              t,
              card: draft.card,
              title: draft.title,
              content: draft.content,
              isNew: true,
              onSave: saveInline,
              onCancel: () => setInlineEdit(null),
            }),
          ),
        )
      : null,
    !draft
      ? h(
          'div',
          { className: 'hs-profile-footer' },
          h(Btn, { size: 'small', icon: 'plus', onClick: addCard }, t('profile.addContent')),
        )
      : null,
    editingFacts
      ? h(EditFieldsModal, {
          api,
          t,
          entity,
          fields: cardFields(editingFacts).filter((field) => !field.hidden && !excluded.has(field.id)),
          rules,
          onClose: () => setEditingFacts(null),
          onSaved: () => {
            setEditingFacts(null)
            onChanged()
          },
        })
      : null,
    deleteCard
      ? h(Confirm, {
          title: t('profile.deleteCard'),
          danger: true,
          t,
          onCancel: () => setDeleteCard(null),
          onConfirm: async () => {
            const target = deleteCard
            setDeleteCard(null)
            try {
              await saveCards(cards.filter((card) => card.id !== target.id))
            } catch (error) {
              toast(String(error.message || error), 'error')
            }
          },
          children: t('profile.confirmDeleteCard'),
        })
      : null,
  )
}

const RESUME_EXTS = new Set(['pdf', 'doc', 'docx', 'odt', 'rtf'])

function isResumeDocument(document) {
  return Boolean(document) && document.role !== 'report' && RESUME_EXTS.has(String(document.ext || '').toLowerCase())
}

function isResumeSourceDocument(document) {
  return Boolean(document) && document.role !== 'report'
}

function defaultResumeFor(documents, data) {
  const list = (Array.isArray(documents) ? documents : []).filter(isResumeSourceDocument)
  const saved = data && data.default_resume ? list.find((document) => document.id === data.default_resume) : null
  if (saved) return saved
  const resumes = list.filter(isResumeDocument)
  return resumes[0] || list[0] || null
}

function TalentResumeTab({ api, t, detail, data, onChanged }) {
  const documents = (detail.documents || []).filter(isResumeSourceDocument)
  const preferred = defaultResumeFor(documents, data)
  const [selectedId, setSelectedId] = useState(preferred ? preferred.id : '')
  useEffect(() => {
    if (selectedId && documents.some((document) => document.id === selectedId)) return
    setSelectedId(preferred ? preferred.id : '')
  }, [detail.documents, data && data.default_resume])
  const document = documents.find((entry) => entry.id === selectedId) || preferred
  if (!document) return h('div', { className: 'hs-empty-small' }, t('detail.noFiles'))
  return h(FilePreview, {
    key: document.id,
    api,
    t,
    document,
    documents,
    onSelect: setSelectedId,
    onInvalid: onChanged,
  })
}

function TalentAttachmentsTab({ api, t, entity, detail, onChanged }) {
  const documents = detail.documents || []
  const data = (entity && entity.data) || {}
  const [busyId, setBusyId] = useState('')
  const toast = useToast()
  const current = defaultResumeFor(documents, data)
  const act = async (endpoint, payload) => {
    try {
      await api.call(endpoint, payload)
      await onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const setDefault = async (document) => {
    setBusyId(document.id)
    try {
      await api.call('documents/setDefaultResume', { entityId: entity.id, documentId: document.id })
      await onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusyId('')
    }
  }
  if (!documents.length) return h('div', { className: 'hs-empty-small' }, t('detail.noFiles'))
  return h(
    'div',
    { className: 'hs-col', style: { gap: 8 } },
    h(
      'div',
      { className: 'hs-row', style: { gap: 8 } },
      h('h3', { style: { margin: 0 } }, t('detail.attachments')),
      h('span', { className: 'hs-spacer' }),
      h('span', { className: 'hs-tiny hs-muted' }, t('detail.resumeCount', { n: documents.length })),
    ),
    documents.map((document) => {
      const path = document.primary_path || document.rel_path
      const isDefault = current && current.id === document.id
      const isReport = document.role === 'report'
      return h(
        'div',
        { key: document.id, className: 'hs-file-card' },
        h(
          'div',
          { className: 'hs-file-main' },
          h('div', { className: 'hs-file-name', title: document.name }, document.name),
          h('div', { className: 'hs-file-sub', title: path }, path),
          h(
            'div',
            { className: 'hs-row hs-wrap', style: { gap: 4, marginTop: 3 } },
            document.status && document.status !== 'ready' ? h(Chip, { tone: 'warn' }, t(`files.status.${document.status}`)) : null,
            isDefault ? h(Chip, { tone: 'accent' }, t('detail.defaultResume')) : null,
          ),
        ),
        h(
          'div',
          { className: 'hs-row', style: { gap: 2 } },
          !isDefault && !isReport
            ? h(Btn, { size: 'small', icon: 'check', onClick: () => void setDefault(document), disabled: busyId === document.id }, t('detail.setDefaultResume'))
            : null,
          h(IconBtn, { name: 'external', label: t('detail.open'), onClick: () => act('documents/open', { id: document.id }) }),
          h(IconBtn, { name: 'folder', label: t('detail.reveal'), onClick: () => act('documents/reveal', { id: document.id }) }),
        ),
      )
    }),
  )
}

function basicHasValue(value) {
  if (value === undefined || value === null) return false
  if (typeof value === 'string') return value.trim() !== ''
  if (Array.isArray(value)) return value.length > 0
  if (typeof value === 'object') return Boolean(value.id || value.label || Object.keys(value).length)
  return true
}

function TalentBasicInfo({ t, fields, data, entity }) {
  const ignored = new Set(['name', 'domain', 'tags', 'default_resume', 'profile_cards'])
  const groupDefs = [
    { id: 'contact', label: t('detail.groupContact'), ids: ['phone', 'email'] },
    { id: 'career', label: t('detail.groupCareer'), ids: ['current_title', 'current_company', 'city'] },
    { id: 'education', label: t('detail.groupEducation'), ids: ['highest_degree', 'top_school'] },
    { id: 'personal', label: '年龄', ids: ['birthday', 'guessed_age'] },
  ]
  const byId = new Map((fields || []).map((field) => [field.id, field]))
  const known = new Set(groupDefs.flatMap((group) => group.ids))
  const extras = (fields || []).filter(
    (field) =>
      !field.hidden &&
      !ignored.has(field.id) &&
      !known.has(field.id) &&
      field.type !== 'json' &&
      field.type !== 'longtext' &&
      field.type !== 'taxonomy' &&
      field.type !== 'taxonomy_domain',
  )
  if (extras.length) groupDefs.push({ id: 'other', label: t('detail.groupOther'), ids: extras.map((field) => field.id) })
  const groups = groupDefs
    .map((group) => ({
      ...group,
      fields: group.ids.map((id) => byId.get(id)).filter(Boolean).filter((field) => basicHasValue(data[field.id])),
    }))
    .filter((group) => group.fields.length > 0)
  const meta = []
  if (entity.created_at) meta.push(t('detail.created', { value: formatDate(entity.created_at) }))
  if (entity.updated_at) meta.push(t('detail.updated', { value: formatDate(entity.updated_at) }))
  if (!groups.length) {
    return h('div', { className: 'hs-empty-small' }, t('detail.emptyFields'))
  }
  return h(
    'div',
    { className: 'hs-basic-groups' },
    groups.map((group) =>
      h(
        'section',
        { key: group.id, className: 'hs-basic-group' },
        h('h4', null, group.label),
        h(
          'div',
          { className: 'hs-basic-grid' },
          group.fields.map((field) =>
            h(
              'div',
              { key: field.id, className: 'hs-basic-item' },
              h('span', { className: 'hs-basic-label' }, field.label),
              h('div', { className: 'hs-basic-value' }, formatFieldValue(field, data[field.id]) || '—'),
            ),
          ),
        ),
      ),
    ),
    meta.length ? h('div', { className: 'hs-basic-meta' }, meta.join(' · ')) : null,
  )
}

function TalentProfileTab({ api, t, entity, fields, data, rules, outputs, onChanged }) {
  const profile = (outputs || []).find((output) => output.kind === 'profile_talent' && String(output.content || '').trim()) || null
  const task = useGenerationTask(entity.id, 'profile_talent')
  const handled = useRef('')
  useEffect(() => {
    if (task && task.status === 'done' && handled.current !== task.id) {
      handled.current = task.id
      onChanged()
    }
  }, [task, onChanged])
  const running = Boolean(task && ['running', 'cancelling'].includes(task.status))
  const taskError = task && task.status === 'failed' ? task.error : ''
  const start = () => {
    void generationStore.start({ api, scopeId: entity.id, kind: 'profile_talent', label: t('detail.profile') })
  }
  const stop = () => {
    if (task) void generationStore.cancel(task.id)
  }
  const storedCards = Boolean(data && Array.isArray(data.profile_cards) && data.profile_cards.length)
  const hasStructuredValues = (fields || []).some((field) => !field.hidden && profileHasValue(data[field.id]))
  if (profile || storedCards || hasStructuredValues) {
    return h(ProfileCards, {
      api,
      t,
      type: 'talent',
      entity,
      fields,
      data,
      outputs,
      profileMarkdown: profile ? profile.content : '',
      rules,
      onChanged,
    })
  }
  return h(
    'div',
    { className: 'hs-empty-center' },
    running
      ? h(Btn, { size: 'small', variant: 'danger', icon: 'close', onClick: stop }, t('detail.stopGeneration'))
      : task && task.status === 'done'
        ? h(Spinner, null)
        : h(Btn, { size: 'small', variant: 'primary', icon: 'sparkles', onClick: start }, t('detail.generateContent')),
    taskError ? h('div', { className: 'hs-error', style: { marginTop: 8 } }, taskError) : null,
  )
}

function InlineHeaderField({ api, t, entity, field, value, rules, onChanged, children }) {
  const [anchor, setAnchor] = useState(null)
  const [draft, setDraft] = useState(value)
  const draftRef = useRef(value)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const toast = useToast()
  const open = (event) => {
    setDraft(value)
    draftRef.current = value
    setError('')
    setAnchor(event.currentTarget)
  }
  const change = (next) => {
    draftRef.current = next
    setDraft(next)
  }
  const close = () => {
    if (!busy) setAnchor(null)
  }
  const save = async () => {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await api.call('entities/update', { id: entity.id, data: { [field.id]: draftRef.current === undefined ? null : draftRef.current } })
      setAnchor(null)
      await onChanged()
    } catch (err) {
      const message = String(err.message || err)
      setError(message)
      toast(message, 'error')
    } finally {
      setBusy(false)
    }
  }
  return h(
    'span',
    { className: 'hs-inline-field-wrap' },
    h(
      'button',
      {
        type: 'button',
        className: 'hs-inline-field',
        title: `${field.label} · 点击修改`,
        onClick: open,
      },
      children,
    ),
    anchor
      ? h(
          Popover,
          { anchor, onClose: close, width: 340 },
          h(
            'div',
            { className: 'hs-col', style: { gap: 8 } },
            h('div', { className: 'hs-small hs-muted' }, field.label),
            h(FieldEditor, {
              field,
              value: draft,
              onChange: change,
              rules: rules || {},
              api,
              t,
              onEnter: (event) => { if (!event || event.key === 'Enter') void save() },
            }),
            error ? h('div', { className: 'hs-error hs-small' }, error) : null,
            h(
              'div',
              { className: 'hs-row', style: { gap: 6, justifyContent: 'flex-end' } },
              h(Btn, { size: 'small', onClick: close, disabled: busy }, t('detail.cancel')),
              h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: busy }, busy ? t('detail.saving') : t('detail.save')),
            ),
          ),
        )
      : null,
  )
}

function HeaderFieldsModal({ api, t, type = 'talent', rules, fields, onSaved, onClose }) {
  const defaults = (rules.headerFields && rules.headerFields[type]) || (type === 'job' ? ['domain', 'tags', 'location'] : ['domain', 'tags', 'city'])
  const candidates = (fields || []).filter(
    (field) =>
      !field.hidden &&
      !['name', 'title', 'default_resume'].includes(field.id) &&
      !field.archiveOnly &&
      field.type !== 'json' &&
      field.type !== 'longtext',
  )
  const [selected, setSelected] = useState(() => new Set(defaults))
  const subtitleDefaults = (rules.headerSubtitles && rules.headerSubtitles[type]) || []
  const [subtitleSelected, setSubtitleSelected] = useState(() => new Set(subtitleDefaults))
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const toggle = (id, checked) => {
    setSelected((prev) => {
      const next = new Set(prev)
      if (checked) next.add(id)
      else next.delete(id)
      return next
    })
    if (checked) setSubtitleSelected((prev) => { const next = new Set(prev); next.delete(id); return next })
  }
  const toggleSubtitle = (id, checked) => {
    setSubtitleSelected((prev) => {
      const next = new Set(prev)
      if (checked) next.add(id)
      else next.delete(id)
      return next
    })
    if (checked) setSelected((prev) => { const next = new Set(prev); next.delete(id); return next })
  }
  const save = async () => {
    setBusy(true)
    try {
      const next = JSON.parse(JSON.stringify(rules))
      next.headerFields = { ...(next.headerFields || {}), [type]: candidates.filter((field) => selected.has(field.id)).map((field) => field.id) }
      next.headerSubtitles = { ...(next.headerSubtitles || {}), [type]: candidates.filter((field) => subtitleSelected.has(field.id) && !selected.has(field.id)).map((field) => field.id) }
      const result = await api.call('rules/save', { rules: next })
      if (!result.ok) throw new Error((result.errors || []).join('\n'))
      if (typeof onSaved === 'function') await onSaved(next.headerFields[type])
      onClose()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: t('detail.titleFields'),
      onClose,
      width: 560,
      footer: [
        h(Btn, { key: 'c', onClick: onClose }, t('detail.cancel')),
        h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, t('detail.save')),
      ],
    },
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 8 } }, t('detail.titleFieldsHint')),
    h(
      'div',
      { className: 'hs-title-field-grid' },
      candidates.map((field) =>
        h(
          'label',
          { key: field.id, className: 'hs-title-field-item' },
          h('input', { type: 'checkbox', checked: selected.has(field.id), onChange: (event) => toggle(field.id, event.target.checked) }),
          h('span', null, field.label),
        ),
      ),
    ),
    h('div', { className: 'hs-small hs-muted', style: { marginTop: 14, marginBottom: 6 } }, '副标题字段（已选入标题字段的不能重复）'),
    h(
      'div',
      { className: 'hs-title-field-grid' },
      candidates.filter((field) => !selected.has(field.id)).map((field) =>
        h(
          'label',
          { key: `subtitle-${field.id}`, className: 'hs-title-field-item' },
          h('input', { type: 'checkbox', checked: subtitleSelected.has(field.id), onChange: (event) => toggleSubtitle(field.id, event.target.checked) }),
          h('span', null, field.label),
        ),
      ),
    ),
  )
}

const TALENT_TAB_DEFAULT_ORDER = ['resume', 'basic', 'pipelines', 'attachments', 'records', 'log']

function readTalentTabOrder() {
  try {
    if (typeof window === 'undefined') return TALENT_TAB_DEFAULT_ORDER
    const stored = JSON.parse(window.localStorage.getItem('hiresynapse.talentTabOrder') || 'null')
    if (!Array.isArray(stored)) return TALENT_TAB_DEFAULT_ORDER
    const order = stored.filter((id) => TALENT_TAB_DEFAULT_ORDER.includes(id))
    for (const id of TALENT_TAB_DEFAULT_ORDER) {
      if (!order.includes(id)) order.push(id)
    }
    return order
  } catch {
    return TALENT_TAB_DEFAULT_ORDER
  }
}

function saveTalentTabOrder(order) {
  try {
    window.localStorage.setItem('hiresynapse.talentTabOrder', JSON.stringify(order))
  } catch {}
}

function headerFactColor(field) {
  const colors = {
    phone: '#0EA5E9',
    email: '#0EA5E9',
    wechat: '#0EA5E9',
    current_title: '#1D9BF0',
    current_company: '#1D9BF0',
    city: '#14B8A6',
    years: '#8B5CF6',
    highest_degree: '#F59E0B',
    top_school: '#F59E0B',
    major: '#F59E0B',
    salary_current: '#10B981',
    salary_expected: '#10B981',
    availability: '#F59E0B',
    status: '#F91880',
    source: '#64748B',
  }
  if (colors[field.id]) return colors[field.id]
  if (field.type === 'number') return '#8B5CF6'
  if (field.type === 'date') return '#14B8A6'
  if (field.type === 'select' || field.type === 'multiselect') return '#F59E0B'
  if (field.type === 'phone' || field.type === 'email' || field.type === 'url') return '#0EA5E9'
  if (field.type === 'ref' || field.type === 'entity') return '#1D9BF0'
  return '#64748B'
}

function SkillPanel({ api, t, entity, rules, onChanged, wikiMode = false }) {
  const skills = (Array.isArray(rules && rules.skills) ? rules.skills : []).filter((skill) => { const category = skill.category || 'common'; return category === 'common' || category === entity.type })
  const [skillId, setSkillId] = useState(skills[0] ? skills[0].id : '')
  const [draft, setDraft] = useState('')
  const [editing, setEditing] = useState(false)
  const [busy, setBusy] = useState(false)
  const [saving, setSaving] = useState(false)
  const [refine, setRefine] = useState('')
  const [error, setError] = useState('')
  const toast = useToast()
  useEffect(() => {
    if (!skills.length) return
    if (!skills.some((skill) => skill.id === skillId)) setSkillId(skills[0].id)
  }, [rules, skillId])
  const generate = async (withRefine = false) => {
    if (!skillId) return
    setBusy(true)
    setError('')
    try {
      const value = await api.call('skills/generate', {
        entityId: entity.id,
        skillId,
        currentContent: withRefine ? draft : '',
        instruction: withRefine ? refine.trim() : '',
      })
      setDraft(String((value && value.content) || ''))
      setEditing(false)
      if (withRefine) setRefine('')
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  const save = async () => {
    if (!draft.trim()) return
    setSaving(true)
    try {
      const activeSkill = skills.find((skill) => skill.id === skillId) || {}
      const toWiki = activeSkill.destination === 'wiki' || (!activeSkill.destination || activeSkill.destination === 'auto') && wikiMode
      if (toWiki) {
        await api.call('wiki/append', {
          entityId: entity.id,
          title: `${activeSkill.title || t('detail.skill')} · ${t('company.aiSection')}`,
          content: draft,
          origin: 'ai',
          source: 'Skill',
        })
        toast(t('company.savedToWiki'))
      } else {
        await api.call('skill_records/save', { entityId: entity.id, skillId, content: draft })
        toast(t('detail.skillSaved'))
      }
      await onChanged()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setSaving(false)
    }
  }
  if (!skills.length) return h('div', { className: 'hs-empty-small' }, t('detail.skillNoSkills'))
  return h(
    'div',
    { className: 'hs-card' },
    h('div', { className: 'hs-row', style: { marginBottom: 6 } }, h('h3', { style: { margin: 0 } }, t('detail.skill')), h('span', { className: 'hs-spacer' })),
    h('div', { className: 'hs-small hs-muted', style: { marginBottom: 8 } }, t('detail.skillHint')),
    h(
      'div',
      { className: 'hs-row', style: { marginBottom: 10 } },
      h(Select, { value: skillId, onChange: setSkillId, options: skills.map((skill) => ({ value: skill.id, label: skill.title || skill.id })), className: 'is-small' }),
      h(Btn, { size: 'small', variant: 'primary', icon: 'sparkles', onClick: () => generate(false), disabled: busy || !skillId }, busy ? t('detail.generating') : t('detail.skillGenerate')),
    ),
    error ? h('div', { className: 'hs-error', style: { marginBottom: 8 } }, error) : null,
    draft
      ? h(
          'div',
          { className: 'hs-col hs-skill-result', style: { gap: 8 } },
          h(
            'div',
            { className: 'hs-row' },
            h('span', { className: 'hs-small hs-muted' }, t('detail.skillResult')),
            h('span', { className: 'hs-spacer' }),
            h(Btn, { size: 'small', variant: 'ghost', onClick: () => setEditing((value) => !value) }, editing ? t('detail.skillPreview') : t('detail.skillEdit')),
          ),
          editing
            ? h(TextArea, { value: draft, onChange: setDraft, rows: 12 })
            : h('div', { className: 'hs-prose', style: { maxHeight: 360, overflow: 'auto' } }, renderMarkdown(draft)),
          h(
            'div',
            { className: 'hs-row', style: { gap: 6 } },
            h(Input, { value: refine, onChange: setRefine, placeholder: t('detail.skillRefinePlaceholder'), onKeyDown: (event) => { if (event.key === 'Enter') { event.preventDefault(); void generate(true) } } }),
            h(Btn, { size: 'small', icon: 'sparkles', onClick: () => generate(true), disabled: busy || !refine.trim() }, t('detail.skillRefine')),
          ),
          h(
            'div',
            { className: 'hs-skill-actions' },
            h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: saving || !draft.trim() }, t('detail.skillSave')),
          ),
        )
      : h('div', { className: 'hs-empty-small' }, t('detail.skillEmpty')),
  )
}

function TalentSkillRecords({ api, t, entity, records, onChanged }) {
  const [editing, setEditing] = useState(null)
  const [draft, setDraft] = useState('')
  const [busy, setBusy] = useState(false)
  const [confirmRecord, setConfirmRecord] = useState(null)
  const toast = useToast()
  const save = async () => {
    if (!editing || !draft.trim()) return
    setBusy(true)
    try {
      await api.call('skill_records/update', { id: editing.id, content: draft })
      setEditing(null)
      toast(t('detail.saved'))
      await onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  const remove = async (record) => {
    try {
      await api.call('skill_records/delete', { id: record.id })
      await onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  if (!records.length) return h('div', { className: 'hs-empty-small' }, t('detail.skillRecordsEmpty'))
  return h(
    'div',
    { className: 'hs-skill-records' },
    records.map((record) =>
      h(
        'div',
        { key: record.id, className: 'hs-skill-record' },
        h(
          'div',
          { className: 'hs-skill-record-head' },
          h('span', { className: 'hs-skill-record-title' }, record.title || 'Skill'),
          h('span', { className: 'hs-small hs-muted' }, formatDate(record.created_at)),
          h('span', { className: 'hs-spacer' }),
          editing && editing.id === record.id
            ? null
            : h(IconBtn, { name: 'edit', size: 13, label: t('detail.skillRecordsEdit'), onClick: () => { setEditing(record); setDraft(record.content) } }),
          h(IconBtn, { name: 'trash', size: 13, label: t('common.delete'), onClick: () => setConfirmRecord(record) }),
        ),
        editing && editing.id === record.id
          ? h(
              'div',
              { className: 'hs-col', style: { gap: 6 } },
              h(TextArea, { value: draft, onChange: setDraft, rows: 10 }),
              h('div', { className: 'hs-row' }, h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', onClick: () => setEditing(null) }, t('common.cancel')), h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: busy || !draft.trim() }, t('detail.save'))),
            )
          : h('div', { className: 'hs-prose' }, renderMarkdown(record.content)),
      ),
    ),
    confirmRecord
      ? h(Confirm, {
          title: t('common.delete'),
          danger: true,
          t,
          onCancel: () => setConfirmRecord(null),
          onConfirm: () => { const record = confirmRecord; setConfirmRecord(null); void remove(record) },
          children: t('detail.skillRecordsEmpty'),
        })
      : null,
  )
}

function DeleteEntityModal({ api, t, entity, onClose, onDeleted }) {
  const [preview, setPreview] = useState(null)
  const [cascade, setCascade] = useState(false)
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  useEffect(() => {
    let cancelled = false
    setLoading(true)
    setError('')
    api.call('recycle/preview', { id: entity.id, cascade })
      .then((value) => { if (!cancelled) setPreview(value) })
      .catch((err) => { if (!cancelled) setError(String(err.message || err)) })
      .finally(() => { if (!cancelled) setLoading(false) })
    return () => { cancelled = true }
  }, [api, entity.id, cascade])
  const counts = (preview && preview.counts) || {}
  const requiresCascade = Boolean(preview && preview.requiresCascade)
  const confirm = async () => {
    if (requiresCascade && !cascade) return
    setBusy(true)
    setError('')
    try {
      await api.call('entities/delete', { id: entity.id, cascade: cascade || undefined })
      await onDeleted()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: t('detail.delete'),
      onClose,
      footer: [
        h(Btn, { key: 'c', onClick: onClose }, t('detail.cancel')),
        h(Btn, { key: 'd', variant: 'danger', onClick: confirm, disabled: busy || loading || (requiresCascade && !cascade) }, busy ? t('detail.deleting') : t('detail.delete')),
      ],
    },
    loading ? h(Spinner, null) : error ? h('div', { className: 'hs-error' }, error) : h(
      'div',
      { className: 'hs-col', style: { gap: 10 } },
      h('div', null, t('detail.deleteConfirm', { name: entity.title })),
      h('div', { className: 'hs-small hs-muted' }, t('detail.deleteRecycleHint')),
      counts.entities
        ? h('div', { className: 'hs-small' }, t('detail.deleteCounts', {
            entities: counts.entities || 0,
            jobs: counts.jobs || 0,
            pipelines: counts.pipelines || 0,
            documents: counts.documents || 0,
            notes: counts.notes || 0,
            files: counts.files || 0,
          }))
        : null,
      requiresCascade
        ? h(
            'label',
            { className: 'hs-row', style: { gap: 7, alignItems: 'flex-start' } },
            h('input', { type: 'checkbox', checked: cascade, onChange: (event) => setCascade(event.target.checked), style: { marginTop: 3 } }),
            h('span', { className: 'hs-small' }, t('detail.deleteCascade', { n: (preview.jobs || []).length })),
          )
        : null,
      requiresCascade && !cascade ? h('div', { className: 'hs-small hs-warning' }, t('detail.deleteBlocked')) : null,
    ),
  )
}

function subtitleText(type, fields, data, rules, headerIds) {
  const configured = (rules.headerSubtitles && Array.isArray(rules.headerSubtitles[type]))
    ? rules.headerSubtitles[type]
    : (type === 'talent' ? ['current_title', 'current_company'] : type === 'job' ? ['client'] : ['website'])
  const hidden = new Set(Array.isArray(headerIds) ? headerIds : [])
  const defs = new Map((fields || []).map((field) => [field.id, field]))
  const parts = []
  for (const fieldId of configured) {
    if (hidden.has(fieldId)) continue
    const field = defs.get(fieldId)
    if (!field || field.hidden) continue
    const value = data ? data[fieldId] : undefined
    const text = valueLabel(value)
    if (text) parts.push(text)
  }
  return parts.join(' · ')
}

function TalentDetail({ api, t, rules, bootstrap, route, onBack, onOpen, onChanged, companionOpen, onNavigate }) {
  const detail = useDetail(api, 'talent', route.id)
  const [editing, setEditing] = useState(false)
  const [merging, setMerging] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [adding, setAdding] = useState(false)
  const [tab, setTab] = useState('basic')
  const [tabOrder, setTabOrder] = useState(readTalentTabOrder)
  const [dragTab, setDragTab] = useState('')
  const [dragOverTab, setDragOverTab] = useState('')
  const [notesOpen, setNotesOpen] = useState(true)
  const [asideTab, setAsideTab] = useState('notes')
  const [hrefEditor, setHrefEditor] = useState(false)
  const [tagging, setTagging] = useState(false)
  const [sourcingOpen, setSourcingOpen] = useState(false)
  const [actionsMenu, setActionsMenu] = useState(null)
  const [asideWidth, setAsideWidth] = useState(() => {
    try {
      if (typeof window === 'undefined') return 320
      const value = Number(window.localStorage.getItem('hiresynapse.talentAsideWidth'))
      return Number.isFinite(value) && value >= 260 && value <= 640 ? value : 320
    } catch {
      return 320
    }
  })
  const toast = useToast()
  if (detail.loading && !detail.data) return h('div', { className: 'hs-page' }, h(Spinner, null))
  if (detail.error && !detail.data) {
    return h('div', { className: 'hs-page' }, h('div', { className: 'hs-error' }, detail.error), h(Btn, { onClick: detail.reload }, t('app.retry')))
  }
  const entity = detail.data.entity
  const fields = currentFields(rules, 'talent', detail.data.fields)
  const data = entity.data || {}
  const subtitle = subtitleText('talent', fields, data, rules, (rules.headerFields && rules.headerFields.talent) || ['domain', 'tags', 'city'])
  const runAutoTag = async () => {
    if (tagging) return
    setTagging(true)
    try {
      const result = await api.call('tags/auto', { id: entity.id, deep: true, overwrite: true })
      await detail.reload()
      onChanged()
      toast(t('detail.tagDone', { n: (result.tags || []).length }))
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setTagging(false)
    }
  }
  const toggleArchive = async () => {
    try {
      const archived = Boolean(entity.archived_at)
      if (archived) await api.call('archive/restore', { kind: entity.type, id: entity.id })
      else await api.call('archive/entity', { id: entity.id })
      setActionsMenu(null)
      await detail.reload()
      await onChanged()
      toast(archived ? '已恢复归档' : '已归档')
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const headerActionDefs = {
    pipeline: { id: 'pipeline', icon: 'briefcase', label: t('detail.addToPipeline'), run: () => setAdding(true) },
    titleFields: { id: 'titleFields', icon: 'columns', label: t('detail.titleFields'), run: () => setHrefEditor(true) },
    aiTag: { id: 'aiTag', icon: 'tag', label: tagging ? t('detail.tagging') : t('detail.aiTag'), run: () => void runAutoTag(), disabled: tagging },
    edit: { id: 'edit', icon: 'edit', label: t('detail.edit'), run: () => setEditing(true) },
    merge: { id: 'merge', icon: 'merge', label: t('detail.merge'), run: () => setMerging(true) },
    delete: { id: 'delete', icon: 'trash', label: t('detail.delete'), run: () => setConfirmDelete(true) },
    headerFields: { id: 'headerFields', icon: 'columns', label: t('detail.titleFields'), run: () => setHrefEditor(true) },
  }
  const menuActions = [
    headerActionDefs.pipeline,
    { id: 'sourcing', icon: 'search', label: '加入寻访职位', run: () => setSourcingOpen(true) },
    headerActionDefs.edit,
    headerActionDefs.aiTag,
    headerActionDefs.headerFields,
    headerActionDefs.merge,
    { id: 'archive', icon: 'folder', label: entity.archived_at ? '恢复归档' : '归档', run: toggleArchive },
    headerActionDefs.delete,
  ].filter((action) => action && action.label)
  const titleFieldIds = (rules.headerFields && rules.headerFields.talent) || ['domain', 'tags', 'city']
  const titleFieldSet = fields.filter((field) => titleFieldIds.includes(field.id) && !field.hidden)
  const headerFacts = titleFieldSet
    .map((field) => {
      let display = null
      if (field.type === 'taxonomy_domain') {
        display = data[field.id] ? h(DomainPill, { taxonomy: rules.taxonomy, value: data[field.id] }) : null
      } else if (field.type === 'taxonomy') {
        const value = Array.isArray(data[field.id]) ? data[field.id] : []
        display = value.length ? h(TaxonomyPills, { taxonomy: rules.taxonomy, value, showDomain: false, primaryDomain: data.domain, max: 3 }) : null
      } else {
        const value = formatFieldValue(field, data[field.id])
        display = value ? h('span', { className: 'hs-header-fact', style: { '--fact-color': headerFactColor(field) } }, value) : null
      }
      if (!display) return null
      return h(InlineHeaderField, {
        key: field.id,
        api, t, entity, field, rules,
        value: data[field.id],
        onChanged: async () => { await detail.reload(); onChanged() },
      }, display)
    })
    .filter(Boolean)
  const startResize = (event) => {
    event.preventDefault()
    const startX = event.clientX
    const startWidth = asideWidth
    let width = startWidth
    const onMove = (moveEvent) => {
      width = Math.max(260, Math.min(640, startWidth + (startX - moveEvent.clientX)))
      setAsideWidth(width)
    }
    const onUp = () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      try {
        window.localStorage.setItem('hiresynapse.talentAsideWidth', String(width))
      } catch {}
    }
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }
  const tabs = [
    { id: 'profile', label: t('profile.archive') },
    { id: 'jobs', label: t('detail.openJobs') },
    { id: 'processes', label: t('detail.processes') },
    { id: 'files', label: t('detail.files') },
    { id: 'log', label: t('detail.log') },
  ]
  const tabDefs = {
    basic: { id: 'basic', label: t('detail.basicInfo') },
    resume: { id: 'resume', label: t('detail.originalResume') },
    pipelines: { id: 'pipelines', label: t('detail.pipelinesTab') },
    attachments: { id: 'attachments', label: t('detail.attachments') },
    records: { id: 'records', label: t('detail.records') },
    log: { id: 'log', label: t('detail.log') },
  }
  const tabLabels = tabOrder.map((id) => tabDefs[id]).filter(Boolean)
  const moveTab = (source, target) => {
    if (!source || !target || source === target) return
    setTabOrder((prev) => {
      const next = prev.slice()
      const from = next.indexOf(source)
      const to = next.indexOf(target)
      if (from < 0 || to < 0) return prev
      next.splice(from, 1)
      next.splice(to, 0, source)
      saveTalentTabOrder(next)
      return next
    })
  }
  return h(
    'div',
    { className: 'hs-page hs-talent-page' },
    h(
      'div',
      { className: 'hs-page-head' },
      h(
        'div',
        { style: { minWidth: 0, flex: 1 } },
        h(
          'div',
          { className: 'hs-crumb' },
          h(
            'button',
            { type: 'button', className: 'hs-crumb-back', onClick: onBack },
            h(Icon, { name: 'arrowLeft', size: 13 }),
            h('span', null, t('nav.talent')),
          ),
          h('span', { className: 'hs-spacer' }),
          h(IconBtn, { name: 'more', label: t('detail.moreActions'), onClick: (event) => setActionsMenu(event.currentTarget) }),
          h(IconBtn, { name: 'close', label: '关闭', onClick: onBack }),
        ),
        h('h2', { className: 'hs-crumb-current', style: { marginTop: 6 } }, entity.title),
        subtitle ? h('div', { className: 'hs-sub', style: { marginTop: 4 } }, subtitle) : null,
        headerFacts.length ? h('div', { className: 'hs-header-facts' }, headerFacts) : null,
        recordTimesEnabled(bootstrap && bootstrap.settings)
          ? h(RecordTimestamps, { t, createdAt: entity.created_at, updatedAt: entity.updated_at })
          : null,
      ),
    ),
    detail.error ? h('div', { className: 'hs-error', style: { marginBottom: 10 } }, detail.error) : null,
    h(
      'div',
      { className: 'hs-detail hs-talent-detail', style: { marginTop: 20 } },
      h(
        'div',
        { className: 'hs-detail-main' },
        h(
          'div',
          { className: 'hs-tabs', role: 'tablist' },
          tabLabels.map((entry) =>
            h(
              'button',
              {
                key: entry.id,
                type: 'button',
                role: 'tab',
                draggable: true,
                'aria-selected': tab === entry.id,
                className: cls(
                  'hs-tab',
                  tab === entry.id && 'is-active',
                  dragTab === entry.id && 'is-dragging',
                  dragOverTab === entry.id && 'is-drag-over',
                ),
                onClick: () => setTab(entry.id),
                onDragStart: (event) => {
                  setDragTab(entry.id)
                  try {
                    event.dataTransfer.effectAllowed = 'move'
                    event.dataTransfer.setData('text/plain', entry.id)
                  } catch {}
                },
                onDragOver: (event) => {
                  event.preventDefault()
                  try {
                    event.dataTransfer.dropEffect = 'move'
                  } catch {}
                  setDragOverTab(entry.id)
                },
                onDragLeave: () => setDragOverTab((value) => (value === entry.id ? '' : value)),
                onDrop: (event) => {
                  event.preventDefault()
                  let source = ''
                  try {
                    source = event.dataTransfer.getData('text/plain')
                  } catch {}
                  moveTab(source || dragTab, entry.id)
                  setDragTab('')
                  setDragOverTab('')
                },
                onDragEnd: () => {
                  setDragTab('')
                  setDragOverTab('')
                },
              },
              entry.label,
            ),
          ),
        ),
        tab === 'basic'
          ? h(TalentProfileTab, { api, t, entity, fields, data, rules, outputs: detail.data.outputs, onChanged: detail.reload })
          : tab === 'resume'
              ? h(TalentResumeTab, { key: entity.id, api, t, detail: detail.data, data, onChanged: detail.reload })
              : tab === 'attachments'
                ? h(TalentAttachmentsTab, { api, t, entity, detail: detail.data, onChanged: detail.reload })
                : tab === 'records'
                  ? h(TalentSkillRecords, { api, t, entity, records: detail.data.skillRecords || [], onChanged: detail.reload })
                  : tab === 'log'
                  ? h(EntityActivityTimeline, {
                      api,
                      t,
                      entityId: entity.id,
                      fields,
                      version: `${entity.updated_at}|${(detail.data.pipelines || []).map((pipeline) => pipeline.updated_at).join(',')}`,
                    })
                  : h(
                      'div',
                      { className: 'hs-col', style: { gap: 10 } },
                      h('h3', { style: { margin: 0 } }, t('detail.processes')),
                      h(ProcessList, { api, t, pipelines: detail.data.pipelines, onOpen, rules, context: 'talent' }),
                    ),
      ),
      notesOpen
        ? h('div', {
            className: 'hs-detail-resizer',
            role: 'separator',
            'aria-orientation': 'vertical',
            title: t('detail.resizeAside'),
            onMouseDown: startResize,
            onDoubleClick: () => setAsideWidth(320),
          })
        : null,
      notesOpen
        ? h(
            'div',
            { className: 'hs-detail-aside', style: { '--hs-aside-width': `${asideWidth}px` } },
            h(
              'div',
              { className: 'hs-detail-aside-head hs-aside-tabs' },
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'notes' && 'is-active'), onClick: () => setAsideTab('notes') }, t('detail.notesTab')),
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'skill' && 'is-active'), onClick: () => setAsideTab('skill') }, t('detail.skill')),
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'import' && 'is-active'), onClick: () => setAsideTab('import') }, '导入'),
              h('span', { className: 'hs-spacer' }),
              h(IconBtn, { name: 'panelLeft', label: t('detail.collapseAside'), onClick: () => setNotesOpen(false) }),
            ),
            asideTab === 'notes'
              ? h(NotesPanel, {
                  key: `notes-${entity.id}`,
                  api,
                  t,
                  hideTitle: true,
                  unified: true,
                  scopeType: 'entity',
                  scopeId: entity.id,
                  notes: detail.data.notes,
                  onChanged: detail.reload,
                })
              : asideTab === 'import'
                ? h(ImportPanel, { api, t, rules, embedded: true, targetType: 'talent', targetId: entity.id, targetTitle: entity.title, onClose: () => setAsideTab('notes'), onApplied: async () => { await detail.reload(); onChanged() } })
                : h(SkillPanel, { api, t, entity, rules, onChanged: detail.reload }),
          )
        : h(
            'div',
            { className: 'hs-detail-rail' },
            h(IconBtn, { name: 'panelLeft', label: t('detail.expandAside'), onClick: () => setNotesOpen(true) }),
          ),
    ),
    hrefEditor ? h(HeaderFieldsModal, { api, t, rules, fields, onSaved: () => onChanged(), onClose: () => setHrefEditor(false) }) : null,
    editing ? h(EditFieldsModal, { api, t, entity, fields, rules, onClose: () => setEditing(false), onSaved: () => { detail.reload(); onChanged() } }) : null,
    merging ? h(MergeModal, { api, t, type: 'talent', currentId: entity.id, currentTitle: entity.title, onClose: () => setMerging(false), onMerged: (target) => { onChanged(); onOpen({ name: 'detail', type: 'talent', id: target.id }) } }) : null,
    adding ? h(AddPipelineModal, { api, t, rules, mode: 'talent', fixed: { id: entity.id, label: entity.title }, onClose: () => setAdding(false), onCreated: () => { detail.reload(); onChanged() } }) : null,
    confirmDelete
      ? h(DeleteEntityModal, {
          api, t, entity,
          onClose: () => setConfirmDelete(false),
          onDeleted: async () => { await onChanged(); onBack() },
        })
      : null,
    sourcingOpen ? h(SourcingModal, { api, t, talent: { id: entity.id, label: entity.title }, onClose: () => setSourcingOpen(false) }) : null,
    actionsMenu
      ? h(
          Popover,
          { anchor: actionsMenu, onClose: () => setActionsMenu(null), width: 220 },
          h('h4', null, t('detail.moreActions')),
          menuActions.map((action) =>
            h(
              'button',
              {
                key: action.id,
                type: 'button',
                className: cls('hs-menu-item', action.id === 'delete' && 'is-danger'),
                disabled: action.disabled,
                onClick: () => {
                  setActionsMenu(null)
                  action.run()
                },
              },
              h(Icon, { name: action.icon, size: 15 }),
              h('span', null, action.label),
            ),
          ),
        )
      : null,
  )
}

function transformMarkdownSelection(text, start, end, action) {
  const source = String(text || '')
  const length = source.length
  const rawStart = Math.max(0, Math.min(length, Number.isFinite(Number(start)) ? Number(start) : length))
  const rawEnd = Math.max(rawStart, Math.min(length, Number.isFinite(Number(end)) ? Number(end) : rawStart))
  const lineStartAt = (pos) => source.lastIndexOf('\n', Math.max(0, pos - 1)) + 1
  const lineEndAt = (pos) => { const index = source.indexOf('\n', pos); return index < 0 ? length : index }
  const insertTemplate = (template, placeholder = '') => {
    const before = source.slice(0, rawStart)
    const after = source.slice(rawStart)
    const prefix = before && !before.endsWith('\n') ? '\n' : ''
    const suffix = after && !after.startsWith('\n') ? '\n' : ''
    const offset = before.length + prefix.length
    const at = placeholder ? template.indexOf(placeholder) : -1
    return {
      value: `${before}${prefix}${template}${suffix}${after}`,
      selectionStart: offset + (at >= 0 ? at : template.length),
      selectionEnd: offset + (at >= 0 ? at + placeholder.length : template.length),
    }
  }
  if (action === 'hr') return insertTemplate('---\n')
  let rangeStart = rawStart
  let rangeEnd = rawEnd
  if (rangeStart === rangeEnd) {
    const lineStart = lineStartAt(rawStart)
    const lineEnd = lineEndAt(rawStart)
    if (!source.slice(lineStart, lineEnd).trim()) {
      if (action === 'heading') return insertTemplate('## 标题', '标题')
      if (action === 'tip') return insertTemplate('> [!TIP]\n> 重点内容', '重点内容')
      if (action === 'note') return insertTemplate('> [!NOTE]\n> 一句话定位', '一句话定位')
      if (action === 'list') return insertTemplate('- 列表项', '列表项')
      if (action === 'tags') return insertTemplate('- #标签1 #标签2', '标签1 #标签2')
      return { value: source, selectionStart: rawStart, selectionEnd: rawEnd }
    }
    rangeStart = lineStart
    rangeEnd = lineEnd
  } else {
    rangeStart = lineStartAt(rawStart)
    rangeEnd = lineEndAt(Math.max(rawStart, rawEnd - 1))
  }
  const block = source.slice(rangeStart, rangeEnd)
  let replacement = block
  if (action === 'heading') {
    replacement = block.split('\n').map((line) => line.trim() ? line.replace(/^(\s*)(?:#{1,6}\s+)?/, '$1## ') : line).join('\n')
  } else if (action === 'list') {
    replacement = block.split('\n').map((line) => line.trim() ? line.replace(/^(\s*)(?:[-*+]\s+)?/, '$1- ') : line).join('\n')
  } else if (action === 'tip' || action === 'note') {
    const quoted = block.split('\n').map((line) => line.trim() ? `> ${line}` : '>').join('\n')
    replacement = `> [!${action === 'tip' ? 'TIP' : 'NOTE'}]\n${quoted}`
  } else if (action === 'tags') {
    const tags = block.split(/[\s,，、;；]+/).map((item) => item.trim()).filter(Boolean).map((item) => item.startsWith('#') ? item : `#${item}`)
    replacement = tags.length ? `- ${tags.join(' ')}` : block
  }
  return {
    value: source.slice(0, rangeStart) + replacement + source.slice(rangeEnd),
    selectionStart: rangeStart,
    selectionEnd: rangeStart + replacement.length,
  }
}

function applyMarkdownActionToTextarea(ref, value, setValue, action) {
  const node = ref && ref.current
  const start = node && typeof node.selectionStart === 'number' ? node.selectionStart : String(value || '').length
  const end = node && typeof node.selectionEnd === 'number' ? node.selectionEnd : start
  const result = transformMarkdownSelection(value, start, end, action)
  setValue(result.value)
  const restore = () => {
    const current = ref && ref.current
    if (!current) return
    current.focus()
    try { current.setSelectionRange(result.selectionStart, result.selectionEnd) } catch {}
  }
  if (typeof window !== 'undefined') window.setTimeout(restore, 0)
}

const JOB_GROUP_COLORS = { '原始JD': '#b45309', '职位详情': '#4f46e5', '寻访策略': '#059669' }
const JOB_GROUP_FALLBACK = ['#4f46e5', '#059669', '#d97706', '#0284c7', '#7c3aed']

function jobGroupColor(name, index) {
  return JOB_GROUP_COLORS[name] || JOB_GROUP_FALLBACK[index % JOB_GROUP_FALLBACK.length]
}

function JobArchiveTab({ api, t, entity, rules, data, history = [], onChanged }) {
  const toast = useToast()
  const templates = (rules && rules.contentTemplates && Array.isArray(rules.contentTemplates.job)) ? rules.contentTemplates.job : []
  const stored = Array.isArray(data.profile_cards) ? data.profile_cards : []
  const [editing, setEditing] = useState(null)
  const [draft, setDraft] = useState('')
  const draftRef = useRef(null)
  const [editorMode, setEditorMode] = useState('edit')
  const [busy, setBusy] = useState(false)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [historyExpanded, setHistoryExpanded] = useState('')
  const findCard = (template) => stored.find((card) => card && (card.slug === template.slug || card.id === `job-${template.slug}` || String(card.title || '') === template.title)) || null
  const groups = []
  templates.forEach((template, index) => {
    const name = String(template.group || '其他').trim() || '其他'
    let group = groups.find((entry) => entry.name === name)
    if (!group) { group = { name, items: [], color: jobGroupColor(name, groups.length) }; groups.push(group) }
    group.items.push({ template, index, card: findCard(template) })
  })
  const scrollToGroup = (index) => { const node = document.getElementById(`job-archive-group-${index}`); if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const beginEdit = (template) => { const card = findCard(template); setEditing(template); setDraft(card ? card.content || '' : ''); setEditorMode('edit') }
  const save = async () => {
    if (!editing) return
    setBusy(true)
    try {
      await api.call('job/archive/save', { entityId: entity.id, slug: editing.slug, content: draft })
      setEditing(null)
      await onChanged()
      toast('已保存')
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  const restore = async (item) => {
    const slug = item.after && item.after.slug
    if (!slug || !item.before) return
    try {
      await api.call('job/archive/save', { entityId: entity.id, slug, content: item.before.content || '' })
      await onChanged()
      toast('已恢复到该版本')
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const historyItems = [...(Array.isArray(history) ? history : [])].sort((left, right) => String(right.created_at || '').localeCompare(String(left.created_at || '')))
  const historyText = (value) => {
    if (!value) return '无'
    const title = value.title ? `${value.title}\n` : ''
    return `${title}${value.content || ''}`.slice(0, 1400) || '无'
  }
  const applyEditorAction = (action) => applyMarkdownActionToTextarea(draftRef, draft, setDraft, action)
  return h('div', { className: 'hs-job-archive hs-job-archive-v2' },
    h('div', { className: 'hs-company-anchor-bar hs-job-archive-bar' },
      h('div', { className: 'hs-company-anchor-nav hs-job-archive-nav' },
        groups.map((group, index) => h('button', { key: group.name, type: 'button', className: 'hs-company-anchor-pill hs-job-archive-pill', onClick: () => scrollToGroup(index) },
          h('span', { className: 'hs-company-anchor-dot', style: { background: group.color } }),
          h('span', null, group.name),
          h('span', { className: 'hs-job-archive-pill-count' }, group.items.length),
        )),
      ),
      h('button', { type: 'button', className: 'hs-company-history-trigger', title: `变更历史 ${historyItems.length} 条`, 'aria-label': '变更历史', onClick: () => setHistoryOpen(true) }, h(Icon, { name: 'clock', size: 16 }), historyItems.length ? h('span', { className: 'hs-company-history-trigger-count' }, historyItems.length > 99 ? '99+' : historyItems.length) : null),
    ),
    groups.length === 0 ? h('div', { className: 'hs-empty-small' }, '请在后台「内容模板 → 职位」中配置职位档案章节') : null,
    h('div', { className: 'hs-job-dossier' },
      groups.map((group, groupIndex) => h('section', { key: group.name, id: `job-archive-group-${groupIndex}`, className: 'hs-job-dossier-group', style: { '--group-color': group.color } },
        h('div', { className: 'hs-job-dossier-group-head' },
          h('span', { className: 'hs-job-dossier-group-mark' }),
          h('h3', null, group.name),
          h('span', { className: 'hs-job-dossier-group-line' }),
        ),
        h('div', { className: 'hs-job-dossier-list' }, group.items.map(({ template, card }) => {
          const content = card ? String(card.content || '').trim() : ''
          const title = template.title || template.slug
          const titleless = group.items.length === 1 && title === group.name
          return h('article', {
            key: template.slug, id: `job-archive-${template.slug}`, className: cls('hs-job-dossier-row', titleless && 'is-titleless'), role: 'button', tabIndex: 0, title: '点击编辑',
            onClick: () => beginEdit(template),
            onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') beginEdit(template) },
          },
            titleless ? null : h('div', { className: 'hs-job-dossier-label' },
              h('div', { className: 'hs-job-dossier-label-text' }, h('h4', null, title)),
            ),
            h('div', { className: 'hs-job-dossier-body' },
              content
                ? h('div', { className: `hs-prose hs-job-dossier-content ${template.slug === 'original_jd' ? 'is-original' : ''}` }, renderMarkdown(content, { rich: true }))
                : h('div', { className: 'hs-job-dossier-empty' }, '—'),
            ),
          )
        }))),
      )),
    historyOpen ? h('div', { className: 'hs-company-history-layer' },
      h('div', { className: 'hs-company-history-backdrop', onClick: () => setHistoryOpen(false) }),
      h('aside', { className: 'hs-company-history-drawer' },
        h('div', { className: 'hs-company-history-head' },
          h('div', { className: 'hs-row', style: { gap: 6 } }, h('h2', { style: { margin: 0, fontSize: 17 } }, '职位档案变更记录'), h('span', { className: 'hs-company-history-count' }, `${historyItems.length} 条`)),
          h('button', { type: 'button', className: 'hs-company-history-close', onClick: () => setHistoryOpen(false) }, h(Icon, { name: 'close', size: 18 })),
        ),
        h('div', { className: 'hs-company-history-body' }, historyItems.length === 0 ? h('div', { className: 'hs-empty-small' }, '暂无变更记录') : historyItems.map((item) => {
          const expanded = historyExpanded === item.id
          const slug = item.after && item.after.slug
          return h('article', { key: item.id, className: 'hs-company-history-card' },
            h('div', { className: 'hs-row hs-wrap', style: { gap: 6 } },
              h('span', { className: 'hs-company-history-kind', style: { color: '#4f46e5', background: '#4f46e514', borderColor: '#4f46e533' } }, '职位档案'),
              h('span', { className: 'hs-tiny hs-muted' }, formatDateTime(item.created_at)),
              h('span', { className: 'hs-spacer' }),
              item.before && slug ? h(Btn, { size: 'small', icon: 'refresh', onClick: () => void restore(item) }, '恢复到该版本') : null,
            ),
            h('div', { className: 'hs-company-history-summary' }, item.summary || '更新职位档案'),
            h('button', { type: 'button', className: 'hs-company-history-expand', onClick: () => setHistoryExpanded(expanded ? '' : item.id) }, `${expanded ? '收起' : '查看'}变更前后快照 ${expanded ? '⌃' : '⌄'}`),
            expanded ? h('div', { className: 'hs-company-history-diff' },
              h('div', { className: 'hs-company-history-before' }, h('div', { className: 'hs-company-history-diff-title' }, '变更前（BEFORE）'), h('div', { className: 'hs-company-history-diff-text' }, historyText(item.before))),
              h('div', { className: 'hs-company-history-after' }, h('div', { className: 'hs-company-history-diff-title' }, '变更后（AFTER）'), h('div', { className: 'hs-company-history-diff-text' }, historyText(item.after))),
            ) : null,
          )
        })),
      ),
    ) : null,
    editing ? h(Modal, {
      title: `${editing.group || '职位档案'} · ${editing.title || editing.slug}`, onClose: () => setEditing(null), width: 860,
      bodyClassName: 'hs-job-editor-modal-body',
      footer: [h(Btn, { key: 'c', onClick: () => setEditing(null) }, t('common.cancel')), h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, t('detail.save'))],
    },
      h('div', { className: 'hs-job-editor', style: { '--group-color': jobGroupColor(editing.group, 0) } },
        h('div', { className: 'hs-job-editor-top' },
          h('div', { className: 'hs-job-editor-tabs' },
            h('button', { type: 'button', className: cls('hs-job-editor-tab', editorMode === 'edit' && 'is-active'), onClick: () => setEditorMode('edit') }, '编辑'),
            h('button', { type: 'button', className: cls('hs-job-editor-tab', editorMode === 'preview' && 'is-active'), onClick: () => setEditorMode('preview') }, '预览'),
          ),
          editorMode === 'edit' ? h('div', { className: 'hs-job-editor-tools' },
            h('button', { type: 'button', className: 'hs-job-editor-tool', onClick: () => applyEditorAction('heading') }, '标题'),
            h('button', { type: 'button', className: 'hs-job-editor-tool', onClick: () => applyEditorAction('tip') }, '重点'),
            h('button', { type: 'button', className: 'hs-job-editor-tool', onClick: () => applyEditorAction('list') }, '列表'),
          ) : null,
        ),
        editorMode === 'edit'
          ? h('div', { className: 'hs-job-editor-pane' },
              h(TextArea, { textareaRef: draftRef, className: 'hs-job-editor-textarea', value: draft, onChange: setDraft, rows: 18, autoFocus: true, placeholder: '开始填写…' }),
            )
          : h('div', { className: 'hs-job-editor-preview hs-prose' }, draft ? renderMarkdown(draft, { rich: true }) : h('div', { className: 'hs-job-editor-empty' }, h(Icon, { name: 'file', size: 20 }))),
      ),
    ) : null,
  )
}

function SourcingModal({ api, t, job = null, talent = null, onClose, onDone }) {
  const toast = useToast()
  const [selected, setSelected] = useState(null)
  const [busy, setBusy] = useState(false)
  const targetType = talent ? 'job' : 'talent'
  const save = async () => {
    if (!selected) return
    setBusy(true)
    try {
      const result = await api.call('sourcing/add', talent ? { talentId: talent.id, jobId: selected.id } : { jobId: job.id, talentId: selected.id })
      toast(result.existed ? '该人选已在这个职位的寻访列表中' : (talent ? '已加入寻访职位' : '已加入寻访列表'))
      if (onDone) await onDone(result)
      onClose()
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h(Modal, {
    title: talent ? '加入寻访职位' : '添加寻访人选', onClose, width: 500,
    footer: [h(Btn, { key: 'c', onClick: onClose }, t('common.cancel')), h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy || !selected }, '加入寻访')],
  }, h('div', { className: 'hs-col', style: { gap: 8 } },
    h('div', { className: 'hs-field' },
      h('label', null, targetType === 'job' ? '选择职位' : '选择人才'),
      selected ? h(Chip, { onRemove: () => setSelected(null) }, selected.label) : h(EntityRefPicker, { api, type: targetType, value: selected, onChange: setSelected, t, autoFocus: true }),
    ),
  ))
}

const SOURCING_STATUSES = [
  { value: 'pending', label: '待联系', color: '#64748b' },
  { value: 'contacted', label: '已联系', color: '#2563eb' },
  { value: 'interested', label: '有意向', color: '#059669' },
  { value: 'not_interested', label: '不考虑', color: '#94a3b8' },
]
const SOURCING_STATUS_MAP = Object.fromEntries(SOURCING_STATUSES.map((entry) => [entry.value, entry]))

function SourcingMatchDialog({ api, t, row, job, onClose }) {
  const toast = useToast()
  const [outputs, setOutputs] = useState([])
  const [loading, setLoading] = useState(true)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [confirmOutput, setConfirmOutput] = useState(null)
  const load = useCallback(async () => {
    setLoading(true)
    try {
      const value = await api.call('ai/outputs', { scopeType: 'sourcing', scopeId: row.id })
      setOutputs(Array.isArray(value) ? value : [])
      setError('')
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setLoading(false)
    }
  }, [api, row.id])
  useEffect(() => { void load() }, [load])
  const generate = async () => {
    if (busy) return
    setBusy(true)
    setError('')
    try {
      await api.call('ai/generate', { scopeType: 'sourcing', scopeId: row.id, kind: 'match' })
      await load()
      toast('寻访匹配已生成')
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  const remove = async (output) => {
    try {
      await api.call('ai/output/delete', { id: output.id })
      setConfirmOutput(null)
      await load()
    } catch (err) {
      toast(String(err.message || err), 'error')
    }
  }
  const copy = (output) => {
    void copyText(output.content)
    toast(t('detail.copied'))
  }
  const shown = outputs.slice(0, 5)
  return h(Modal, {
    title: `寻访匹配 · ${row.talentTitle || '人才'}`,
    onClose,
    width: 760,
    footer: [
      h(Btn, { key: 'c', onClick: onClose }, '关闭'),
      h(Btn, { key: 'g', variant: 'primary', icon: 'sparkles', onClick: generate, disabled: busy || loading }, busy ? '生成中…' : outputs.length ? '重新匹配' : '生成匹配分析'),
    ],
  }, h('div', { className: 'hs-col', style: { gap: 10 } },
    h('div', { className: 'hs-small hs-muted' }, `基于「${row.talentTitle || '该人才'}」×「${job.title || '当前职位'}」的寻访资料生成，不要求先加入流程。`),
    loading
      ? h('div', { className: 'hs-empty-small' }, h(Spinner, { size: 16 }))
      : error
        ? h('div', { className: 'hs-error' }, error)
        : shown.length
          ? shown.map((output) => h('div', { key: output.id, className: 'hs-ai-output' },
              h('div', { className: 'hs-ai-meta' },
                h(Chip, { tone: 'accent' }, '寻访匹配'),
                h('span', null, formatDate(output.created_at)),
                output.model ? h('span', { className: 'hs-faint hs-ellipsis' }, output.model) : null,
                h('span', { className: 'hs-spacer' }),
                h(IconBtn, { name: 'copy', size: 13, label: t('detail.copy'), onClick: () => copy(output) }),
                h(IconBtn, { name: 'trash', size: 13, label: t('common.delete'), onClick: () => setConfirmOutput(output) }),
              ),
              h('div', { className: 'hs-prose' }, renderMarkdown(output.content)),
            ))
          : h('div', { className: 'hs-empty-small' }, '还没有寻访匹配结果，点击下方「生成匹配分析」。'),
    outputs.length > shown.length ? h('div', { className: 'hs-small hs-muted' }, `仅显示最近 ${shown.length} 条结果。`) : null,
    confirmOutput ? h(Confirm, {
      title: t('common.delete'), danger: true, t,
      onCancel: () => setConfirmOutput(null),
      onConfirm: () => { void remove(confirmOutput) },
    }, t('detail.deleteOutputConfirm')) : null,
  ))
}

function JobSourcingTab({ api, t, rules, job, onOpen }) {
  const toast = useToast()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [addOpen, setAddOpen] = useState(false)
  const [removeTarget, setRemoveTarget] = useState(null)
  const [matchTarget, setMatchTarget] = useState(null)
  const [filter, setFilter] = useState('all')
  const [updatingId, setUpdatingId] = useState('')
  const [joiningId, setJoiningId] = useState('')
  const load = useCallback(async () => {
    setLoading(true)
    try { setRows(await api.call('sourcing/list', { jobId: job.id })); setError('') } catch (err) { setError(String(err.message || err)) } finally { setLoading(false) }
  }, [api, job.id])
  useEffect(() => { void load() }, [load])
  const stages = (rules && rules.stages) || []
  const stageLabel = (row) => { if (!row.pipeline) return ''; const stage = stages.find((entry) => entry.id === row.pipeline.stage); return stage ? stage.label || stage.id : row.pipeline.stage || '' }
  const personLine = (data) => [valueLabel(data.current_title), valueLabel(data.current_company)].filter(Boolean).join(' · ')
  const updateStatus = async (row, nextStatus) => {
    if (nextStatus === (row.status || 'pending')) return
    setUpdatingId(row.id)
    try {
      await api.call('sourcing/update', { id: row.id, status: nextStatus })
      setRows((previous) => previous.map((entry) => entry.id === row.id ? { ...entry, status: nextStatus } : entry))
    } catch (err) { toast(String(err.message || err), 'error') } finally { setUpdatingId('') }
  }
  const joinPipeline = async (row) => {
    setJoiningId(row.id)
    try {
      const result = await api.call('pipelines/create', { talentId: row.talentId, jobId: job.id, stage: (stages[0] && stages[0].id) || 'screening' })
      await load()
      toast(result.created ? '已加入职位流程' : '该人选已在这个职位的流程中')
    } catch (err) { toast(String(err.message || err), 'error') } finally { setJoiningId('') }
  }
  const remove = async (row) => {
    try { await api.call('sourcing/remove', { id: row.id }); setRemoveTarget(null); await load(); toast('已从寻访列表移除') } catch (err) { toast(String(err.message || err), 'error') }
  }
  const counts = { all: rows.length, pipeline: rows.filter((row) => row.pipeline).length }
  for (const entry of SOURCING_STATUSES) counts[entry.value] = rows.filter((row) => (row.status || 'pending') === entry.value).length
  const filterOptions = [{ value: 'all', label: '全部' }, ...SOURCING_STATUSES.map((entry) => ({ value: entry.value, label: entry.label })), { value: 'pipeline', label: '已加入流程' }]
  const visibleRows = rows.filter((row) => filter === 'all' ? true : filter === 'pipeline' ? Boolean(row.pipeline) : (row.status || 'pending') === filter)
  return h('div', { className: 'hs-sourcing' },
    h('div', { className: 'hs-sourcing-head' },
      h('div', { className: 'hs-sourcing-head-title' }, '寻访列表', h('span', { className: 'hs-sourcing-count' }, rows.length)),
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: () => setAddOpen(true) }, '添加寻访人选'),
    ),
    h('div', { className: 'hs-sourcing-filters' }, filterOptions.map((entry) => h('button', {
      key: entry.value, type: 'button', className: cls('hs-sourcing-filter-btn', filter === entry.value && 'is-active'), onClick: () => setFilter(entry.value),
    }, entry.label, h('span', { className: 'hs-sourcing-filter-count' }, counts[entry.value] || 0)))),
    error ? h('div', { className: 'hs-error' }, error) : null,
    loading && !rows.length
      ? h('div', { className: 'hs-sourcing-empty' }, h(Spinner, null))
      : rows.length === 0
        ? h('div', { className: 'hs-sourcing-empty' }, '还没有寻访人选', h('span', null, '可以在人才详情的更多菜单里加入寻访职位'))
        : visibleRows.length === 0
          ? h('div', { className: 'hs-sourcing-empty' }, '该状态下暂无寻访人选')
          : h('div', { className: 'hs-sourcing-list' }, visibleRows.map((row) => {
              const data = row.talentData || {}
              const person = personLine(data)
              const city = valueLabel(data.city)
              const statusMeta = SOURCING_STATUS_MAP[row.status || 'pending'] || SOURCING_STATUSES[0]
              return h('article', { key: row.id, className: 'hs-sourcing-row' },
                h('button', { type: 'button', className: 'hs-sourcing-person', onClick: () => onOpen({ name: 'detail', type: 'talent', id: row.talentId }) },
                  h('strong', { className: 'hs-sourcing-name' }, row.talentTitle || row.talentId),
                  h('span', { className: 'hs-sourcing-sub' }, [person, city].filter(Boolean).join(' · ') || '—'),
                ),
                h('div', { className: 'hs-sourcing-status-cell' },
                  h('div', { className: 'hs-sourcing-status-line' },
                    h('span', { className: 'hs-sourcing-status-dot', style: { background: statusMeta.color } }),
                    h(Select, { value: row.status || 'pending', onChange: (value) => void updateStatus(row, value), options: SOURCING_STATUSES.map((entry) => ({ value: entry.value, label: entry.label })), className: 'hs-sourcing-status-select', disabled: updatingId === row.id }),
                  ),
                  row.pipeline ? h('button', { type: 'button', className: 'hs-sourcing-linkbtn', onClick: () => onOpen({ name: 'pipeline', id: row.pipeline.id }) }, `已在流程 · ${stageLabel(row)}`) : null,
                ),
                h('div', { className: 'hs-sourcing-actions' },
                  h(Btn, { size: 'small', icon: 'sparkles', onClick: () => setMatchTarget(row) }, '寻访匹配'),
                  row.pipeline
                    ? h(Btn, { size: 'small', onClick: () => onOpen({ name: 'pipeline', id: row.pipeline.id }) }, '查看流程')
                    : h(Btn, { size: 'small', onClick: () => void joinPipeline(row), disabled: joiningId === row.id }, joiningId === row.id ? '处理中…' : '加入流程'),
                  h('button', { type: 'button', className: 'hs-sourcing-remove', title: '移出寻访列表', 'aria-label': '移出寻访列表', onClick: () => setRemoveTarget(row) }, h(Icon, { name: 'trash', size: 14 })),
                ),
              )
            })),
    addOpen ? h(SourcingModal, { api, t, job, onClose: () => setAddOpen(false), onDone: load }) : null,
    matchTarget ? h(SourcingMatchDialog, { key: matchTarget.id, api, t, row: matchTarget, job, onClose: () => setMatchTarget(null) }) : null,
    removeTarget ? h(Confirm, { title: '移出寻访列表', danger: true, t, onCancel: () => setRemoveTarget(null), onConfirm: () => remove(removeTarget) },
      `确定将「${removeTarget.talentTitle || ''}」移出该职位的寻访列表吗？已有流程不受影响。`) : null,
  )
}

function JobDetail({ api, t, rules, settings, route, onBack, onOpen, onChanged, companionOpen }) {
  const detail = useDetail(api, 'job', route.id)
  const [editing, setEditing] = useState(false)
  const [merging, setMerging] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [adding, setAdding] = useState(false)
  const [tab, setTab] = useState('archive')
  const [asideTab, setAsideTab] = useState('notes')
  const [tagging, setTagging] = useState(false)
  const [actionsMenu, setActionsMenu] = useState(null)
  const [hrefEditor, setHrefEditor] = useState(false)
  const [asideOpen, setAsideOpen] = useState(true)
  const [asideWidth, setAsideWidth] = useState(() => {
    try {
      if (typeof window === 'undefined') return 320
      const value = Number(window.localStorage.getItem('hiresynapse.jobAsideWidth'))
      return Number.isFinite(value) && value >= 260 && value <= 640 ? value : 320
    } catch {
      return 320
    }
  })
  const toast = useToast()
  if (detail.loading && !detail.data) return h('div', { className: 'hs-page' }, h(Spinner, null))
  if (detail.error && !detail.data) return h('div', { className: 'hs-page' }, h('div', { className: 'hs-error' }, detail.error), h(Btn, { onClick: detail.reload }, t('app.retry')))
  const entity = detail.data.entity
  const fields = currentFields(rules, 'job', detail.data.fields)
  const data = entity.data || {}
  const client = detail.data.related && detail.data.related.client
  const subtitle = subtitleText('job', fields, data, rules, (rules.headerFields && rules.headerFields.job) || [])
  const runAutoTag = async () => {
    if (tagging) return
    setTagging(true)
    try {
      const result = await api.call('tags/auto', { id: entity.id, deep: true, overwrite: true })
      await detail.reload()
      onChanged()
      toast(t('detail.tagDone', { n: (result.tags || []).length }))
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setTagging(false)
    }
  }
  const toggleArchive = async () => {
    try {
      const archived = Boolean(entity.archived_at)
      if (archived) await api.call('archive/restore', { kind: entity.type, id: entity.id })
      else await api.call('archive/entity', { id: entity.id })
      setActionsMenu(null)
      await detail.reload()
      await onChanged()
      toast(archived ? '已恢复归档' : '已归档')
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const actionDefs = {
    pipeline: { id: 'pipeline', icon: 'plus', label: t('detail.addTalent'), run: () => setAdding(true) },
    edit: { id: 'edit', icon: 'edit', label: t('detail.edit'), run: () => setEditing(true) },
    merge: { id: 'merge', icon: 'merge', label: t('detail.merge'), run: () => setMerging(true) },
    aiTag: { id: 'aiTag', icon: 'tag', label: tagging ? t('detail.tagging') : t('detail.aiTag'), run: () => void runAutoTag(), disabled: tagging },
    delete: { id: 'delete', icon: 'trash', label: t('detail.delete'), run: () => setConfirmDelete(true) },
    headerFields: { id: 'headerFields', icon: 'columns', label: t('detail.titleFields'), run: () => setHrefEditor(true) },
  }
  const menuActions = [
    actionDefs.pipeline,
    actionDefs.edit,
    actionDefs.aiTag,
    actionDefs.headerFields,
    actionDefs.merge,
    { id: 'archive', icon: 'folder', label: entity.archived_at ? '恢复归档' : '归档', run: toggleArchive },
    actionDefs.delete,
  ].filter((action) => action && action.label)
  const startResize = (event) => {
    event.preventDefault()
    const startX = event.clientX
    const startWidth = asideWidth
    let width = startWidth
    const onMove = (moveEvent) => {
      width = Math.max(260, Math.min(640, startWidth + (startX - moveEvent.clientX)))
      setAsideWidth(width)
    }
    const onUp = () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      try {
        window.localStorage.setItem('hiresynapse.jobAsideWidth', String(width))
      } catch {}
    }
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }
  const headerFieldIds = (rules.headerFields && rules.headerFields.job) || ['domain', 'tags', 'base_location', 'status', 'urgency']
  const headerFields = headerFieldIds.map((id) => fields.find((field) => field.id === id)).filter(Boolean)
  const chips = headerFields.map((field) => {
    const value = data[field.id]
    if (!profileHasValue(value)) return null
    let display = null
    if (field.type === 'taxonomy_domain') display = h(DomainPill, { taxonomy: rules.taxonomy, value })
    else if (field.type === 'taxonomy') display = h(TaxonomyPills, { taxonomy: rules.taxonomy, value: Array.isArray(value) ? value : [], showDomain: false, primaryDomain: data.domain, max: 3 })
    else if (field.type === 'entity' || field.type === 'ref') display = h(Chip, null, valueLabel(value))
    else if (field.type === 'date') display = h(Chip, null, String(value).slice(0, 10))
    else display = h(Chip, { tone: field.id === 'status' ? toneForValue('status', value) || undefined : undefined }, formatFieldValue(field, value))
    return h(InlineHeaderField, {
      key: field.id,
      api, t, entity, field, rules, value,
      onChanged: async () => { await detail.reload(); onChanged() },
    }, display)
  }).filter(Boolean)
  return h(
    'div',
    { className: 'hs-page hs-talent-page hs-job-page' },
    h(
      'div',
      { className: 'hs-page-head' },
      h(
        'div',
        { style: { minWidth: 0, flex: 1 } },
        h(
          'div',
          { className: 'hs-crumb' },
          h('button', { type: 'button', className: 'hs-crumb-back', onClick: onBack }, h(Icon, { name: 'arrowLeft', size: 13 }), h('span', null, t('nav.job'))),
          h('span', { className: 'hs-spacer' }),
          h(IconBtn, { name: 'more', label: t('detail.moreActions'), onClick: (event) => setActionsMenu(event.currentTarget) }),
          h(IconBtn, { name: 'close', label: '关闭', onClick: onBack }),
        ),
        h('h2', { className: 'hs-crumb-current', style: { marginTop: 6 } }, entity.title),
        subtitle ? h('div', { className: 'hs-sub', style: { marginTop: 4 } }, subtitle) : null,
        chips.length ? h('div', { className: 'hs-header-facts' }, chips) : null,
        recordTimesEnabled(settings) ? h(RecordTimestamps, { t, createdAt: entity.created_at, updatedAt: entity.updated_at }) : null,
      ),
    ),
    detail.error ? h('div', { className: 'hs-error', style: { marginBottom: 10 } }, detail.error) : null,
    h(
      'div',
      { className: 'hs-detail hs-talent-detail', style: { marginTop: 20 } },
      h(
        'div',
        { className: 'hs-detail-main' },
        h(
          'div',
          { className: 'hs-tabs', role: 'tablist' },
          [
            { id: 'archive', label: t('profile.archive') },
            { id: 'pipeline', label: t('detail.pipelineTab') },
            { id: 'sourcing', label: '寻访列表' },
            { id: 'attachments', label: t('detail.attachments') },
            { id: 'log', label: t('detail.log') },
            { id: 'records', label: t('detail.records') },
          ].map((entry) => h('button', { key: entry.id, type: 'button', role: 'tab', 'aria-selected': tab === entry.id, className: cls('hs-tab', tab === entry.id && 'is-active'), onClick: () => setTab(entry.id) }, entry.label)),
        ),
        tab === 'archive'
          ? h(JobArchiveTab, { api, t, entity, rules, data, history: detail.data.archiveHistory || [], onChanged: async () => { await detail.reload(); onChanged() } })
          : tab === 'pipeline'
            ? h(ProcessList, { api, t, pipelines: detail.data.pipelines, onOpen, rules, context: 'job' })
            : tab === 'sourcing'
              ? h(JobSourcingTab, { api, t, rules, job: entity, onOpen })
            : tab === 'attachments'
              ? h(FilesSection, { api, t, detail: detail.data, onChanged: detail.reload, allowPreview: false })
              : tab === 'log'
                ? h(EntityActivityTimeline, {
                    api, t, entityId: entity.id, fields,
                    version: `${entity.updated_at}|${(detail.data.pipelines || []).map((pipeline) => pipeline.updated_at).join(',')}`,
                  })
                : tab === 'records'
                  ? h(TalentSkillRecords, { api, t, entity, records: detail.data.skillRecords || [], onChanged: detail.reload })
                  : null,
      ),
      asideOpen
        ? h('div', {
            className: 'hs-detail-resizer',
            role: 'separator',
            'aria-orientation': 'vertical',
            title: t('detail.resizeAside'),
            onMouseDown: startResize,
            onDoubleClick: () => setAsideWidth(320),
          })
        : null,
      asideOpen
        ? h(
            'div',
            { className: 'hs-detail-aside', style: { '--hs-aside-width': `${asideWidth}px` } },
            h(
              'div',
              { className: 'hs-detail-aside-head hs-aside-tabs' },
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'notes' && 'is-active'), onClick: () => setAsideTab('notes') }, t('detail.notesTab')),
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'skill' && 'is-active'), onClick: () => setAsideTab('skill') }, t('detail.skill')),
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'import' && 'is-active'), onClick: () => setAsideTab('import') }, '导入'),
              h('span', { className: 'hs-spacer' }),
              h(IconBtn, { name: 'panelLeft', label: t('detail.collapseAside'), onClick: () => setAsideOpen(false) }),
            ),
            asideTab === 'notes'
              ? h(NotesPanel, {
                  key: `notes-${entity.id}`, api, t, hideTitle: true, unified: true,
                  scopeType: 'entity', scopeId: entity.id, notes: detail.data.notes, onChanged: detail.reload,
                })
              : asideTab === 'import'
                ? h(ImportPanel, { api, t, rules, embedded: true, targetType: 'job', targetId: entity.id, targetTitle: entity.title, onClose: () => setAsideTab('notes'), onApplied: async () => { await detail.reload(); onChanged() } })
                : h(SkillPanel, { api, t, entity, rules, onChanged: detail.reload }),
          )
        : h(
            'div',
            { className: 'hs-detail-rail' },
            h(IconBtn, { name: 'panelLeft', label: t('detail.expandAside'), onClick: () => setAsideOpen(true) }),
          ),
    ),
    hrefEditor ? h(HeaderFieldsModal, { api, t, type: 'job', rules, fields, onClose: () => setHrefEditor(false), onSaved: () => onChanged() }) : null,
    editing ? h(EditFieldsModal, { api, t, entity, fields: fields.filter((field) => !field.archiveOnly), rules, onClose: () => setEditing(false), onSaved: () => { detail.reload(); onChanged() } }) : null,
    merging ? h(MergeModal, { api, t, type: 'job', currentId: entity.id, currentTitle: entity.title, onClose: () => setMerging(false), onMerged: (target) => { onChanged(); onOpen({ name: 'detail', type: 'job', id: target.id }) } }) : null,
    adding ? h(AddPipelineModal, { api, t, rules, mode: 'job', fixed: { id: entity.id, label: entity.title }, onClose: () => setAdding(false), onCreated: () => { detail.reload(); onChanged() } }) : null,
    confirmDelete ? h(DeleteEntityModal, { api, t, entity, onClose: () => setConfirmDelete(false), onDeleted: async () => { await onChanged(); onBack() } }) : null,
    actionsMenu
      ? h(
          Popover,
          { anchor: actionsMenu, onClose: () => setActionsMenu(null), width: 220 },
          h('h4', null, t('detail.moreActions')),
          menuActions.map((action) =>
            h(
              'button',
              {
                key: action.id, type: 'button', className: cls('hs-menu-item', action.id === 'delete' && 'is-danger'), disabled: action.disabled,
                onClick: () => { setActionsMenu(null); action.run() },
              },
              h(Icon, { name: action.icon, size: 15 }),
              h('span', null, action.label),
            ),
          ),
        )
      : null,
  )
}

function ImportPanel({ api, t, rules, targetType = '', targetId = '', targetTitle = '', onClose, onApplied, embedded = false }) {
  const [kind, setKind] = useState('text')
  const [text, setText] = useState('')
  const [url, setUrl] = useState('')
  const [file, setFile] = useState(null)
  const [asNew, setAsNew] = useState(false)
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')
  const toast = useToast()
  const pasteRef = useRef(null)
  useEffect(() => {
    if (kind === 'image' && pasteRef.current) pasteRef.current.focus()
  }, [kind])
  const readFile = (nextFile) => {
    if (!nextFile) return
    const reader = new FileReader()
    reader.onload = () => {
      const value = String(reader.result || '')
      setFile({ name: nextFile.name, mime: nextFile.type || '', dataBase64: value })
      setResult(null)
      setError('')
    }
    reader.readAsDataURL(nextFile)
  }
  const onPaste = (event) => {
    const item = [...(event.clipboardData?.items || [])].find((entry) => entry.type && entry.type.startsWith('image/'))
    if (!item) return
    event.preventDefault()
    const image = item.getAsFile()
    if (image) readFile(image)
  }
  const analyze = async () => {
    setBusy(true)
    setError('')
    setResult(null)
    try {
      const payload = { kind, targetType, targetId: asNew ? '' : targetId }
      if (kind === 'text') {
        payload.text = text
        payload.title = text.trim().split('\n')[0].slice(0, 60)
      } else if (kind === 'url') {
        payload.url = url
      } else {
        if (!file) throw new Error(t('import.pickFile'))
        payload.name = file.name
        payload.mime = file.mime
        payload.dataBase64 = file.dataBase64
      }
      const value = await api.call('imports/analyze', payload)
      setResult(value)
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  const apply = async () => {
    if (!result) return
    setBusy(true)
    setError('')
    try {
      const type = result.kind === 'company' || result.kind === 'company_update' ? 'client' : result.kind
      const value = await api.call('imports/apply', {
        id: result.id,
        targetType: type === 'client' ? 'client' : type,
        targetId: asNew ? '' : targetId || '',
      })
      if (value && value.blocked) {
        setResult((prev) => ({ ...(prev || {}), blocked: true, pending: value.issues || [] }))
        setError('字典待确认：请先到「待处理」确认这些地点、公司、学校或学历，确认后会自动继续导入。')
        return
      }
      toast(t('import.applied'))
      await onApplied()
      if (onClose) onClose()
    } catch (err) {
      setError(String(err.message || err))
    } finally {
      setBusy(false)
    }
  }
  const tabs = [
    ['text', t('import.text')],
    ['url', t('import.url')],
    ['file', t('import.file')],
    ['image', t('import.image')],
  ]
  const content = h(
      'div',
      { className: cls('hs-col hs-import-panel', embedded && 'is-embedded'), style: { gap: 12 } },
      targetId ? h('div', { className: 'hs-small hs-muted' }, `${t('import.target')}：${targetTitle || targetType}`) : h('div', { className: 'hs-small hs-muted' }, t('company.importHint')),
      h('div', { className: 'hs-row hs-wrap', style: { gap: 4 } }, tabs.map(([id, label]) => h('button', { key: id, type: 'button', className: cls('hs-aside-tab', kind === id && 'is-active'), onClick: () => { setKind(id); setResult(null); setError('') } }, label))),
      kind === 'text' ? h(TextArea, { value: text, onChange: (value) => { setText(value); setResult(null); setError('') }, rows: embedded ? 6 : 9, placeholder: t('import.textPlaceholder') }) : null,
      kind === 'url' ? h(Input, { value: url, onChange: (value) => { setUrl(value); setResult(null); setError('') }, placeholder: t('import.urlPlaceholder') }) : null,
      (kind === 'file' || kind === 'image') ? h('div', { className: 'hs-col', style: { gap: 6 } }, h('input', { type: 'file', accept: kind === 'image' ? 'image/*' : undefined, onChange: (event) => readFile(event.target.files && event.target.files[0]) }), kind === 'image' ? h('div', { ref: pasteRef, tabIndex: 0, className: 'hs-import-paste', onPaste }, '点击这里后直接粘贴截图') : null, file ? h('div', { className: 'hs-small' }, `${file.name}${file.mime ? ` · ${file.mime}` : ''}`) : null) : null,
      targetId ? h('label', { className: 'hs-row', style: { gap: 7 } }, h('input', { type: 'checkbox', checked: asNew, onChange: (event) => { setAsNew(event.target.checked); setResult(null); setError('') } }), h('span', { className: 'hs-small' }, t('import.asNew'))) : null,
      h('div', { className: 'hs-row', style: { gap: 6 } }, h(Btn, { variant: 'primary', onClick: analyze, disabled: busy }, busy ? t('import.analyzing') : t('import.analyze'))),
      error ? h('div', { className: 'hs-error' }, error) : null,
      result ? h(
        'div',
        { className: 'hs-col', style: { gap: 9, borderTop: '1px solid var(--dsw-alias-border-l1)', paddingTop: 12 } },
        h('div', { className: 'hs-row' }, h('strong', null, result.title || result.summary || t('import.summary')), h('span', { className: 'hs-spacer' }), h(Chip, { tone: 'accent' }, result.kind || 'unknown')),
        result.summary ? h('div', { className: 'hs-small hs-muted' }, result.summary) : null,
        result.fields && Object.keys(result.fields).length ? h('div', null,
          h('div', { className: 'hs-small hs-muted', style: { marginBottom: 5 } }, '结构化字段'),
          h('div', { className: 'hs-row hs-wrap', style: { gap: 5 } }, Object.entries(result.fields).map(([fieldId, value]) => {
            const type = result.kind === 'company' || result.kind === 'company_update' ? 'client' : result.kind
            const field = ((rules.fields && rules.fields[type]) || []).find((item) => item.id === fieldId)
            const text = typeof value === 'object' ? (value.label || value.id || '') : String(value || '')
            return text ? h(Chip, { key: fieldId }, `${field ? field.label : fieldId}：${String(text).slice(0, 60)}`) : null
          }))) : null,
        result.basicInfo || (result.archive && result.archive.length) || (result.wiki && result.wiki.length) ? h('div', null,
          h('div', { className: 'hs-small hs-muted', style: { marginBottom: 5 } }, result.basicInfo ? '人才档案' : result.archive && result.archive.length ? '职位档案' : t('import.wiki')),
          result.basicInfo
            ? h('div', { className: 'hs-card hs-small', style: { padding: 9, whiteSpace: 'pre-wrap', maxHeight: 180, overflow: 'auto' } }, String(result.basicInfo).slice(0, 1200))
            : (result.archive && result.archive.length ? result.archive : result.wiki).map((section, index) => h('div', { key: index, className: 'hs-card', style: { padding: 9, marginBottom: 5 } }, h('div', { style: { fontWeight: 600 } }, section.title), h('div', { className: 'hs-small hs-muted', style: { whiteSpace: 'pre-wrap', marginTop: 4 } }, String(section.content || '').slice(0, 600)))),
        ) : null,
        result.warnings && result.warnings.length ? h('div', { className: 'hs-small hs-muted' }, `提醒：${result.warnings.join('；')}`) : null,
        result.dictionaryPending && result.dictionaryPending.length ? h('div', { className: 'hs-small hs-muted' }, `字典待确认：${result.dictionaryPending.map((issue) => `${issue.fieldLabel || issue.fieldId} ${issue.raw}`).join('；')}`) : null,
        result.pending && result.pending.length ? h('div', { className: 'hs-small hs-error' }, `待确认字段：${result.pending.map((issue) => `${issue.fieldLabel || issue.fieldId} ${issue.raw}`).join('；')}`) : null,
        !result.hasFile ? h('div', { className: 'hs-small hs-muted' }, t('import.noFile')) : null,
        h('div', { className: 'hs-row', style: { gap: 6 } }, h(Btn, { variant: 'primary', onClick: apply, disabled: busy || result.blocked || Boolean(asNew && !result) }, asNew || !targetId ? t('import.createNew') : t('import.apply'))),
      ) : null,
  )
  return embedded ? content : h(
    Modal,
    { title: t('import.title'), onClose, width: 760, footer: [h(Btn, { key: 'c', onClick: onClose }, t('common.cancel'))] },
    content,
  )
}

const COMPANY_SECTION_META = {
  business: { icon: 'building', color: '#4f46e5', bg: 'rgba(79,70,229,.08)', hint: '向候选人介绍的公司的核心业务定位、护城河与商业变现逻辑' },
  timeline: { icon: 'calendar', color: '#059669', bg: 'rgba(5,150,105,.08)', hint: '按时间倒序记录关键融资里程碑与战略、组织演进动态' },
  compensation: { icon: 'database', color: '#d97706', bg: 'rgba(217,119,6,.08)', hint: '内部职级序列、定级对标与薪酬宽带参考' },
  locations: { icon: 'folder', color: '#0284c7', bg: 'rgba(2,132,199,.08)', hint: '各城市办公职场与通勤信息' },
}

function CompanyArchiveHistoryModal({ title, items, onClose }) {
  return h(Modal, { title: `${title} · 历史记录`, onClose, width: 640 },
    (items || []).length === 0 ? h('div', { className: 'hs-empty-small' }, '暂无历史记录') : h('div', { className: 'hs-col', style: { gap: 8 } },
      items.map((item) => h('div', { key: item.id, className: 'hs-card', style: { padding: 10 } },
        h('div', { className: 'hs-row' }, h('strong', { className: 'hs-small' }, item.summary || item.action || '变更'), h('span', { className: 'hs-spacer' }), h('span', { className: 'hs-tiny hs-muted' }, formatDateTime(item.created_at))),
        item.after ? h('div', { className: 'hs-small hs-muted', style: { marginTop: 4, whiteSpace: 'pre-wrap' } }, typeof item.after === 'string' ? item.after : JSON.stringify(item.after).slice(0, 500)) : null,
      )),
    ),
  )
}

function CompanyTimelineSection({ api, t, entity, section, nodes = [], onChanged }) {
  const toast = useToast()
  const [filter, setFilter] = useState('all')
  const [editing, setEditing] = useState(null)
  const [editorOpen, setEditorOpen] = useState(false)
  const [confirm, setConfirm] = useState(null)
  const [detailNode, setDetailNode] = useState(null)
  const [managerOpen, setManagerOpen] = useState(false)
  const blank = () => ({ date: new Date().toISOString().slice(0, 10), type: 'evolution', title: '', category: '组织架构调整', round: '', amount: '', description: '' })
  const [draft, setDraft] = useState(blank)
  const open = (node) => {
    setEditing(node || null)
    setDraft(node ? { ...blank(), ...node } : blank())
    setEditorOpen(true)
  }
  const patch = (key, value) => setDraft((prev) => ({ ...prev, [key]: value }))
  const save = async () => {
    try {
      await api.call('company/timeline/save', { entityId: entity.id, ...(editing ? { id: editing.id } : {}), ...draft })
      setEditorOpen(false)
      setEditing(null)
      await onChanged()
      toast(editing ? '时间线节点已更新' : '时间线节点已新增')
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const remove = async () => {
    try {
      await api.call('company/timeline/delete', { entityId: entity.id, id: confirm.id })
      setConfirm(null)
      await onChanged()
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const rows = nodes
  return h('article', { id: `company-archive-${section.slug || 'timeline'}`, className: 'hs-company-archive-section', style: { '--sec-color': COMPANY_SECTION_META.timeline.color } },
    h('div', { className: 'hs-company-archive-head' },
      h('div', { className: 'hs-company-archive-title hs-archive-clickable', title: '点击管理时间线', onClick: () => setManagerOpen(true) }, h('span', { className: 'hs-company-section-bar', style: { background: COMPANY_SECTION_META.timeline.color } }), h('div', null, h('h3', null, section.title || '发展演进与融资时间线'))),
    ),
    rows.length === 0 ? h('div', { className: 'hs-empty-small hs-archive-empty-hit', role: 'button', tabIndex: 0, title: '点击卡片新增时间线节点', onClick: () => open(null), onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(null) } } }, h('span', { className: 'hs-archive-empty-plus' }, h(Icon, { name: 'plus', size: 15 })), h('span', null, '暂无时间线节点，点击卡片新增记录')) : h('div', { className: 'hs-company-timeline' }, rows.map((node) => h('div', { key: node.id, className: 'hs-company-timeline-row' },
      h('div', { className: 'hs-company-timeline-rail' }, h('span', { className: `hs-company-timeline-dot is-${node.type}` })),
      h('article', { className: `hs-company-timeline-card is-${node.type}`, onClick: () => setDetailNode(node), role: 'button', tabIndex: 0, onKeyDown: (event) => { if (event.key === 'Enter') setDetailNode(node) } },
        h('div', { className: 'hs-row hs-wrap', style: { gap: 6 } },
          h('span', { className: 'hs-company-timeline-date' }, node.date),
          h(Chip, { tone: node.type === 'funding' ? 'good' : 'accent' }, node.type === 'funding' ? '融资' : '发展演进'),
          node.type === 'funding' ? h('strong', { className: 'hs-small' }, [node.round, node.amount].filter(Boolean).join(' · ') || '融资记录') : node.category ? h('span', { className: 'hs-small hs-muted' }, node.category) : null,
        ),
        h('div', { className: 'hs-company-timeline-title' }, node.title),
      ),
    ))),
    section.content ? h('div', { className: 'hs-prose hs-wiki-content', style: { marginTop: 10 } }, renderMarkdown(section.content, { rich: true })) : null,
    editorOpen ? h(Modal, { title: editing ? '编辑时间线节点' : '新增时间线节点', onClose: () => setEditorOpen(false), width: 680, footer: [h(Btn, { key: 'c', onClick: () => setEditorOpen(false) }, '取消'), h(Btn, { key: 's', variant: 'primary', onClick: save }, '保存')] },
      h('div', { className: 'hs-col', style: { gap: 9 } },
        h('div', { className: 'hs-row', style: { gap: 10 } },
          h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '日期'), h(Input, { type: 'date', value: draft.date, onChange: (value) => patch('date', value) })),
          h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '类型'), h(Select, { value: draft.type, onChange: (value) => patch('type', value), options: [{ value: 'evolution', label: '发展演进' }, { value: 'funding', label: '融资' }] })),
        ),
        h('div', { className: 'hs-field' }, h('label', null, '节点标题'), h(Input, { value: draft.title, onChange: (value) => patch('title', value), autoFocus: true, placeholder: draft.type === 'funding' ? '例如：B+ 轮融资' : '例如：成立具身智能事业部' })),
        draft.type === 'funding'
          ? h('div', { className: 'hs-row', style: { gap: 10 } },
              h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '融资轮次'), h(Input, { value: draft.round, onChange: (value) => patch('round', value), placeholder: '例如：B+ 轮' })),
              h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '融资金额'), h(Input, { value: draft.amount, onChange: (value) => patch('amount', value), placeholder: '例如：2 亿人民币' })),
            )
          : h('div', { className: 'hs-field' }, h('label', null, '演进类别'), h(Select, { value: draft.category, onChange: (value) => patch('category', value), options: ['组织架构调整', '核心模型发布', '战略转型', '核心高管变动', '商业化里程碑', '其他'].map((item) => ({ value: item, label: item })) })),
        h('div', { className: 'hs-field' }, h('label', null, '说明'), h(TextArea, { value: draft.description, onChange: (value) => patch('description', value), rows: 4, placeholder: '记录这次变化或融资的影响' })),
      ),
    ) : null,
    detailNode ? h(Modal, { title: detailNode.title, onClose: () => setDetailNode(null), width: 620, footer: [h(Btn, { key: 'c', onClick: () => setDetailNode(null) }, '关闭'), h(Btn, { key: 'd', variant: 'danger', onClick: () => { const node = detailNode; setDetailNode(null); setConfirm(node) } }, '删除'), h(Btn, { key: 'e', variant: 'primary', onClick: () => { const node = detailNode; setDetailNode(null); open(node) } }, '编辑')] },
      h('div', { className: 'hs-col', style: { gap: 10 } },
        h('div', { className: 'hs-row hs-wrap', style: { gap: 6 } }, h(Chip, { tone: detailNode.type === 'funding' ? 'good' : 'accent' }, detailNode.type === 'funding' ? '融资' : '发展演进'), h('span', { className: 'hs-company-timeline-date' }, detailNode.date), detailNode.type === 'funding' ? h(Chip, null, [detailNode.round, detailNode.amount].filter(Boolean).join(' · ') || '融资记录') : detailNode.category ? h(Chip, null, detailNode.category) : null),
        h('h3', { style: { margin: '2px 0 0', fontSize: 17 } }, detailNode.title),
        detailNode.description ? h('div', { className: 'hs-prose', style: { whiteSpace: 'pre-wrap', fontSize: 13.5, lineHeight: 1.8 } }, detailNode.description) : h('div', { className: 'hs-empty-small' }, '暂无详细说明'),
      ),
    ) : null,
    managerOpen ? h(Modal, { title: '时间线管理', onClose: () => setManagerOpen(false), width: 620 },
      h('div', { className: 'hs-col', style: { gap: 10 } },
        h('div', { className: 'hs-row', style: { gap: 5 } },
          [['all', '全部'], ['evolution', '发展演进'], ['funding', '融资']].map(([id, label]) => h('button', { key: id, type: 'button', className: cls('hs-pill is-small', filter === id && 'is-primary'), onClick: () => setFilter(id) }, label)),
          h('span', { className: 'hs-spacer' }),
          h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: () => { setManagerOpen(false); open(null) } }, '新增节点'),
        ),
        nodes.filter((node) => filter === 'all' || node.type === filter).length === 0 ? h('div', { className: 'hs-empty-small' }, '当前筛选下暂无节点') : nodes.filter((node) => filter === 'all' || node.type === filter).map((node) => h('button', { key: node.id, type: 'button', className: 'hs-timeline-manage-row', onClick: () => { setManagerOpen(false); setDetailNode(node) } }, h('span', { className: 'hs-tiny hs-muted' }, node.date), h(Chip, { tone: node.type === 'funding' ? 'good' : 'accent' }, node.type === 'funding' ? '融资' : '发展演进'), h('strong', { className: 'hs-small' }, node.title))),
      ),
    ) : null,
    confirm ? h(Confirm, { title: '删除时间线节点', danger: true, t, onCancel: () => setConfirm(null), onConfirm: remove, children: `确认删除「${confirm.title}」？` }) : null,
  )
}

function CompanyOfficesSection({ api, t, entity, section, offices = [], onChanged }) {
  const toast = useToast()
  const [editing, setEditing] = useState(null)
  const [editorOpen, setEditorOpen] = useState(false)
  const [confirm, setConfirm] = useState(null)
  const [collapsed, setCollapsed] = useState(() => new Set())
  const [detailOffice, setDetailOffice] = useState(null)
  const [draft, setDraft] = useState({ city: '', name: '', address: '', floor: '', tagsText: '', note: '' })
  const parseTags = (office) => {
    if (Array.isArray(office.tags)) return office.tags
    try { const value = JSON.parse(office.tags || '[]'); return Array.isArray(value) ? value : [] } catch { return [] }
  }
  const open = (office, presetCity = '') => {
    setEditing(office || null)
    setDraft(office ? { city: office.city || '', name: office.name || '', address: office.address || '', floor: office.floor || '', tagsText: parseTags(office).join(', '), note: office.note || '' } : { city: presetCity || '', name: '', address: '', floor: '', tagsText: '', note: '' })
    setEditorOpen(true)
  }
  const patch = (key, value) => setDraft((prev) => ({ ...prev, [key]: value }))
  const save = async () => {
    try {
      await api.call('company/office/save', { entityId: entity.id, ...(editing ? { id: editing.id } : {}), city: draft.city, name: draft.name, address: draft.address, floor: draft.floor, tags: draft.tagsText, note: draft.note })
      setEditorOpen(false); setEditing(null); await onChanged(); toast('工作地址已保存')
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const remove = async () => {
    try { await api.call('company/office/delete', { entityId: entity.id, id: confirm.id }); setConfirm(null); await onChanged() } catch (error) { toast(String(error.message || error), 'error') }
  }
  const toggleCity = (city) => setCollapsed((prev) => { const next = new Set(prev); if (next.has(city)) next.delete(city); else next.add(city); return next })
  const groups = new Map()
  for (const office of offices) {
    const city = String(office.city || '').trim() || '未填写城市'
    if (!groups.has(city)) groups.set(city, [])
    groups.get(city).push(office)
  }
  return h('article', { id: `company-archive-${section.slug || 'locations'}`, className: 'hs-company-archive-section', style: { '--sec-color': COMPANY_SECTION_META.locations.color } },
    h('div', { className: 'hs-company-archive-head' },
      h('div', { className: 'hs-company-archive-title hs-archive-clickable', title: '点击新增地址', onClick: () => open(null) }, h('span', { className: 'hs-company-section-bar', style: { background: COMPANY_SECTION_META.locations.color } }), h('div', null, h('h3', null, section.title || '工作地址'))),
    ),
    offices.length === 0 ? h('div', { className: 'hs-empty-small hs-archive-empty-hit', role: 'button', tabIndex: 0, title: '点击卡片新增工作地址', onClick: () => open(null), onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); open(null) } } }, h('span', { className: 'hs-archive-empty-plus' }, h(Icon, { name: 'plus', size: 15 })), h('span', null, '暂无工作地址，点击卡片新增')) : h('div', { className: 'hs-office-directory' }, [...groups.entries()].map(([city, items]) => {
      const isCollapsed = collapsed.has(city)
      return h('section', { key: city, className: 'hs-office-city-group' },
        h('div', { className: 'hs-office-city-head' },
          h('button', { type: 'button', className: 'hs-office-city-toggle', onClick: () => toggleCity(city) }, h(Icon, { name: isCollapsed ? 'chevronRight' : 'chevronDown', size: 14 }), h('strong', { style: { fontSize: 14 } }, city), h('span', { className: 'hs-office-city-count' }, `${items.length} 个办公地点`)),

        ),
        isCollapsed ? null : h('div', { className: 'hs-office-list' }, items.map((office) => {
          const tags = parseTags(office)
          return h('div', { key: office.id, className: 'hs-office-row hs-archive-clickable', role: 'button', tabIndex: 0, title: '点击查看详情', onClick: () => setDetailOffice(office), onKeyDown: (event) => { if (event.key === 'Enter') setDetailOffice(office) } },
            h('div', { className: 'hs-office-dot' }),
            h('div', { className: 'hs-office-main' },
              h('div', { className: 'hs-office-title' }, office.name || office.address || '未填写地址'),
              office.name && office.address ? h('div', { className: 'hs-office-address' }, office.address) : null,
              office.floor ? h('div', { className: 'hs-office-floor' }, office.floor) : null,
              office.note ? h('div', { className: 'hs-office-note' }, office.note) : null,
              tags.length ? h('div', { className: 'hs-office-tags' }, tags.map((tag) => h('span', { key: tag, className: 'hs-office-tag' }, tag))) : null,
            ),
          )
        })),
      )
    })),
    section.content ? h('div', { className: 'hs-prose hs-wiki-content', style: { marginTop: 10 } }, renderMarkdown(section.content, { rich: true })) : null,
    detailOffice ? h(Modal, { title: detailOffice.name || detailOffice.city || '工作地址', onClose: () => setDetailOffice(null), width: 560, footer: [h(Btn, { key: 'c', onClick: () => setDetailOffice(null) }, '关闭'), h(Btn, { key: 'd', variant: 'danger', onClick: () => { const office = detailOffice; setDetailOffice(null); setConfirm(office) } }, '删除'), h(Btn, { key: 'e', variant: 'primary', onClick: () => { const office = detailOffice; setDetailOffice(null); open(office) } }, '编辑')] },
      h('div', { className: 'hs-col', style: { gap: 8 } },
        h('div', { className: 'hs-row hs-wrap', style: { gap: 5 } }, h(Chip, { tone: 'accent' }, detailOffice.city || '未填写城市'), detailOffice.floor ? h(Chip, null, detailOffice.floor) : null, parseTags(detailOffice).map((tag) => h('span', { key: tag, className: 'hs-office-tag' }, tag))),
        detailOffice.name ? h('h3', { style: { margin: '2px 0 0', fontSize: 17 } }, detailOffice.name) : null,
        detailOffice.address ? h('div', { className: 'hs-office-address', style: { fontSize: 13.5, marginTop: 2 } }, detailOffice.address) : null,
        detailOffice.note ? h('div', { className: 'hs-prose', style: { whiteSpace: 'pre-wrap', fontSize: 13.5, lineHeight: 1.8, marginTop: 4 } }, detailOffice.note) : h('div', { className: 'hs-empty-small' }, '暂无补充说明'),
      ),
    ) : null,
    editorOpen ? h(Modal, { title: editing ? '编辑工作地址' : '新增工作地址', onClose: () => setEditorOpen(false), width: 620, footer: [h(Btn, { key: 'c', onClick: () => setEditorOpen(false) }, '取消'), h(Btn, { key: 's', variant: 'primary', onClick: save }, '保存')] },
      h('div', { className: 'hs-col', style: { gap: 9 } },
        h('div', { className: 'hs-row', style: { gap: 10 } },
          h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '城市'), h(Input, { value: draft.city, onChange: (value) => patch('city', value), placeholder: '例如：北京 / 深圳' })),
          h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '办公点名称'), h(Input, { value: draft.name, onChange: (value) => patch('name', value), placeholder: '例如：深圳南山总部' })),
        ),
        h('div', { className: 'hs-field' }, h('label', null, '办公地址'), h(Input, { value: draft.address, onChange: (value) => patch('address', value), placeholder: '具体地址' })),
        h('div', { className: 'hs-row', style: { gap: 10 } },
          h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '楼层 / 房间'), h(Input, { value: draft.floor, onChange: (value) => patch('floor', value), placeholder: '例如：18 楼 / 1808 室' })),
          h('div', { className: 'hs-field', style: { flex: 1 } }, h('label', null, '标签'), h(Input, { value: draft.tagsText, onChange: (value) => patch('tagsText', value), placeholder: '总部, 研发中心, 面试地点' })),
        ),
        h('div', { className: 'hs-field' }, h('label', null, '补充说明'), h(TextArea, { value: draft.note, onChange: (value) => patch('note', value), rows: 3, placeholder: '办公时间、通勤、面试地点等' })),
      ),
    ) : null,
    confirm ? h(Confirm, { title: '删除工作地址', danger: true, t, onCancel: () => setConfirm(null), onConfirm: remove, children: `确认删除「${confirm.name || confirm.city || confirm.address}」？` }) : null,
  )
}

function CompanyWikiTab({ api, t, entity, wiki, reviews = [], timeline = [], offices = [], archiveHistory = [], onChanged }) {
  const sections = (wiki && wiki.sections) || []
  const revisions = (wiki && wiki.revisions) || []
  const [editing, setEditing] = useState(null)
  const [draftTitle, setDraftTitle] = useState('')
  const [draftContent, setDraftContent] = useState('')
  const draftRef = useRef(null)
  const [confirmDelete, setConfirmDelete] = useState(null)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [historyFilter, setHistoryFilter] = useState('all')
  const [historyExpanded, setHistoryExpanded] = useState('')
  const [busy, setBusy] = useState(false)
  const [showLegacy, setShowLegacy] = useState(false)
  const toast = useToast()
  const legacySlugs = new Set(['finance', 'competitors', 'talent_flow'])
  const standard = ['business', 'timeline', 'compensation', 'locations'].map((slug) => sections.find((section) => section.slug === slug)).filter(Boolean)
  const custom = sections.filter((section) => !standard.includes(section) && !legacySlugs.has(section.slug))
  const legacy = sections.filter((section) => legacySlugs.has(section.slug))
  const start = (section) => { setEditing(section || { id: '', title: '', content: '' }); setDraftTitle(section ? section.title : ''); setDraftContent(section ? section.content : '') }
  const save = async () => {
    if (!draftTitle.trim()) return
    setBusy(true)
    try {
      if (editing.id) await api.call('wiki/save', { entityId: entity.id, id: editing.id, title: draftTitle, content: draftContent })
      else await api.call('wiki/add', { entityId: entity.id, title: draftTitle, content: draftContent })
      setEditing(null); await onChanged()
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  const remove = async (section) => {
    try { await api.call('wiki/delete', { entityId: entity.id, id: section.id }); setConfirmDelete(null); await onChanged() } catch (error) { toast(String(error.message || error), 'error') }
  }
  const applyReview = async (review, apply) => { try { await api.call(apply ? 'wiki/review/apply' : 'wiki/review/reject', { id: review.id }); await onChanged() } catch (error) { toast(String(error.message || error), 'error') } }
  const scrollTo = (slug) => { const node = document.getElementById(`company-archive-${slug}`); if (node) node.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  const genericSection = (section, isCustom = false) => {
    const meta = COMPANY_SECTION_META[section.slug] || { icon: 'file', color: '#64748b', bg: 'rgba(100,116,139,.08)', hint: '' }
    return h('article', { key: section.id, id: `company-archive-${section.slug}`, className: 'hs-company-archive-section hs-archive-clickable', title: '点击查看并编辑', role: 'button', tabIndex: 0, style: { '--sec-color': meta.color }, onClick: () => start(section), onKeyDown: (event) => { if (event.key === 'Enter') start(section) } },
      h('div', { className: 'hs-company-archive-head' },
        h('div', { className: 'hs-company-archive-title' }, h('span', { className: 'hs-company-section-bar', style: { background: meta.color } }), h('div', null, h('h3', null, section.title))),
        section.origin === 'ai' ? h(Chip, { tone: 'accent' }, t('profile.ai')) : null,
      ),
      section.content ? h('div', { className: 'hs-prose hs-wiki-content' }, renderMarkdown(section.content, { rich: true })) : h('div', { className: 'hs-profile-card-empty' }, t('profile.emptyCard')),
      h('div', { className: 'hs-wiki-meta' }, [section.source ? `来源：${section.source}` : '', section.updated_at ? formatDateTime(section.updated_at) : ''].filter(Boolean).join(' · ')),
    )
  }
  const historyKindLabels = { all: '全部', business: '核心业务', timeline: '时间线', compensation: '职级薪酬', locations: '工作地址', org: '组织架构', other: '其他' }
  const historyKindColors = { business: '#4f46e5', timeline: '#059669', compensation: '#d97706', locations: '#0284c7', org: '#7c3aed', other: '#64748b' }
  const sectionById = new Map(sections.map((section) => [section.id, section]))
  const allHistory = [
    ...revisions.map((revision) => {
      const section = sectionById.get(revision.section_id)
      return { id: `wiki-${revision.id}`, source: 'wiki', kind: section ? section.slug : 'other', sectionId: revision.section_id, title: revision.title, summary: `编辑「${revision.title}」`, before: revision.before_content || '', after: revision.after_content || '', created_at: revision.created_at }
    }),
    ...archiveHistory.map((item) => ({ ...item, source: 'archive', kind: item.kind, summary: item.summary || item.action || '变更' })),
  ].sort((a, b) => String(b.created_at || '').localeCompare(String(a.created_at || '')))
  const historyFilters = ['all', 'business', 'timeline', 'compensation', 'locations', 'org']
  const filteredHistory = allHistory.filter((item) => historyFilter === 'all' || item.kind === historyFilter || (historyFilter === 'all'))
  const historyCount = (kind) => allHistory.filter((item) => kind === 'all' || item.kind === kind).length
  const snapshotText = (value, kind) => {
    if (value == null || value === '') return '无'
    if (typeof value === 'string') return value
    if (kind === 'timeline') return `[${value.date || ''}] ${value.type === 'funding' ? '融资' : '演进'}：${value.title || ''}${value.description ? `\n${value.description}` : ''}`
    if (kind === 'locations') return [value.city, value.address, value.note].filter(Boolean).join(' · ')
    if (kind === 'org') return value && value.nodes ? value.nodes.map((node) => node.title || '').filter(Boolean).join('、') : `${value.title || ''}${value.department ? ` · ${value.department}` : ''}${value.owner_name ? ` · ${value.owner_name}` : ''}`
    return typeof value === 'string' ? value : JSON.stringify(value, null, 2).slice(0, 1200)
  }
  const restoreHistory = async (item) => {
    try {
      if (item.source === 'wiki') {
        await api.call('wiki/save', { entityId: entity.id, id: item.sectionId, title: item.title, content: item.before || '', source: '恢复变更前快照' })
      } else {
        const before = item.before
        const nodeId = (before && before.id) || (item.after && item.after.id)
        if (!before) {
          const endpoint = item.kind === 'timeline' ? 'company/timeline/delete' : item.kind === 'locations' ? 'company/office/delete' : 'company/org/delete'
          await api.call(endpoint, { entityId: entity.id, id: nodeId })
        } else if (item.kind === 'timeline' || item.kind === 'locations') {
          const endpoint = item.kind === 'timeline' ? 'company/timeline/save' : 'company/office/save'
          await api.call(endpoint, { entityId: entity.id, ...before })
        } else if (item.kind === 'org') {
          if (before.nodes) {
            await api.call('company/org/restoreBranch', { entityId: entity.id, nodes: before.nodes })
            await onChanged(); toast('已恢复组织分支'); return
          }
          const parseIds = (value) => { try { return Array.isArray(value) ? value : JSON.parse(value || '[]') } catch { return [] } }
          const talentIds = parseIds(before.talent_ids)
          const jobIds = parseIds(before.job_ids)
          await api.call('company/org/save', { entityId: entity.id, id: before.id, parentId: before.parent_id || null, nodeType: before.node_type || 'department', title: before.title, department: before.department || '', ownerName: before.owner_name || '', talentIds: talentIds.length ? talentIds : before.talent_id ? [before.talent_id] : [], jobIds: jobIds.length ? jobIds : before.job_id ? [before.job_id] : [], note: before.note || '' })
        }
      }
      await onChanged()
      toast('已恢复变更前快照')
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const applyEditorAction = (action) => applyMarkdownActionToTextarea(draftRef, draftContent, setDraftContent, action)
  const timelineSection = standard.find((section) => section.slug === 'timeline') || { slug: 'timeline', title: '发展演进与融资时间线' }
  const locationsSection = standard.find((section) => section.slug === 'locations') || { slug: 'locations', title: '工作地址' }
  return h('div', { className: 'hs-company-wiki' },
    reviews.length ? h('div', { className: 'hs-col', style: { gap: 8, marginBottom: 10 } }, reviews.map((review) => {
      const payload = review.payload || {}
      return h('article', { key: review.id, className: 'hs-card', style: { padding: 12, borderColor: 'var(--hs-accent)' } },
        h('div', { className: 'hs-row', style: { marginBottom: 6 } }, h('strong', { className: 'hs-small' }, review.reason || 'AI 建议更新公司档案'), h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', onClick: () => applyReview(review, false) }, '忽略'), h(Btn, { size: 'small', variant: 'primary', onClick: () => applyReview(review, true) }, '应用')),
        (payload.sections || []).map((section, index) => h('div', { key: index, className: 'hs-small', style: { marginTop: 5 } }, h('strong', null, section.title), h('div', { className: 'hs-small hs-muted', style: { whiteSpace: 'pre-wrap', marginTop: 3 } }, `AI 建议：${String(section.after || '').slice(0, 300)}`))),
      )
    })) : null,
    h('div', { className: 'hs-company-anchor-bar' },
      h('div', { className: 'hs-company-anchor-nav' }, standard.map((section) => h('button', { key: section.slug, type: 'button', className: 'hs-company-anchor-pill', onClick: () => scrollTo(section.slug) }, h('span', { className: 'hs-company-anchor-dot', style: { background: (COMPANY_SECTION_META[section.slug] || {}).color } }), section.title))),
      h('button', { type: 'button', className: 'hs-company-history-trigger', title: `变更历史 ${allHistory.length} 条`, 'aria-label': '变更历史', onClick: () => { setHistoryFilter('all'); setHistoryExpanded(allHistory[0]?.id || ''); setHistoryOpen(true) } }, h(Icon, { name: 'clock', size: 16 }), allHistory.length ? h('span', { className: 'hs-company-history-trigger-count' }, allHistory.length > 99 ? '99+' : allHistory.length) : null),
    ),
    h('div', { className: 'hs-company-archive-column' }, (() => {
      if (!standard.length) return [h(CompanyTimelineSection, { key: 'tl', api, t, entity, section: timelineSection, nodes: timeline, onChanged }), h(CompanyOfficesSection, { key: 'of', api, t, entity, section: locationsSection, offices, onChanged })]
      const ordered = []
      for (const section of standard) {
        if (section.slug === 'timeline') ordered.push(h(CompanyTimelineSection, { key: section.id, api, t, entity, section, nodes: timeline, onChanged }))
        else if (section.slug === 'locations') ordered.push(h(CompanyOfficesSection, { key: section.id, api, t, entity, section, offices, onChanged }))
        else ordered.push(genericSection(section, false))
      }
      return ordered
    })()),
    custom.length ? h('div', { className: 'hs-company-archive-column' }, custom.map((section) => genericSection(section, true))) : null,
    legacy.length ? h('div', { className: 'hs-company-archive-column' },
      h('button', { type: 'button', className: 'hs-pill is-small', onClick: () => setShowLegacy((value) => !value) }, `${showLegacy ? '收起' : '查看'}历史章节 ${legacy.length} 个`),
      showLegacy ? legacy.map((section) => genericSection(section, false)) : null,
    ) : null,
    h('div', { className: 'hs-profile-footer', style: { marginTop: 12 } }, h(IconBtn, { name: 'plus', label: t('company.addSection'), onClick: () => start(null) })),
    editing ? h(Modal, { title: editing.id ? t('company.editSection') : t('company.addSection'), onClose: () => setEditing(null), width: 760, footer: [h(Btn, { key: 'c', onClick: () => setEditing(null) }, t('common.cancel')), editing && editing.id && !['business', 'compensation', 'timeline', 'locations'].includes(editing.slug) ? h(Btn, { key: 'd', variant: 'danger', onClick: () => { const section = editing; setEditing(null); setConfirmDelete(section) } }, t('company.deleteSection')) : null, h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, t('detail.save'))] },
      h('div', { className: 'hs-col', style: { gap: 8 } },
        h('div', { className: 'hs-field' }, h('label', null, t('company.sectionTitle')), h(Input, { value: draftTitle, onChange: setDraftTitle, autoFocus: true })),
        h('div', { className: 'hs-field' }, h('label', null, t('company.sectionContent')),
          h('div', { className: 'hs-row hs-wrap', style: { gap: 5, marginBottom: 6 } },
            h(Btn, { size: 'small', onClick: () => applyEditorAction('note') }, '一句话定位'),
            h(Btn, { size: 'small', onClick: () => applyEditorAction('heading') }, '小节标题'),
            h(Btn, { size: 'small', onClick: () => applyEditorAction('tip') }, '标注块'),
            h(Btn, { size: 'small', onClick: () => applyEditorAction('list') }, '要点'),
            h(Btn, { size: 'small', onClick: () => applyEditorAction('tags') }, '标签'),
            h(Btn, { size: 'small', onClick: () => applyEditorAction('hr') }, '分割线'),
          ),
          h(TextArea, { textareaRef: draftRef, value: draftContent, onChange: setDraftContent, rows: 14 }),
          h('div', { className: 'hs-small hs-muted', style: { marginTop: 4 } }, '支持 Markdown：> [!NOTE] 一句话定位、> [!TIP] 标注块、## 小节标题、- 要点、- #标签；下方实时预览'),
          h('div', { className: 'hs-company-archive-section hs-archive-edit-preview', style: { marginTop: 8, '--sec-color': '#4f46e5' } }, draftContent ? h('div', { className: 'hs-prose' }, renderMarkdown(draftContent, { rich: true })) : h('div', { className: 'hs-empty-small' }, '暂无内容')),
        ),
      ),
    ) : null,
    confirmDelete ? h(Confirm, { title: t('company.deleteSection'), danger: true, t, onCancel: () => setConfirmDelete(null), onConfirm: () => remove(confirmDelete), children: t('company.confirmDeleteSection') }) : null,
    historyOpen ? h('div', { className: 'hs-company-history-layer' },
      h('div', { className: 'hs-company-history-backdrop', onClick: () => setHistoryOpen(false) }),
      h('aside', { className: 'hs-company-history-drawer' },
        h('div', { className: 'hs-company-history-head' },
          h('div', { className: 'hs-row', style: { gap: 6 } }, h('h2', { style: { margin: 0, fontSize: 17 } }, '变更历史记录'), h('span', { className: 'hs-company-history-count' }, `${allHistory.length} 条`)),
          h('button', { type: 'button', className: 'hs-company-history-close', onClick: () => setHistoryOpen(false) }, h(Icon, { name: 'close', size: 18 })),
          h('div', { className: 'hs-small hs-muted', style: { marginTop: 3 } }, '查看每次档案维护的变更详情，支持一键恢复至变更前快照'),
          h('div', { className: 'hs-company-history-filter' }, historyFilters.map((id) => h('button', { key: id, type: 'button', className: cls('hs-company-history-tab', historyFilter === id && 'is-active'), onClick: () => setHistoryFilter(id) }, `${historyKindLabels[id]} (${historyCount(id)})`))),
        ),
        h('div', { className: 'hs-company-history-body' }, filteredHistory.length === 0 ? h('div', { className: 'hs-empty-small' }, '暂无历史记录') : filteredHistory.map((item) => {
          const expanded = historyExpanded === item.id
          return h('article', { key: item.id, className: 'hs-company-history-card' },
            h('div', { className: 'hs-row hs-wrap', style: { gap: 6 } },
              h('span', { className: 'hs-company-history-kind', style: { color: historyKindColors[item.kind] || '#64748b', background: `${historyKindColors[item.kind] || '#64748b'}14`, borderColor: `${historyKindColors[item.kind] || '#64748b'}33` } }, historyKindLabels[item.kind] || '其他'),
              h('span', { className: 'hs-tiny hs-muted' }, formatDateTime(item.created_at)),
              h('span', { className: 'hs-spacer' }),
              h(Btn, { size: 'small', icon: 'refresh', disabled: !item.before && item.source === 'wiki', onClick: () => restoreHistory(item) }, '恢复变更前快照'),
            ),
            h('div', { className: 'hs-company-history-summary' }, item.summary || '变更'),
            h('button', { type: 'button', className: 'hs-company-history-expand', onClick: () => setHistoryExpanded(expanded ? '' : item.id) }, `${expanded ? '收起' : '查看'}变更前后快照 ${expanded ? '⌃' : '⌄'}`),
            expanded ? h('div', { className: 'hs-company-history-diff' },
              h('div', { className: 'hs-company-history-before' }, h('div', { className: 'hs-company-history-diff-title' }, '变更前（BEFORE）'), h('div', { className: 'hs-company-history-diff-text' }, snapshotText(item.before, item.kind))),
              h('div', { className: 'hs-company-history-after' }, h('div', { className: 'hs-company-history-diff-title' }, '变更后（AFTER）'), h('div', { className: 'hs-company-history-diff-text' }, snapshotText(item.after, item.kind))),
            ) : null,
          )
        })),
      ),
    ) : null,
  )
}

function CompanyIntelTab({ api, t, entity, intel, onChanged }) {
  const rows = Array.isArray(intel) ? intel : []
  const [editing, setEditing] = useState(null)
  const [draftTitle, setDraftTitle] = useState('')
  const [draftDate, setDraftDate] = useState('')
  const [draftContent, setDraftContent] = useState('')
  const [confirmDelete, setConfirmDelete] = useState(null)
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const start = (item) => {
    setEditing(item || { id: '', title: '', intel_date: new Date().toISOString().slice(0, 10), content: '' })
    setDraftTitle(item ? item.title : '')
    setDraftDate(item ? item.intel_date || '' : new Date().toISOString().slice(0, 10))
    setDraftContent(item ? item.content : '')
  }
  const save = async () => {
    if (!draftTitle.trim()) return
    setBusy(true)
    try {
      await api.call('intel/save', { entityId: entity.id, id: editing.id || undefined, date: draftDate || null, title: draftTitle, content: draftContent })
      setEditing(null)
      await onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  const remove = async (item) => {
    try {
      await api.call('intel/delete', { id: item.id })
      setConfirmDelete(null)
      await onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  return h(
    'div',
    { className: 'hs-col', style: { gap: 10 } },
    h('div', { className: 'hs-row', style: { justifyContent: 'flex-end' } }, h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: () => start(null) }, t('company.addIntel'))),
    rows.length === 0
      ? h('div', { className: 'hs-empty-small' }, t('company.intelEmpty'))
      : rows.map((item) => h(
          'article',
          { key: item.id, className: 'hs-card', style: { padding: 14 } },
          h('div', { className: 'hs-row', style: { gap: 8, alignItems: 'baseline' } },
            h('strong', { style: { fontSize: 14 } }, item.title),
            h('span', { className: 'hs-spacer' }),
            item.intel_date ? h('span', { className: 'hs-small hs-muted' }, String(item.intel_date).slice(0, 10)) : null,
            h(IconBtn, { name: 'edit', size: 13, label: t('detail.edit'), onClick: () => start(item) }),
            h(IconBtn, { name: 'trash', size: 13, label: t('detail.delete'), onClick: () => setConfirmDelete(item) }),
          ),
          item.content ? h('div', { className: 'hs-prose hs-small', style: { marginTop: 7 } }, renderMarkdown(item.content)) : null,
          item.source ? h('div', { className: 'hs-wiki-meta' }, `来源：${item.source}`) : null,
        )),
    editing
      ? h(
          Modal,
          {
            title: editing.id ? t('company.editIntel') : t('company.addIntel'),
            onClose: () => setEditing(null),
            width: 720,
            footer: [h(Btn, { key: 'c', onClick: () => setEditing(null) }, t('common.cancel')), h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, t('detail.save'))],
          },
          h('div', { className: 'hs-col', style: { gap: 8 } },
            h('div', { className: 'hs-field' }, h('label', null, t('company.intelDate')), h(Input, { type: 'date', value: draftDate, onChange: setDraftDate })),
            h('div', { className: 'hs-field' }, h('label', null, t('company.intelTitle')), h(Input, { value: draftTitle, onChange: setDraftTitle, autoFocus: true })),
            h('div', { className: 'hs-field' }, h('label', null, t('company.intelContent')), h(TextArea, { value: draftContent, onChange: setDraftContent, rows: 10 })),
          ),
        )
      : null,
    confirmDelete ? h(Confirm, { title: t('company.deleteIntel'), danger: true, t, onCancel: () => setConfirmDelete(null), onConfirm: () => remove(confirmDelete), children: t('company.confirmDeleteIntel') }) : null,
  )
}

function CompanyCooperationTab({ api, t, entity, cooperation, onChanged }) {
  const content = (cooperation && cooperation.content) || ''
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(content)
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const start = () => {
    setDraft(content)
    setEditing(true)
  }
  const save = async () => {
    setBusy(true)
    try {
      await api.call('cooperation/save', { entityId: entity.id, content: draft })
      setEditing(false)
      await onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  return h(
    'div',
    { className: 'hs-col', style: { gap: 10 } },
    editing
      ? h('div', { className: 'hs-col', style: { gap: 8 } },
          h(TextArea, { value: draft, onChange: setDraft, rows: 16, placeholder: t('company.cooperationHint') }),
          h('div', { className: 'hs-row', style: { gap: 6, justifyContent: 'flex-end' } },
            h(Btn, { size: 'small', onClick: () => setEditing(false) }, t('detail.cancel')),
            h(Btn, { size: 'small', variant: 'primary', onClick: save, disabled: busy }, t('detail.save')),
          ),
        )
      : h('article', { className: 'hs-card', style: { padding: 16 } },
          h('div', { className: 'hs-row', style: { marginBottom: 8 } },
            h('h3', { style: { margin: 0 } }, t('company.cooperation')),
            h('span', { className: 'hs-spacer' }),
            h(IconBtn, { name: 'edit', size: 13, label: t('company.editCooperation'), onClick: start }),
          ),
          content ? h('div', { className: 'hs-prose' }, renderMarkdown(content)) : h('div', { className: 'hs-empty-small' }, t('company.cooperationEmpty')),
        ),
  )
}

function buildOrgTree(nodes) {
  const byParent = new Map()
  for (const node of nodes || []) {
    const key = node.parent_id || ''
    if (!byParent.has(key)) byParent.set(key, [])
    byParent.get(key).push(node)
  }
  return byParent
}
function orgDescendantIds(nodes, id) {
  const out = new Set([id])
  let changed = true
  while (changed) {
    changed = false
    for (const node of nodes || []) {
      if (node.parent_id && out.has(node.parent_id) && !out.has(node.id)) { out.add(node.id); changed = true }
    }
  }
  return out
}

function MultiEntityPicker({ api, type, values = [], onChange, t }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [results, setResults] = useState([])
  const debounced = useDebounced(query, 200)
  const label = type === 'talent' ? '人才' : '职位'
  useEffect(() => {
    if (!open) return undefined
    let cancelled = false
    api.call('entities/search', { type, query: debounced, limit: 12 }).then((rows) => { if (!cancelled) setResults(rows || []) }).catch(() => { if (!cancelled) setResults([]) })
    return () => { cancelled = true }
  }, [api, type, debounced, open])
  const selected = new Set((values || []).map((item) => item.id))
  const add = (row) => {
    if (!row || selected.has(row.id)) return
    onChange([...(values || []), { id: row.id, label: row.title || row.label || row.id }])
    setQuery('')
  }
  return h('div', { className: 'hs-multi-picker' },
    (values || []).length ? h('div', { className: 'hs-row hs-wrap', style: { gap: 4, marginBottom: 5 } }, values.map((item) => h('span', { key: item.id, className: cls('hs-multi-pill', type === 'talent' ? 'is-talent' : 'is-job') }, h('span', null, item.label || item.id), h('button', { type: 'button', onClick: () => onChange(values.filter((value) => value.id !== item.id)), 'aria-label': '移除' }, '×')))) : null,
    h('div', { style: { position: 'relative' } },
      h(Input, { value: query, placeholder: `搜索并关联${label}…`, onFocus: () => setOpen(true), onChange: (value) => { setQuery(value); setOpen(true) }, onKeyDown: (event) => { if (event.key === 'Escape') setOpen(false); if (event.key === 'Enter' && open && results.length) { event.preventDefault(); add(results[0]) } } }),
      open ? h('div', { className: 'hs-multi-results' }, results.filter((row) => !selected.has(row.id)).slice(0, 12).map((row) => h('button', { key: row.id, type: 'button', className: 'hs-menu-item', onMouseDown: (event) => { event.preventDefault(); add(row) } }, h(Icon, { name: type === 'talent' ? 'people' : 'briefcase', size: 13 }), h('span', null, row.title || row.id)))) : null,
    ),
  )
}

function CreateCompanyJobModal({ api, t, rules, client, onClose, onCreated }) {
  const fields = ((rules && rules.fields && rules.fields.job) || []).filter((field) => !field.hidden && !field.derived && field.id !== 'client')
  const [draft, setDraft] = useState({ status: '开放' })
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const save = async () => {
    const title = String(draft.title || '').trim()
    if (!title) { toast('请填写职位名称', 'error'); return }
    setBusy(true)
    try {
      const data = { ...draft, title, client: { entity: 'client', id: client.id, label: client.title } }
      const created = await api.call('entities/create', { type: 'job', title, data })
      if (onCreated) await onCreated(created)
      onClose()
    } catch (error) { toast(String(error.message || error), 'error') } finally { setBusy(false) }
  }
  return h(Modal, {
    title: '新建职位', onClose, width: 720,
    footer: [h(Btn, { key: 'c', onClick: onClose }, t('common.cancel')), h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, '创建职位')],
  }, h('div', { className: 'hs-col', style: { gap: 8 } },
    h('div', { className: 'hs-small hs-muted' }, `客户：${client.title}`),
    h('div', { className: 'hs-grid', style: { gridTemplateColumns: '1fr 1fr' } },
      fields.map((field) => h('div', { key: field.id, className: 'hs-field' },
        h('label', null, `${field.label}${field.required ? ' *' : ''}`),
        h(FieldEditor, { field, value: draft[field.id], onChange: (value) => setDraft((prev) => ({ ...prev, [field.id]: value })), rules, api, t }),
      )),
    ),
  ))
}

const COMPANY_JOB_STATUS_ORDER = { '开放': 0, '暂停': 1, '已关闭': 2 }
const COMPANY_JOB_URGENCY_ORDER = { '高': 0, '中': 1, '低': 2 }

function CompanyJobsTab({ api, t, rules, entity, jobs, onOpen, onChanged }) {
  const [filter, setFilter] = useState('all')
  const [createOpen, setCreateOpen] = useState(false)
  const normalized = (jobs || []).map((job) => {
    const data = job.data || {}
    return { ...job, data, status: data.status || '未设置', urgency: data.urgency || '' }
  })
  const statuses = Array.from(new Set([...normalized.map((job) => job.status)]))
  const filterOptions = [{ value: 'all', label: '全部' }, ...['开放', '暂停', '已关闭', ...statuses.filter((status) => !['开放', '暂停', '已关闭'].includes(status))].map((status) => ({ value: status, label: status }))]
  const countFor = (value) => value === 'all' ? normalized.length : normalized.filter((job) => job.status === value).length
  const visible = normalized.filter((job) => filter === 'all' || job.status === filter).slice().sort((left, right) => {
    const statusOrder = (COMPANY_JOB_STATUS_ORDER[left.status] ?? 9) - (COMPANY_JOB_STATUS_ORDER[right.status] ?? 9)
    if (statusOrder) return statusOrder
    const urgencyOrder = (COMPANY_JOB_URGENCY_ORDER[left.urgency] ?? 9) - (COMPANY_JOB_URGENCY_ORDER[right.urgency] ?? 9)
    if (urgencyOrder) return urgencyOrder
    return String(right.updated_at || '').localeCompare(String(left.updated_at || ''))
  })
  const baseText = (data) => valueLabel(data.base_location)
  const openCreate = () => setCreateOpen(true)
  return h('div', { className: 'hs-company-jobs' },
    h('div', { className: 'hs-company-jobs-head' },
      h('div', { className: 'hs-company-jobs-title' }, '职位', h('span', { className: 'hs-company-jobs-count' }, normalized.length)),
      h('span', { className: 'hs-spacer' }),
      h('div', { className: 'hs-company-jobs-filters' }, filterOptions.map((option) => h('button', {
        key: option.value, type: 'button', className: cls('hs-company-jobs-filter', filter === option.value && 'is-active'), onClick: () => setFilter(option.value),
      }, option.label, h('span', { className: 'hs-company-jobs-filter-count' }, countFor(option.value))))),
      h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: openCreate }, '新建职位'),
    ),
    normalized.length === 0
      ? h('div', { className: 'hs-company-jobs-empty' }, h('div', { className: 'hs-company-jobs-empty-title' }, '还没有职位'), h('div', { className: 'hs-small hs-muted' }, '新建一个职位，开始招聘'), h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: openCreate }, '新建职位'))
      : visible.length === 0
        ? h('div', { className: 'hs-company-jobs-empty' }, '该状态下暂无职位')
        : h('div', { className: 'hs-company-jobs-list' }, visible.map((job) => h('article', {
            key: job.id, className: 'hs-company-job-row', role: 'button', tabIndex: 0,
            onClick: () => onOpen({ name: 'detail', type: 'job', id: job.id }),
            onKeyDown: (event) => { if (event.key === 'Enter' || event.key === ' ') onOpen({ name: 'detail', type: 'job', id: job.id }) },
          },
            h('div', { className: 'hs-company-job-main' },
              h('div', { className: 'hs-company-job-title-line' },
                h('h4', null, job.title || '未命名职位'),
                h('span', { className: `hs-company-job-status is-${job.status === '开放' ? 'open' : job.status === '暂停' ? 'paused' : job.status === '已关闭' ? 'closed' : 'other'}` }, job.status),
                job.urgency ? h('span', { className: `hs-company-job-urgency is-${job.urgency}` }, `紧急度 ${job.urgency}`) : null,
              ),
              h('div', { className: 'hs-company-job-meta' },
                baseText(job.data) ? h('span', null, `base地点：${baseText(job.data)}`) : null,
                job.data.domain ? h(DomainPill, { taxonomy: rules.taxonomy, value: job.data.domain }) : null,
                Array.isArray(job.data.tags) && job.data.tags.length ? h(TaxonomyPills, { taxonomy: rules.taxonomy, value: job.data.tags, showDomain: false, primaryDomain: job.data.domain, max: 3 }) : null,
              ),
            ),
            h('div', { className: 'hs-company-job-progress' },
              h('span', null, h('strong', null, job.sourcing_count || 0), ' 寻访'),
              h('span', null, h('strong', null, job.pipeline_count || 0), ' 流程'),
              job.interview_count ? h('span', null, h('strong', null, job.interview_count), ' 面试') : null,
              job.offer_count ? h('span', null, h('strong', null, job.offer_count), ' Offer') : null,
            ),
            h('div', { className: 'hs-company-job-updated' }, `更新 ${formatDate(job.updated_at)}`),
            h(Icon, { name: 'chevronRight', size: 14 }),
          ))),
    createOpen ? h(CreateCompanyJobModal, { api, t, rules, client: entity, onClose: () => setCreateOpen(false), onCreated: async (created) => {
      await onChanged()
      if (created && created.id) onOpen({ name: 'detail', type: 'job', id: created.id })
    } }) : null,
  )
}

function CompanyDetail({ api, t, rules, settings, route, onBack, onOpen, onChanged, companionOpen }) {
  const detail = useDetail(api, 'client', route.id)
  const [editing, setEditing] = useState(false)
  const [merging, setMerging] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [headerEditor, setHeaderEditor] = useState(false)
  const [actionsMenu, setActionsMenu] = useState(null)
  const [tab, setTab] = useState('archive')
  const [asideTab, setAsideTab] = useState('notes')
  const [asideOpen, setAsideOpen] = useState(true)
  const [asideWidth, setAsideWidth] = useState(() => {
    try {
      if (typeof window === 'undefined') return 320
      const value = Number(window.localStorage.getItem('hiresynapse.companyAsideWidth'))
      return Number.isFinite(value) && value >= 260 && value <= 640 ? value : 320
    } catch {
      return 320
    }
  })
  const toast = useToast()
  if (detail.loading && !detail.data) return h('div', { className: 'hs-page' }, h(Spinner, null))
  if (detail.error && !detail.data) return h('div', { className: 'hs-page' }, h('div', { className: 'hs-error' }, detail.error), h(Btn, { onClick: detail.reload }, t('app.retry')))
  const entity = detail.data.entity
  const fields = currentFields(rules, 'client', detail.data.fields)
  const data = entity.data || {}
  const jobs = (detail.data.related && detail.data.related.jobs) || []
  const subtitle = subtitleText('client', fields, data, rules, (rules.headerFields && rules.headerFields.client) || [])
  const wiki = detail.data.wiki || { sections: [], revisions: [] }
  const intel = detail.data.intel || []
  const cooperation = detail.data.cooperation || { content: '', updated_at: null }
  const startResize = (event) => {
    event.preventDefault()
    const startX = event.clientX
    const startWidth = asideWidth
    let width = startWidth
    const onMove = (moveEvent) => {
      width = Math.max(260, Math.min(640, startWidth + (startX - moveEvent.clientX)))
      setAsideWidth(width)
    }
    const onUp = () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      try { window.localStorage.setItem('hiresynapse.companyAsideWidth', String(width)) } catch {}
    }
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }
  const toggleArchive = async () => {
    try {
      const archived = Boolean(entity.archived_at)
      if (archived) await api.call('archive/restore', { kind: entity.type, id: entity.id })
      else await api.call('archive/entity', { id: entity.id })
      setActionsMenu(null)
      await detail.reload()
      await onChanged()
      toast(archived ? '已恢复归档' : '已归档')
    } catch (error) { toast(String(error.message || error), 'error') }
  }
  const actionDefs = {
    edit: { id: 'edit', icon: 'edit', label: t('detail.edit'), run: () => setEditing(true) },
    headerFields: { id: 'headerFields', icon: 'columns', label: t('detail.titleFields'), run: () => setHeaderEditor(true) },
    merge: { id: 'merge', icon: 'merge', label: t('detail.merge'), run: () => setMerging(true) },
    delete: { id: 'delete', icon: 'trash', label: t('detail.delete'), run: () => setConfirmDelete(true) },
  }
  const menuActions = [
    actionDefs.edit,
    actionDefs.headerFields,
    actionDefs.merge,
    { id: 'archive', icon: 'folder', label: entity.archived_at ? '恢复归档' : '归档', run: toggleArchive },
    actionDefs.delete,
  ].filter((action) => action && action.label)
  const headerFieldIds = (rules.headerFields && rules.headerFields.client) || ['industry', 'relationship', 'headquarters']
  const headerFields = headerFieldIds.map((id) => fields.find((field) => field.id === id)).filter(Boolean)
  const chips = [
    ...headerFields.map((field) => {
      const value = data[field.id]
      if (!profileHasValue(value)) return null
      let display = null
      if (field.type === 'taxonomy_domain') display = h(DomainPill, { taxonomy: rules.taxonomy, value })
      else if (field.type === 'taxonomy') display = h(TaxonomyPills, { taxonomy: rules.taxonomy, value: Array.isArray(value) ? value : [], showDomain: false, primaryDomain: data.domain, max: 3 })
      else display = h(Chip, null, formatFieldValue(field, value))
      return h(InlineHeaderField, {
        key: field.id, api, t, entity, field, rules, value,
        onChanged: async () => { await detail.reload(); onChanged() },
      }, display)
    }).filter(Boolean),
  ].filter(Boolean)
  return h(
    'div',
    { className: 'hs-page hs-talent-page hs-company-page' },
    h(
      'div',
      { className: 'hs-page-head' },
      h(
        'div',
        { style: { minWidth: 0, flex: 1 } },
        h('div', { className: 'hs-crumb' },
          h('button', { type: 'button', className: 'hs-crumb-back', onClick: onBack }, h(Icon, { name: 'arrowLeft', size: 13 }), h('span', null, t('nav.client'))),
          h('span', { className: 'hs-spacer' }),
          h(IconBtn, { name: 'more', label: t('detail.moreActions'), onClick: (event) => setActionsMenu(event.currentTarget) }),
          h(IconBtn, { name: 'close', label: '关闭', onClick: onBack }),
        ),
        h('h2', { className: 'hs-crumb-current', style: { marginTop: 6 } }, entity.title),
        subtitle ? h('div', { className: 'hs-sub', style: { marginTop: 4 } }, subtitle) : null,
        chips.length ? h('div', { className: 'hs-header-facts' }, chips) : null,
        recordTimesEnabled(settings) ? h(RecordTimestamps, { t, createdAt: entity.created_at, updatedAt: entity.updated_at }) : null,
      ),
    ),
    detail.error ? h('div', { className: 'hs-error', style: { marginBottom: 10 } }, detail.error) : null,
    h(
      'div',
      { className: 'hs-detail hs-talent-detail', style: { marginTop: 20 } },
      h(
        'div',
        { className: 'hs-detail-main' },
        h(
          'div',
          { className: 'hs-tabs', role: 'tablist' },
          [
            { id: 'archive', label: t('profile.archive') },
            { id: 'org', label: '组织架构' },
            { id: 'intel', label: t('company.intel') },
            { id: 'cooperation', label: t('company.cooperation') },
            { id: 'jobs', label: '职位' },
            { id: 'log', label: t('detail.log') },
            { id: 'attachments', label: t('detail.attachments') },
          ].map((entry) => h('button', { key: entry.id, type: 'button', role: 'tab', 'aria-selected': tab === entry.id, className: cls('hs-tab', tab === entry.id && 'is-active'), onClick: () => setTab(entry.id) }, entry.label)),
        ),
        tab === 'archive'
          ? h(CompanyWikiTab, { api, t, entity, wiki, reviews: detail.data.wikiReviews || [], timeline: detail.data.timeline || [], offices: detail.data.offices || [], archiveHistory: detail.data.archiveHistory || [], onChanged: detail.reload })
          : tab === 'org'
            ? h(CompanyOrgTab, { api, t, entity, org: detail.data.org || { nodes: [], members: [], edges: [] }, onOpen, onChanged: detail.reload })
            : tab === 'intel'
            ? h(CompanyIntelTab, { api, t, entity, intel, onChanged: detail.reload })
            : tab === 'cooperation'
              ? h(CompanyCooperationTab, { api, t, entity, cooperation, onChanged: detail.reload })
              : tab === 'jobs'
                ? h(CompanyJobsTab, { api, t, rules, entity, jobs, onOpen, onChanged: async () => { await detail.reload(); await onChanged() } })
                : tab === 'log'
                  ? h(EntityActivityTimeline, { api, t, entityId: entity.id, fields, version: entity.updated_at })
                  : tab === 'attachments'
                    ? h(FilesSection, { api, t, detail: detail.data, onChanged: detail.reload })
                    : null,
      ),
      tab !== 'org' && asideOpen
        ? h('div', { className: 'hs-detail-resizer', role: 'separator', 'aria-orientation': 'vertical', title: t('detail.resizeAside'), onMouseDown: startResize, onDoubleClick: () => setAsideWidth(320) })
        : null,
      tab === 'org'
        ? null
        : asideOpen
        ? h(
            'div',
            { className: 'hs-detail-aside', style: { '--hs-aside-width': `${asideWidth}px` } },
            h(
              'div',
              { className: 'hs-detail-aside-head hs-aside-tabs' },
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'notes' && 'is-active'), onClick: () => setAsideTab('notes') }, t('detail.notesTab')),
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'skill' && 'is-active'), onClick: () => setAsideTab('skill') }, t('detail.skill')),
              h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'import' && 'is-active'), onClick: () => setAsideTab('import') }, '导入'),
              h('span', { className: 'hs-spacer' }),
              h(IconBtn, { name: 'panelLeft', label: t('detail.collapseAside'), onClick: () => setAsideOpen(false) }),
            ),
            asideTab === 'notes'
              ? h(NotesPanel, { key: `notes-${entity.id}`, api, t, hideTitle: true, unified: true, scopeType: 'entity', scopeId: entity.id, notes: detail.data.notes, onChanged: detail.reload })
              : asideTab === 'import'
                ? h(ImportPanel, { api, t, rules, embedded: true, targetType: 'client', targetId: entity.id, targetTitle: entity.title, onClose: () => setAsideTab('notes'), onApplied: async () => { await detail.reload(); onChanged() } })
                : h(SkillPanel, { api, t, entity, rules, onChanged: detail.reload, wikiMode: true }),
          )
        : h('div', { className: 'hs-detail-rail' }, h(IconBtn, { name: 'panelLeft', label: t('detail.expandAside'), onClick: () => setAsideOpen(true) })),
    ),
    headerEditor ? h(HeaderFieldsModal, { api, t, type: 'client', rules, fields, onClose: () => setHeaderEditor(false), onSaved: () => onChanged() }) : null,
    editing ? h(EditFieldsModal, { api, t, entity, fields, rules, onClose: () => setEditing(false), onSaved: () => { detail.reload(); onChanged() } }) : null,
    merging ? h(MergeModal, { api, t, type: 'client', currentId: entity.id, currentTitle: entity.title, onClose: () => setMerging(false), onMerged: (target) => { onChanged(); onOpen({ name: 'detail', type: 'client', id: target.id }) } }) : null,
    confirmDelete ? h(DeleteEntityModal, { api, t, entity, onClose: () => setConfirmDelete(false), onDeleted: async () => { await onChanged(); onBack() } }) : null,
    actionsMenu
      ? h(Popover, { anchor: actionsMenu, onClose: () => setActionsMenu(null), width: 220 },
          h('h4', null, t('detail.moreActions')),
          menuActions.map((action) => h('button', { key: action.id, type: 'button', className: cls('hs-menu-item', action.id === 'delete' && 'is-danger'), onClick: () => { setActionsMenu(null); action.run() } }, h(Icon, { name: action.icon, size: 15 }), h('span', null, action.label))),
        )
      : null,
  )
}

function stageLabelOf(stages, stage) {
  const found = (stages || []).find((entry) => entry.id === stage || entry.label === stage)
  return found ? found.label || found.id : stage
}

function PipelineFieldsModal({ api, t, rules, pipeline, onClose, onSaved }) {
  const controlledFields = new Set(['stage', 'substage', 'ball', 'status', 'close_reason', 'archived_at', 'next_action_at', 'first_contact_at', 'recommended_at', 'interview_at', 'offer_at', 'onboard_at', 'round', 'fail_reason'])
  const fields = (rules.fields.pipeline || []).filter((field) => !controlledFields.has(field.id) && !field.hidden)
  const [draft, setDraft] = useState(() => ({ ...(pipeline.data || {}) }))
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const save = async () => {
    setBusy(true)
    try {
      await api.call('pipelines/update', { id: pipeline.id, data: draft })
      onSaved()
      onClose()
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  return h(
    Modal,
    {
      title: t('detail.edit'),
      onClose,
      width: 640,
      footer: [h(Btn, { key: 'c', onClick: onClose }, t('detail.cancel')), h(Btn, { key: 's', variant: 'primary', onClick: save, disabled: busy }, t('detail.save'))],
    },
    h(
      'div',
      { className: 'hs-grid', style: { gridTemplateColumns: '1fr 1fr' } },
      fields.map((field) =>
        h(
          'div',
          { key: field.id, className: 'hs-field' },
          h('label', null, field.label),
          h(FieldEditor, {
            field,
            value: draft[field.id],
            onChange: (value) => setDraft((prev) => ({ ...prev, [field.id]: value })),
            rules,
            api,
            t,
          }),
        ),
      ),
    ),
  )
}

function PipelineDetail({ api, t, rules, settings, route, onBack, onOpen, onChanged }) {
  const detail = useDetail(api, 'pipeline', route.id)
  const [tab, setTab] = useState('timeline')
  const [checklistDraft, setChecklistDraft] = useState('')
  const [asideTab, setAsideTab] = useState('notes')
  const [asideOpen, setAsideOpen] = useState(true)
  const [asideWidth, setAsideWidth] = useState(() => {
    try { const value = Number(window.localStorage.getItem('hiresynapse.pipelineAsideWidth')); return Number.isFinite(value) && value >= 260 && value <= 640 ? value : 320 } catch { return 320 }
  })
  const [editing, setEditing] = useState(false)
  const [creating, setCreating] = useState(false)
  const [archiveOpen, setArchiveOpen] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [actionsMenu, setActionsMenu] = useState(null)
  const [progressDialog, setProgressDialog] = useState(null)
  const [eventEditor, setEventEditor] = useState(null)
  const [confirmEvent, setConfirmEvent] = useState(null)
  const [reportOpen, setReportOpen] = useState(false)
  const [refDialog, setRefDialog] = useState(false)
  const [scheduleOpen, setScheduleOpen] = useState(false)
  const [reminderListOpen, setReminderListOpen] = useState(false)
  const [stageAnchor, setStageAnchor] = useState(null)
  const [archiveReason, setArchiveReason] = useState('不合适')
  const [archiveDate, setArchiveDate] = useState(new Date().toISOString().slice(0, 10))
  const toast = useToast()
  if (detail.loading && !detail.data) return h('div', { className: 'hs-page' }, h(Spinner, null))
  if (detail.error && !detail.data) return h('div', { className: 'hs-page' }, h('div', { className: 'hs-error' }, detail.error), h(Btn, { onClick: detail.reload }, t('app.retry')))
  const { pipeline, talent, job, client, notes, outputs, events } = detail.data
  const stages = detail.data.stages || rules.stages || []
  const stageMap = new Map(stages.map((stage) => [stage.id, stage]))
  const data = pipeline.data || {}
  const talentData = (talent && talent.data) || {}
  const currentStage = stageMap.get(pipeline.stage) || {}
  const substages = Array.isArray(currentStage.substages) ? currentStage.substages : []
  const archived = pipeline.status === 'archived'
  const refresh = async () => { await detail.reload(); onChanged && onChanged() }
  const update = async (patch) => {
    try { await api.call('pipelines/update', { id: pipeline.id, data: patch }); await refresh() } catch (error) { toast(String(error.message || error), 'error') }
  }
  const move = async (stage) => {
    try { await api.call('pipelines/move', { id: pipeline.id, stage }); await refresh() } catch (error) { toast(String(error.message || error), 'error') }
  }
  const unarchive = async () => {
    try { await api.call('pipelines/unarchive', { id: pipeline.id }); await refresh(); toast('流程已恢复') } catch (error) { toast(String(error.message || error), 'error') }
  }
  const generateReport = async () => {
    try { await api.call('pipelines/report/generate', { pipelineId: pipeline.id, talentId: pipeline.talent_id, jobId: pipeline.job_id }); await refresh(); toast('推荐报告已生成') } catch (error) { toast(String(error.message || error), 'error') }
  }
  const archive = async () => {
    try { await api.call('pipelines/archive', { id: pipeline.id, closeReason: archiveReason, archivedAt: archiveDate }); setArchiveOpen(false); await refresh() } catch (error) { toast(String(error.message || error), 'error') }
  }
  const remove = async () => {
    try { await api.call('pipelines/delete', { id: pipeline.id }); setConfirmDelete(false); await onChanged(); onBack() } catch (error) { toast(String(error.message || error), 'error') }
  }
  const fact = (label, value) => value ? h('div', { className: 'hs-kv' }, h('span', { className: 'k' }, label), h('span', { className: 'v' }, value)) : null
  const fieldValue = (key, fallback = '—') => {
    const field = (rules.fields.pipeline || []).find((entry) => entry.id === key)
    return field ? formatFieldValue(field, data[key]) || fallback : data[key] || fallback
  }
  const negCard = (title, key) => h('article', { className: 'hs-card', style: { padding: 16 } },
    h('div', { className: 'hs-row', style: { marginBottom: 8 } }, h('h3', { style: { margin: 0 } }, title), h('span', { className: 'hs-spacer' }), h(IconBtn, { name: 'edit', size: 13, label: t('detail.edit'), onClick: () => setEditing(true) })),
    data[key] ? h('div', { className: 'hs-prose' }, renderMarkdown(String(data[key]))) : h('div', { className: 'hs-empty-small' }, '暂无内容，点击编辑补充'),
  )
  const stayDays = Math.max(0, Math.floor((Date.now() - Date.parse(data.stage_since || pipeline.updated_at || '')) / 86400000))
  const threshold = pipelineStageThreshold(rules, pipeline.stage)
  const pendingReminders = (detail.data.reminders || []).filter((item) => item.status === 'pending').slice().sort((a, b) => new Date(a.due_at).getTime() - new Date(b.due_at).getTime())
  const nextReminder = pendingReminders[0] || null
  const stageOverdue = (data.ball === '等客户反馈' && stayDays >= threshold) || stayDays > threshold
  const reminderOverdue = pendingReminders.some((item) => new Date(item.due_at).getTime() < Date.now())
  const overdue = stageOverdue || reminderOverdue
  const stageIndex = Math.max(0, stages.findIndex((stage) => stage.id === pipeline.stage))
  const stageEvents = (events || []).filter((event) => event.kind === 'stage' && event.to_stage)
  const legacyStageDates = { recommended: 'recommended_at', interview: 'interview_at', offer: 'offer_at', onboarding: 'onboard_at' }
  const eventMetaOf = (event) => {
    let meta = event.meta
    if (typeof meta === 'string') { try { meta = JSON.parse(meta) } catch { meta = null } }
    return meta && typeof meta === 'object' ? meta : null
  }
  const isSubstageEntry = (event, stageId) => {
    if (event.kind !== 'state') return false
    const meta = eventMetaOf(event)
    return Boolean(meta && meta.after && meta.after.stage === stageId && meta.before && meta.after.substage !== meta.before.substage)
  }
  const stageActual = (stage) => {
    const list = [...(events || [])].filter((event) => (event.kind === 'stage' && event.to_stage === stage.id) || isSubstageEntry(event, stage.id))
      .sort((a, b) => new Date(timeOf(a)).getTime() - new Date(timeOf(b)).getTime())
    if (list.length) return timeOf(list[list.length - 1])
    if (stage.id === pipeline.stage) return data.stage_since || null
    const field = legacyStageDates[stage.id]
    return field && data[field] ? data[field] : null
  }
  const stagePlan = (stage) => {
    const keys = { interview: ['interview'], offer: ['offer'], onboarding: ['onboarding'] }
    return pendingReminders.find((item) => (keys[stage.id] || []).includes(item.kind)) || null
  }
  const shortMoment = (value, withTime = false) => {
    if (!value) return ''
    const date = new Date(value)
    if (Number.isNaN(date.getTime())) return ''
    const pad = (number) => String(number).padStart(2, '0')
    return `${pad(date.getMonth() + 1)}-${pad(date.getDate())}${withTime ? ` ${pad(date.getHours())}:${pad(date.getMinutes())}` : ''}`
  }
  const ballTone = data.ball === '等客户反馈' ? 'client' : data.ball === '等人选' ? 'candidate' : 'me'
  const ballOptions = [['待我动作', 'me'], ['等客户反馈', 'client'], ['等人选', 'candidate']]
  const tags = Array.isArray(talentData.tags) ? talentData.tags.slice(0, 3) : []
  const jobData = (job && job.data) || {}
  const clientData = (client && client.data) || {}
  const checklist = Array.isArray(data.checklist) ? data.checklist : []
  const textOf = (value) => typeof value === 'object' && value !== null ? (value.label || value.name || '') : String(value || '')
  const addChecklist = () => {
    const text = checklistDraft.trim()
    if (!text) return
    void update({ checklist: [...checklist, { id: `check-${Date.now()}`, text, done: false }] })
    setChecklistDraft('')
  }
  const toggleChecklist = (item) => {
    void update({ checklist: checklist.map((entry) => entry.id === item.id ? { ...entry, done: !entry.done } : entry) })
  }
  const kpi = (label, value, sub, tone) => h('div', { className: 'hs-pipe-kpi' },
    h('div', { className: 'hs-pipe-kpi-k' }, label),
    h('div', { className: cls('hs-pipe-kpi-v', tone && `is-${tone}`) }, value),
    sub ? h('div', { className: 'hs-pipe-kpi-s' }, sub) : null,
  )
  const overview = h('div', { className: 'hs-col', style: { gap: 10 } },
    h('div', { className: 'hs-pipe-kpi-grid' },
      kpi('下次关键节点', nextReminder ? formatDateTime(nextReminder.due_at) : '待定', nextReminder ? nextReminder.title : '尚未设置提醒', (nextReminder && new Date(nextReminder.due_at).getTime() < Date.now()) ? 'danger' : ''),
      kpi('当前阶段 / 停留', `${stageLabelOf(stages, pipeline.stage)} · ${stayDays}天`, data.substage || data.ball || '待我动作', overdue ? 'danger' : 'accent'),
      kpi('薪资 vs 预算', textOf(talentData.salary_expected) || '待确认', [textOf(talentData.salary_current) && `当前 ${textOf(talentData.salary_current)}`, jobData.salary_min || jobData.salary_max ? `预算 ${jobData.salary_min || '?'}–${jobData.salary_max || '?'}` : ''].filter(Boolean).join(' · '), ''),
      kpi('到岗周期 / 状态', textOf(talentData.availability) || '待确认', textOf(talentData.status) || '', ''),
    ),
    (detail.data.parallel || []).length ? h('div', { className: 'hs-pipe-alert is-warn' },
      h('span', null, h('strong', null, '并行推进提醒：'), `该人选同时在 ${detail.data.parallel.length} 个流程中推进，注意节奏对齐。`),
      h(Btn, { size: 'small', onClick: () => setTab('parallel') }, '查看并行流程'),
    ) : null,
    overdue ? h('div', { className: 'hs-pipe-alert is-danger' },
      h('span', null, h('strong', null, '超期提醒：'), stageOverdue ? `当前阶段已停留 ${stayDays} 天，${data.ball || '待我动作'}，建议尽快推进。` : `有 ${pendingReminders.filter((item) => new Date(item.due_at).getTime() < Date.now()).length} 条提醒已到期。`),
      h('span', { className: 'hs-pipe-alert-meta' }, nextReminder ? `下次提醒 ${formatDateTime(nextReminder.due_at)}` : ''),
    ) : null,
    h('article', { className: 'hs-card hs-pipeline-reminders' },
      h('div', { className: 'hs-pipe-sec-head' }, h('h3', null, '提醒事项'), h('span', { className: 'hs-tiny hs-muted' }, `${pendingReminders.length} 条待处理`), h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', icon: 'plus', onClick: () => setProgressDialog({ mode: 'reminder' }) }, '添加提醒')),
      pendingReminders.length ? h('div', { className: 'hs-pipeline-reminder-list' }, pendingReminders.map((item) => h('div', { key: item.id, className: cls('hs-pipeline-reminder-row', new Date(item.due_at).getTime() < Date.now() && 'is-overdue') },
        h('button', { type: 'button', className: 'hs-pipeline-reminder-main', onClick: () => setProgressDialog({ mode: 'reminder', reminder: item }) }, h('span', { className: 'hs-reminder-time' }, formatDateTime(item.due_at)), h('strong', null, item.title), item.note ? h('span', { className: 'hs-small hs-muted' }, item.note) : null),
        h('div', { className: 'hs-row', style: { gap: 4 } }, h(Btn, { size: 'small', onClick: async () => { try { await api.call('pipelines/reminder/status', { id: item.id, status: 'done' }); notifyRemindersChanged(); await refresh() } catch (error) { toast(String(error.message || error), 'error') } } }, '完成'), h(Btn, { size: 'small', onClick: async () => { try { const next = new Date(Math.max(Date.now(), new Date(item.due_at).getTime()) + 86400000).toISOString(); await api.call('pipelines/reminder/status', { id: item.id, status: 'snoozed', until: next }); notifyRemindersChanged(); await refresh() } catch (error) { toast(String(error.message || error), 'error') } } }, '延后 1 天')),
      ))) : h('div', { className: 'hs-small hs-muted' }, '暂无提醒，点击右上角设置下次跟进时间。'),
    ),
    h('div', { className: 'hs-pipe-two' },
      h('article', { className: 'hs-card', style: { padding: 14 } },
        h('div', { className: 'hs-pipe-sec-head' }, h('h3', null, '岗位要求 vs 候选人匹配')),
        h('div', { className: 'hs-small', style: { lineHeight: 1.7 } },
          h('div', null, h('strong', null, '核心要求：'), textOf(jobData.requirements) || textOf(jobData.responsibilities) || '暂无岗位要求'),
          h('div', { style: { marginTop: 6 } }, h('strong', null, '人选亮点：'), textOf(talentData.note) || textOf(talentData.summary) || '可结合人才档案补充'),
        ),
        h('div', { className: 'hs-row hs-wrap', style: { gap: 4, marginTop: 8 } },
          talentData.domain ? h(DomainPill, { taxonomy: rules && rules.taxonomy, value: talentData.domain }) : null,
          tags.length ? h(TaxonomyPills, { taxonomy: rules && rules.taxonomy, value: tags, showDomain: false, primaryDomain: talentData.domain, max: 3 }) : null,
        ),
      ),
      h('article', { className: 'hs-card', style: { padding: 14 } },
        h('div', { className: 'hs-pipe-sec-head' }, h('h3', null, '客户信息'), client ? h(Btn, { size: 'small', variant: 'ghost', onClick: () => onOpen({ name: 'detail', type: 'client', id: client.id }) }, '完整档案') : null),
        h('div', { className: 'hs-small', style: { lineHeight: 1.7 } },
          h('div', null, h('strong', null, '公司：'), client?.title || '—'),
          h('div', { style: { marginTop: 4 } }, h('strong', null, '行业 / 规模：'), [textOf(clientData.industry), textOf(clientData.scale)].filter(Boolean).join(' · ') || '—'),
          h('div', { style: { marginTop: 4 } }, h('strong', null, '合作信息：'), textOf(clientData.cooperation) || textOf(clientData.note) || '可到公司档案补充'),
        ),
      ),
    ),
    h('div', { className: 'hs-pipe-two' },
      h('article', { className: 'hs-card', style: { padding: 14 } },
        h('div', { className: 'hs-pipe-sec-head' }, h('h3', null, '下一步推进清单')),
        checklist.length ? checklist.map((item) => h('label', { key: item.id, className: 'hs-row', style: { gap: 6, padding: '5px 0', textDecoration: item.done ? 'line-through' : 'none', opacity: item.done ? .55 : 1 } },
          h('input', { type: 'checkbox', checked: Boolean(item.done), onChange: () => toggleChecklist(item) }),
          h('span', { className: 'hs-small' }, item.text),
        )) : h('div', { className: 'hs-small hs-muted' }, '暂无待办事项'),
        h('div', { className: 'hs-row', style: { gap: 5, marginTop: 7 } }, h(Input, { value: checklistDraft, onChange: setChecklistDraft, placeholder: '添加下一步动作' }), h(Btn, { size: 'small', icon: 'plus', onClick: addChecklist }, '添加')),
      ),
      h('article', { className: 'hs-card', style: { padding: 14 } },
        h('div', { className: 'hs-pipe-sec-head' }, h('h3', null, '最近沟通结论'), h('span', { className: 'hs-tiny hs-muted' }, '来自右侧备注')),
        (notes || []).slice(0, 2).length ? notes.slice(0, 2).map((note) => h('div', { key: note.id, className: 'hs-pipe-conclusion' }, h('div', { className: 'hs-tiny hs-muted' }, formatDateTime(note.created_at)), h('div', { className: 'hs-small', style: { marginTop: 2 } }, note.body))) : h('div', { className: 'hs-small hs-muted' }, '还没有沟通记录'),
      ),
    ),
  )
  const referenceKeys = Array.isArray(data.ref_fields) ? data.ref_fields : ((rules.pipelines && rules.pipelines.referenceFields) || [])
  const referenceSources = { talent, job, client }
  const sourceLabels = { talent: '人选', job: '职位', client: '公司' }
  const referenceItems = referenceKeys.map((key) => {
    const [source, fieldId] = String(key).split('.')
    const sourceEntity = referenceSources[source]
    const field = ((rules.fields && rules.fields[source]) || []).find((entry) => entry.id === fieldId)
    if (!sourceEntity || !field) return null
    const raw = sourceEntity.data ? sourceEntity.data[fieldId] : undefined
    const value = formatFieldValue(field, raw)
    if (!value) return null
    return { key, source, label: field.label || fieldId, value, entity: sourceEntity }
  }).filter(Boolean)
  const timeOf = (event) => event.occurred_at || event.at
  const sortedEvents = [...(events || [])].sort((a, b) => new Date(timeOf(b)).getTime() - new Date(timeOf(a)).getTime())
  const dayKey = (value) => { const date = new Date(value); return Number.isNaN(date.getTime()) ? String(value).slice(0, 10) : `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}` }
  const dayLabel = (value) => {
    const date = new Date(value), today = new Date()
    const same = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate()
    if (same(date, today)) return '今天'
    const yesterday = new Date(today); yesterday.setDate(yesterday.getDate() - 1)
    if (same(date, yesterday)) return '昨天'
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  }
  const isStageTimelineEvent = (event) => event.kind === 'stage' || (event.kind === 'state' && String(event.title || '').includes('子阶段'))
  const timelineEvents = sortedEvents.filter(isStageTimelineEvent)
  const eventGroups = []
  for (const event of timelineEvents) {
    const key = dayKey(timeOf(event))
    let group = eventGroups[eventGroups.length - 1]
    if (!group || group.key !== key) { group = { key, label: dayLabel(timeOf(event)), items: [] }; eventGroups.push(group) }
    group.items.push(event)
  }
  const eventTitle = (event) => event.title || (event.kind === 'stage' || event.kind === 'state' ? stageLabelOf(stages, event.to_stage || event.from_stage || '') : '') || PIPELINE_EVENT_LABELS[event.kind] || '进展'
  const eventTime = (event) => { const d = new Date(timeOf(event)); return Number.isNaN(d.getTime()) ? '' : `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}` }
  const currentStageLabel = `${currentStage.label || stageLabelOf(stages, pipeline.stage)}${data.substage ? ` · ${data.substage}` : ''}`
  const currentStageAt = stageActual(currentStage)
  const tabItems = [['timeline', '流程动态'], ['report', t('pipelines.report')], ['parallel', t('pipelines.parallel')], ['log', t('detail.log')]]
  const quickActions = [['contact', '记沟通', { mode: 'event', presetKind: 'contact' }], ['recommend', '推荐', { mode: 'event', presetKind: 'recommend', autoStage: 'recommended' }], ['interviewPlan', '安排面试', { mode: 'interviewPlan' }], ['feedback', '记反馈', { mode: 'event', presetKind: 'feedback' }], ['offer', 'Offer', { mode: 'event', presetKind: 'offer', autoStage: 'offer' }], ['onboarding', '入职', { mode: 'event', presetKind: 'onboarding', autoStage: 'onboarding' }]]

  const createdAt = new Date(pipeline.created_at || data.stage_since || Date.now()).getTime()
  const endedAt = archived && data.archived_at ? new Date(data.archived_at).getTime() : Date.now()
  const ballColors = { '待我动作': '#e11d48', '等人选': '#f59e0b', '等客户反馈': '#2563eb' }
  const ballShort = { '待我动作': '待我', '等人选': '待人选', '等客户反馈': '待客户' }
  const ballMoves = [...(events || [])].filter((event) => event.kind === 'state').map((event) => {
    let meta = event.meta
    if (typeof meta === 'string') { try { meta = JSON.parse(meta) } catch { meta = null } }
    const beforeBall = meta && meta.before && meta.before.ball
    const afterBall = meta && meta.after && meta.after.ball
    return beforeBall && afterBall && beforeBall !== afterBall ? { at: new Date(timeOf(event)).getTime(), before: beforeBall, after: afterBall } : null
  }).filter(Boolean).filter((event) => Number.isFinite(event.at)).sort((a, b) => a.at - b.at)
  let ballCursor = createdAt
  let ballCurrent = ballMoves.length ? ballMoves[0].before : (data.ball || '待我动作')
  let ballSince = createdAt
  const ballTotals = {}
  for (const move of ballMoves) {
    const at = Math.max(ballCursor, move.at)
    if (at > ballCursor) ballTotals[ballCurrent] = (ballTotals[ballCurrent] || 0) + at - ballCursor
    ballCurrent = move.after
    ballCursor = at
    ballSince = move.at
  }
  const ballEnd = Math.max(ballCursor, endedAt)
  if (ballEnd > ballCursor) ballTotals[ballCurrent] = (ballTotals[ballCurrent] || 0) + ballEnd - ballCursor
  const totalMs = Math.max(0, endedAt - createdAt)
  const ballTotalMs = Object.values(ballTotals).reduce((sum, value) => sum + value, 0) || 1
  const ballSegments = Object.entries(ballTotals).filter(([, ms]) => ms > 0).sort((a, b) => b[1] - a[1])
  const currentBallMs = Math.max(0, Date.now() - ballSince)
  const nextDueMs = nextReminder ? new Date(nextReminder.due_at).getTime() : null
  const nextOverdue = nextDueMs !== null && nextDueMs < Date.now()
  const reminderSummary = nextReminder ? (nextOverdue ? `逾期 ${formatDurationShort(Date.now() - nextDueMs)}` : shortMoment(nextReminder.due_at, true)) : '—'
  const kpiBlock = (label, value, sub, danger = false) => h('div', { className: cls('hs-pipe-time-kpi', danger && 'is-danger') }, h('span', null, label), h('strong', null, value), sub ? h('small', null, sub) : null)
  const startResize = (event) => {
    event.preventDefault()
    const startX = event.clientX
    const startWidth = asideWidth
    let width = startWidth
    const onMove = (moveEvent) => {
      width = Math.max(260, Math.min(640, startWidth + (startX - moveEvent.clientX)))
      setAsideWidth(width)
    }
    const onUp = () => {
      window.removeEventListener('mousemove', onMove)
      window.removeEventListener('mouseup', onUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
      try { window.localStorage.setItem('hiresynapse.pipelineAsideWidth', String(width)) } catch {}
    }
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
    window.addEventListener('mousemove', onMove)
    window.addEventListener('mouseup', onUp)
  }

  const stageColors = { screening: '#64748b', recommended: '#0ea5e9', interview: '#8b5cf6', offer: '#d97706', onboarding: '#059669' }
  const currentStageColor = stageColors[pipeline.stage] || ['#64748b', '#0ea5e9', '#8b5cf6', '#d97706', '#059669'][Math.max(0, stageIndex) % 5]
  const timelineLabel = (event) => {
    const stageName = stageLabelOf(stages, event.to_stage || event.from_stage || pipeline.stage)
    if (event.kind === 'state') {
      const match = /子阶段：.*?→\s*([^；]+)/.exec(String(event.title || ''))
      const sub = match && match[1].trim()
      return sub && sub !== '—' ? `${stageName} · ${sub}` : stageName
    }
    if (event.kind === 'stage') {
      const meta = eventMetaOf(event)
      return meta && meta.substage ? `${stageName} · ${meta.substage}` : stageName
    }
    return eventTitle(event)
  }
  const chooseStageOption = async (stageId, sub = '') => {
    setStageAnchor(null)
    if (stageId === pipeline.stage) {
      if ((data.substage || '') !== sub) await update({ substage: sub })
      return
    }
    try {
      await api.call('pipelines/move', { id: pipeline.id, stage: stageId, substage: sub || '' })
      await refresh()
    } catch (error) { toast(String(error.message || error), 'error') }
  }

  return h('div', { className: 'hs-page hs-pipeline-page hs-pipe-v2' },
    h('div', { className: 'hs-pipe-v2-shell' },
      h('div', { className: 'hs-pipe-v2-crumb' },
        h('button', { type: 'button', className: 'hs-crumb-back', onClick: onBack }, h(Icon, { name: 'arrowLeft', size: 13 }), h('span', null, '返回')),
        h('span', { className: 'hs-spacer' }),
        h(IconBtn, { name: 'more', label: t('detail.moreActions'), onClick: (event) => setActionsMenu(event.currentTarget) }),
        h(IconBtn, { name: 'close', label: '关闭', onClick: onBack }),
      ),
      h('div', { className: 'hs-pipe-v2-title-row' },
        h('h2', { className: 'hs-crumb-current hs-pipe-v2-title' },
          talent ? h('button', { type: 'button', className: 'hs-pipe-title-link', onClick: () => onOpen({ name: 'detail', type: 'talent', id: talent.id }) }, pipeline.talent_title || '?') : h('span', null, pipeline.talent_title || '?'),
          h('span', { className: 'hs-pipe-title-sep' }, '推荐至'),
          client ? h('button', { type: 'button', className: 'hs-pipe-title-link', onClick: () => onOpen({ name: 'detail', type: 'client', id: client.id }) }, client.title) : h('span', null, '—'),
          h('span', { className: 'hs-pipe-title-sep' }, '·'),
          job ? h('button', { type: 'button', className: 'hs-pipe-title-link', onClick: () => onOpen({ name: 'detail', type: 'job', id: job.id }) }, pipeline.job_title || job.title || '—') : h('span', null, pipeline.job_title || '—'),
        ),
        archived ? h(Chip, null, '已归档') : null,
      ),

      h('section', { className: 'hs-pipe-v2-card hs-pipe-v2-controls' },
        h('div', { className: 'hs-pipe-v2-stage-picker' },
          h('button', { type: 'button', className: cls('hs-pipe-v2-stage-select', 'is-staged'), style: { color: currentStageColor, borderColor: `${currentStageColor}66`, background: `${currentStageColor}12` }, onClick: (event) => setStageAnchor((value) => value ? null : event.currentTarget), 'aria-haspopup': 'listbox', 'aria-expanded': Boolean(stageAnchor) },
            h('span', null, currentStageLabel),
          ),
        ),
        h('button', { type: 'button', className: 'hs-pipe-v2-schedule-box', style: { color: currentStageColor, borderColor: `${currentStageColor}66`, background: `${currentStageColor}12` }, title: '点击设置当前阶段时间与提醒', onClick: () => setScheduleOpen(true) },
          h('span', { className: 'hs-pipe-eyebrow', style: { color: 'inherit' } }, '当前阶段开始'),
          h('strong', null, `${currentStageAt ? shortMoment(currentStageAt, true) : '—'}`),
        ),
        h('div', { className: 'hs-pipe-v2-ball-picker' },
          h('div', { className: cls('hs-ball-seg', `is-${ballTone}`) }, ballOptions.map(([label, tone]) => h('button', { key: tone, type: 'button', className: cls('hs-ball-btn', `is-${tone}`, data.ball === label && 'is-active'), onClick: () => update({ ball: label }) }, label))),
        ),
      ),


      h('div', { className: 'hs-detail hs-talent-detail hs-pipe-v2-with-aside', style: { marginTop: 0, alignItems: 'flex-start' } },
        h('div', { className: 'hs-detail-main' },
          h('section', { className: 'hs-pipe-v2-card hs-pipe-v2-lower' },
        h('div', { className: 'hs-pipe-v2-tabs' }, tabItems.map(([id, label]) => h('button', { key: id, type: 'button', className: cls('hs-tab', tab === id && 'is-active'), onClick: () => setTab(id) }, label))),
        tab === 'timeline' ? h('div', { className: 'hs-pipe-v2-main' },
      h('section', { className: 'hs-pipe-v2-card hs-pipe-time-card hs-pipe-time-inline' },
        h('div', { className: 'hs-pipe-time-kpis' },
          kpiBlock('总耗时', formatDurationShort(totalMs), archived ? '已归档' : '自流程创建'),
          kpiBlock('当前阶段停留', formatDurationShort(Date.now() - new Date(currentStageAt || pipeline.created_at).getTime()), currentStage?.label || ''),
          kpiBlock('当前球权停留', formatDurationShort(currentBallMs), data.ball || '待我动作'),
          h('button', { type: 'button', className: cls('hs-pipe-time-kpi is-clickable', nextOverdue && 'is-danger'), onClick: () => setProgressDialog({ mode: 'reminder', reminder: nextReminder || null }), title: nextReminder ? '编辑下次提醒' : '设置下次提醒' },
            h('span', null, '下次提醒'),
            h('strong', null, nextReminder ? reminderSummary : '设置提醒'),
            h('small', null, nextReminder ? nextReminder.title : '点击添加'),
          ),
        ),
        pendingReminders.length > 1 ? h('div', { className: 'hs-pipe-all-reminders-wrap' }, h('button', { type: 'button', className: 'hs-pipe-all-reminders', onClick: () => setReminderListOpen(true) }, `还有 ${pendingReminders.length} 条待处理提醒 · 查看全部`)) : null,
        h('div', { className: 'hs-pipe-ball-bar' }, ballSegments.map(([ball, ms]) => h('span', { key: ball, title: `${ball} ${formatDurationShort(ms)}`, style: { width: `${Math.max(2, (ms / ballTotalMs) * 100)}%`, background: ballColors[ball] || '#94a3b8' } }))),
        h('div', { className: 'hs-pipe-ball-legend' }, ballSegments.map(([ball, ms]) => h('span', { key: ball }, h('i', { style: { background: ballColors[ball] || '#94a3b8' } }), `${ballShort[ball] || ball} ${formatDurationShort(ms)}（${Math.round((ms / ballTotalMs) * 100)}%）`))),
      ),

          h('div', { className: 'hs-pipe-v2-feed-head' }, h('span', { className: 'hs-small hs-muted' }, `共 ${timelineEvents.length} 条阶段记录`)),
          timelineEvents.length === 0 ? h('div', { className: 'hs-empty-small' }, '还没有阶段变化记录') : h('div', { className: 'hs-pipe-stage-history' }, timelineEvents.map((event) => {
            const eventStage = event.to_stage || event.from_stage || pipeline.stage
            const eventColor = stageColors[eventStage] || currentStageColor
            return h('div', { key: event.id, className: 'hs-pipe-stage-history-row', role: 'button', tabIndex: 0, onClick: () => setEventEditor(event), onKeyDown: (e) => { if (e.key === 'Enter') setEventEditor(event) } },
              h('span', { className: 'hs-pipe-stage-history-dot', style: { background: eventColor } }),
              h('span', { className: 'hs-pipe-stage-history-time' }, formatDateTime(timeOf(event))),
              h('span', { className: 'hs-pipe-stage-history-sep' }, '—'),
              h('strong', { className: 'hs-pipe-stage-history-label', style: { color: eventColor } }, timelineLabel(event)),
              event.note ? h('span', { className: 'hs-pipe-stage-history-note' }, event.note) : null,
              h('span', { className: 'hs-spacer' }),
              h('button', { type: 'button', className: 'hs-pipe-stage-history-del', title: '删除这条阶段记录', onClick: (e) => { e.stopPropagation(); setConfirmEvent(event) }, onKeyDown: (e) => e.stopPropagation() }, h(Icon, { name: 'trash', size: 13 })),
            )
          })),
        ) : null,
        tab === 'report' ? h('div', { className: 'hs-col', style: { gap: 8 } }, h('div', { className: 'hs-row', style: { justifyContent: 'space-between' } }, h('div', { className: 'hs-small hs-muted' }, '推荐报告会按配置的命名规则生成到人才目录。'), h(Btn, { size: 'small', variant: 'primary', icon: 'file', onClick: () => setReportOpen(true) }, '生成推荐报告')), h(FilesSection, { api, t, detail: { documents: detail.data.documents || [], locations: detail.data.locations || {} }, onChanged: detail.reload, scopeType: 'pipeline', scopeId: pipeline.id })) : null,
        tab === 'parallel' ? h('div', { className: 'hs-col', style: { gap: 8 } }, (detail.data.parallel || []).length ? detail.data.parallel.map((item) => h('div', { key: item.id, className: 'hs-file-card', tabIndex: 0, onClick: () => onOpen({ name: 'pipeline', id: item.id }) }, h(Icon, { name: 'flow', size: 16 }), h('div', { className: 'hs-file-main' }, h('div', { className: 'hs-file-name' }, item.job_title || '—')), h(Chip, null, stageLabelOf(stages, item.stage)))) : h('div', { className: 'hs-empty-small' }, '暂无并行流程')) : null,
        tab === 'log' ? h('div', { className: 'hs-col', style: { gap: 8 } },
          h('div', { className: 'hs-row' }, h('span', { className: 'hs-small hs-muted' }, `系统日志 · 共 ${(events || []).length} 条`), h('span', { className: 'hs-spacer' }), h(Btn, { size: 'small', icon: 'plus', onClick: () => setProgressDialog({ mode: 'event' }) }, '记录进展')),
          sortedEvents.length ? h('div', { className: 'hs-pipe-v2-log' }, sortedEvents.map((event) => h('div', { key: event.id, className: 'hs-pipe-v2-log-row' }, h('span', { className: 'hs-reminder-time' }, formatDateTime(timeOf(event))), h('span', { className: 'hs-pipe-v2-event-kind' }, PIPELINE_EVENT_LABELS[event.kind] || event.kind || '进展'), h('strong', null, eventTitle(event)), event.note ? h('span', { className: 'hs-small hs-muted' }, event.note) : null))) : h('div', { className: 'hs-empty-small' }, '暂无日志'),
        ) : null,
          ),
        ),
        asideOpen ? h('div', { className: 'hs-detail-resizer', role: 'separator', 'aria-orientation': 'vertical', title: '拖动调整右栏宽度，双击恢复默认', onMouseDown: startResize, onDoubleClick: () => { setAsideWidth(320); try { window.localStorage.setItem('hiresynapse.pipelineAsideWidth', '320') } catch {} } }) : null,
        asideOpen ? h('div', { className: 'hs-detail-aside', style: { '--hs-aside-width': `${asideWidth}px` } },
          h('div', { className: 'hs-detail-aside-head hs-aside-tabs' },
            h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'notes' && 'is-active'), onClick: () => setAsideTab('notes') }, t('detail.notesTab')),
            h('button', { type: 'button', className: cls('hs-aside-tab', asideTab === 'skill' && 'is-active'), onClick: () => setAsideTab('skill') }, t('detail.skill')),
            h('span', { className: 'hs-spacer' }),
            h(IconBtn, { name: 'panelLeft', label: t('detail.collapseAside'), onClick: () => setAsideOpen(false) }),
          ),
          asideTab === 'notes' ? h(NotesPanel, { api, t, hideTitle: true, unified: true, scopeType: 'pipeline', scopeId: pipeline.id, notes, onChanged: detail.reload }) : h(AiPanel, { api, t, scopeType: 'pipeline', scopeId: pipeline.id, skills: (rules.skills || []).filter((entry) => entry.category === 'pipeline'), outputs, onChanged: detail.reload }),
        ) : h('div', { className: 'hs-detail-rail' }, h(IconBtn, { name: 'panelLeft', label: t('detail.expandAside'), onClick: () => setAsideOpen(true) })),
      ),
    ),
    stageAnchor ? h(Popover, { anchor: stageAnchor, onClose: () => setStageAnchor(null), width: 320, align: 'left' },
      h('h4', null, '选择流程阶段'),
      h('div', { className: 'hs-pipe-stage-picker-groups' }, stages.map((stage) => {
        const subs = Array.isArray(stage.substages) ? stage.substages : []
        const color = stageColors[stage.id] || currentStageColor
        return h('div', { key: stage.id, className: 'hs-pipe-stage-picker-group' },
          h('div', { className: 'hs-pipe-stage-picker-group-head' }, h('span', { className: 'hs-pipe-stage-picker-dot', style: { background: color } }), h('strong', { style: { color } }, stage.label)),
          subs.length ? h('div', { className: 'hs-pipe-stage-picker-options' }, subs.map((sub) => h('button', { key: sub, type: 'button', className: cls('hs-pipe-stage-picker-option', pipeline.stage === stage.id && data.substage === sub && 'is-active'), onClick: () => chooseStageOption(stage.id, sub) }, sub))) : h('div', { className: 'hs-pipe-stage-picker-options' }, h('button', { type: 'button', className: cls('hs-pipe-stage-picker-option', pipeline.stage === stage.id && 'is-active'), onClick: () => chooseStageOption(stage.id, '') }, '选择此阶段')),
        )
      })),
    ) : null,
    progressDialog ? h(PipelineProgressDialog, { api, pipeline, mode: progressDialog.mode, targetStage: progressDialog.targetStage, targetLabel: progressDialog.targetLabel, currentLabel: stageLabelOf(stages, pipeline.stage), reminder: progressDialog.reminder, presetKind: progressDialog.presetKind, autoStage: progressDialog.autoStage, onClose: () => setProgressDialog(null), onSaved: refresh }) : null,
    reportOpen ? h(PipelineReportDialog, { api, rules, pipeline, onClose: () => setReportOpen(false), onSaved: refresh }) : null,
    scheduleOpen ? h(PipelineScheduleDialog, { api, pipeline, currentStageAt, onClose: () => setScheduleOpen(false), onSaved: refresh }) : null,
    reminderListOpen ? h(Modal, { title: '待处理提醒', onClose: () => setReminderListOpen(false), width: 620, footer: [h(Btn, { key: 'add', icon: 'plus', onClick: () => { setReminderListOpen(false); setProgressDialog({ mode: 'reminder', reminder: null }) } }, '添加提醒'), h(Btn, { key: 'c', onClick: () => setReminderListOpen(false) }, '关闭')] },
      h('div', { className: 'hs-col', style: { gap: 6 } }, pendingReminders.map((item) => h('div', { key: item.id, className: 'hs-reminder-item' },
        h('button', { type: 'button', className: 'hs-reminder-open', onClick: () => { setReminderListOpen(false); setProgressDialog({ mode: 'reminder', reminder: item }) } }, h('span', { className: 'hs-reminder-time' }, formatDateTime(item.due_at)), h('strong', null, item.title), h('span', { className: 'hs-small hs-muted' }, item.remind_at ? `提前提醒 ${formatDateTime(item.remind_at)}` : '到期提醒')),
        h('div', { className: 'hs-reminder-actions' },
          h('button', { type: 'button', onClick: async () => { try { await api.call('pipelines/reminder/status', { id: item.id, status: 'done' }); notifyRemindersChanged(); await refresh() } catch (error) { toast(String(error.message || error), 'error') } } }, '完成'),
          h('button', { type: 'button', onClick: async () => { try { await api.call('pipelines/reminder/status', { id: item.id, status: 'snoozed', until: new Date(Math.max(Date.now(), new Date(item.due_at).getTime()) + 86400000).toISOString() }); notifyRemindersChanged(); await refresh() } catch (error) { toast(String(error.message || error), 'error') } } }, '延后'),
        ),
      ))),
    ) : null,
    eventEditor ? h(PipelineEventTimeDialog, { api, pipeline, event: eventEditor, onClose: () => setEventEditor(null), onSaved: refresh }) : null,
    confirmEvent ? h(Confirm, { title: '删除阶段记录', danger: true, t, onCancel: () => setConfirmEvent(null), onConfirm: async () => { try { await api.call('pipelines/event/delete', { pipelineId: pipeline.id, eventId: confirmEvent.id }); setConfirmEvent(null); await refresh() } catch (error) { toast(String(error.message || error), 'error') } }, children: '确认删除这条阶段记录？' }) : null,
    editing ? h(PipelineFieldsModal, { api, t, rules, pipeline, onClose: () => setEditing(false), onSaved: refresh }) : null,
    creating ? h(AddPipelineModal, { api, t, rules, mode: 'talent', fixed: talent, onClose: () => setCreating(false), onCreated: refresh }) : null,
    archiveOpen ? h(Modal, { title: '归档流程', onClose: () => setArchiveOpen(false), footer: [h(Btn, { key: 'c', onClick: () => setArchiveOpen(false) }, t('detail.cancel')), h(Btn, { key: 's', variant: 'primary', onClick: archive }, '确认归档')] }, h('div', { className: 'hs-col' }, h('div', { className: 'hs-field' }, h('label', null, '关闭原因'), h(Select, { value: archiveReason, onChange: setArchiveReason, options: ['不合适', '薪资不符', '候选人放弃', '客户暂停', '已招满', '其他'].map((item) => ({ value: item, label: item })) })), h('div', { className: 'hs-field' }, h('label', null, '归档日期'), h(Input, { type: 'date', value: archiveDate, onChange: setArchiveDate })))) : null,
    confirmDelete ? h(Confirm, { title: t('detail.delete'), danger: true, t, onCancel: () => setConfirmDelete(false), onConfirm: remove, children: '确认删除这个流程？删除后会进入回收站，可在回收站恢复。' }) : null,
    actionsMenu ? h(Popover, { anchor: actionsMenu, onClose: () => setActionsMenu(null), width: 220 }, h('h4', null, t('detail.moreActions')),
      h('button', { type: 'button', className: 'hs-menu-item', onClick: () => { setActionsMenu(null); setEditing(true) } }, h(Icon, { name: 'edit', size: 15 }), h('span', null, '编辑流程字段')),
      h('button', { type: 'button', className: 'hs-menu-item', onClick: () => { setActionsMenu(null); setCreating(true) } }, h(Icon, { name: 'plus', size: 15 }), h('span', null, '新建其他流程')),
      h('button', { type: 'button', className: 'hs-menu-item', onClick: () => { setActionsMenu(null); if (archived) void unarchive(); else setArchiveOpen(true) } }, h(Icon, { name: 'folder', size: 15 }), h('span', null, archived ? '恢复归档' : '归档')),
      h('button', { type: 'button', className: 'hs-menu-item is-danger', onClick: () => { setActionsMenu(null); setConfirmDelete(true) } }, h(Icon, { name: 'trash', size: 15 }), h('span', null, '删除流程')),
    ) : null,
  )
}
