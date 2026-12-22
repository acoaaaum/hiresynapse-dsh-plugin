import assert from 'node:assert/strict'
import test from 'node:test'

import { addDictAlias, listDictEntries, normalizeCity, normalizeForDict, resolveDict, seedDictionaries } from '../lib/dict.js'
import {
  createEntity,
  listEntities,
  matchEntity,
  mergeEntities,
  mergeEntityData,
  normalizeFieldValue,
  normalizePhoneKey,
  updateEntityFields,
} from '../lib/entities.js'
import { addNote, updateNote } from '../lib/notes.js'
import { cleanup, freshDb, rules, tempDir } from './helpers.mjs'

test('database initialises the new schema', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  try {
    const version = db.get('PRAGMA user_version')
    assert.equal(Number(version.user_version), 1)
    const tables = db
      .all("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%'")
      .map((row) => row.name)
    for (const table of ['documents', 'entities', 'pipelines', 'notes', 'document_locations', 'dictionary_entries', 'queue']) {
      assert.ok(tables.includes(table), `missing table ${table}`)
    }
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('dictionary normalisation resolves cities, degrees and aliases', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    assert.equal(normalizeCity('广东省深圳市南山区'), '深圳')
    assert.equal(normalizeCity('北京市'), '北京')
    assert.equal(normalizeForDict('degrees', '博士研究生'), '博士')
    seedDictionaries(db, r)
    const city = resolveDict(db, 'cities', '深圳市')
    assert.equal(city.entry.canonical, '深圳')
    const degree = resolveDict(db, 'degrees', '硕士研究生')
    assert.equal(degree.entry.canonical, '硕士')
    assert.equal(resolveDict(db, 'degrees', '硕士在读').entry.canonical, '硕士')
    assert.equal(resolveDict(db, 'degrees', '博士在读').entry.canonical, '博士')
    assert.equal(resolveDict(db, 'degrees', '博后在读').entry.canonical, '博后')
    assert.equal(resolveDict(db, 'cities', '宁波').entry.canonical, '浙江')
    assert.equal(resolveDict(db, 'cities', 'Palo Alto').entry.canonical, '湾区')
    assert.equal(resolveDict(db, 'cities', 'Austin').entry.canonical, '得克萨斯')
    assert.equal(resolveDict(db, 'cities', '大阪').entry.canonical, '日本')
    assert.equal(resolveDict(db, 'cities', '曼彻斯特').entry.canonical, '英国')
    assert.equal(resolveDict(db, 'schools', 'MIT').entry.canonical, '麻省理工学院')
    assert.equal(resolveDict(db, 'schools', '北大').entry.canonical, '北京大学')
    assert.equal(resolveDict(db, 'companies', '谷歌').entry.canonical, 'Google')
    const created = resolveDict(db, 'companies', '某某科技有限公司')
    assert.equal(created.created, true)
    assert.equal(created.entry.status, 'proposed')
    addDictAlias(db, 'companies', created.entry.id, 'ACME')
    const alias = resolveDict(db, 'companies', 'acme')
    assert.equal(alias.entry.id, created.entry.id)
    const entries = listDictEntries(db, 'companies')
    assert.ok(entries.length >= 1)
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('entities create, match by identity and merge without losing fields', async (t) => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const city = resolveDict(db, 'cities', '深圳')
    const data = {
      name: '张三',
      phone: '138 0000 0001',
      city: { dict: 'cities', id: city.entry.id, label: city.entry.canonical },
    }
    const created = createEntity(db, r, { type: 'talent', data, method: 'ai' })
    assert.equal(created.title, '张三')
    const matched = matchEntity(db, r, 'talent', { phone: '13800000001' })
    assert.equal(matched.id, created.id)

    const second = createEntity(db, r, { type: 'talent', data: { name: '张三', phone: '13900000002' } })
    const merged = mergeEntities(db, r, second.id, created.id)
    assert.equal(merged.id, created.id)
    assert.equal(getById(db, second.id), undefined)
    assert.equal(merged.data.name, '张三')

    const updated = updateEntityFields(db, r, created.id, { current_title: '算法工程师' }, { method: 'user' })
    assert.equal(updated.data.current_title, '算法工程师')
    const again = mergeEntityData(db, r, updated, { current_title: '不应覆盖' }, { method: 'ai' })
    assert.equal(again.changed.length, 0)

    const page = listEntities(db, r, { type: 'talent', query: '张三' })
    assert.equal(page.total, 1)
    const filtered = listEntities(db, r, { type: 'talent', filters: [{ field: 'city', op: 'is', value: '深圳' }] })
    assert.equal(filtered.total, 1)
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('job identity uses client + title', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const client = createEntity(db, r, { type: 'client', data: { name: '太乙机器人' } })
    const job = createEntity(db, r, {
      type: 'job',
      data: {
        title: '感知算法工程师',
        client: { entity: 'client', id: client.id, label: client.title },
      },
    })
    const matched = matchEntity(db, r, 'job', {
      title: '感知算法工程师',
      client: { entity: 'client', id: client.id, label: client.title },
    })
    assert.equal(matched.id, job.id)
  } finally {
    db.close()
    await cleanup(dir)
  }
})

test('typed values normalise numbers, dates, taxonomy tags and refs', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    seedDictionaries(db, r)
    const talentFields = r.fields.talent
    const phoneField = talentFields.find((field) => field.id === 'phone')
    const numberField = talentFields.find((field) => field.id === 'bachelor_graduation_year')
    const tagsField = talentFields.find((field) => field.id === 'tags')
    const cityField = talentFields.find((field) => field.id === 'city')
    assert.equal(normalizeFieldValue(phoneField, ' +86 138-0000-0001 '), '+86 138-0000-0001')
    assert.equal(normalizeFieldValue(numberField, '4 年'), 4)
    assert.deepEqual(normalizeFieldValue(tagsField, 'ai-infra.training、ai-infra.inference', { rules: r }), [
      { id: 'ai-infra.training', label: '训练系统' },
      { id: 'ai-infra.inference', label: '推理系统' },
    ])
    const city = normalizeFieldValue(cityField, '深圳市', { db, rules: r })
    assert.equal(city.dict, 'cities')
    assert.equal(city.label, '深圳')
  } finally {
    db.close()
    await cleanup(dir)
  }
})

function getById(db, id) {
  return db.get('SELECT id FROM entities WHERE id = ?', id)
}


test('phone matching ignores country codes and local trunk prefixes', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    assert.equal(normalizePhoneKey('+86 138-0013-8000'), '13800138000')
    assert.equal(normalizePhoneKey('0086 13800138000'), '13800138000')
    assert.equal(normalizePhoneKey('13800138000'), '13800138000')
    assert.equal(normalizePhoneKey('+86 10 1234 5678'), '1012345678')
    assert.equal(normalizePhoneKey('010 1234 5678'), '1012345678')
    assert.equal(normalizePhoneKey('+852 9123 4567'), '91234567')
    assert.equal(normalizePhoneKey('+1 (415) 555-0132'), '4155550132')
    assert.equal(normalizePhoneKey('+44 7700 900123'), '7700900123')
    assert.equal(normalizePhoneKey('07700 900123'), '7700900123')

    const created = createEntity(db, r, {
      type: 'talent',
      data: { name: '张三', phone: '+86 138-0013-8000' },
      title: '张三',
    })
    const found = matchEntity(db, r, 'talent', { name: '另一个人', phone: '13800138000' })
    assert.equal(found && found.id, created.id)

    const hk = createEntity(db, r, {
      type: 'talent',
      data: { name: '李四', phone: '+852 9123 4567' },
      title: '李四',
    })
    assert.equal(matchEntity(db, r, 'talent', { name: '其他', phone: '91234567' }).id, hk.id)
  } finally {
    db.close()
    await cleanup(dir)
  }
})


test('entity and note history capture timeline details', async () => {
  const dir = await tempDir()
  const db = freshDb(dir)
  const r = rules()
  try {
    const talent = createEntity(db, r, { type: 'talent', data: { name: '日志测试', current_title: '算法工程师' } })
    updateEntityFields(db, r, talent.id, { current_title: '高级算法工程师' }, { method: 'user' })
    const update = db.get("SELECT detail FROM history WHERE action = 'entity.update' ORDER BY id DESC LIMIT 1")
    const updateDetail = JSON.parse(update.detail)
    assert.equal(updateDetail.source, 'user')
    assert.equal(updateDetail.changes[0].field, 'current_title')
    assert.equal(updateDetail.changes[0].before, '算法工程师')
    assert.equal(updateDetail.changes[0].after, '高级算法工程师')
    const note = addNote(db, { scopeType: 'entity', scopeId: talent.id, body: '沟通记录' })
    updateNote(db, note.id, { body: '更新后的沟通记录' })
    const noteHistory = db.get("SELECT detail FROM history WHERE action = 'note.update' ORDER BY id DESC LIMIT 1")
    assert.equal(JSON.parse(noteHistory.detail).after, '更新后的沟通记录')
    assert.equal(db.get("SELECT COUNT(*) AS n FROM history WHERE action = 'note.add'").n, 1)
  } finally {
    db.close()
    await cleanup(dir)
  }
})
