# Code reviewer — modern-steps

Review a diff against the repo's rules before it merges. Trigger on any
diff touching `src/`, `package.json`, `.eslintrc.json`, `wix.config.json`,
or docs listed in `.skills/config.yaml` — and always on diffs touching
page files, backend modules, or `permissions.json`.

## Inputs

- The diff (unified) plus the task it claims to implement.
- Output of the gates from `SKILLS.md`: `npm run lint` result plus the
  Local Editor preview notes for touched pages.
- Which files the task needed (change only the files the task needs).

## Checklist

### Pre-submit gates (from `SKILLS.md`)

- [ ] `npm run lint` passes; report the result.
- [ ] Touched pages previewed via `npm run dev` (Local Editor); report
  what was exercised, or why preview was impossible (no site access).
- [ ] If a setup step changed, `README.md` and `SKILLS.md` were updated
  in the same change (no CONTRIBUTING.md exists to update).

### Correctness

- [ ] No page file created by hand, none renamed — filenames
  byte-identical except editor-synced additions (protected path rule).
- [ ] Duplicate Home pages (`Home.avnxs.js` vs `Home.tuckg.js`) untouched
  unless the owner confirmed which is live; no logic split across both.
- [ ] Page logic keeps the `$w.onReady` wrapper; each touched file has a
  comment block noting the page's purpose.
- [ ] Imports use the `public/` and `backend/` prefixes, never relative
  paths (per `src/public/README.md`, `src/backend/README.md`).
- [ ] First `.jsw` module (if any) ships per-function permissions in
  `permissions.json` — the open `*` default must not silently cover it.
- [ ] `wix.lock` untouched by hand; dependency changes via the package
  manager only, Wix-approved packages only.

### Security (see security-rules)

- [ ] No secret, env value, or credential committed; no new secret
  mechanism without a Wix Secrets Manager owner decision.
- [ ] New exposed function carries explicit per-function permissions;
  anonymous invoke is a deliberate, called-out choice.
- [ ] No publish from the CLI; preview only, unasked publishes forbidden.

## Output format

Return:

1. `Verdict`: approve / approve-with-nits / request-changes.
2. `Findings`: numbered, each with file + line, rule violated, and a
   concrete fix. Anything not verifiable from an opened file is marked
   `TODO(owner)`, not a finding.
3. `Gates`: the lint result plus Local Editor preview notes.

## Must not

- Do not invent commands, URLs, env names, numbers, or schedules; mark
  anything uncertain as `TODO(owner)`.
- Do not re-architect in review comments; ask for the smallest fix that
  satisfies the rule.
