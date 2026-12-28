# Changelog

All notable changes to HireSynapse are documented here. The format is based
on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions use
[Semantic Versioning](https://semver.org/).

## [Unreleased]

## [0.5.0] - 2026-12-28

### Added

- The top-right bell is now a unified pending center with a total badge for
  pipeline reminders and file/data queue items. Its popover previews both
  groups, resolves or snoozes reminders, and opens a queue item directly in
  the processing page with that item highlighted.
- Clicking a direction tag now opens a dedicated detail page with tabs for
  related talent, related jobs and an overview. Talent and jobs each have
  their own clickable table, and the tag can be edited or deleted from the
  page. The tag index no longer has a left-hand domain directory, and still
  offers list and domain-grouped board layouts. The tag page now has its own
  title and description header.

### Changed

- The default file-parsing prompt no longer caps every field at 400
  characters, summaries at 80 characters, or a document at six entities.
  It now asks for complete, non-duplicated core fields and archives, preserves
  key responsibilities, outcomes, numbers and dates when space is tight, and
  requires valid closed JSON. Schema 8 migrates the old two-line limit block
  in existing parsing prompts without discarding other custom edits; the
  truncation-recovery instruction now uses the same content-preservation
  priorities instead of fixed character limits.
- The primary domain is now shown as a compact, colour-coded domain badge
  without an extra visible “主领域” label. Secondary tags use neutral pills
  without domain names; cross-domain tags keep a small domain-colour dot.
  The tagging prompt consistently allows cross-domain secondary tags as long
  as the primary domain is singular.
- Activity logs and the recycle bin moved into Settings → System. Their old
  sidebar entries and the bottom-left system buttons were removed.

### Fixed

- Background parsing, imports, tagging, summaries, queue assistance, reports
  and skill generation now pass a stable task-level `sessionId` to DSH's LLM
  service. Providers that require a conversation routing header, such as
  OpenCode Go (`x-opencode-session`), no longer fail with `MissingSessionID`
  while the side AI continues to work.

## [0.4.1] - 2026-12-24

### Fixed

- Scanning no longer queues, moves or deletes generated report document
  records merely because a report file's size or modification time changed
  (for example after restoring a backup or copying a folder). Copy-mode
  reports can legitimately share the original resume's hash; their metadata
  is now refreshed in place instead of being misclassified as a duplicate
  input document.

## [0.4.0] - 2026-12-24

### Added

- The side AI context bar now names the current record and shows concrete
  counts for the attached data. A "View attached context" dialog lists the
  fields, pipelines, notes and files included, plus the exact text sent to
  the model.
- Quick-skill creation now starts with an AI draft composer:
  describe what the skill should do, let AI fill in the name, description,
  category and prompt, then edit any field before saving. Draft prompts are
  checked against the variables supported by the selected category. Pipeline
  skills can use `job_json`; record-only variables are rejected there.
- Added a "寻访匹配" entry to every job sourcing-list row. It runs the
  `match` quick skill against the sourcing record's talent and job (plus
  sourcing status and contact notes) without requiring a pipeline, and keeps
  results separately under the sourcing scope. Joining a pipeline is still
  optional.

### Changed

- Pipeline stages in the companion context use the configured display labels
  instead of their internal ids.
- The built-in prompt editor now shows each prompt's actual usage and only
  the variables declared for that prompt; the obsolete `schema` variable
  from `parse` has been removed.
- Company org nodes and members now use single-click to open the right-side
  editor and double-click to open a read-only preview in the center. The
  preview has its own Edit button, keeps a back trail for links inside it,
  and closes back to the chart. The previous Enter/Tab shortcut experiment
  was removed; no org keyboard shortcuts are registered.
- Removed the org member "layer" (anchor / core / long tail) field and all
  of its UI: form selector, badges, filters, matrix grouping and directory
  column. Lead is still its own member relation and follow-up status stays
  independent.
- Added an explicit direct-manager relationship (直属上级) to org members.
  New members default to their node lead, and setting a department lead fills
  an empty manager from the parent node lead. Missing, self and cyclic
  references are rejected. Nodes now separate直属汇报 from other assigned
  members, label the root as the company, show child-department leads and
  warn when a lead does not report directly to the parent lead. Member
  previews show the manager and direct reports.
- Organization node leads now reference real organization members instead of
  a free-text note. Nodes show the linked member in their preview (clickable
  to open the member's preview), and the node form picks the lead from the
  member list. Existing lead text stays visible as a legacy record, with a
  one-click conversion that creates or reuses the matching member. The lead
  picker can also add a new member and assign it as lead in the same save,
  created atomically with the node.
- The organization member form now shows a linked talent's name instead of
  its internal entity id.
- Simplified each org member's homepage profile: a one-line introduction,
  editable platform/URL link rows, and foldable location/background text
  replace the raw JSON editors. Legacy education, experience and highlight
  data is rendered into the background text and preserved when saving. The
  introduction can be generated on demand from the linked talent profile,
  homepage link, web search, or current role context, fills an editable
  draft, and stores source metadata silently without showing any source
  labels in the display.
- Reworked company org-chart editing into a dockable inspector beside the
  chart instead of stacked overlay drawers and modals. Node/member creation
  and editing now happen inside the same inspector, with section-level add
  actions, foldable advanced fields, a parent-node link, and selection kept
  after saving.
- Reclassified AI capabilities: `match`, `recommend`, `outreach` and
  `interview` are now pipeline quick skills, while the built-in prompt editor
  only lists `parse`, `import` and `tagging`. `profile_talent` has its own
  Talent-profile formatting settings section. Existing prompt edits and
  historical `ai_outputs` are preserved by the schema 7 migration. If an old
  legacy prompt id collides with an existing user-created skill, the old
  prompt is kept as a new pipeline skill with a unique id instead of being
  discarded.
- The side AI panel now follows a Gemini-like layout: the DeepSeek whale mark
  replaces the previous brand mark, the DSH "探索未至之境" hero is shown again,
  quick skills appear as stacked suggestion cards above the composer, and the
  single-line context strip stays directly above the input box. The workspace
  picker is hidden from the chat surface and task mode, skills, workspace and
  recent tasks live in the top-right menu.
- New talent, job and company dialogs now open the full visible field form
  directly, so a record can be completed at creation instead of only receiving
  a name and requiring a second edit pass.
- The declared Node.js minimum is now `22.15.0`, matching the `node:sqlite`
  and `module.registerHooks` capabilities used by the build and tests; CI
  checks both that minimum and the latest Node 22 release.

### Removed

- Removed the custom side-AI greeting and its Settings → Interface field and
  backend `display.aiGreeting` setting; old values are ignored and cleared on
  save.
- Removed the unused `summary_job` and `summary_client` built-in prompts and
  their legacy job/client AI-generation entries. Existing generated outputs
  are kept; a historical `summary_client` overview can still be displayed
  read-only.

### Fixed

- Restored compatibility with DSH `0.4.0-alpha.1`: declare the compatible
  runtime range, request the conversation retain facet, read the page-context
  session from the current system-prompt assembly context, and use the
  separate workspace-controller service. Older DSH clients below the declared
  minimum are not supported by the client UI.
- The DSH compatibility range now has only a verified lower bound
  (`>=0.4.0-alpha.1`) instead of an upper bound, so a newer DSH no longer
  disables the whole plugin solely because its version differs. DSH API
  changes still need the documented upgrade check and compatibility fixes.
- Recommendation reports using the original-resume template now keep the
  original file extension and bytes (for example a PDF stays a PDF) instead
  of copying it under a `.docx` name. Only template-based generation may
  produce a new Word document.
- Generated recommendation reports are excluded from the candidate's
  original-resume source list, default-resume selection, and AI resume
  context, so a previous report can no longer be selected, exposed as the
  default resume, or fed back as the next report's source.
- Member-homepage AI summaries now always use the guarded page fetcher
  (private-network validation plus manual redirect checks) instead of calling
  the general DSH web fetch tool with an editable profile URL.
- Upgrading older organization data no longer creates mutual or cyclic
  manager links; a link that would close a cycle is left empty instead so
  members remain editable.
- Quick-skill prompts are validated and normalized with the same parser used
  at runtime. Unknown variables and category-incompatible variables are
  rejected before saving.
- Stale AI context responses are ignored after switching pages or closing the
  companion; the context dialog no longer lists fields, notes or files that
  were cut off by truncation.
- The organization chart now finds members who are assigned to a node but are
  not its lead or direct report, renders every root branch instead of hiding
  extra roots, and guards click/double-click and collapse actions against
  stale timers, bubbling and duplicate requests. A node saved before a
  refresh failure is not created twice on retry.
- Generating a member summary or AI skill draft no longer overwrites fields
  being edited concurrently; skill regeneration asks before replacing filled
  fields, and changing the skill category switches the default prompt to the
  correct variable set.
- Side AI "Recent tasks" now records a conversation only after its first
  message or task is sent. Opening the AI panel, switching pages, switching
  modes or opening a blank new task no longer creates a history entry, and
  existing entries for blank sessions are pruned.
- Plugin modals, popovers, tooltips, toasts and inline suggestion lists use
  the theme's base surface (white in the light theme) instead of the gray
  overlay surface.

## [0.3.35] - 2026-12-23

### Added

- The side AI companion has a new monochrome geometric brand mark, used on
  the sidebar entry, panel header and empty-skill illustration.
- New tasks in the side AI companion can switch between DSH Standard mode and
  Creator mode (`cordis` preset), with the selected preset stored per browser.
- A "New global Skill" action in the side AI companion opens a Creator-mode
  task that writes a user-level DSH `SKILL.md` under `$DSH_HOME/skills/`.
- Settings → Interface → Side AI assistant adds a customizable home greeting
  (up to 80 characters; blank restores the default).
- Skills in the companion can be refreshed, and description text now wraps to
  two lines instead of being clipped to one.

### Changed

- The side assistant's default greeting is now a playful anime-style line;
  quick-skill copy and empty states are shorter and better organized.
- New side AI tasks use the currently open DSH workspace instead of always
  falling back to the first workspace.
- Locale dictionaries are now registered through the plugin lifecycle so
  updated UI copy reloads with the plugin instead of retaining stale strings.

## [0.3.34] - 2026-12-22

First public source release. Earlier internal iterations are not itemized
separately.

### Added

- Git repository hygiene: `.gitignore`, MIT `LICENSE`, public README,
  contributing/security guides, third-party notice, CI workflow, and release
  version helper.
- Missing Chinese/English UI strings for activity kinds, company actions and
  preview switching.
- Regression tests for archive integrity, rule migration, path validation,
  merge conflicts, recycle safety and pipeline stage-label filtering.

### Fixed

- Archiving an entity with pipelines no longer corrupts pipeline stage data.
- Rule migration preserves custom stage names, substage lists and removed
  user fields after initial migration.
- Company Wiki V2 and dictionary V3 migrations no longer delete user data.
- Entity merging migrates more related data (sources, pipelines, sourcing,
  company wiki/intel/cooperation, imports, queues) and resolves unique-key
  conflicts.
- Archive undo no longer overwrites an occupied original path and restores
  the document name.
- Recycle restore aborts without clearing snapshots when a target file is
  occupied or a move fails; partial moves are rolled back.
- Source switching/disconnect is guarded while scanning or processing;
  interrupted `extracting`/`analyzing` documents recover on startup.
- Scan order now recognizes files moved by hand; rebuild no longer re-parses
  skipped duplicates or manually ignored files.
- Dictionary merges remap entity references; dictionary upsert validates the
  requested dictionary; stage-label filtering in the Agent tool works.
- Detail pages reload cleanly when switching records; merge requires a
  selected target and explicit confirmation; import analysis is invalidated
  when input changes.
- List requests discard stale responses; saved views refresh; cell saves
  reload filtered/sorted lists; create/note submissions are guarded.
- TextArea forwards its ref for Markdown toolbar selection handling.
- Nested modals handle Escape correctly; settings load errors surface a retry.
- The about page reports the actual Host version.

### Security

- Added XLSX/ZIP actual decompression limits and cumulative output budget.
- Hardened URL import against loopback/private-network targets, unsafe
  redirects and oversized responses.
- Added size checks before reading imported/decoded and preview files.
- Added realpath-based containment checks for document access, extraction,
  report sources/templates, archiving, imports, previews and recycle paths.
- Validated archive folder names and filename templates to prevent path
  traversal or overwriting files inside the data source.
- Recycle purge requires a safe batch ID and verifies the target path.
- Removed obsolete automatic tagging / summary settings and stale action-layout
  configuration.

### Changed

- Moved interview/onboarding/offer stage thresholds to the pipeline settings.
- Updated README and feature docs for current tabs, stages, directories,
  tagging behavior and deletion semantics.
- Removed candidate-related test residue from the plugin source tree.
- Documented and enforced Node.js >= 22.5 for development/tests because the
  local store uses the built-in `node:sqlite` module.
