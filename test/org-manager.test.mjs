import assert from 'node:assert/strict'
import path from 'node:path'
import { DatabaseSync } from 'node:sqlite'
import test from 'node:test'

import { openWorkspaceDb } from '../lib/db.js'
import { createEntity } from '../lib/entities.js'
import { deleteOrgMember, listOrg, saveOrgMember, saveOrgNode } from '../lib/org.js'
import { cleanup, freshDb, rules, tempDir } from './helpers.mjs'

test('direct managers default from node leads and department leads inherit the parent lead', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const client = createEntity(db, r, { type: 'client', data: { name: '星河机器人' } })
    const root = listOrg(db, client.id).nodes[0]
    const lead = saveOrgMember(db, { entityId: client.id, nodeId: root.id, name: '何志坚' })
    saveOrgNode(db, { entityId: client.id, id: root.id, name: root.name, leadMemberId: lead.id })
    assert.equal(db.get('SELECT manager_member_id FROM company_org_members WHERE id = ?', lead.id).manager_member_id, null)

    const report = saveOrgMember(db, { entityId: client.id, nodeId: root.id, name: '讴歌' })
    assert.equal(report.manager_member_id, lead.id, 'new members default to the node lead')

    const division = saveOrgNode(db, { entityId: client.id, name: '研发部', parentId: root.id })
    const divisionLead = saveOrgMember(db, { entityId: client.id, nodeId: division.id, name: '白亚龙' })
    assert.equal(divisionLead.manager_member_id, null, 'a new node without a lead has no manager yet')
    saveOrgNode(db, { entityId: client.id, id: division.id, name: division.name, parentId: root.id, leadMemberId: divisionLead.id })
    assert.equal(db.get('SELECT manager_member_id FROM company_org_members WHERE id = ?', divisionLead.id).manager_member_id, lead.id, 'a new department lead defaults to the parent lead')

    const member = saveOrgMember(db, { entityId: client.id, nodeId: division.id, name: '张三' })
    assert.equal(member.manager_member_id, divisionLead.id)
    const directReportsOfCompanyLead = listOrg(db, client.id).members.filter((row) => row.manager_member_id === lead.id).map((row) => row.name).sort()
    assert.deepEqual(directReportsOfCompanyLead, ['白亚龙', '讴歌'])
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('direct managers reject self, missing and cyclic references and clear on deletion', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const client = createEntity(db, r, { type: 'client', data: { name: '星河机器人' } })
    const root = listOrg(db, client.id).nodes[0]
    const lead = saveOrgMember(db, { entityId: client.id, nodeId: root.id, name: '何志坚' })
    saveOrgNode(db, { entityId: client.id, id: root.id, name: root.name, leadMemberId: lead.id })
    const member = saveOrgMember(db, { entityId: client.id, nodeId: root.id, name: '张三' })
    const base = { entityId: client.id, nodeId: root.id, name: '张三' }
    assert.throws(() => saveOrgMember(db, { ...base, id: member.id, managerMemberId: member.id }), /不能是成员本人/)
    assert.throws(() => saveOrgMember(db, { ...base, id: member.id, managerMemberId: 'orgm_missing' }), /直属上级成员不存在/)
    assert.throws(() => saveOrgMember(db, { ...base, id: lead.id, managerMemberId: member.id }), /循环/)

    deleteOrgMember(db, { entityId: client.id, id: lead.id })
    assert.equal(db.get('SELECT manager_member_id FROM company_org_members WHERE id = ?', member.id).manager_member_id, null)
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('schema migration adds manager_member_id and backfills it from node leads', async () => {
  const dir = await tempDir()
  const file = path.join(dir, 'workspace.db')
  let db = freshDb(dir)
  let client
  let root
  let lead
  let member
  try {
    const r = rules()
    client = createEntity(db, r, { type: 'client', data: { name: '迁移公司' } })
    root = listOrg(db, client.id).nodes[0]
    lead = saveOrgMember(db, { entityId: client.id, nodeId: root.id, name: '何志坚' })
    saveOrgNode(db, { entityId: client.id, id: root.id, name: root.name, leadMemberId: lead.id, leadNote: '何志坚' })
    member = saveOrgMember(db, { entityId: client.id, nodeId: root.id, name: '张三' })
    assert.equal(member.manager_member_id, lead.id)
    db.close()

    const raw = new DatabaseSync(file)
    raw.exec('ALTER TABLE company_org_nodes DROP COLUMN lead_member_id')
    raw.exec('ALTER TABLE company_org_members DROP COLUMN manager_member_id')
    raw.close()
    db = openWorkspaceDb(file)
    assert.ok(db.all('PRAGMA table_info(company_org_members)').some((column) => column.name === 'manager_member_id'))
    const migratedLead = db.get('SELECT id FROM company_org_members WHERE entity_id = ? AND name = ?', client.id, '何志坚')
    const restoredNode = db.get('SELECT lead_member_id FROM company_org_nodes WHERE id = ?', root.id)
    assert.equal(restoredNode.lead_member_id, migratedLead.id)
    assert.equal(db.get('SELECT manager_member_id FROM company_org_members WHERE id = ?', member.id).manager_member_id, migratedLead.id)
  } finally {
    try { db.close() } catch {}
    await cleanup(dir)
  }
})

test('schema migration refuses cyclic manager links from cross-assigned legacy leads', async () => {
  const dir = await tempDir()
  const file = path.join(dir, 'workspace.db')
  let db = freshDb(dir)
  let client
  let root
  let child
  let a
  let b
  try {
    const r = rules()
    client = createEntity(db, r, { type: 'client', data: { name: '迁移环测试公司' } })
    root = listOrg(db, client.id).nodes[0]
    child = saveOrgNode(db, { entityId: client.id, name: '子部门', parentId: root.id })
    // Cross-assigned leads: root lead A belongs to the child node, while
    // child lead B belongs to the root node.
    a = saveOrgMember(db, { entityId: client.id, nodeId: child.id, name: '负责人A' })
    b = saveOrgMember(db, { entityId: client.id, nodeId: root.id, name: '负责人B' })
    saveOrgNode(db, { entityId: client.id, id: root.id, name: root.name, parentId: null, leadMemberId: a.id, leadNote: '负责人A' })
    saveOrgNode(db, { entityId: client.id, id: child.id, name: child.name, parentId: root.id, leadMemberId: b.id, leadNote: '负责人B' })
    db.close()

    const raw = new DatabaseSync(file)
    raw.exec('ALTER TABLE company_org_nodes DROP COLUMN lead_member_id')
    raw.exec('ALTER TABLE company_org_members DROP COLUMN manager_member_id')
    raw.close()
    db = openWorkspaceDb(file)

    const migratedA = db.get('SELECT id, manager_member_id FROM company_org_members WHERE id = ?', a.id)
    const migratedB = db.get('SELECT id, manager_member_id FROM company_org_members WHERE id = ?', b.id)
    assert.equal(migratedA.manager_member_id === b.id && migratedB.manager_member_id === a.id, false, 'migration must not create a mutual-reporting loop')
    assert.ok(migratedA.manager_member_id === null || migratedB.manager_member_id === null)
    assert.ok([migratedA.manager_member_id, migratedB.manager_member_id].some((id) => id !== null), 'non-cyclic backfill links are still kept')
    assert.doesNotThrow(() => saveOrgMember(db, {
      id: a.id, entityId: client.id, nodeId: child.id, name: '负责人A', title: '',
      managerMemberId: migratedA.manager_member_id,
    }))
    assert.doesNotThrow(() => saveOrgMember(db, {
      id: b.id, entityId: client.id, nodeId: root.id, name: '负责人B', title: '',
      managerMemberId: migratedB.manager_member_id,
    }))
  } finally {
    try { db.close() } catch {}
    await cleanup(dir)
  }
})
