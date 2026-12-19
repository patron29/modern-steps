# Modern Steps (older Wix version)

**This is the older version of the Modern Steps site. The live site,
https://modernstepsaba.com, is built from
[patron29/modern-steps-aba](https://github.com/patron29/modern-steps-aba).
Make changes to the site there, not here.**

This repository is connected to a Wix site and holds only the starter files
Wix made: 20 page files with no code of our own. A push to `main` is copied to
that Wix site ([README.md](README.md)), so push only when the owner asks.
TODO(owner): is the Wix site still needed, or can this repository be archived?

If the owner does ask for work here, read
[agent conduct](.skills/rules/agent-conduct.md) first, and `protected` in
[.skills/config.yaml](.skills/config.yaml) before editing a file.

## Commands

```bash
# Install; this also runs wix sync-types
npm ci

# Open the Wix Local Editor; needs access to the Wix site
npm run dev

# Gates: every one must pass before a change is called done
npm run lint
python3 .skills/scripts/validate.py
```

## What is here

- Rules: [coding](.skills/rules/coding-standards.md),
  [testing](.skills/rules/testing-guidelines.md),
  [security](.skills/rules/security-rules.md),
  [documentation](.skills/rules/documentation.md)
- Agents: [code-reviewer](.skills/agents/code-reviewer.md),
  [security-auditor](.skills/agents/security-auditor.md)
- Prompts: [bug-analysis](.skills/prompts/bug-analysis.prompt.md),
  [adr-generator](.skills/prompts/adr-generator.prompt.md),
  [session-handoff](.skills/prompts/session-handoff.prompt.md),
  [session-resume](.skills/prompts/session-resume.prompt.md)
- Skills: [verify-change](.skills/prompts/skills/verify-change/SKILL.md),
  [dependency-upgrade](.skills/prompts/skills/dependency-upgrade/SKILL.md),
  [skill-authoring](.skills/prompts/skills/skill-authoring/SKILL.md)
- Documents: [README.md](README.md), [CONTRIBUTING.md](CONTRIBUTING.md),
  [CHANGELOG.md](CHANGELOG.md), [decisions](docs/adr/README.md),
  [handoffs](docs/runbooks/handoffs/README.md), and Wix's own notes on
  [pages](src/pages/README.md), [backend](src/backend/README.md) and
  [shared code](src/public/README.md)

After a change under `.skills/`, run `python3 .skills/scripts/sync.py`; see
[.skills/README.md](.skills/README.md).
