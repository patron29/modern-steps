# Testing guidelines — modern-steps

Verification is `npm run lint`, `npm test`, and a manual Local Editor
preview, per `package.json` and `README.md`. CI runs the first two.

## Test placement (required)

- Tests live in `test/*.test.js`, outside `src/`, so Wix never syncs them.
- Every change ships with a test, with lint and tests run and reported, plus
  a Local Editor preview of the touched pages, in the same change.

## Runner setup and available mocks

- Runner: Node's own (`node --test`, Node 22 or later). No test packages.
- `test/site.js` loads a page with a stand-in for `$w`. It fails when a page
  selects an element, so new page logic needs its own fake and test.
- Coverage of `src/` must stay at 100% (`npm test` enforces it).
- Lint config (`.eslintrc.json`): extends `plugin:@wix/cli/recommended`;
  invoked as `npm run lint` (`eslint .`).
- Preview setup: `npm run dev` (`wix dev`) starts the Local Editor
  live-sync; needs site access (file: `README.md`).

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

- None exist beyond `npm test`. The closest equivalent is the Local Editor
  end-to-end pass: `npm run dev`, exercise the touched pages, sync design changes
  back to the IDE (per `README.md`). Do not add a second harness
  without an owner decision.

## Skipped-test policy

- No skipped tests. If the
  Local Editor preview cannot be run for a change (no site access),
  say so in the change report rather than silently omitting it.
