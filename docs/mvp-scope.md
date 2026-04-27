# flow-state — MVP Scope

## What "MVP" means for flow-state
A version of the app that **Matt would use every day instead of a paper notebook**, on at least one device, and not feel like he's compromising. Not feature-complete. Not pretty. *Lower-friction-than-paper, every day, for 30 consecutive days* — that's the bar.

If MVP doesn't pass that bar in real-world use, MVP isn't done — even if every ticket is closed.

## In scope

| # | Capability | Why it's in MVP |
|---|---|---|
| 1 | Auto-created daily page | Pen-and-paper opens to today. We must too. (Vision: "today's page is already open".) |
| 2 | Markdown editor with WYSIWYG-over-source | Writing must feel as natural as a pen on paper. Markdown source guarantees portability. |
| 3 | Bullet primitives: task `[ ]` and note `•` | The bare minimum to express "thing to do" vs. "thing I observed". |
| 4 | Bullet → Tasks tab sync | The flagship "the app does work for you" behaviour. A task written in any entry shows up in the Tasks tab; check-state syncs both ways. |
| 5 | Pages with one level of sub-pages | Lets Matt structure an "Everyday" parent with a couple of child pages. Full arbitrary depth deferred. |
| 6 | Search by keyword and date | Pen-and-paper cannot do this. This is the first concrete *win* over paper. |
| 7 | Local-first persistence | Capture must never block on a network round-trip. |
| 8 | Cloud sync (basic, last-writer-wins) | Without sync, a journal that lives only on one device offers little over paper. Robust conflict handling deferred. |
| 9 | Email/password auth | Required to enable sync. Cheapest auth that works. |
| 10 | One platform: web (PWA) | Reachable from every device Matt owns immediately. Native shells deferred to v1. |
| 11 | Friction instrumentation | Cold-start time, time-to-first-character, save latency captured. We need data, not vibes, on the friction question. |

## Explicitly out of scope (and why)

Each item here is **deferred, not abandoned** — every one has a row in `feature-taxonomy.md` with a target horizon.

| Cut | Why it's out | When it returns |
|---|---|---|
| Period & cycle tracking (entire initiative) | A whole product within a product. Needs Capture and Sync to be solid first; otherwise we'll be debugging both at once. | v2 |
| Photo insertion + gallery | Storage handling, image pipelines, and gallery UX are non-trivial and not on the friction critical path. | v1 |
| Calendar integrations | Multi-vendor OAuth complexity. Bullet → calendar push depends on bullet primitives being mature. | v2 |
| Personalisation (themes, fonts, backgrounds) | Pure polish. Doesn't move the pen-and-paper needle. | v1 (light/dark) → v2 (full) |
| Garden journal, Books tab | Domain tabs only make sense after the underlying primitives prove themselves. | v2 |
| Snippets, advanced tagging, dropdown templates per journal type | "Power user" features. MVP must feel inviting to a clean-slate user, not configurable. | v1–v2 |
| Native desktop & mobile apps | A PWA is installable on every target platform on day one. Native shells are an upgrade, not a prerequisite. | v1 |
| OAuth (Google/Apple sign-in) | Email/password works. OAuth adds vendor complexity for no MVP value. | v1 |
| Backups / export, encrypted-at-rest | Needed for trust at scale, but Matt-as-only-user can tolerate the gap during MVP. Document the gap. | v1 |
| Recurring tasks, defer/snooze | Power-user task management. Pen-and-paper doesn't have it either; we don't need it to win. | v1–v2 |
| Bullet types beyond task/note (event, migration, signifiers) | Useful, but not friction-critical. MVP proves the bullet → tab plumbing with two types. | v1 |
| Backlinks, reference graph | We are explicitly not Roam/Obsidian. Off-roadmap until proven valuable. | Future |
| AI features | Off-roadmap entirely. See vision non-goals. | — |

## Acceptance criteria — MVP is "done" when…

These are the **product-level** criteria. Engineering DoD is separate (see `dor-dod.md`).

### Functional
- [ ] Opening the app on any device lands the user on **today's page**, ready to type, in under **2 seconds** cold-start on a mid-range device.
- [ ] Time-to-first-character (app icon tap → cursor in editor) is under **3 seconds** on a mid-range device.
- [ ] Typing `[ ] buy milk` anywhere creates a task that immediately appears in the Tasks tab.
- [ ] Checking that task in *either* location updates the other within **1 second** when online.
- [ ] All writes succeed with no network. Sync resumes silently when the network returns.
- [ ] Search returns matches for keyword and date filters in under **500 ms** on a journal with 365 daily pages.
- [ ] Creating a sub-page under "Everyday" works, is reachable via breadcrumb, and persists across reloads.
- [ ] Markdown source is exportable per-page (copy raw markdown to clipboard is sufficient for MVP).

### Quality
- [ ] No data loss in a 100-cycle online → offline → online sync test.
- [ ] App is usable (not necessarily pretty) on screens from 360 px to 1920 px wide.
- [ ] Friction metrics are captured and viewable somewhere (even a plain dashboard).

### Real-world
- [ ] Matt has used flow-state for **30 consecutive days** as his primary daily journal.
- [ ] During those 30 days, Matt has *not* opened a paper notebook for daily capture.
- [ ] At end of those 30 days, Matt would self-report he prefers it to paper.

The first two acceptance criteria in *Real-world* are the only ones that actually decide whether MVP succeeded. Everything else is a leading indicator.

## Open questions to resolve before MVP build starts
1. **Tech stack** — pending ADR-0001 (web-first PWA + later native shells *vs* Expo / React Native Web).
2. **Sync backend** — Supabase is the leading candidate; needs an explicit ADR.
3. **Editor library** — TipTap, Lexical, ProseMirror, or roll-our-own? Decision affects bullet primitives directly.
4. **Hosting / deployment** — where the PWA lives; CI/CD pipeline.
5. **Linear workspace structure** — initiatives, labels, workflow states. Drafted separately when we set up the workspace.
