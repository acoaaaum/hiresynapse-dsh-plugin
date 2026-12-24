import assert from 'node:assert/strict'
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import { registerHooks } from 'node:module'
import path from 'node:path'
import test from 'node:test'

import { cleanup, tempDir } from './helpers.mjs'

const hooksAvailable = typeof registerHooks === 'function'
if (hooksAvailable) {
  registerHooks({
    resolve(specifier, context, nextResolve) {
      if (specifier === '@deepseek-ai/dsh-llm') {
        return {
          url: 'data:text/javascript,export const createSystemMessage=(value)=>value;export const createUserMessage=(value)=>value',
          shortCircuit: true,
        }
      }
      return nextResolve(specifier, context)
    },
  })
}

async function setupReportWorkspace() {
  const [{ HireSynapseService }, { createEntity }, { createPipeline }] = await Promise.all([
    import('../lib/service.js'),
    import('../lib/entities.js'),
    import('../lib/pipelines.js'),
  ])
  const root = await tempDir('hiresynapse-report-')
  const source = path.join(root, 'source')
  await mkdir(source, { recursive: true })
  const ctx = { logger: { warn() {}, info() {}, error() {} }, get() {} }
  const service = new HireSynapseService(ctx, { dataDir: path.join(root, 'data'), autoScanMinutes: 0 })
  try {
    await service.ensureReady()
    await service.connectSource(source, { startScan: false })
    const client = createEntity(service.db, service.rules, { type: 'client', data: { name: '测试客户' } })
    const job = createEntity(service.db, service.rules, { type: 'job', data: { title: '测试职位', client: { id: client.id, label: client.title } } })
    const talent = createEntity(service.db, service.rules, { type: 'talent', data: { name: '测试候选人' } })
    const { pipeline } = createPipeline(service.db, service.rules, { talentId: talent.id, jobId: job.id })
    return { root, source, service, pipeline, talent }
  } catch (error) {
    service.dispose()
    await cleanup(root)
    throw error
  }
}

async function addResume(service, talent, id, ext, bytes, text = '') {
  const folder = service.source.organizer.folderFor(talent)
  await mkdir(path.join(service.source.path, folder), { recursive: true })
  const name = `测试候选人-简历.${ext}`
  const rel = `${folder}/${name}`
  await writeFile(path.join(service.source.path, rel), bytes)
  const now = new Date().toISOString()
  service.db.run(
    "INSERT INTO documents (id, rel_path, name, ext, size, mtime, hash, status, error, text_chars, organized, analyzed_at, created_at, updated_at) VALUES (?, ?, ?, ?, ?, ?, NULL, 'ready', NULL, ?, 1, ?, ?, ?)",
    id, rel, name, ext, bytes.length, Date.now(), text.length, now, now, now,
  )
  service.db.run("INSERT INTO document_links (document_id, scope_type, scope_id, role) VALUES (?, 'entity', ?, 'source')", id, talent.id)
  if (text) {
    service.db.run(
      'INSERT OR REPLACE INTO document_text (document_id, hash, text, meta, created_at) VALUES (?, ?, ?, ?, ?)',
      id, `test-hash-${id}`, text, JSON.stringify({ method: 'test' }), now,
    )
  }
  return { id, rel, bytes }
}

test('copying the original resume keeps its extension and bytes', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const env = await setupReportWorkspace()
  try {
    for (const [index, ext] of ['pdf', 'doc', 'docx', 'odt', 'rtf', 'md'].entries()) {
      const bytes = ext === 'pdf' ? Buffer.from('%PDF-1.7\noriginal-resume-bytes\n') : Buffer.from(`original-resume-${ext}`)
      const doc = await addResume(env.service, env.talent, `doc_report_source_${index}`, ext, bytes)
      const result = await env.service.handleRpc('pipelines/report/generate', {
        pipelineId: env.pipeline.id,
        sourceDocumentId: doc.id,
        templateId: 'resume',
        name: `测试推荐报告-${ext}`,
      })
      assert.equal(result.ok, true)
      assert.equal(result.mode, 'copy')
      assert.equal(result.document.ext, ext)
      assert.equal(path.extname(result.document.name), `.${ext}`)
      assert.equal(path.extname(result.document.rel_path), `.${ext}`)
      assert.deepEqual(await readFile(path.join(env.source, result.document.rel_path)), bytes)
    }
    const options = await env.service.handleRpc('pipelines/report/options', { talentId: env.talent.id, jobId: env.pipeline.job_id })
    assert.equal(options.sourceDocuments.length, 6)
    assert.ok(options.sourceDocuments.every((doc) => doc.id.startsWith('doc_report_source_')))
    assert.ok(options.sourceDocuments.some((doc) => doc.id === options.defaultSourceDocumentId))
  } finally {
    env.service.dispose()
    await cleanup(env.root)
  }
})

test('a custom template still generates a new report document', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const env = await setupReportWorkspace()
  try {
    const source = await addResume(env.service, env.talent, 'doc_report_template_source', 'pdf', Buffer.from('%PDF-1.7\nresume'), '候选人原始简历文本')
    const templateRel = '模板/推荐报告模板.md'
    await mkdir(path.join(env.source, '模板'), { recursive: true })
    await writeFile(path.join(env.source, templateRel), '# 推荐报告\n\n## 候选人概况\n')
    env.service.rules.reports.templates = [
      { id: 'resume', title: '复制原简历', kind: 'resume', fileRel: '' },
      { id: 'custom-template', title: '自定义模板', kind: 'file', fileRel: templateRel },
    ]
    const markdown = '# 推荐报告\n\n- 按模板生成的内容'
    env.service.ai = { complete: async () => ({ text: markdown }) }
    const result = await env.service.handleRpc('pipelines/report/generate', {
      pipelineId: env.pipeline.id,
      sourceDocumentId: source.id,
      templateId: 'custom-template',
      name: '自定义推荐报告',
    })
    assert.equal(result.ok, true)
    assert.equal(result.mode, 'generate')
    assert.equal(result.document.ext, 'md')
    assert.equal(result.document.name, '自定义推荐报告.md')
    assert.equal(await readFile(path.join(env.source, result.document.rel_path), 'utf8'), markdown)
  } finally {
    env.service.dispose()
    await cleanup(env.root)
  }
})

test('generated reports never become the default resume or AI resume source', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const env = await setupReportWorkspace()
  try {
    const source = await addResume(env.service, env.talent, 'doc_report_original_resume', 'pdf', Buffer.from('%PDF-1.7\nresume'), '原始简历正文：机器人算法平台经验')
    const result = await env.service.handleRpc('pipelines/report/generate', {
      pipelineId: env.pipeline.id,
      sourceDocumentId: source.id,
      templateId: 'resume',
      name: '生成的推荐报告',
    })
    assert.equal(result.mode, 'copy')
    assert.notEqual(result.document.id, source.id)
    const linkedReport = env.service.db.get(
      "SELECT 1 AS ok FROM document_links WHERE document_id = ? AND scope_type = 'entity' AND scope_id = ? AND role = 'report'",
      result.document.id,
      env.talent.id,
    )
    assert.ok(linkedReport)

    const talent = env.service.db.get('SELECT * FROM entities WHERE id = ?', env.talent.id)
    assert.ok((await env.service.defaultResumeText(talent)).includes('原始简历正文'))
    assert.ok((await env.service.entitySourceText(talent)).includes('原始简历正文'))
    const request = await env.service.buildGenerationRequest('entity', env.talent.id, 'profile_talent')
    assert.ok(request.user.includes('原始简历正文'))
    assert.equal(request.user.includes('生成的推荐报告'), false, 'the report is not read back as the original resume')

    await assert.rejects(
      () => env.service.handleRpc('documents/setDefaultResume', { entityId: env.talent.id, documentId: result.document.id }),
      /推荐报告|默认简历/,
    )
    const accepted = await env.service.handleRpc('documents/setDefaultResume', { entityId: env.talent.id, documentId: source.id })
    assert.equal(accepted.data.default_resume, source.id)
    assert.equal((await env.service.defaultResumeText(accepted)).includes('原始简历正文'), true)
  } finally {
    env.service.dispose()
    await cleanup(env.root)
  }
})

test('scanning after a report file timestamp changes keeps the generated report document and link intact', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const env = await setupReportWorkspace()
  try {
    const source = await addResume(env.service, env.talent, 'doc_scan_report_source', 'pdf', Buffer.from('%PDF-1.7\nresume'), '原始简历正文')
    const result = await env.service.handleRpc('pipelines/report/generate', {
      pipelineId: env.pipeline.id,
      sourceDocumentId: source.id,
      templateId: 'resume',
      name: '待扫描的报告',
    })
    assert.equal(result.mode, 'copy')
    const reportId = result.document.id
    assert.notEqual(reportId, source.id)
    // A restored backup or copied folder can change file mtimes. Restore the
    // stored metadata to the real files first, then make the report look stale.
    for (const document of env.service.db.all('SELECT id, rel_path FROM documents')) {
      const info = await stat(path.join(env.source, document.rel_path))
      env.service.db.run('UPDATE documents SET size = ?, mtime = ? WHERE id = ?', info.size, info.mtimeMs, document.id)
    }
    const reportBefore = env.service.db.get('SELECT id, hash, mtime FROM documents WHERE id = ?', reportId)
    env.service.db.run('UPDATE documents SET mtime = ? WHERE id = ?', Number(reportBefore.mtime || 1) - 5000, reportId)
    await env.service.scanNow({ reason: 'manual' })

    const reportAfter = env.service.db.get('SELECT id, status, hash FROM documents WHERE id = ?', reportId)
    assert.ok(reportAfter, 'scanning must not delete the generated report document row')
    assert.equal(reportAfter.status, 'ready')
    assert.equal(reportAfter.hash, reportBefore.hash)
    assert.equal(env.service.db.get("SELECT COUNT(*) AS n FROM document_links WHERE document_id = ? AND role = 'report'", reportId).n, 2)
    assert.ok((await stat(path.join(env.source, result.document.rel_path))).isFile(), 'the report file stays in place')
    assert.equal(env.service.db.get('SELECT COUNT(*) AS n FROM documents').n, 2)
  } finally {
    env.service.dispose()
    await cleanup(env.root)
  }
})
