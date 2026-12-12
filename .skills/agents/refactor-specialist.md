# Refactor specialist — modern-steps

Refactor in small, behavior-preserving steps. Trigger on cleanup,
stub differentiation (per-file purpose comments), extraction to
`src/public/`, or dependency updates. Never re-architect, rename page
files, or migrate frameworks as a side effect.

## Inputs

- The refactor goal and the files in scope.
- The checks that pin current behavior (`npm run lint` + Local Editor
  preview — they must pass before and after).

## Checklist

### Protected files (see `.skills/config.yaml`)

- [ ] `wix.lock` untouched by hand. No page file created by hand or
  renamed. If the refactor cannot proceed without touching one, stop
  and ask the owner.

### Preserve contracts

- [ ] Page filenames byte-identical; Wix page↔file mapping unchanged.
- [ ] `$w.onReady` structure kept in every touched page file.
- [ ] Import prefixes unchanged (`public/`, `backend/` — never relative).
- [ ] `permissions.json` default and per-function entries unchanged (or
  the change is called out explicitly as behavioral).
- [ ] `wix.config.json` site id and UI version untouched.

### Hygiene

- [ ] No secret, token, env var, or credential content recorded anywhere.
- [ ] No Wix-unapproved package added; dependency edits via the package
  manager only.
- [ ] Docs touched only where behavior they describe changed
  (`README.md`, `src/*/README.md` as applicable).

### Verification

- [ ] `npm run lint` passes and touched pages preview clean in the
  Local Editor; report each result.

## Output format

Return:

1. `Steps`: the ordered refactor steps taken (each step gate-green).
2. `Contracts`: which preserved contracts were exercised and how.
3. `Gates`: the lint result plus Local Editor preview notes.

## Must not

- Do not invent commands, paths, env names, numbers, or schedules; mark
  anything uncertain as `TODO(owner)`.
- Do not bundle behavior changes into a refactor; split them into a
  separate change.
