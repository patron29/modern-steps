# ADR generator prompt — modern-steps

Draft a new Architecture Decision Record from a proposal. Fill the
variables, then run the steps in order.

Note: this repo has no `docs/adr/` directory and no ADR process today.
The storage location for the finished ADR is `TODO(owner)` until the
owner adopts one — draft the content, then ask where to file it.

## Variables

- `PROPOSAL`: the decision to record, in one paragraph.
- `STATUS`: `Proposed` (flip to `Accepted` when agreed).
- `DATE`: today's date, YYYY-MM-DD.
- `NUMBER`: next free ADR number (see step 2), or `TODO(owner)` if the
  owner has not adopted ADR numbering yet.

## Steps

1. Read `README.md`, `package.json`, `.eslintrc.json`, `wix.config.json`,
   `src/backend/permissions.json`, `src/pages/README.md`,
   `src/backend/README.md`, `src/public/README.md`, `SKILLS.md`, and
   `.muse/skills/modern-steps/SKILL.md` before drafting. Every command,
   path, page name, and permission in the ADR must come from those
   files or from source you open — never invent; mark anything
   uncertain as TODO(owner).
2. If the owner has adopted `docs/adr/`: pick the next free ADR number
   (highest `NNNN` in the index plus one, zero-padded to 4 digits).
   Otherwise NUMBER stays `TODO(owner)`.
3. Draft the ADR with exactly these sections:
   `Status / Date / Context / Decision / Consequences / Alternatives
   considered`. Status starts as `STATUS`.
4. In Context, describe the forces using real evidence: cite the pages,
   backend modules, permissions, and npm scripts involved.
5. In Decision, state the concrete mechanism: which page files, backend
   modules, permissions entries, or configs change. For superseding
   ADRs, name the superseded ADR number explicitly.
6. In Consequences, include operational follow-through: `npm run lint`,
   Local Editor preview, permission updates, and doc updates the
   decision requires.
7. In Alternatives, record at least one rejected option with the reason
   it lost. Respect the repo's standing rules (never hand-create or
   rename page files; never hand-edit `wix.lock`).
8. Report the drafted ADR content and the storage question for the
   owner; file it only once the owner confirms where ADRs live.
