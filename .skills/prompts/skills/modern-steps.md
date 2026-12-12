# modern-steps — project skill playbook

Agent playbook for the Modern Steps Wix site repo. Prime source:
`.muse/skills/modern-steps/SKILL.md`; repo guides `README.md`,
`package.json`, `src/pages/README.md`, `src/backend/README.md`,
`src/public/README.md`. No `AGENTS.md` or `CONTRIBUTING.md` exists.

## What it is

Wix site repo (Git Integration & Wix CLI / Velo) for a "Modern Steps"
site: `src/pages/` holds one code file per site page plus
`masterPage.js`. Every page file is the identical default `$w.onReady`
boilerplate with no custom logic — a faithful Wix scaffold with zero
hand-written code (verified Dec 12, 2026: all 20 files share one MD5).
Repo remote `https://github.com/patron29/modern-steps.git`, branch
`main`, single commit. Site id `5e17c338-9a99-4301-b58e-0b452ad6a6e3`
(from `wix.config.json`); live site URL is TODO(owner).

## Stack

Velo (client-side `$w` page code) + Wix CLI (`@wix/cli` 1.x) + ESLint 8
with `@wix/eslint-plugin-cli`. No framework, no backend modules, no
tests, no env vars. README requires Node 14.8+ (no pinned version).

## Exact commands

From `package.json` scripts and `README.md`:

```bash
npm install              # install devDependencies (or: yarn install)
npm install -g @wix/cli  # global CLI, needed for wix commands (per README)
npm run dev              # wix dev — Local Editor live-sync preview
npm run lint             # eslint .  (extends plugin:@wix/cli/recommended)
wix sync-types           # runs automatically as postinstall
```

No build, no test runner, no deploy script — Wix deploys from the
site; pushing to the tracked branch syncs code to the site.

## Where things live

```text
src/pages/            # 20 JS files, ALL identical default boilerplate
                      # (19 pages + masterPage.js) + pages README.md
src/backend/          # permissions.json (default open web-methods) + README.md only
src/public/           # README.md only — no shared modules yet
package.json          # scripts: postinstall/dev/lint; react 16.14.0 devDep
wix.config.json       # siteId + uiVersion (453)
wix.lock              # ~584 KB generated lockfile — do not hand-edit
.eslintrc.json        # extends plugin:@wix/cli/recommended
README.md             # stock Wix Git-Integration setup doc (accurate)
```

No `AGENTS.md`, no `CONTRIBUTING.md`, no backend `.jsw`/`.js` modules,
no `data.js`/`routers.js`/`events.js`/`http-functions.js`, no `jobs.config`.

## Bootstrap (agent run steps)

1. Read `README.md` + the prime skill; confirm `git status` is clean.
2. `npm install` (runs `wix sync-types` via postinstall).
3. `npm run lint` — must pass before changes (baseline unrecorded:
   record the first run's result).
4. To preview: `npm run dev` (`wix dev`, needs the global CLI + site
   access); never publish from CLI unasked.
5. Page code: edit the existing `src/pages/<Page>.<id>.js` file for
   the page you target. Never create page files by hand and never
   rename them.

## Verification checklist (before calling any change done)

1. `npm run lint` passes.
2. Touched pages previewed in the Local Editor (or no-access reported).
3. No page file hand-created or renamed; `wix.lock` untouched by hand.
4. First `.jsw` (if any) ships per-function permissions; no secrets committed.

## What NOT to do

- Do not create or rename page files by hand (Wix matches by filename).
- Do not hand-edit `wix.lock`.
- Do not keep the open `*` permissions default once a `.jsw` module exists.
- Do not add a test framework, backend secrets, or unapproved packages unasked.
- Do not publish from the CLI unless the task explicitly says to.

## Known open items (owner decisions, do not resolve unasked)

Duplicate Home pages (`Home.avnxs.js` vs `Home.tuckg.js`) — confirm the
live one in the editor; no pinned Node version (`.nvmrc`/engines
absent); live site URL unrecorded; collection/PII design pending first
data use.
