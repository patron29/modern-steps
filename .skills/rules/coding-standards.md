# Coding standards — modern-steps

Always-on rules for every change. Each rule traces to the repo file
named with it. The repo is a Wix scaffold with zero hand-written code:
every `src/pages/*.js` file is the identical default `$w.onReady`
boilerplate (verified: all 20 files share one MD5).

## Language and strictness

- JavaScript: Velo client-side `$w` page code (file: `src/pages/*.js`,
  `README.md`). No TypeScript, no framework beyond Velo.
- Lint gate: `npm run lint` (config: `.eslintrc.json`, extends
  `plugin:@wix/cli/recommended`). Must pass before submitting.
- Runtime: Node 14.8 or later per `README.md`. No `.nvmrc` and no
  `engines` field pin a version — the pinned version is TODO(owner).
- Change only the files the task needs. No re-architecting, renames,
  or migrations as a side effect.

## Imports and module layout

- `src/pages/` — one code file per site page plus `masterPage.js`;
  code runs when visitors open the page. New pages are created in the
  Wix editor and synced down — never create page files by hand and
  never rename them (file: `src/pages/README.md`).
- `src/backend/` — web modules (`*.jsw`, none exist yet), plus the
  documented slots `data.js`, `routers.js`, `events.js`,
  `http-functions.js`, `jobs.config` (none exist yet). Import with
  `backend/myFileName`, never a relative path
  (file: `src/backend/README.md`).
- `src/public/` — shared modules importable from any file (none exist
  yet; only `README.md`). Import with `public/myFileName`, never a
  relative path (file: `src/public/README.md`).
- Public/backend boundary: frontend code calls backend only through
  web-module functions governed by `src/backend/permissions.json`.

## Domain conventions

Each convention below is enforced with the file evidence named:

- **Page-code shape:** `$w.onReady(function () ...)` boilerplate with
  the API-reference header comment. First real logic keeps the
  `$w.onReady` wrapper and adds a comment block noting the page's
  purpose (evidence: `src/pages/masterPage.js`; all 20 files identical).
- **Duplicate Home pages:** `Home.avnxs.js` and `Home.tuckg.js` both
  exist with identical stubs. Confirm in the editor which is live and
  delete the dead one in the editor (so the repo follows) — which one
  is live is TODO(owner) (evidence: `src/pages/` listing).
- **Backend permissions:** `src/backend/permissions.json` grants the
  `*` default `siteOwner`/`siteMember`/`anonymous` invoke on `*` —
  acceptable only while no backend functions exist. The first `.jsw`
  module sets per-function permissions instead of keeping the open
  default (evidence: `src/backend/permissions.json`).
- **Dependencies:** devDependencies only (`@wix/cli`, `@wix/eslint-plugin-cli`,
  `eslint`, `react` 16.14.0 in `package.json`). Site npm packages must
  be Wix-approved (per `README.md` CLI docs); adding any package is a
  deliberate, reviewed step.

## Third-party usage limits

- Wix platform only: site code runs on Wix; approved npm packages via
  the Wix CLI (evidence: `README.md` "Preview and publish with the Wix CLI").
- No backend secrets, env vars, or external SDKs exist in the repo
  today. Backend credentials, if ever needed, go through the owner's
  Wix Secrets Manager decision — TODO(owner), never committed files.
