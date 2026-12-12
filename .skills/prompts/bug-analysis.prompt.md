# Bug analysis prompt — modern-steps

Diagnose a failure from a report, console error, or page misbehavior.
Fill the variables, then run the steps in order.

## Variables

- `SYMPTOM`: what goes wrong, with the exact page, error text, or trace.
- `REPRO`: steps or input that trigger it (unknown at first is fine).
- `SCOPE`: pages, backend modules, or permissions suspected (narrow as you go).

## Steps

1. **Reproduce.** Get the failure to happen on demand: `npm run dev`
   (Local Editor live-sync; needs the global `@wix/cli` and site
   access) and drive the failing page, or reproduce the failing
   `npm run lint` output. No repro, no fix.
2. **Isolate.** Narrow `SCOPE` to the smallest unit that still fails:
   one page's `$w.onReady` block, one backend function, or one
   `permissions.json` entry. Remember all 20 page files started as
   identical stubs — diff against the stub to see what is custom.
3. **Contract-check.** Compare actual behavior against the intended
   contract: the permission table in `src/backend/README.md`, the
   import rules in `src/public/README.md`, the page-file rules in
   `src/pages/README.md`, and the conventions in `SKILLS.md`. Name the
   exact contract violated.
4. **Fix.** Change only the files the bug needs. Never create or rename
   a page file by hand; never hand-edit `wix.lock`. No re-architecting
   or migrations of unrelated wiring as a side effect.
5. **Verify.** Run the gates from `SKILLS.md` — `npm run lint` plus a
   Local Editor preview of the touched pages — and a targeted re-run
   of the reproduction from step 1. Report each result; lint must pass
   and the repro must clear before the fix is submitted. Never publish
   from the CLI to verify.
6. **Record.** If the bug reveals a missing rule or decision, add it: a
   rules bullet, a purpose comment in the touched page file, or an ADR
   via the adr-generator prompt. (No regression-test harness exists in
   this repo, so record the check in prose, not code.)
