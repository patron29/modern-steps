# modern-steps — agent skill

Working playbook for an agent opening the modern-steps repo
(`patron29/modern-steps`). There is no `AGENTS.md`; this skill is the
starting point.

## What it is

Wix site repo (Git Integration & Wix CLI / Velo) for a "Modern Steps"
site: `src/pages/` holds one code file per site page plus
`masterPage.js`. Every page file is currently the identical default
`$w.onReady` boilerplate with no custom logic — the repo is a faithful
Wix scaffold with zero hand-written code. Repo remote
`https://github.com/patron29/modern-steps.git`, branch `main`, single
commit `1634604` ("Initial commit"). Site id
`5e17c338-9a99-4301-b58e-0b452ad6a6e3` (from `wix.config.json`).

## Stack

Velo (client-side `$w` page code) + Wix CLI (`@wix/cli` 1.x) +
ESLint 8 with `@wix/eslint-plugin-cli`. No framework, no backend
modules, no tests, no env vars. README requires Node 14.8+.

## Exact commands

From `package.json` scripts and `README.md` (all verified in-repo):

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
src/pages/            # 20 page files, ALL identical default boilerplate:
                      # Home.avnxs.js, Home.tuckg.js, About.vcd7a.js,
                      # Our Services.xruci.js, Careers.uzeol.js,
                      # Community and Partnerships.xb72l.js,
                      # Contact Us.fq472.js, Schedule your Appointment .rcwh5.js,
                      # What to Expect.wvtaj.js, Blog.nme20.js, Post.eydjr.js,
                      # News (List).nadur.js, News (Item).oot63.js,
                      # Search Results.imuyh.js, Members.epohu.js,
                      # Profile.nrrqw.js, Account Settings.hqlfh.js,
                      # Notifications.o474m.js, Subscribe (Sign Me Up!).r2fqc.js,
                      # masterPage.js + pages README.md
src/backend/          # permissions.json (default open web-methods) + README.md only
src/public/           # README.md only — no shared modules yet
package.json          # scripts: postinstall/dev/lint; react 16.14.0 devDep
wix.config.json       # siteId + uiVersion
wix.lock              # ~584 KB generated lockfile — do not hand-edit
.eslintrc.json        # extends plugin:@wix/cli/recommended
README.md             # stock Wix Git-Integration setup doc (accurate)
```

No `AGENTS.md`, no `CONTRIBUTING.md`, no backend `.jsw`/`.js`
modules, no `data.js`/`routers.js`/`events.js`/`http-functions.js`.

## Bootstrap (agent run steps)

1. Read `README.md` + this skill; confirm `git status` is clean.
2. `npm install` (runs `wix sync-types` via postinstall).
3. `npm run lint` — baseline must be clean before changes.
4. To preview: `npm run dev` (`wix dev`, needs the global CLI +
   site access); never publish from CLI unasked.
5. Page code: edit the existing `src/pages/<Page>.<id>.js` file for
   the page you target. Never create page files by hand and never
   rename them — Wix matches files to pages by filename; new pages
   are created in the Wix editor, then synced down.

## Buff up (concrete agentic improvements from inspection)

- Add `AGENTS.md`: page-file naming rule (never rename/create by
  hand), `npm run lint` pre-submit gate, "design changes happen in
  the editor, code here" split.
- Decide the duplicate Home pages: `Home.avnxs.js` and
  `Home.tuckg.js` both exist with identical stubs — confirm in the
  editor which is live and delete the dead one (in the editor, so
  the repo follows).
- Tighten `src/backend/permissions.json`: the default grants
  `siteOwner`/`siteMember`/`anonymous` invoke on `*` — fine while
  no backend functions exist, but set per-function permissions with
  the first `.jsw` module instead of keeping the open default.
- Add first real page logic with a co-located comment block per
  file noting the page's purpose; every file is currently an
  undifferentiated stub, so the next agent cannot tell pages apart.
- Pin a `.nvmrc`/engines field: README says Node 14.8+ but nothing
  pins a version; align with the owner's current Node before adding.
- Consider `CONTRIBUTING.md` once a second contributor appears
  (branch/commit rules); skip until then — single-commit repo.
