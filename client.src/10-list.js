/**
 * HireSynapse client — list pages, cell editing and the shared field editors.
 */

const FILTER_OPS = {
  text: ['contains', 'is', 'isNot', 'empty', 'notEmpty'],
  longtext: ['contains', 'empty', 'notEmpty'],
  phone: ['contains', 'is', 'empty', 'notEmpty'],
  email: ['contains', 'is', 'empty', 'notEmpty'],
  url: ['contains', 'is', 'empty', 'notEmpty'],
  number: ['is', 'gt', 'lt', 'empty', 'notEmpty'],
  date: ['is', 'gt', 'lt', 'empty', 'notEmpty'],
  select: ['is', 'isNot', 'empty', 'notEmpty'],
  tags: ['contains', 'anyOf', 'empty', 'notEmpty'],
  taxonomy: ['is', 'anyOf', 'empty', 'notEmpty'],
  taxonomy_domain: ['is', 'isNot', 'empty', 'notEmpty'],
  ref: ['is', 'isNot', 'empty', 'notEmpty'],
  entity: ['is', 'isNot', 'empty', 'notEmpty'],
  json: [],
  bool: ['is', 'empty', 'notEmpty'],
}

function opsForField(field) {
  if (field && field.type === 'ref' && field.multiple) return ['anyOf', 'is', 'isNot', 'empty', 'notEmpty']
  return FILTER_OPS[field && field.type] || ['contains', 'is', 'empty', 'notEmpty']
}

function opLabel(t, op) {
  if (op === 'empty') return t('list.emptyOp')
  if (op === 'notEmpty') return t('list.notEmpty')
  return t(`list.${op}`)
}

function JsonDraft({ value, onChange }) {
  const [text, setText] = useState(value ? JSON.stringify(value, null, 2) : '')
  const [error, setError] = useState('')
  return h(
    'div',
    { className: 'hs-col' },
    h(TextArea, {
      value: text,
      rows: 6,
      placeholder: '[{"company":"","title":""}]',
      onChange: (next) => {
        setText(next)
        if (!next.trim()) {
          setError('')
          onChange(null)
          return
        }
        try {
          onChange(JSON.parse(next))
          setError('')
        } catch {
          setError('JSON 格式尚未完成')
        }
      },
    }),
    error ? h('div', { className: 'hs-tiny hs-error' }, error) : null,
  )
}

function fieldOptions(field, rules) {
  if (!field) return []
  if (Array.isArray(field.options)) return field.options
  if (field.optionsFrom === 'stages') return (rules.stages || []).map((stage) => stage.label || stage.id)
  if (field.optionsFrom === 'failReasons') return rules.failReasons || []
  return []
}

function TaxonomyPicker({ taxonomy, value, max = 3, onChange }) {
  const map = taxNodeMap(taxonomy)
  const selected = (Array.isArray(value) ? value : []).map((item) => (typeof item === 'string' ? item : item && item.id)).filter(Boolean)
  const emit = (ids) => onChange(ids.map((id) => ({ id, label: map.get(id)?.node.label || id })))
  const toggle = (id) => {
    if (selected.includes(id)) emit(selected.filter((entry) => entry !== id))
    else if (selected.length < max) emit([...selected, id])
  }
  const domains = taxDomains(taxonomy)
  if (!domains.length) return h('div', { className: 'hs-small hs-muted' }, '还没有标签')
  return h(
    'div',
    { className: 'hs-taxonomy-picker' },
    domains.map((domain) =>
      h(
        'div',
        { key: domain.id },
        h('div', { className: 'domain-title', style: domain.color ? { color: domain.color } : undefined }, h('span', { className: 'dot' }), domain.label),
        (Array.isArray(domain.children) ? domain.children : []).filter((node) => !node.archived).map((node) =>
          h(
            'label',
            { key: node.id, className: 'hs-taxonomy-option' },
            h('input', {
              type: 'checkbox',
              checked: selected.includes(node.id),
              disabled: !selected.includes(node.id) && selected.length >= max,
              onChange: () => toggle(node.id),
            }),
            h('span', null, node.label),
          ),
        ),
      ),
    ),
    h('div', { className: 'hs-tiny hs-muted', style: { padding: '2px 2px 0' } }, `${selected.length}/${max}`),
  )
}

function toneForValue(fieldId, value) {
  const text = valueLabel(value)
  if (/开放|合作中|进行中|已入职|入职|通过|成功|active|won/.test(text)) return 'good'
  if (/暂停|关闭|淘汰|放弃|失败|黑名单|lost|已过保/.test(text)) return 'bad'
  if (/待沟通|新入库|潜客|试单|Offer|面试中|推荐中|沟通中/.test(text)) return 'warn'
  return ''
}

function statusChip(fieldId, value) {
  const tone = toneForValue(fieldId, value)
  return h(Chip, { tone: tone || undefined }, valueLabel(value))
}

const REF_PALETTE = ['#1D9BF0', '#7856FF', '#00BA7C', '#FF7A00', '#F91880', '#0084B4', '#7C3AED', '#0E7490', '#D97706', '#0F766E', '#BE185D']

function refColor(value) {
  const seed = String((value && (value.id || value.label)) || valueLabel(value) || '')
  let hash = 0
  for (let index = 0; index < seed.length; index += 1) hash = (hash * 31 + seed.charCodeAt(index)) >>> 0
  return REF_PALETTE[hash % REF_PALETTE.length]
}

function refBackground(value) {
  return `color-mix(in srgb, ${refColor(value)} 18%, transparent)`
}

function CellRef({ value }) {
  const label = valueLabel(value)
  if (!label) return null
  return h('span', { className: 'hs-cell-ref', style: { background: refBackground(value) }, title: label }, label)
}

function defaultColumnWidth(column) {
  const field = column.field
  if (!field) return 200
  if (field.type === 'phone' || field.type === 'email') return 160
  if (field.type === 'tags') return 200
  if (field.type === 'taxonomy') return 240
  if (field.type === 'select') return 120
  if (field.type === 'number') return 100
  if (field.type === 'ref' || field.type === 'entity') return 160
  return 140
}

function useColumnWidths(storageKey, columns, widthFor = defaultColumnWidth) {
  const [widths, setWidths] = useState(() => {
    let stored = {}
    try {
      stored = JSON.parse(localStorage.getItem(`hiresynapse.colWidths.${storageKey}`) || '{}') || {}
    } catch {}
    const next = {}
    for (const column of columns) {
      const saved = Number(stored[column.id])
      let width = saved > 0 ? Math.max(72, saved) : widthFor(column)
      if (column.field && column.field.type === 'taxonomy' && width < 220) width = 220
      next[column.id] = width
    }
    return next
  })
  useEffect(() => {
    try {
      localStorage.setItem(`hiresynapse.colWidths.${storageKey}`, JSON.stringify(widths))
    } catch {}
  }, [widths, storageKey])
  const widthOf = (column) => widths[column.id] || widthFor(column)
  const resize = (column, width) => setWidths((prev) => ({ ...prev, [column.id]: Math.max(72, Math.round(width)) }))
  const reset = (column) => setWidths((prev) => ({ ...prev, [column.id]: widthFor(column) }))
  return { widthOf, resize, reset }
}

function ResizableTh({ width, label, hint, onResize, onReset, draggable = false, dragging = false, dragOver = false, onDragStart, onDragOver, onDrop, onDragEnd }) {
  const start = useRef(null)
  const begin = (event) => {
    event.preventDefault()
    event.stopPropagation()
    start.current = { x: event.clientX, width }
    const move = (moveEvent) => {
      if (start.current) onResize(start.current.width + moveEvent.clientX - start.current.x)
    }
    const end = () => {
      start.current = null
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', end)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', end)
    document.body.style.cursor = 'col-resize'
    document.body.style.userSelect = 'none'
  }
  return h(
    'th',
    {
      style: { width },
      className: cls(draggable && 'is-draggable', dragging && 'is-dragging', dragOver && 'is-drag-over'),
      draggable: draggable || undefined,
      onDragStart, onDragOver, onDrop, onDragEnd,
    },
    h('span', { className: 'hs-th-label', title: label }, draggable ? h('span', { className: 'hs-th-grip', 'aria-hidden': 'true' }, '⋮⋮') : null, label),
    h('span', {
      className: 'hs-col-resize',
      title: hint,
      onPointerDown: begin,
      onDragStart: (event) => event.preventDefault(),
      onDoubleClick: (event) => {
        event.preventDefault()
        event.stopPropagation()
        onReset()
      },
    }),
  )
}

function CellStatus({ fieldId, value, tone }) {
  const label = valueLabel(value)
  if (!label) return null
  const resolved = tone || toneForValue(fieldId, value)
  return h('span', { className: cls('hs-cell-status', resolved && `is-${resolved}`) }, h('span', { className: 'dot' }), label)
}

function SearchBox({ value, onChange, placeholder, t }) {
  return h(
    'div',
    { className: 'hs-search' },
    h('span', { className: 'hs-search-icon' }, h(Icon, { name: 'search', size: 15 })),
    h('input', {
      className: 'hs-input',
      value: value || '',
      placeholder: placeholder || t('list.search'),
      'aria-label': placeholder || t('list.search'),
      onChange: (event) => onChange(event.target.value),
    }),
  )
}

function EntityRefPicker({ api, type, value, onChange, t, autoFocus }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(autoFocus || false)
  const [results, setResults] = useState([])
  const debounced = useDebounced(query, 220)
  const anchorRef = useRef(null)
  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [])
  useEffect(() => {
    if (!open) return undefined
    const onDown = (event) => {
      if (anchorRef.current && !anchorRef.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', onDown, true)
    return () => document.removeEventListener('pointerdown', onDown, true)
  }, [open])
  useEffect(() => {
    let cancelled = false
    if (!open) return undefined
    api
      .call('entities/search', { type, query: debounced, limit: 12 })
      .then((rows) => {
        if (!cancelled) setResults(rows || [])
      })
      .catch(() => {
        if (!cancelled) setResults([])
      })
    return () => {
      cancelled = true
    }
  }, [api, type, debounced, open])
  const current = value && value.label ? value.label : ''
  return h(
    'div',
    { style: { position: 'relative' }, ref: anchorRef },
    h(Input, {
      value: open ? query : current,
      placeholder: t(`nav.${type}`) || type,
      autoFocus,
      onFocus: () => {
        setOpen(true)
        setQuery('')
      },
      onChange: (next) => {
        setQuery(next)
        setOpen(true)
        if (!next) onChange(null)
      },
    }),
    open
      ? h(
          'div',
          {
            className: 'hs-popover',
            style: { position: 'absolute', left: 0, right: 0, top: 'calc(100% + 4px)', width: 'auto', maxHeight: 260 },
          },
          results.length === 0
            ? h('div', { className: 'hs-empty-small' }, t('common.none'))
            : results.map((row) =>
                h(
                  'button',
                  {
                    key: row.id,
                    type: 'button',
                    className: 'hs-menu-item',
                    onClick: () => {
                      onChange({ id: row.id, label: row.title })
                      setOpen(false)
                      setQuery('')
                    },
                  },
                  h('span', { className: 'hs-ellipsis' }, row.title),
                ),
              ),
        )
      : null,
  )
}

function FieldEditor({ field, value, onChange, rules, api, t, onEnter }) {
  const options = fieldOptions(field, rules)
  if (field.derived) return h('div', { className: 'hs-input', style: { opacity: 0.7 } }, value === undefined || value === null || value === '' ? '—' : String(value))
  if (field.type === 'longtext') {
    return h(TextArea, { value: value || '', rows: 4, onChange, onKeyDown: onEnter, autoFocus: true })
  }
  if (field.type === 'number') {
    return h(Input, { value: value === undefined || value === null ? '' : value, type: 'number', onChange: (next) => onChange(next === '' ? null : Number(next)), onKeyDown: onEnter })
  }
  if (field.type === 'date') {
    return h(Input, { value: value ? String(value).slice(0, 10) : '', type: 'date', onChange, onKeyDown: onEnter })
  }
  if (field.type === 'select') {
    return h(Select, { value: value || '', options, placeholder: t('common.select'), onChange: (next) => {
      onChange(next)
      if (onEnter) onEnter({ key: 'Enter' })
    } })
  }
  if (field.type === 'taxonomy_domain') {
    const domains = taxDomains(rules && rules.taxonomy)
    return h(Select, {
      value: value || '',
      options: domains.map((domain) => ({ value: domain.id, label: domain.label })),
      placeholder: t('common.select'),
      onChange: (next) => onChange(next || null),
    })
  }
  if (field.type === 'taxonomy') {
    return h(TaxonomyPicker, { taxonomy: rules && rules.taxonomy, value, max: Number(field.max || 3), onChange })
  }
  if (field.type === 'tags' || field.type === 'multiselect') {
    return h(MultiValueInput, { value, onChange, placeholder: t('common.separatorHint'), onKeyDown: onEnter })
  }
  if (field.type === 'bool') {
    return h(Switch, { checked: Boolean(value), onChange, label: field.label })
  }
  if (field.type === 'json') {
    return h(JsonDraft, { value, onChange })
  }
  if (field.type === 'entity') {
    return h(EntityRefPicker, {
      api,
      type: field.entity,
      value: value && value.id ? value : null,
      onChange,
      t,
      autoFocus: true,
    })
  }
  if (field.type === 'ref') {
    if (field.multiple) return h(RefMultiPicker, { api, t, field, value, onChange })
    const listId = `hs-dict-${field.dict}`
    return h(
      'div',
      null,
      h('input', {
        className: 'hs-input',
        list: listId,
        value: valueLabel(value),
        onKeyDown: onEnter,
        onChange: (event) => onChange(event.target.value),
        autoFocus: true,
      }),
      h(RefDatalist, { api, dict: field.dict, listId }),
    )
  }
  return h(Input, { value: value === undefined || value === null ? '' : value, onChange, onKeyDown: onEnter, autoFocus: true })
}

function RefMultiPicker({ api, t, field, value, onChange }) {
  const [entries, setEntries] = useState([])
  const [query, setQuery] = useState('')
  const [busy, setBusy] = useState(false)
  const toast = useToast()
  const selected = (Array.isArray(value) ? value : value ? [value] : []).filter(Boolean)
  useEffect(() => {
    let cancelled = false
    api
      .call('dict/entries', { dict: field.dict, limit: 500 })
      .then((rows) => { if (!cancelled) setEntries(rows || []) })
      .catch(() => {})
    return () => { cancelled = true }
  }, [api, field.dict])
  const selectedLabels = [...new Set(selected.map((item) => valueLabel(item)).filter(Boolean))]
  const selectedLabelSet = new Set(selectedLabels)
  const needle = query.trim().toLowerCase()
  const options = entries
    .filter((entry) => !selectedLabelSet.has(entry.canonical))
    .filter((entry) => !needle || String(entry.canonical).toLowerCase().includes(needle))
    .slice(0, 30)
  const exact = entries.find((entry) => String(entry.canonical).toLowerCase() === needle)
  const add = (entry) => {
    if (!entry || selectedLabelSet.has(entry.canonical)) return
    onChange([...selected, { dict: field.dict, id: entry.id, label: entry.canonical }])
    setQuery('')
  }
  const remove = (label) => {
    onChange(selected.filter((item) => valueLabel(item) !== label))
  }
  const create = async () => {
    const valueText = query.trim()
    if (!valueText || busy) return
    if (exact) {
      add(exact)
      return
    }
    setBusy(true)
    try {
      const entry = await api.call('dict/upsert', { dict: field.dict, canonical: valueText, status: 'verified' })
      setEntries((prev) => prev.some((item) => item.id === entry.id) ? prev : [...prev, entry])
      add(entry)
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally {
      setBusy(false)
    }
  }
  return h(
    'div',
    { className: 'hs-ref-picker' },
    h(
      'div',
      { className: 'hs-ref-picker-values' },
      selectedLabels.length
        ? selectedLabels.map((label) => h(Chip, { key: label, onRemove: () => remove(label) }, label))
        : h('span', { className: 'hs-ref-picker-hint' }, field.label),
    ),
    h(Input, {
      value: query,
      onChange: setQuery,
      placeholder: `${t('common.search')} / ${t('common.create')}`,
      onKeyDown: (event) => {
        if (event.key !== 'Enter') return
        event.preventDefault()
        if (exact) add(exact)
        else void create()
      },
    }),
    query.trim()
      ? h(
          'div',
          { className: 'hs-ref-picker-options' },
          options.length
            ? options.map((entry) => h(
                'button',
                { key: entry.id, type: 'button', className: 'hs-ref-picker-option', onClick: () => add(entry) },
                h(Icon, { name: 'plus', size: 13 }),
                h('span', null, entry.canonical),
              ))
            : null,
          !exact
            ? h(
                'button',
                { type: 'button', className: 'hs-ref-picker-option is-create', onClick: () => void create(), disabled: busy },
                h(Icon, { name: busy ? 'refresh' : 'plus', size: 13, className: busy ? 'hs-spin' : undefined }),
                h('span', null, `${t('common.create')} “${query.trim()}”`),
              )
            : null,
        )
      : null,
  )
}

function RefDatalist({ api, dict, listId }) {
  const [entries, setEntries] = useState([])
  useEffect(() => {
    let cancelled = false
    api
      .call('dict/entries', { dict, limit: 300 })
      .then((rows) => {
        if (!cancelled) setEntries(rows || [])
      })
      .catch(() => {})
    return () => {
      cancelled = true
    }
  }, [api, dict])
  return h('datalist', { id: listId }, entries.map((entry) => h('option', { key: entry.id, value: entry.canonical })))
}

function CellEditor({ anchor, field, value, api, rules, t, onSave, onCancel }) {
  const [draft, setDraft] = useState(value === undefined ? null : value)
  const save = () => onSave(draft)
  return h(
    Popover,
    { anchor, onClose: onCancel, width: 300 },
    h('h4', null, field.label),
    h(
      'div',
      { className: 'hs-inline-editor' },
      h(FieldEditor, {
        field,
        value: draft,
        onChange: setDraft,
        rules,
        api,
        t,
        onEnter: (event) => {
          if (event.key === 'Enter' && !event.shiftKey) {
            event.preventDefault()
            save()
          }
        },
      }),
      h(
        'div',
        { className: 'hs-row' },
        h(Btn, { size: 'small', variant: 'ghost', onClick: onCancel }, t('detail.cancel')),
        h(Btn, { size: 'small', variant: 'primary', onClick: save }, t('detail.save')),
      ),
    ),
  )
}

function ColumnsPicker({ anchor, fields, columns, onChange, onClose, t }) {
  const visible = columns.filter((id) => fields.some((field) => field.id === id))
  const hidden = fields.filter((field) => !visible.includes(field.id) && !field.hidden)
  const toggle = (id) => {
    if (visible.includes(id)) {
      if (visible.length <= 1) return
      onChange(visible.filter((entry) => entry !== id))
    } else {
      onChange([...visible, id])
    }
  }
  const move = (id, direction) => {
    const index = visible.indexOf(id)
    const next = [...visible]
    const target = index + direction
    if (target < 0 || target >= next.length) return
    ;[next[index], next[target]] = [next[target], next[index]]
    onChange(next)
  }
  return h(
    Popover,
    { anchor, onClose, width: 280 },
    h('h4', null, t('list.columns')),
    h('div', { className: 'hs-tiny hs-muted', style: { marginBottom: 5 } }, '拖动表格表头可以调整列顺序'),
    visible.map((id) =>
      h(
        'div',
        { key: id, className: 'hs-row', style: { padding: '3px 2px' } },
        h('input', { type: 'checkbox', checked: true, onChange: () => toggle(id) }),
        h('span', { className: 'hs-small hs-spacer' }, (fields.find((field) => field.id === id) || {}).label || id),
        h(IconBtn, { name: 'chevronLeft', label: t('common.moveUp'), size: 13, onClick: () => move(id, -1) }),
        h(IconBtn, { name: 'chevronRight', label: t('common.moveDown'), size: 13, onClick: () => move(id, 1) }),
      ),
    ),
    hidden.length ? h('div', { style: { borderTop: '1px solid var(--dsw-alias-border-l1)', margin: '6px 0', paddingTop: 6 } }) : null,
    hidden.map((field) =>
      h(
        'label',
        { key: field.id, className: 'hs-row', style: { padding: '3px 2px', cursor: 'pointer' } },
        h('input', { type: 'checkbox', checked: false, onChange: () => toggle(field.id) }),
        h('span', { className: 'hs-small' }, field.label),
      ),
    ),
  )
}

function FilterPicker({ anchor, fields, rules, api, t, onAdd, onClose }) {
  const first = fields[0]
  const [fieldId, setFieldId] = useState(first ? first.id : '')
  const field = fields.find((entry) => entry.id === fieldId) || first
  const [op, setOp] = useState(opsForField(field)[0])
  const [value, setValue] = useState('')
  useEffect(() => {
    setOp(opsForField(field)[0])
    setValue('')
  }, [fieldId])
  const options = fieldOptions(field, rules)
  return h(
    Popover,
    { anchor, onClose, width: 300 },
    h('h4', null, t('list.addFilter')),
    h(
      'div',
      { className: 'hs-col' },
      h(Select, { value: fieldId, onChange: setFieldId, options: fields.map((entry) => ({ value: entry.id, label: entry.label })) }),
      h(Select, { value: op, onChange: setOp, options: opsForField(field).map((entry) => ({ value: entry, label: opLabel(t, entry) })) }),
      op === 'empty' || op === 'notEmpty'
        ? null
        : options.length
          ? h(Select, { value: value, onChange: setValue, options, placeholder: t('common.select') })
          : h(FieldEditor, {
              field,
              value,
              onChange: (next) => setValue(Array.isArray(next) ? next.map((item) => (item && item.id) || item) : next && next.label ? next.label : next),
              rules,
              api,
              t,
            }),
      h(
        'div',
        { className: 'hs-row' },
        h(Btn, { size: 'small', onClick: onClose, variant: 'ghost' }, t('common.cancel')),
        h(Btn, {
          size: 'small',
          variant: 'primary',
          onClick: () => {
            if (!field) return
            if (op !== 'empty' && op !== 'notEmpty' && (value === '' || value === null || value === undefined)) return
            onAdd({ field: field.id, op, value: op === 'empty' || op === 'notEmpty' ? '' : value })
            onClose()
          },
        }, t('common.add')),
      ),
    ),
  )
}

function SortPicker({ anchor, fields, sort, onChange, onClose, t }) {
  return h(
    Popover,
    { anchor, onClose, width: 260 },
    h('h4', null, t('list.sort')),
    h(Select, {
      value: sort && sort.field ? sort.field : 'updated_at',
      onChange: (field) => onChange({ field, dir: sort && sort.dir === 'asc' ? 'asc' : 'desc' }),
      options: [{ value: 'updated_at', label: t('list.sortUpdated') }, { value: 'created_at', label: t('list.sortCreated') }, { value: 'title', label: t('list.sortTitle') }, ...fields.map((field) => ({ value: field.id, label: field.label }))],
    }),
    h(
      'div',
      { style: { marginTop: 8 } },
      h(Select, {
        value: sort && sort.dir ? sort.dir : 'desc',
        onChange: (dir) => onChange({ field: (sort && sort.field) || 'updated_at', dir }),
        options: [{ value: 'desc', label: t('list.desc') }, { value: 'asc', label: t('list.asc') }],
      }),
    ),
  )
}

function useListPage({ api, t, type, rules, initialView, onTotal }) {
  const fields = (rules.fields && rules.fields[type]) || []
  const firstFieldId = fields.find((field) => field.list)?.id || 'name'
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebounced(query, 260)
  const [filters, setFilters] = useState(initialView && Array.isArray(initialView.config.filters) ? initialView.config.filters : [])
  const [sort, setSort] = useState(initialView && initialView.config.sort ? initialView.config.sort : { field: 'updated_at', dir: 'desc' })
  const [columns, setColumns] = useState(
    initialView && Array.isArray(initialView.config.columns) && initialView.config.columns.length
      ? initialView.config.columns
      : fields.filter((field) => field.list).map((field) => field.id),
  )
  const [rows, setRows] = useState([])
  const [total, setTotal] = useState(0)
  const [loading, setLoading] = useState(true)
  const requestRef = useRef(0)
  const [error, setError] = useState('')
  const [offset, setOffset] = useState(0)
  const limit = 50
  const load = useCallback(
    async (nextOffset = 0, append = false) => {
      const requestId = ++requestRef.current
      setLoading(true)
      setError('')
      try {
        const page = await api.call('entities/list', { type, query: debouncedQuery, filters, sort, limit, offset: nextOffset })
        if (requestId !== requestRef.current) return
        setRows((prev) => (append ? [...prev, ...page.items] : page.items))
        setTotal(page.total)
        setOffset(nextOffset)
        if (onTotal) onTotal(page.total)
      } catch (err) {
        if (requestId !== requestRef.current) return
        setError(String(err.message || err))
      } finally {
        if (requestId === requestRef.current) setLoading(false)
      }
    },
    [api, type, debouncedQuery, filters, sort],
  )
  useEffect(() => {
    void load(0, false)
  }, [load])
  useEffect(() => () => { requestRef.current += 1 }, [])
  return {
    fields,
    query,
    setQuery,
    filters,
    setFilters,
    sort,
    setSort,
    columns,
    setColumns,
    rows,
    setRows,
    total,
    loading,
    error,
    load,
    offset,
    limit,
    firstFieldId,
  }
}

function EntityCell({ field, value, t, taxonomy }) {
  if (field.type === 'taxonomy_domain') {
    return value ? h(DomainPill, { taxonomy, value }) : null
  }
  if (field.type === 'taxonomy') {
    const map = taxNodeMap(taxonomy)
    const items = (Array.isArray(value) ? value : []).map((item) => (typeof item === 'string' ? { id: item, label: item } : item)).filter(Boolean)
    if (!items.length) return null
    const shown = items.slice(0, 3)
    return h(
      'span',
      { className: 'hs-cell-tags', title: items.map((item) => taxPath(taxonomy, item.id)).join('、') },
      shown.map((item) => {
        const found = map.get(item.id)
        return h(
          'span',
          {
            key: item.id,
            className: 'hs-cell-ref',
            style: found && found.domain.color ? { background: `color-mix(in srgb, ${found.domain.color} 14%, transparent)` } : undefined,
            title: found ? `${found.domain.label} › ${found.node.label}` : item.label || item.id,
          },
          found ? found.node.label : item.label || item.id,
        )
      }),
      items.length > shown.length ? h('span', { className: 'hs-cell-ref' }, `+${items.length - shown.length}`) : null,
    )
  }
  if (field.type === 'tags') {
    const items = Array.isArray(value) ? value : []
    if (!items.length) return null
    const shown = items.slice(0, 3)
    return h(
      'span',
      { className: 'hs-cell-tags', title: items.join('、') },
      shown.map((item) => h('span', { key: item, className: 'hs-cell-ref', style: { background: refBackground(item) } }, item)),
      items.length > shown.length ? h('span', { className: 'hs-cell-ref', style: { background: refBackground('more') } }, `+${items.length - shown.length}`) : null,
    )
  }
  if (field.type === 'ref' || field.type === 'entity') {
    return h(CellRef, { value })
  }
  if (field.id === 'status' || field.id === 'stage' || field.id === 'urgency') {
    return valueLabel(value) ? h(CellStatus, { fieldId: field.id, value }) : null
  }
  const text = formatFieldValue(field, value)
  return text ? h('span', { className: 'hs-cell-line', title: text }, text) : null
}

function EntityListPage({ api, t, type, rules, views, onOpen, onChanged }) {
  const initialView = (views || []).find((view) => view.type === type) || null
  const list = useListPage({ api, t, type, rules, initialView })
  const savedView = useRef(null)
  if (savedView.current === null && initialView) savedView.current = initialView
  const saveChain = useRef(Promise.resolve())
  const persistView = (patch) => {
    saveChain.current = saveChain.current.then(async () => {
      try {
        const view = savedView.current
        const config = { ...((view && view.config) || {}), ...patch }
        const saved = await api.call(
          'views/save',
          view
            ? { id: view.id, name: view.name, config }
            : { type, name: t('list.defaultView'), config },
        )
        if (saved) {
          let nextConfig = {}
          try {
            nextConfig = typeof saved.config === 'string' ? JSON.parse(saved.config) : saved.config || {}
          } catch {}
          savedView.current = { id: saved.id, name: saved.name, config: nextConfig }
          if (onChanged) void onChanged()
        }
      } catch (error) {
        toast(String(error.message || error), 'error')
      }
    })
    return saveChain.current
  }
  const updateFilters = (next) => {
    list.setFilters(next)
    void persistView({ filters: next })
  }
  const updateSort = (next) => {
    list.setSort(next)
    void persistView({ sort: next })
  }
  const [dragColumnId, setDragColumnId] = useState('')
  const [dragOverColumnId, setDragOverColumnId] = useState('')
  const reorderColumns = (source, target) => {
    if (!source || !target || source === target) return
    const next = list.columns.slice()
    const from = next.indexOf(source)
    const to = next.indexOf(target)
    if (from < 0 || to < 0) return
    const [moved] = next.splice(from, 1)
    next.splice(to, 0, moved)
    list.setColumns(next)
    void persistView({ columns: next })
  }
  const [anchor, setAnchor] = useState(null)
  const [editor, setEditor] = useState(null)
  const [newOpen, setNewOpen] = useState(false)
  const [newSaving, setNewSaving] = useState(false)
  const [importOpen, setImportOpen] = useState(false)
  const [newTitle, setNewTitle] = useState('')
  const toast = useToast()
  const openCell = (event, row, field) => {
    event.stopPropagation()
    setAnchor(event.currentTarget)
    setEditor({ row, field, value: row.data ? row.data[field.id] : undefined })
  }
  const saveCell = async (value) => {
    if (!editor) return
    try {
      const payload = { [editor.field.id]: value === undefined ? null : value }
      await api.call('entities/update', { id: editor.row.id, data: payload })
      setEditor(null)
      setAnchor(null)
      await list.load(0, false)
      if (onChanged) onChanged()
    } catch (error) {
      toast(String(error.message || error), 'error')
    }
  }
  const createRecord = async () => {
    const title = newTitle.trim()
    if (!title || newSaving) return
    setNewSaving(true)
    const fieldId = type === 'talent' || type === 'client' ? 'name' : 'title'
    try {
      const created = await api.call('entities/create', { type, data: { [fieldId]: title } })
      setNewOpen(false)
      setNewTitle('')
      await list.load(0, false)
      if (onChanged) onChanged()
      onOpen({ name: 'detail', type, id: created.id })
    } catch (error) {
      toast(String(error.message || error), 'error')
    } finally { setNewSaving(false) }
  }
  const visibleFields = list.columns.map((id) => list.fields.find((field) => field.id === id)).filter((field) => field && field.id !== list.firstFieldId && !field.archiveOnly)
  const tableColumns = [
    { id: list.firstFieldId, label: list.fields.find((field) => field.id === list.firstFieldId)?.label || '' },
    ...visibleFields.map((field) => ({ id: field.id, label: field.label, field })),
  ]
  const { widthOf, resize, reset } = useColumnWidths(`entity.${type}`, tableColumns)
  return h(
    'div',
    { className: 'hs-page hs-list-page' },
    h(
      'div',
      { className: 'hs-toolbar' },
      h(SearchBox, { value: list.query, onChange: list.setQuery, t }),
      h(Btn, {
        size: 'small',
        icon: 'filter',
        onClick: (event) => setAnchor({ kind: 'filter', el: event.currentTarget }),
      }, t('list.filter')),
      h(Btn, { size: 'small', icon: 'columns', onClick: (event) => setAnchor({ kind: 'columns', el: event.currentTarget }) }, t('list.columns')),
      h(Btn, { size: 'small', icon: 'sort', onClick: (event) => setAnchor({ kind: 'sort', el: event.currentTarget }) }, t('list.sort')),
      list.filters.length ? h(Btn, { size: 'small', variant: 'ghost', icon: 'close', onClick: () => updateFilters([]) }, t('list.clearFilters')) : null,
      list.sort && (list.sort.field !== 'updated_at' || list.sort.dir !== 'desc') ? h(Btn, { size: 'small', variant: 'ghost', icon: 'refresh', onClick: () => updateSort({ field: 'updated_at', dir: 'desc' }) }, t('list.clearSort')) : null,
      h('span', { className: 'hs-spacer' }),
      h(Btn, { size: 'small', icon: 'sparkles', onClick: () => setImportOpen(true) }, t('company.import')),
      h(Btn, { size: 'small', icon: 'plus', variant: 'primary', onClick: () => setNewOpen(true) }, t('list.add')),
    ),
    list.filters.length
      ? h(
          'div',
          { className: 'hs-row hs-wrap', style: { marginBottom: 10 } },
          list.filters.map((filter, index) => {
            const field = list.fields.find((entry) => entry.id === filter.field)
            return h(
              Chip,
              {
                key: `${filter.field}-${index}`,
                tone: 'accent',
                onRemove: () => updateFilters(list.filters.filter((_, i) => i !== index)),
              },
              `${field ? field.label : filter.field} ${opLabel(t, filter.op)}${
                filter.op === 'empty' || filter.op === 'notEmpty'
                  ? ''
                  : ` ${
                      field && field.type === 'taxonomy'
                        ? (Array.isArray(filter.value) ? filter.value : []).map((id) => taxPath(rules.taxonomy, id)).join('、')
                        : field && field.type === 'taxonomy_domain'
                          ? (taxDomains(rules.taxonomy).find((domain) => domain.id === filter.value) || {}).label || filter.value
                          : valueLabel(filter.value)
                    }`
              }`,
            )
          }),
        )
      : null,
    list.error ? h('div', { className: 'hs-error', style: { marginBottom: 10 } }, list.error) : null,
    h(
      'div',
      { className: 'hs-table-wrap' },
      list.loading && list.rows.length === 0
        ? h('div', { className: 'hs-empty-small' }, t('list.loading'))
        : list.rows.length === 0
          ? h(Empty, { title: t('list.empty'), hint: t('list.emptyHint'), action: h(Btn, { size: 'small', variant: 'primary', icon: 'plus', onClick: () => setNewOpen(true) }, t('list.add')) })
          : h(
              'table',
              { className: 'hs-table', style: { minWidth: tableColumns.reduce((sum, column) => sum + widthOf(column), 0) } },
              h('colgroup', null, tableColumns.map((column) => h('col', { key: column.id, style: { width: widthOf(column) } }))),
              h(
                'thead',
                null,
                h(
                  'tr',
                  null,
                  tableColumns.map((column) => {
                    const movable = column.id !== list.firstFieldId
                    return h(ResizableTh, {
                      key: column.id,
                      width: widthOf(column),
                      label: column.label,
                      hint: t('list.resizeHint'),
                      draggable: movable,
                      dragging: dragColumnId === column.id,
                      dragOver: dragOverColumnId === column.id,
                      onDragStart: movable ? (event) => { try { event.dataTransfer.effectAllowed = 'move'; event.dataTransfer.setData('text/plain', column.id) } catch {}; setDragColumnId(column.id) } : undefined,
                      onDragOver: movable ? (event) => { if (!dragColumnId || dragColumnId === column.id) return; event.preventDefault(); try { event.dataTransfer.dropEffect = 'move' } catch {}; setDragOverColumnId(column.id) } : undefined,
                      onDrop: movable ? (event) => { event.preventDefault(); reorderColumns(dragColumnId, column.id); setDragColumnId(''); setDragOverColumnId('') } : undefined,
                      onDragEnd: movable ? () => { setDragColumnId(''); setDragOverColumnId('') } : undefined,
                      onResize: (width) => resize(column, width),
                      onReset: () => reset(column),
                    })
                  }),
                ),
              ),
              h(
                'tbody',
                null,
                list.rows.map((row) =>
                  h(
                    'tr',
                    { key: row.id, tabIndex: 0, onClick: () => onOpen({ name: 'detail', type, id: row.id }), onKeyDown: (event) => { if (event.key === 'Enter') onOpen({ name: 'detail', type, id: row.id }) } },
                    h(
                      'td',
                      { className: 'hs-cell-title' },
                      h('span', { className: 'hs-ellipsis', style: { fontWeight: 600 }, title: row.title }, row.title),
                    ),
                    visibleFields.map((field) =>
                      h(
                        'td',
                        {
                          key: field.id,
                          style: { minWidth: field.id === list.firstFieldId ? 140 : 110 },
                          onClick: (event) => openCell(event, row, field),
                          title: field.label,
                        },
                        h(EntityCell, { field, value: row.data ? row.data[field.id] : undefined, t, taxonomy: rules.taxonomy }) || h('span', { className: 'hs-cell-empty' }, '—'),
                      ),
                    ),
                  ),
                ),
              ),
            ),
    ),
    h('div', { className: 'hs-list-foot' },
      h('span', { className: 'hs-list-count' }, list.loading && list.rows.length === 0 ? t('list.loading') : t('list.foot', { total: list.total, shown: list.rows.length })),
      h('span', { className: 'hs-spacer' }),
      list.rows.length < list.total
        ? h(Btn, { size: 'small', onClick: () => list.load(list.rows.length, true), disabled: list.loading }, t('list.more'))
        : list.total > 0 ? h('span', { className: 'hs-list-end' }, t('list.shownAll')) : null,
    ),
    anchor && anchor.kind === 'columns' ? h(ColumnsPicker, { anchor: anchor.el, fields: list.fields.filter((field) => !field.hidden && !field.archiveOnly), columns: list.columns, onChange: (next) => { list.setColumns(next); void persistView({ columns: next }) }, onClose: () => setAnchor(null), t }) : null,
    anchor && anchor.kind === 'sort' ? h(SortPicker, { anchor: anchor.el, fields: list.fields.filter((field) => !field.archiveOnly), sort: list.sort, onChange: updateSort, onClose: () => setAnchor(null), t }) : null,
    anchor && anchor.kind === 'filter'
      ? h(FilterPicker, {
          anchor: anchor.el,
          fields: list.fields.filter((field) => field.type !== 'json' && !field.archiveOnly),
          rules,
          api,
          t,
          onAdd: (filter) => updateFilters([...list.filters, filter]),
          onClose: () => setAnchor(null),
        })
      : null,
    editor ? h(CellEditor, { anchor, field: editor.field, value: editor.value, api, rules, t, onSave: saveCell, onCancel: () => { setEditor(null); setAnchor(null) } }) : null,
    importOpen
      ? h(ImportPanel, {
          api, t, rules, targetType: type,
          onClose: () => setImportOpen(false),
          onApplied: async () => { await list.load(0, false); if (onChanged) onChanged() },
        })
      : null,
    newOpen
      ? h(
          Modal,
          {
            title: t('list.add'),
            onClose: () => setNewOpen(false),
            footer: [
              h(Btn, { key: 'c', onClick: () => setNewOpen(false) }, t('common.cancel')),
              h(Btn, { key: 's', variant: 'primary', onClick: createRecord, disabled: newSaving }, t('list.add')),
            ],
          },
          h('div', { className: 'hs-field' }, h('label', null, t('detail.fields')), h(Input, { value: newTitle, onChange: setNewTitle, disabled: newSaving, autoFocus: true, placeholder: type === 'talent' ? t('common.namePlaceholder') : type === 'client' ? t('common.companyPlaceholder') : t('common.jobTitlePlaceholder'), onKeyDown: (event) => { if (event.key === 'Enter') createRecord() } })),
        )
      : null,
  )
}
