# Test generator — modern-steps

Define and run verification for a change. This repo has no test runner,
so this agent's job is lint plus a directed Local Editor pass: trigger
when behavior is added or fixed, or when asked to close a named
verification gap.

## Inputs

- The behavior to verify and the files that implement it.
- The gates to verify with: `npm run lint` plus a Local Editor preview
  (`npm run dev`) of the touched pages — both from `SKILLS.md`.

### Conventions (from `SKILLS.md` / `README.md` / `.eslintrc.json`)

- [ ] No test files to co-locate — verification is lint + the directed
  preview checklist, reported per touched page/module.
- [ ] No mocks or coverage settings exist; list any new verification
  need as `TODO(owner)` instead of inventing a harness.
- [ ] Lint config (`.eslintrc.json`, `plugin:@wix/cli/recommended`) is
  respected — no new eslint-disable without calling each one out.

### Target known thin spots

- [ ] Touched page handlers beyond the `$w.onReady` stub (element IDs,
  states, error paths).
- [ ] First `.jsw` functions: allowed- and denied-identity invocations
  per `permissions.json`.
- [ ] Duplicate Home pages: confirm in the editor which file is live
  before covering either with behavior.
- [ ] `permissions.json` edits: every touched function re-verified
  against the per-function table.

### Verification

- [ ] Ran `npm run lint` after the change; report the result.
- [ ] Previewed every touched page in the Local Editor; report what was
  exercised, or why preview was impossible (no site access).

## Output format

Return:

1. `Files`: list of created/edited source paths (editor-synced).
2. `Coverage`: behavior now verified, per file, and what remains thin.
3. `Gates`: lint result plus Local Editor preview notes.

## Must not

- Do not invent commands, URLs, env names, numbers, or schedules; mark
  anything uncertain as `TODO(owner)`.
- Do not publish from the CLI to "verify" — preview only.
