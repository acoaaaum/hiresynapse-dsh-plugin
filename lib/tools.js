/**
 * Agent tools: the same workbench data the panel uses, exposed to the model.
 * Every tool delegates to the service's RPC methods so the two callers share
 * one implementation.
 */

import { defineTool } from '@deepseek-ai/dsh-tools'

import { fieldsFor } from './defaults.js'
import { valueLabel } from './entities.js'

const TYPE_LABELS = { talent: '人才', job: '职位', client: '公司', pipeline: '流程' }

function textOutput(value) {
  return [{ type: 'text', text: String(value || '') }]
}

function fieldSummary(service, entity, max = 5) {
  const parts = []
  for (const field of fieldsFor(service.rules, entity.type)) {
    if (field.hidden || field.type === 'json' || field.type === 'longtext') continue
    const label = valueLabel(entity.data ? entity.data[field.id] : '')
    if (!label) continue
    parts.push(`${field.label} ${label}`)
    if (parts.length >= max) break
  }
  return parts.join(' · ')
}

function renderEntityLines(service, entity) {
  return `- [${entity.type}] ${entity.title} (${entity.id})${fieldSummary(service, entity) ? ` · ${fieldSummary(service, entity)}` : ''}`
}

export function createToolDefinitions(service, { allowAgentWrites = false } = {}) {
  return [
    defineTool({
      name: 'hiresynapse_search',
      description:
        'Search the HireSynapse headhunter workbench for talent, job, client or pipeline records. Returns ids usable with hiresynapse_get.',
      parameters: {
        type: { type: 'string', description: 'talent | job | client | pipeline. Omit to search every record type.' },
        query: { type: 'string', description: 'Case-insensitive text matched against titles and key fields.' },
        stage: { type: 'string', description: 'For pipelines only: filter by stage label.' },
        limit: { type: 'number', description: 'Max records to return (default 10, cap 30).' },
      },
      output: { schema: { type: 'string' }, render: (_args, value) => textOutput(value) },
      async execute(args) {
        const limit = Math.min(30, Math.max(1, Number(args.limit) || 10))
        if (args.type === 'pipeline') {
          const page = await service.handleRpc('pipelines/list', { stage: args.stage || '', query: args.query || '', limit })
          const items = page.items.filter((row) => row.status !== 'archived')
          if (!items.length) return '没有匹配的流程。'
          return ['流程：', ...items.map((row) => `- ${row.talent_title || '?'} × ${row.job_title || '?'}（${row.client_title || '无公司'}）· ${row.stage} (${row.id})`)].join('\n')
        }
        const results = await service.handleRpc('entities/search', { type: args.type || '', query: args.query || '', limit })
        if (!results.length) return '没有匹配的记录。'
        return ['记录：', ...results.map((entity) => renderEntityLines(service, entity))].join('\n')
      },
    }),

    defineTool({
      name: 'hiresynapse_get',
      description:
        'Read one HireSynapse record in detail: structured fields, communication notes, related pipelines and file locations. Use the id from hiresynapse_search.',
      parameters: {
        type: { type: 'string', required: true, description: 'talent | job | client | pipeline' },
        id: { type: 'string', required: true, description: 'Record id returned by hiresynapse_search.' },
      },
      output: { schema: { type: 'string' }, render: (_args, value) => textOutput(value) },
      async execute(args) {
        if (args.type === 'pipeline') {
          const detail = await service.handleRpc('pipelines/get', { id: args.id })
          if (!detail) throw new Error('流程不存在')
          const lines = [
            `# 流程：${detail.pipeline.talent_title || '?'} × ${detail.pipeline.job_title || '?'} (${detail.pipeline.id})`,
            `阶段：${detail.pipeline.stage} · 状态：${detail.pipeline.status}`,
            `公司：${detail.pipeline.client_title || '未关联'}`,
            '',
            '## 阶段事件',
            ...detail.events.map((event) => `- ${event.at.slice(0, 10)} ${event.from_stage || '创建'} → ${event.to_stage}${event.note ? `：${event.note}` : ''}`),
            '',
            '## 沟通备注',
            ...detail.notes.slice(0, 5).map((note) => `- ${note.created_at.slice(0, 10)} ${note.body}`),
          ]
          return lines.join('\n')
        }
        const detail = await service.handleRpc('entities/get', { id: args.id })
        if (!detail) throw new Error('记录不存在')
        const fields = fieldsFor(service.rules, detail.entity.type)
        const lines = [`# ${TYPE_LABELS[detail.entity.type] || detail.entity.type}：${detail.entity.title} (${detail.entity.id})`, '']
        for (const field of fields) {
          if (field.type === 'json' || field.type === 'longtext') continue
          const label = valueLabel(detail.entity.data ? detail.entity.data[field.id] : '')
          if (label) lines.push(`- ${field.label}：${label}`)
        }
        if (detail.pipelines && detail.pipelines.length) {
          lines.push('', '## 关联流程')
          for (const pipeline of detail.pipelines.slice(0, 8)) {
            lines.push(`- ${pipeline.talent_title || '?'} × ${pipeline.job_title || '?'}（${pipeline.client_title || '无公司'}）· ${pipeline.stage} (${pipeline.id})`)
          }
        }
        if (detail.notes && detail.notes.length) {
          lines.push('', '## 沟通备注')
          for (const note of detail.notes.slice(0, 5)) lines.push(`- ${note.created_at.slice(0, 10)} ${note.body}`)
        }
        if (detail.documents && detail.documents.length) {
          lines.push('', '## 文件与位置')
          for (const doc of detail.documents.slice(0, 8)) {
            lines.push(`- ${doc.name}${doc.primary_path ? `（${doc.primary_path}）` : doc.rel_path ? `（${doc.rel_path}）` : ''}`)
          }
        }
        return lines.join('\n')
      },
    }),

    defineTool({
      name: 'hiresynapse_pipeline',
      description: 'List HireSynapse pipelines (talent × job progress), optionally filtered by job, talent or stage.',
      parameters: {
        jobId: { type: 'string', description: 'Only pipelines for this job id.' },
        talentId: { type: 'string', description: 'Only pipelines for this talent id.' },
        stage: { type: 'string', description: 'Only pipelines at this stage label.' },
      },
      output: { schema: { type: 'string' }, render: (_args, value) => textOutput(value) },
      async execute(args) {
        const page = await service.handleRpc('pipelines/list', {
          jobId: args.jobId || '',
          talentId: args.talentId || '',
          stage: args.stage || '',
          limit: 50,
        })
        const items = page.items.filter((row) => row.status !== 'archived')
        if (!items.length) return '没有匹配的流程。'
        return [
          `流程 ${items.length}/${page.total}：`,
          ...items.map((row) => `- ${row.talent_title || '?'} × ${row.job_title || '?'}（${row.client_title || '无公司'}）· ${row.stage} (${row.id})`),
        ].join('\n')
      },
    }),

    defineTool({
      name: 'hiresynapse_scan',
      description: 'Scan the connected HireSynapse data source for new or changed documents and queue them for analysis.',
      parameters: {},
      output: { schema: { type: 'string' }, render: (_args, value) => textOutput(value) },
      async execute() {
        const result = await service.handleRpc('scan/now', {})
        if (!result.started) return `未开始扫描：${result.reason || '未知原因'}`
        const stats = result.result || {}
        return `扫描完成：新增 ${stats.added || 0}，变更 ${stats.changed || 0}，缺失 ${stats.missing || 0}。新文件会在后台解析。`
      },
    }),

    defineTool({
      name: 'hiresynapse_note',
      description:
        'Add a communication note to a HireSynapse talent, job, client or pipeline record. Only available when the user enabled agent writes in the plugin config.',
      parameters: {
        scopeType: { type: 'string', required: true, description: 'entity or pipeline' },
        scopeId: { type: 'string', required: true, description: 'Record id.' },
        body: { type: 'string', required: true, description: 'Note text.' },
        kind: { type: 'string', description: 'communication | other (default communication).' },
      },
      output: { schema: { type: 'string' }, render: (_args, value) => textOutput(value) },
      async execute(args) {
        if (!allowAgentWrites) {
          throw new Error('HireSynapse 的 Agent 写入未开启：请在插件配置里把 allowAgentWrites 设为 true，或让用户在工作台里手动添加备注')
        }
        const note = await service.handleRpc('notes/add', {
          scopeType: args.scopeType,
          scopeId: args.scopeId,
          body: args.body,
          kind: args.kind || 'note',
          author: 'agent',
        })
        return `已添加备注（${note.kind}）：${note.body}`
      },
    }),
  ]
}
