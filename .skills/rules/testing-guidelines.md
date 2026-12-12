# Testing guidelines — modern-steps

There is no test runner and no test file in this repo. Verification is
`npm run lint` plus a manual Local Editor preview, per `package.json`
and `README.md`.

## Test placement (required)

- No test files exist and no runner is configured. Do not add a test
  framework unasked — the scaffold has zero hand-written code, so the
  first testing decision (runner, placement) belongs to the owner.
- Every change ships with `npm run lint` run and reported, plus a Local
  Editor preview of the touched pages, in the same change.

## Runner setup and available mocks

- No test runner, no runner config, no mocks, no coverage tool.
- Lint config (`.eslintrc.json`): extends `plugin:@wix/cli/recommended`;
  invoked as `npm run lint` (`eslint .`).
- Preview setup: `npm run dev` (`wix dev`) starts the Local Editor
  live-sync; needs the global `@wix/cli` install and site access
  (file: `README.md`).

## What to cover per area

- Page logic: each touched page's `$w.onReady` behavior exercised in
  the Local Editor (element wiring, states, error paths).
- Backend (when the first `.jsw` lands): each function invoked through
  its real caller with allowed and denied identities per
  `src/backend/permissions.json`.
- Permissions: any `permissions.json` edit re-verified against the
  per-function table in `src/backend/README.md`.
- Never publish from the CLI unasked; preview only.

## Baseline

- Lint baseline is unrecorded: run `npm run lint` before the first
  change and record the result as the new baseline. Code baseline
  (verified Dec 12, 2026): all 20 `src/pages/*.js` files are the
  identical default stub — zero custom logic, nothing to regress yet.
- Keep the lint gate green — do not add eslint-disable comments to
  make a run pass without calling each one out in the change report.

## Integration tests

- None exist. The closest equivalent is the Local Editor end-to-end
  pass: `npm run dev`, exercise the touched pages, sync design changes
  back to the IDE (per `README.md`). Do not add a second harness
  without an owner decision.

## Skipped-test policy

- Not applicable: no tests exist, so there is nothing to skip. If the
  Local Editor preview cannot be run for a change (no site access),
  say so in the change report rather than silently omitting it.
