# Security Policy

## Supported versions

Security fixes are provided for the latest released `0.3.x` version on the
`main` branch. Older versions may not receive fixes.

## Reporting a vulnerability

Please **do not** open a public GitHub Issue for security reports. Use the
repository's private vulnerability reporting / Security Advisories feature to
contact the maintainer. If private reporting is not available, open a minimal
public Issue asking for a private channel without including any exploit
details.

Please include:

- HireSynapse version and DeepSeek Harness version;
- operating system;
- the affected flow and security impact;
- minimal reproduction using synthetic files only;
- whether the issue can expose, modify, or delete files outside the data source.

Do **not** include real candidate resumes, names, phone numbers, email
addresses, tokens, API keys, or personal data in a report. Use a temporary
test data source.

## Security model in brief

- HireSynapse runs inside the local DeepSeek Harness Host process and has the
  filesystem permissions of that process.
- A connected data source and its `.hiresynapse/workspace.db` must be treated
  as potentially untrusted input. Only connect folders you trust enough to be
  parsed by the local process.
- Imported document text, materials, and images needed for analysis are sent
  to the model provider currently configured in DeepSeek Harness. The model
  provider's privacy policy applies.
- URL import is restricted to HTTP(S) and rejects private/loopback targets and
  oversized responses. These restrictions are defense in depth, not a
  guarantee against every possible network attack.
- File operations validate paths and reject escapes/unsafe configured folder
  names. Reports about additional bypasses are welcome.

## Scope

Issues in DeepSeek Harness itself or in the configured model provider should
be reported to those projects. HireSynapse-specific path handling, import
handling, rule validation, local data handling, bridge endpoints, and UI
state bugs are in scope.
