# flow-state — Documentation

Lean PM artifacts. Read in this order on day one:

| Doc | Purpose |
|---|---|
| [`vision.md`](./vision.md) | The ceiling we're building toward. The user, the problem, principles, success criteria. |
| [`feature-taxonomy.md`](./feature-taxonomy.md) | Complete map of every capability, organised into Initiatives → Epics, with release horizons (MVP / v1 / v2 / Future). The answer to "did we forget anything from the vision?". |
| [`mvp-scope.md`](./mvp-scope.md) | The strict first-release cut. What's in, what's deferred (and why), and the acceptance criteria — including the real-world *"30 days, no notebook"* test. |
| [`glossary.md`](./glossary.md) | Domain terms. Page, Sub-page, Tab, Bullet, Block, Entry, etc. Defined once. |
| [`dor-dod.md`](./dor-dod.md) | Definition of Ready and Definition of Done — the solo-developer discipline checklist. |

## Folders that will exist soon

| Folder | Will contain |
|---|---|
| `/docs/adr/` | Architecture Decision Records, numbered. ADR-0001 = tech stack. |
| `/docs/prd/` | Product Requirements Documents, one per Epic, created when the Epic is pulled into an active release. |

## Doc lifecycle
- **vision.md** — rarely changes; revisit if a non-negotiable principle is challenged.
- **feature-taxonomy.md** — updated whenever a capability is added, removed, or its horizon shifts.
- **mvp-scope.md** — frozen once MVP build starts. After MVP ships, archive and create `v1-scope.md`.
- **glossary.md** — append-only in practice; entries get refined, not deleted.
- **dor-dod.md** — revisit after MVP retrospective.
