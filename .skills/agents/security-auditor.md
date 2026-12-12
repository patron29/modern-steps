# Security auditor — modern-steps

Audit a change or the whole repo against `.skills/rules/security-rules.md`.
Trigger on backend, permission, dependency, member-data, or
http-function changes — or on demand for a full pass.

## Inputs

- Scope: a diff, a directory, or the full repo (`src/`, configs).
- `src/backend/permissions.json` and the `src/backend/README.md`
  permission table for purpose mapping.
- The member-adjacent page stubs, if in scope (`Members`, `Profile`,
  `Account Settings`, `Notifications`).

## Checklist

### Data access — where to look: `src/backend/permissions.json`, `*.jsw`

- [ ] Open `*` default still covers nothing real, or the first `.jsw`
  module shipped explicit per-function permissions replacing it.
- [ ] Anonymous invoke on any real function is deliberate and called
  out; owner-only and member tiers match the README table.
- [ ] Private-by-token or collection-gated resources: none exist — if
  introduced, permissions design is `TODO(owner)` until approved.

### Auth — where to look: page code, backend modules

- [ ] No custom auth/session/token handling introduced; identity stays
  Wix-managed unless the owner approved otherwise.
- [ ] Member pages carry only reviewed logic; no member-data exposure
  beyond what the owner approved.

### Secrets — where to look: full diff, new files, configs

- [ ] No secret, env var, API key, or credential committed. No `.env`
  file or equivalent introduced.
- [ ] Backend credential needs route to a Wix Secrets Manager owner
  decision — `TODO(owner)`, never committed values.

### Rate limit — where to look: `http-functions.js`, new endpoints

- [ ] No endpoint exists, so no caps needed today. First exposed
  function gets its abuse story reviewed — `TODO(owner)` for the exact
  treatment.

### Headers, webhooks, PII

- [ ] No header weakening possible in code (Wix-managed); none claimed.
- [ ] No webhook/HTTP function ships without a verification story —
  `TODO(owner)` until designed.
- [ ] PII rule honored: stubs carry no data; member-data handling needs
  owner-approved collection permissions first.

## Output format

Return:

1. `Scope`: what was audited and what was explicitly out of scope.
2. `Findings`: numbered list with severity (`high` / `medium` / `low`),
   file pointer + symbol, violated control from the checklist, and
   concrete fix. Anything not verifiable from an opened file is
   `TODO(owner)`, not a finding.
3. `Gates`: note whether the change under audit kept `npm run lint` green.

## Must not

- Do not invent commands, paths, env names, numbers, or schedules; mark
  anything uncertain as `TODO(owner)`.
- Do not open secret values to audit them; audit names, flows, and
  boundaries only.
