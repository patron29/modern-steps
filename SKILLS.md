# SKILLS.md — modern-steps skills system index

Wix Velo site repo (Git Integration & Wix CLI) for a "Modern Steps" site — currently a faithful scaffold with zero hand-written code. Live site URL is TODO(owner) (site id `5e17c338-9a99-4301-b58e-0b452ad6a6e3` in `wix.config.json`).
Start here, then read the rules in `.skills/rules/` before editing.
Think of this file as the table of contents: the entry point to
everything an agent needs for this repo.

## What `.skills/` holds

- [`.skills/config.yaml`](.skills/config.yaml) — system config: project and
  version, inventory of rules/agents/prompts paths, pre-submit gates,
  schedules, and protected paths.
- [`.skills/rules/`](.skills/rules) — always-on working rules (see below).
- [`.skills/agents/`](.skills/agents) — task agents:
  - [code-reviewer](.skills/agents/code-reviewer.md) — review gate
  - [test-generator](.skills/agents/test-generator.md): verification author (lint, `npm test`, Local Editor)
  - [refactor-specialist](.skills/agents/refactor-specialist.md) — safe refactors
  - [security-auditor](.skills/agents/security-auditor.md) — security checklist audit
- [`.skills/prompts/`](.skills/prompts) — reusable prompts:
  - [adr-generator](.skills/prompts/adr-generator.prompt.md) — draft a new ADR
  - [bug-analysis](.skills/prompts/bug-analysis.prompt.md) — diagnose a bug
  - [modern-steps](.skills/prompts/skills/modern-steps.md) — project-level skill playbook

## How rules, agents, and prompts are used

- **Rules** apply to every change: follow
  [coding-standards](.skills/rules/coding-standards.md),
  [testing-guidelines](.skills/rules/testing-guidelines.md), and
  [security-rules](.skills/rules/security-rules.md) before editing, and
  re-check the protected paths in `.skills/config.yaml` before submitting.
- **Agents** are picked per task: a page-logic or backend change gets
  code-reviewer plus security-auditor (permissions!); new behavior gets
  test-generator for its verification pass; cleanup gets
  refactor-specialist. Open the agent file, follow its checklist, and
  report in its output format.
- **Prompts** are copy-in starters for recurring jobs: fill the variables
  at the top of the prompt file, then run its steps in order.

## Exact commands

From `package.json` scripts and `README.md`:

```bash
npm install              # install devDependencies (runs wix sync-types via postinstall)
npm install -g @wix/cli  # global CLI, needed for wix commands (per README)
npm run dev              # wix dev — Local Editor live-sync preview (needs site access)
npm run lint             # eslint . (extends plugin:@wix/cli/recommended)
npm test                 # node --test, loads every page with a fake $w (Node 22+)
```

No build, no deploy script: Wix deploys from the site;
pushing to the tracked branch syncs code to the site. Requires Node
14.8 or later (per `README.md`); no pinned version exists.

Before submitting any change, run `npm run lint` and `npm test` (both must pass) and
preview the touched pages in the Local Editor (`npm run dev`).

## Links

Rules:

- [coding-standards](.skills/rules/coding-standards.md)
- [testing-guidelines](.skills/rules/testing-guidelines.md)
- [security-rules](.skills/rules/security-rules.md)

Agents and prompts:

- [code-reviewer](.skills/agents/code-reviewer.md)
- [test-generator](.skills/agents/test-generator.md)
- [refactor-specialist](.skills/agents/refactor-specialist.md)
- [security-auditor](.skills/agents/security-auditor.md)
- [adr-generator](.skills/prompts/adr-generator.prompt.md)
- [bug-analysis](.skills/prompts/bug-analysis.prompt.md)
- [modern-steps project skill](.skills/prompts/skills/modern-steps.md)

Repo docs (no CONTRIBUTING.md, CHANGELOG.md, or docs/ directory exist):

- [SKILLS.md](SKILLS.md) — this index, read first
- [README.md](README.md) — stock Wix Git-Integration setup doc
- [package.json](package.json) — scripts and devDependencies
- [.eslintrc.json](.eslintrc.json) — lint config
- [wix.config.json](wix.config.json) — site id + UI version
- [src/pages/README.md](src/pages/README.md) — page-code rules (never rename files)
- [src/backend/README.md](src/backend/README.md) — backend file kinds + permissions.json format
- [src/backend/permissions.json](src/backend/permissions.json) — web-method permissions (default open)
- [src/public/README.md](src/public/README.md) — public import rules
