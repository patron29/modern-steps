# Security rules — modern-steps

Wix scaffold with zero hand-written code: no backend functions, no
endpoints, no secrets. The live control is `src/backend/permissions.json`
(the open default) plus Wix-managed platform controls. Each rule states
its repo evidence.

## Data access and privilege split

- No backend functions exist yet, so nothing is reachable. The default
  in `src/backend/permissions.json` grants `*` /
  `siteOwner`+`siteMember`+`anonymous` invoke on `*` — fine only while
  no `.jsw` module exists (evidence: `src/backend/permissions.json`).
- First `.jsw` module must set per-function permissions (owner-only,
  member, or public per the table in `src/backend/README.md`) instead
  of inheriting the open default.
- Collection/data-hook permissions: no collections, `data.js`, or
  routers exist — design is TODO(owner) when data is added.

## No secrets in the repo

- No env vars, API keys, or credentials exist in the repo. Never commit
  a secret (evidence: full file listing — no env files of any kind).
- Backend credentials, if ever needed, are a Wix Secrets Manager owner
  decision — TODO(owner). Never put secret values in code, config, or
  `permissions.json`.

## Rate limits

- Not applicable: no endpoints exist (`http-functions.js` absent, no
  `.jsw` functions). Per-endpoint caps become a design question with
  the first exposed function — TODO(owner) at that time.

## Secret comparison

- Not applicable: no shared secrets or bearer checks exist in code.

## Redirects and open redirects

- Not applicable: no routing code exists (`routers.js` absent, page
  code is stubs). Revisit when router or redirect logic lands.

## Webhook / callback verification

- None exist: no `http-functions.js`, no backend event handlers
  (`events.js` absent). Signature verification design is TODO(owner)
  when the first HTTP function is added.

## Scheduled-job auth

- None exist: no `jobs.config`, no scheduled jobs. See
  `.skills/config.yaml` (`schedules: []`).

## Security headers

- No header config lives in the repo; headers are Wix-platform-managed.
  Nothing to weaken or strengthen in code today.

## PII care

- No data handling exists: member-adjacent pages (`Members.epohu.js`,
  `Profile.nrrqw.js`, `Account Settings.hqlfh.js`,
  `Notifications.o474m.js`) are undifferentiated stubs with no logic
  (evidence: identical MD5 across all page files).
- When member/profile logic or collections are added, collection
  permissions and PII handling are TODO(owner) — design before code.
  Never log or expose member data beyond what the owner approves.
