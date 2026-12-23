# Changelog

All notable changes to HireSynapse are documented here. The format is based
on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and versions use
[Semantic Versioning](https://semver.org/).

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
