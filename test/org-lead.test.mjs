import assert from 'node:assert/strict'
import { mkdir } from 'node:fs/promises'
import { registerHooks } from 'node:module'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import test from 'node:test'

import { openWorkspaceDb } from '../lib/db.js'
import { createEntity } from '../lib/entities.js'
import { deleteOrgMember, deleteOrgNode, listOrg, promoteOrgNodeLead, saveOrgMember, saveOrgNode, saveOrgNodeWithNewLead } from '../lib/org.js'
import { cleanup, freshDb, rules, tempDir } from './helpers.mjs'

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

test('org node lead is a validated member reference and linked talent titles are resolved', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const client = createEntity(db, r, { type: 'client', data: { name: '星河机器人' } })
    const root = listOrg(db, client.id).nodes.find((node) => !node.parent_id)
    const member = saveOrgMember(db, { entityId: client.id, nodeId: root.id, name: '林晓', title: '研发负责人', status: 'connected' })
    let saved = saveOrgNode(db, { entityId: client.id, id: root.id, name: root.name, leadMemberId: member.id })
    assert.equal(saved.lead_member_id, member.id)
    assert.equal(listOrg(db, client.id).nodes.find((node) => node.id === root.id).lead_member_id, member.id)
    assert.throws(
      () => saveOrgNode(db, { entityId: client.id, id: root.id, name: root.name, leadMemberId: 'orgm_missing' }),
      /负责人成员不存在/,
    )
    assert.equal(db.get('SELECT lead_member_id FROM company_org_nodes WHERE id = ?', root.id).lead_member_id, member.id)

    const talent = createEntity(db, r, { type: 'talent', data: { name: '白亚龙', current_title: '算法负责人' } })
    const linked = saveOrgMember(db, { entityId: client.id, nodeId: root.id, name: '白亚龙', title: '算法', talentId: talent.id })
    assert.equal(listOrg(db, client.id).members.find((row) => row.id === linked.id).talent_title, '白亚龙')

    deleteOrgMember(db, { entityId: client.id, id: member.id })
    assert.equal(db.get('SELECT lead_member_id FROM company_org_nodes WHERE id = ?', root.id).lead_member_id, null)
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('deleting a node clears leads held by members inside its subtree', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const client = createEntity(db, r, { type: 'client', data: { name: '星河机器人' } })
    const root = listOrg(db, client.id).nodes[0]
    const left = saveOrgNode(db, { entityId: client.id, name: '研发部', parentId: root.id })
    const right = saveOrgNode(db, { entityId: client.id, name: '产品部', parentId: root.id })
    const member = saveOrgMember(db, { entityId: client.id, nodeId: left.id, name: '张三', title: '研发负责人' })
    saveOrgNode(db, { entityId: client.id, id: right.id, name: right.name, parentId: root.id, leadMemberId: member.id })
    deleteOrgNode(db, { entityId: client.id, id: left.id })
    assert.equal(db.get('SELECT lead_member_id FROM company_org_nodes WHERE id = ?', right.id).lead_member_id, null)
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('saving a node with a new lead creates the member and links it atomically', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const client = createEntity(db, r, { type: 'client', data: { name: '新增负责人测试公司' } })
    const root = listOrg(db, client.id).nodes[0]
    const rootLead = saveOrgMember(db, { entityId: client.id, nodeId: root.id, name: '原负责人', title: '创始人' })
    saveOrgNode(db, { entityId: client.id, id: root.id, name: root.name, leadMemberId: rootLead.id })

    const created = saveOrgNodeWithNewLead(db, {
      entityId: client.id, name: '研发部', parentId: root.id,
      leadNote: '旧文本不应覆盖新负责人', newLeadName: '新负责人', newLeadTitle: '研发负责人',
    })
    let org = listOrg(db, client.id)
    const createdLead = org.members.find((member) => member.id === created.lead_member_id)
    assert.equal(createdLead.name, '新负责人')
    assert.equal(createdLead.title, '研发负责人')
    assert.equal(createdLead.node_id, created.id)
    assert.equal(createdLead.manager_member_id, rootLead.id, 'a new department lead inherits the parent lead as manager')
    assert.equal(org.members.filter((member) => member.name === '新负责人').length, 1)

    const updated = saveOrgNodeWithNewLead(db, {
      entityId: client.id, id: created.id, name: created.name, parentId: root.id,
      newLeadName: '另一位负责人', newLeadTitle: '平台负责人',
    })
    org = listOrg(db, client.id)
    assert.equal(org.nodes.find((node) => node.id === created.id).lead_member_id, updated.lead_member_id)
    assert.equal(org.members.find((member) => member.id === updated.lead_member_id).name, '另一位负责人')
    assert.equal(org.members.some((member) => member.id === createdLead.id), true, 'replacing a lead keeps the previous member in the org')

    assert.throws(
      () => saveOrgNodeWithNewLead(db, { entityId: client.id, name: '坏部门', parentId: 'orgn_missing', newLeadName: '不应创建' }),
      /上级节点不存在/,
    )
    assert.equal(db.get("SELECT COUNT(*) AS n FROM company_org_members WHERE name = '不应创建'").n, 0, 'failed saves leave no orphan member')
    assert.throws(
      () => saveOrgNodeWithNewLead(db, { entityId: client.id, name: '空姓名', newLeadName: '  ' }),
      /请填写新负责人姓名/,
    )
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('promoting a legacy lead note creates or reuses a real member and keeps it idempotent', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const client = createEntity(db, r, { type: 'client', data: { name: '星河机器人' } })
    const root = listOrg(db, client.id).nodes[0]
    saveOrgNode(db, { entityId: client.id, id: root.id, name: root.name, leadNote: '何志坚' })
    const promoted = promoteOrgNodeLead(db, { entityId: client.id, id: root.id })
    assert.equal(promoted.created, true)
    assert.equal(promoted.member.name, '何志坚')
    assert.equal(promoted.member.node_id, root.id)
    assert.equal(promoted.node.lead_member_id, promoted.member.id)
    const again = promoteOrgNodeLead(db, { entityId: client.id, id: root.id })
    assert.equal(again.created, false)
    assert.equal(again.member.id, promoted.member.id)

    const division = saveOrgNode(db, { entityId: client.id, name: '研发部', parentId: root.id, leadNote: '林晓' })
    const known = saveOrgMember(db, { entityId: client.id, nodeId: root.id, name: '林晓', title: '研发负责人' })
    const reused = promoteOrgNodeLead(db, { entityId: client.id, id: division.id })
    assert.equal(reused.created, false)
    assert.equal(reused.member.id, known.id)
    assert.equal(reused.node.lead_member_id, known.id)
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('schema migration adds lead_member_id and backfills only unambiguous legacy names', async () => {
  const dir = await tempDir()
  const file = path.join(dir, 'workspace.db')
  let db = freshDb(dir)
  let client
  let root
  let known
  try {
    const r = rules()
    client = createEntity(db, r, { type: 'client', data: { name: '迁移公司' } })
    root = listOrg(db, client.id).nodes[0]
    known = saveOrgMember(db, { entityId: client.id, nodeId: root.id, name: '何志坚', title: '创始人' })
    saveOrgNode(db, { entityId: client.id, id: root.id, name: root.name, leadNote: '何志坚' })
    const unmatched = saveOrgNode(db, { entityId: client.id, name: '研发部', parentId: root.id, leadNote: '未入库负责人' })
    assert.equal(known.id, listOrg(db, client.id).members.find((row) => row.name === '何志坚').id)
    db.close()
    const raw = new DatabaseSync(file)
    raw.exec('ALTER TABLE company_org_nodes DROP COLUMN lead_member_id')
    raw.close()
    db = openWorkspaceDb(file)
    const migrated = db.get('SELECT lead_member_id, lead_note FROM company_org_nodes WHERE id = ?', root.id)
    assert.equal(migrated.lead_member_id, known.id)
    const untouched = db.get('SELECT lead_member_id, lead_note FROM company_org_nodes WHERE id = ?', unmatched.id)
    assert.equal(untouched.lead_member_id, null)
    assert.equal(untouched.lead_note, '未入库负责人')
    assert.ok(db.all("PRAGMA table_info(company_org_nodes)").some((column) => column.name === 'lead_member_id'))
  } finally {
    try { db.close() } catch {}
    await cleanup(dir)
  }
})

test('org node promoteLead RPC turns a legacy lead note into a member', { skip: !hooksAvailable && 'requires module.registerHooks' }, async () => {
  const [{ HireSynapseService }] = await Promise.all([import('../lib/service.js')])
  const root = await tempDir('hiresynapse-org-lead-rpc-')
  const source = path.join(root, 'source')
  await mkdir(source, { recursive: true })
  const service = new HireSynapseService({ logger: { warn() {}, info() {}, error() {} }, get() {} }, { dataDir: path.join(root, 'data'), autoScanMinutes: 0 })
  try {
    await service.ensureReady()
    await service.connectSource(source, { startScan: false })
    const client = createEntity(service.db, service.rules, { type: 'client', data: { name: '太乙机器人' } })
    const node = await service.handleRpc('org/node/save', { entityId: client.id, name: '太乙机器人', leadNote: '何志坚' })
    const result = await service.handleRpc('org/node/promoteLead', { entityId: client.id, id: node.id })
    assert.equal(result.created, true)
    assert.equal(result.member.name, '何志坚')
    assert.equal(result.node.lead_member_id, result.member.id)
    const child = await service.handleRpc('org/node/save', {
      entityId: client.id, name: '研发部', parentId: node.id, newLeadName: '林晓', newLeadTitle: '研发负责人',
    })
    const createdLead = listOrg(service.db, client.id).members.find((member) => member.id === child.lead_member_id)
    assert.equal(createdLead.name, '林晓')
    assert.equal(createdLead.title, '研发负责人')
    assert.equal(createdLead.node_id, child.id)
  } finally {
    service.dispose()
    await cleanup(root)
  }
})
