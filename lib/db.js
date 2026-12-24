/**
 * SQLite workspace store (one database per data source, stored inside the
 * source folder at <source>/.hiresynapse/workspace.db).
 */

import { DatabaseSync } from 'node:sqlite'

const SCHEMA = `
CREATE TABLE IF NOT EXISTS meta (
  key TEXT PRIMARY KEY,
  value TEXT
);

CREATE TABLE IF NOT EXISTS documents (
  id TEXT PRIMARY KEY,
  rel_path TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  ext TEXT NOT NULL,
  size INTEGER NOT NULL DEFAULT 0,
  mtime INTEGER NOT NULL DEFAULT 0,
  hash TEXT,
  status TEXT NOT NULL DEFAULT 'new',
  error TEXT,
  text_chars INTEGER,
  organized INTEGER NOT NULL DEFAULT 0,
  analyzed_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS documents_status ON documents(status);
CREATE INDEX IF NOT EXISTS documents_hash ON documents(hash);

CREATE TABLE IF NOT EXISTS document_text (
  document_id TEXT PRIMARY KEY,
  hash TEXT NOT NULL,
  text TEXT NOT NULL,
  meta TEXT,
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS analyses (
  id TEXT PRIMARY KEY,
  document_id TEXT NOT NULL,
  hash TEXT NOT NULL,
  model TEXT,
  prompt_version TEXT,
  payload TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS analyses_document ON analyses(document_id);

CREATE TABLE IF NOT EXISTS entities (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  data TEXT NOT NULL DEFAULT '{}',
  search_text TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  deleted_at TEXT,
  archived_at TEXT
);
CREATE INDEX IF NOT EXISTS entities_type ON entities(type, deleted_at);
CREATE INDEX IF NOT EXISTS entities_updated ON entities(updated_at);

CREATE TABLE IF NOT EXISTS entity_keys (
  entity_id TEXT NOT NULL,
  field_id TEXT NOT NULL,
  key TEXT NOT NULL,
  PRIMARY KEY (entity_id, field_id, key)
);
CREATE INDEX IF NOT EXISTS entity_keys_lookup ON entity_keys(field_id, key);

CREATE TABLE IF NOT EXISTS entity_sources (
  entity_id TEXT NOT NULL,
  field_id TEXT NOT NULL,
  document_id TEXT,
  quote TEXT,
  method TEXT NOT NULL,
  model TEXT,
  confidence REAL,
  at TEXT NOT NULL,
  PRIMARY KEY (entity_id, field_id)
);

CREATE TABLE IF NOT EXISTS entity_folders (
  entity_id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  rel_dir TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS document_locations (
  id TEXT PRIMARY KEY,
  document_id TEXT NOT NULL,
  rel_path TEXT NOT NULL UNIQUE,
  scope_type TEXT NOT NULL,
  scope_id TEXT,
  kind TEXT NOT NULL,
  created_by TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS document_locations_doc ON document_locations(document_id);
CREATE INDEX IF NOT EXISTS document_locations_scope ON document_locations(scope_type, scope_id);

CREATE TABLE IF NOT EXISTS document_links (
  document_id TEXT NOT NULL,
  scope_type TEXT NOT NULL,
  scope_id TEXT NOT NULL,
  role TEXT,
  PRIMARY KEY (document_id, scope_type, scope_id)
);
CREATE INDEX IF NOT EXISTS document_links_scope ON document_links(scope_type, scope_id);

CREATE TABLE IF NOT EXISTS file_operations (
  id TEXT PRIMARY KEY,
  document_id TEXT NOT NULL,
  op TEXT NOT NULL,
  from_path TEXT,
  to_path TEXT,
  at TEXT NOT NULL,
  actor TEXT,
  ok INTEGER NOT NULL DEFAULT 1,
  error TEXT
);
CREATE INDEX IF NOT EXISTS file_operations_doc ON file_operations(document_id, at);

CREATE TABLE IF NOT EXISTS pipelines (
  id TEXT PRIMARY KEY,
  talent_id TEXT NOT NULL,
  job_id TEXT NOT NULL,
  client_id TEXT,
  stage TEXT NOT NULL,
  status TEXT NOT NULL,
  data TEXT NOT NULL DEFAULT '{}',
  search_text TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE(talent_id, job_id)
);
CREATE INDEX IF NOT EXISTS pipelines_stage ON pipelines(stage, status);
CREATE INDEX IF NOT EXISTS pipelines_job ON pipelines(job_id);
CREATE INDEX IF NOT EXISTS pipelines_talent ON pipelines(talent_id);

CREATE TABLE IF NOT EXISTS job_sourcing (
  id TEXT PRIMARY KEY,
  job_id TEXT NOT NULL,
  talent_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending',
  last_contact_at TEXT,
  next_follow_up_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE(job_id, talent_id)
);
CREATE INDEX IF NOT EXISTS job_sourcing_job ON job_sourcing(job_id, created_at);
CREATE INDEX IF NOT EXISTS job_sourcing_talent ON job_sourcing(talent_id, created_at);

CREATE TABLE IF NOT EXISTS sourcing_notes (
  id TEXT PRIMARY KEY,
  sourcing_id TEXT NOT NULL,
  contact_at TEXT NOT NULL,
  channel TEXT NOT NULL DEFAULT '',
  body TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS sourcing_notes_sourcing ON sourcing_notes(sourcing_id, contact_at);

CREATE TABLE IF NOT EXISTS pipeline_events (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  pipeline_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  from_stage TEXT,
  to_stage TEXT,
  note TEXT,
  actor TEXT,
  at TEXT NOT NULL,
  occurred_at TEXT,
  title TEXT,
  meta TEXT NOT NULL DEFAULT '{}'
);
CREATE INDEX IF NOT EXISTS pipeline_events_pipeline ON pipeline_events(pipeline_id, at);

CREATE TABLE IF NOT EXISTS pipeline_reminders (
  id TEXT PRIMARY KEY,
  pipeline_id TEXT NOT NULL,
  kind TEXT NOT NULL DEFAULT 'follow_up',
  title TEXT NOT NULL,
  note TEXT NOT NULL DEFAULT '',
  due_at TEXT NOT NULL,
  remind_at TEXT,
  status TEXT NOT NULL DEFAULT 'pending',
  completed_at TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS pipeline_reminders_pipeline ON pipeline_reminders(pipeline_id, status);
CREATE INDEX IF NOT EXISTS pipeline_reminders_due ON pipeline_reminders(status, due_at);

CREATE TABLE IF NOT EXISTS notes (
  id TEXT PRIMARY KEY,
  scope_type TEXT NOT NULL,
  scope_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  body TEXT NOT NULL,
  author TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS notes_scope ON notes(scope_type, scope_id, created_at);

CREATE TABLE IF NOT EXISTS ai_outputs (
  id TEXT PRIMARY KEY,
  scope_type TEXT NOT NULL,
  scope_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  content TEXT NOT NULL,
  model TEXT,
  prompt_id TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS ai_outputs_scope ON ai_outputs(scope_type, scope_id, created_at);
CREATE TABLE IF NOT EXISTS skill_records (
  id TEXT PRIMARY KEY,
  entity_id TEXT NOT NULL,
  skill_id TEXT NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS skill_records_entity ON skill_records(entity_id, created_at);

CREATE TABLE IF NOT EXISTS imports (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL,
  title TEXT NOT NULL,
  source_url TEXT,
  text TEXT,
  file_rel TEXT,
  mime TEXT,
  status TEXT NOT NULL DEFAULT 'analyzed',
  target_type TEXT,
  target_id TEXT,
  analysis TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS imports_created ON imports(created_at);

CREATE TABLE IF NOT EXISTS company_wiki (
  id TEXT PRIMARY KEY,
  entity_id TEXT NOT NULL,
  slug TEXT NOT NULL,
  title TEXT NOT NULL,
  content TEXT NOT NULL DEFAULT '',
  sort_order INTEGER NOT NULL DEFAULT 0,
  origin TEXT NOT NULL DEFAULT 'system',
  source TEXT,
  hidden INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  UNIQUE(entity_id, slug)
);
CREATE INDEX IF NOT EXISTS company_wiki_entity ON company_wiki(entity_id, sort_order, created_at);

CREATE TABLE IF NOT EXISTS company_wiki_revisions (
  id TEXT PRIMARY KEY,
  entity_id TEXT NOT NULL,
  section_id TEXT NOT NULL,
  title TEXT NOT NULL,
  before_content TEXT,
  after_content TEXT,
  origin TEXT,
  source TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS company_wiki_revisions_entity ON company_wiki_revisions(entity_id, created_at);

CREATE TABLE IF NOT EXISTS company_intel (
  id TEXT PRIMARY KEY,
  entity_id TEXT NOT NULL,
  intel_date TEXT,
  title TEXT NOT NULL,
  content TEXT NOT NULL DEFAULT '',
  source TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS company_intel_entity ON company_intel(entity_id, intel_date DESC, created_at DESC);

CREATE TABLE IF NOT EXISTS company_cooperation (
  entity_id TEXT PRIMARY KEY,
  content TEXT NOT NULL DEFAULT '',
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS company_timeline (
  id TEXT PRIMARY KEY,
  entity_id TEXT NOT NULL,
  date TEXT NOT NULL,
  type TEXT NOT NULL,
  title TEXT NOT NULL,
  category TEXT,
  round TEXT,
  amount TEXT,
  description TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS company_timeline_entity ON company_timeline(entity_id, date DESC, created_at DESC);

CREATE TABLE IF NOT EXISTS company_offices (
  id TEXT PRIMARY KEY,
  entity_id TEXT NOT NULL,
  city TEXT NOT NULL DEFAULT '',
  name TEXT NOT NULL DEFAULT '',
  address TEXT NOT NULL DEFAULT '',
  floor TEXT NOT NULL DEFAULT '',
  tags TEXT NOT NULL DEFAULT '[]',
  note TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS company_offices_entity ON company_offices(entity_id, created_at ASC);

CREATE TABLE IF NOT EXISTS company_org_nodes (
  id TEXT PRIMARY KEY,
  entity_id TEXT NOT NULL,
  parent_id TEXT,
  name TEXT NOT NULL,
  lead_note TEXT NOT NULL DEFAULT '',
  lead_member_id TEXT,
  pitch_summary TEXT NOT NULL DEFAULT '',
  internal_note TEXT NOT NULL DEFAULT '',
  is_pod INTEGER NOT NULL DEFAULT 0,
  collapsed INTEGER NOT NULL DEFAULT 0,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS company_org_nodes_entity ON company_org_nodes(entity_id, parent_id, sort_order);

CREATE TABLE IF NOT EXISTS company_org_members (
  id TEXT PRIMARY KEY,
  entity_id TEXT NOT NULL,
  node_id TEXT NOT NULL,
  name TEXT NOT NULL,
  title TEXT NOT NULL DEFAULT '',
  tier TEXT NOT NULL DEFAULT 'core',
  status TEXT NOT NULL DEFAULT 'uncontacted',
  tags TEXT NOT NULL DEFAULT '[]',
  is_public INTEGER NOT NULL DEFAULT 0,
  internal_note TEXT NOT NULL DEFAULT '',
  profiles TEXT NOT NULL DEFAULT '[]',
  homepage_meta TEXT,
  talent_id TEXT,
  manager_member_id TEXT,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS company_org_members_entity ON company_org_members(entity_id, node_id);

CREATE TABLE IF NOT EXISTS company_org_edges (
  id TEXT PRIMARY KEY,
  entity_id TEXT NOT NULL,
  from_type TEXT NOT NULL,
  from_id TEXT NOT NULL,
  to_type TEXT NOT NULL,
  to_id TEXT NOT NULL,
  type TEXT NOT NULL,
  label TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS company_org_edges_entity ON company_org_edges(entity_id);

CREATE TABLE IF NOT EXISTS company_archive_history (
  id TEXT PRIMARY KEY,
  entity_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  action TEXT NOT NULL,
  summary TEXT NOT NULL DEFAULT '',
  before TEXT,
  after TEXT,
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS company_archive_history_entity ON company_archive_history(entity_id, kind, created_at DESC);

CREATE TABLE IF NOT EXISTS recycle_batches (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  entity_type TEXT NOT NULL,
  root_entity_id TEXT NOT NULL,
  entity_ids TEXT NOT NULL,
  created_at TEXT NOT NULL,
  purge_at TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'active',
  restored_at TEXT,
  purged_at TEXT,
  summary TEXT,
  snapshot TEXT NOT NULL,
  file_moves TEXT NOT NULL DEFAULT '[]'
);
CREATE INDEX IF NOT EXISTS recycle_batches_status ON recycle_batches(status, purge_at);

CREATE TABLE IF NOT EXISTS dictionary_entries (
  id TEXT PRIMARY KEY,
  dict TEXT NOT NULL,
  canonical TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'proposed',
  note TEXT,
  created_at TEXT NOT NULL,
  UNIQUE(dict, canonical)
);

CREATE TABLE IF NOT EXISTS dictionary_aliases (
  dict TEXT NOT NULL,
  alias TEXT NOT NULL,
  entry_id TEXT NOT NULL,
  source TEXT,
  PRIMARY KEY (dict, alias)
);

CREATE TABLE IF NOT EXISTS views (
  id TEXT PRIMARY KEY,
  type TEXT NOT NULL,
  name TEXT NOT NULL,
  config TEXT NOT NULL,
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS queue (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  kind TEXT NOT NULL,
  ref_type TEXT,
  ref_id TEXT,
  payload TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  reason TEXT,
  created_at TEXT NOT NULL,
  resolved_at TEXT
);
CREATE INDEX IF NOT EXISTS queue_status ON queue(status, kind);

CREATE TABLE IF NOT EXISTS history (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  at TEXT NOT NULL,
  action TEXT NOT NULL,
  target TEXT,
  detail TEXT
);

CREATE TABLE IF NOT EXISTS activity_log (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  at TEXT NOT NULL,
  level TEXT NOT NULL DEFAULT 'info',
  kind TEXT NOT NULL DEFAULT 'system',
  message TEXT NOT NULL,
  detail TEXT,
  ref_type TEXT,
  ref_id TEXT
);
CREATE INDEX IF NOT EXISTS activity_log_kind ON activity_log(kind, id);
`

export class WorkspaceDb {
  constructor(file) {
    this.file = file
    this.db = new DatabaseSync(file)
    this.db.exec('PRAGMA journal_mode = WAL')
    this.db.exec('PRAGMA synchronous = NORMAL')
    this.db.exec('PRAGMA foreign_keys = ON')
    this.migrate()
  }

  migrate() {
    const hasMeta = this.get(
      "SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'meta'",
    )
    if (!hasMeta) {
      const foreign = this.get(
        "SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' LIMIT 1",
      )
      if (foreign) {
        throw new Error(`工作台数据库不兼容：${this.file} 里已有其他数据表（${foreign.name}）`)
      }
    }
    const existingOrg = this.all("PRAGMA table_info(company_org_nodes)")
    if (existingOrg.length && existingOrg.some((column) => column.name === 'node_type')) {
      this.db.exec('DROP TABLE company_org_nodes')
      try { this.db.exec("DELETE FROM company_archive_history WHERE kind = 'org'") } catch {}
    }

    this.db.exec(SCHEMA)
    const orgNodeColumns = this.all('PRAGMA table_info(company_org_nodes)')
    if (orgNodeColumns.length && !orgNodeColumns.some((column) => column.name === 'lead_member_id')) {
      this.transaction(() => {
        this.db.exec('ALTER TABLE company_org_nodes ADD COLUMN lead_member_id TEXT')
        // Old nodes stored the lead as free text. Where that text uniquely
        // names an existing member of the same company, attach the real
        // member record. Other values stay as legacy text to be linked or
        // converted explicitly from the UI.
        const nodes = this.all("SELECT id, entity_id, lead_note FROM company_org_nodes WHERE trim(lead_note) <> ''")
        for (const node of nodes) {
          const name = String(node.lead_note || '').trim()
          if (!name) continue
          const candidates = this.all('SELECT id, node_id FROM company_org_members WHERE entity_id = ? AND trim(name) = ?', node.entity_id, name)
          const sameNode = candidates.filter((candidate) => candidate.node_id === node.id)
          const match = candidates.length === 1 ? candidates[0] : sameNode.length === 1 ? sameNode[0] : null
          if (match) this.run('UPDATE company_org_nodes SET lead_member_id = ? WHERE id = ?', match.id, node.id)
        }
      })
    }
    const orgMemberColumns = this.all('PRAGMA table_info(company_org_members)')
    if (orgMemberColumns.length && !orgMemberColumns.some((column) => column.name === 'manager_member_id')) {
      this.transaction(() => {
        this.db.exec('ALTER TABLE company_org_members ADD COLUMN manager_member_id TEXT')
        // Derive the first direct-manager mapping from the existing org tree:
        // a node's non-lead members report to its lead; a lead stored in their
        // own node reports to the parent node's lead instead.
        const nodes = this.all('SELECT id, entity_id, parent_id, lead_member_id FROM company_org_nodes')
        const nodeById = new Map(nodes.map((node) => [node.id, node]))
        const members = this.all('SELECT id, entity_id, node_id FROM company_org_members')
        const memberById = new Map(members.map((member) => [member.id, member]))
        const proposedManagers = new Map()
        for (const member of members) {
          const node = nodeById.get(member.node_id)
          if (!node || node.entity_id !== member.entity_id) continue
          let managerId = null
          if (node.lead_member_id && node.lead_member_id !== member.id) managerId = node.lead_member_id
          else if (node.lead_member_id === member.id && node.parent_id) {
            const parent = nodeById.get(node.parent_id)
            if (parent && parent.entity_id === member.entity_id && parent.lead_member_id && parent.lead_member_id !== member.id) managerId = parent.lead_member_id
          }
          if (!managerId) continue
          const manager = memberById.get(managerId)
          if (!manager || manager.entity_id !== member.entity_id) continue
          proposedManagers.set(member.id, managerId)
        }
        // Legacy lead_note values were free text and could point across
        // unrelated nodes. Backfill the derived managers in memory first and
        // drop only links that would make an existing chain cyclic; a false
        // cycle here would leave the member impossible to save after upgrade.
        const assignments = new Map()
        const wouldCreateCycle = (memberId, managerId) => {
          const seen = new Set()
          let cursor = managerId
          while (cursor) {
            if (cursor === memberId || seen.has(cursor)) return true
            seen.add(cursor)
            cursor = assignments.get(cursor) || null
          }
          return false
        }
        for (const member of [...members].sort((left, right) => String(left.id).localeCompare(String(right.id)))) {
          const managerId = proposedManagers.get(member.id)
          if (!managerId || wouldCreateCycle(member.id, managerId)) continue
          assignments.set(member.id, managerId)
          this.run('UPDATE company_org_members SET manager_member_id = ? WHERE id = ?', managerId, member.id)
        }
      })
    }
    const officeColumns = this.all('PRAGMA table_info(company_offices)')
    for (const [name, definition] of [['name', "TEXT NOT NULL DEFAULT ''"], ['floor', "TEXT NOT NULL DEFAULT ''"], ['tags', "TEXT NOT NULL DEFAULT '[]'"]]) {
      if (officeColumns.length && !officeColumns.some((column) => column.name === name)) {
        this.db.exec(`ALTER TABLE company_offices ADD COLUMN ${name} ${definition}`)
      }
    }
    const eventColumns = this.all('PRAGMA table_info(pipeline_events)')
    if (eventColumns.length) {
      for (const [name, definition] of [['occurred_at', 'TEXT'], ['title', 'TEXT'], ['meta', "TEXT NOT NULL DEFAULT '{}'"]]) {
        if (!eventColumns.some((column) => column.name === name)) this.db.exec(`ALTER TABLE pipeline_events ADD COLUMN ${name} ${definition}`)
      }
      this.db.exec('UPDATE pipeline_events SET occurred_at = at WHERE occurred_at IS NULL')
    }
    for (const [from, to] of [['谈薪中', '谈薪'], ['已签意向', '已签offer'], ['交接离职', '入职']]) {
      this.run("UPDATE pipelines SET data = json_set(data, '$.substage', ?) WHERE json_extract(data, '$.substage') = ?", to, from)
    }
    const entityColumns = this.all('PRAGMA table_info(entities)')
    if (entityColumns.length && !entityColumns.some((column) => column.name === 'archived_at')) {
      this.db.exec('ALTER TABLE entities ADD COLUMN archived_at TEXT')
    }
    const wikiColumns = this.all('PRAGMA table_info(company_wiki)')
    if (wikiColumns.length && !wikiColumns.some((column) => column.name === 'hidden')) {
      this.db.exec('ALTER TABLE company_wiki ADD COLUMN hidden INTEGER NOT NULL DEFAULT 0')
    }
    const sourcingColumns = this.all('PRAGMA table_info(job_sourcing)')
    if (sourcingColumns.length) {
      for (const [name, definition] of [['status', "TEXT NOT NULL DEFAULT 'pending'"], ['last_contact_at', 'TEXT'], ['next_follow_up_at', 'TEXT']]) {
        if (!sourcingColumns.some((column) => column.name === name)) this.db.exec(`ALTER TABLE job_sourcing ADD COLUMN ${name} ${definition}`)
      }
      this.run("UPDATE job_sourcing SET status = 'interested' WHERE status = 'replied'")
    }
    const version = Number(this.get('PRAGMA user_version')?.user_version || 0)
    if (version < 1) this.db.exec('PRAGMA user_version = 1')
    this.run(
      'INSERT INTO meta (key, value) VALUES (?, ?) ON CONFLICT(key) DO NOTHING',
      'schemaVersion',
      '1',
    )
  }

  all(sql, ...params) {
    return this.db.prepare(sql).all(...params)
  }

  get(sql, ...params) {
    return this.db.prepare(sql).get(...params)
  }

  run(sql, ...params) {
    return this.db.prepare(sql).run(...params)
  }

  exec(sql) {
    return this.db.exec(sql)
  }

  transaction(operation) {
    this.db.exec('BEGIN IMMEDIATE')
    try {
      const result = operation()
      this.db.exec('COMMIT')
      return result
    } catch (error) {
      try {
        this.db.exec('ROLLBACK')
      } catch {}
      throw error
    }
  }

  close() {
    try {
      this.db.close()
    } catch {}
  }
}

export function openWorkspaceDb(file) {
  return new WorkspaceDb(file)
}
