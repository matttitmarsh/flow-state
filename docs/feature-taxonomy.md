# flow-state — Feature Taxonomy

This is the **complete map** of everything flow-state intends to be, derived from `Requirements-User-Stories.md` and `vision.md`. Nothing here is forgotten when MVP ships — items deferred to later horizons remain on this map until they are built.

## Release horizons

| Horizon | Meaning |
|---|---|
| **MVP** | First release. Defined in detail in `mvp-scope.md`. Goal: beat pen and paper for daily capture. |
| **v1** | The "credible journaling app" release. Things that make MVP feel like a real product, not a prototype. |
| **v2** | The "this is *my* journal" release. Personalisation, multi-domain tabs, polish. |
| **Future** | Beyond v2. Aspirational, may evolve before they're built. |

## Initiatives → Epics

### 1. Capture Foundation
The core "is this an app at all" — making it possible to write something, today, fast.

| Epic | Capabilities | Horizon |
|---|---|---|
| 1.1 Auto-created daily page | Today's page exists when the app opens; date header pre-populated; no "new note" tap required | **MVP** |
| 1.2 Markdown editor (WYSIWYG-over-source) | Inline formatting (bold, italic, headings, lists); markdown source is the file format; copy-paste retains formatting | **MVP** |
| 1.3 Bullet journal primitives | First-class bullet types: task `[ ]`, note `•`, event `○`. Migrated tasks `>`, scheduled `<`, signifiers (priority `*`, idea `!`) | **MVP** (task + note); **v1** (event, migration, signifiers) |
| 1.4 Quick capture | Keyboard shortcut / FAB to start writing instantly from anywhere in the app | **MVP** |
| 1.5 Snippets | Reusable text fragments insertable by `/` or shortcut | **v2** |

### 2. Information Architecture
How content is organised, found, and connected.

| Epic | Capabilities | Horizon |
|---|---|---|
| 2.1 Pages and sub-pages | Notion/Loop-style hierarchy; drag to reparent; breadcrumbs | **MVP** (basic 2-level); **v1** (arbitrary depth, reparenting) |
| 2.2 Tabs (top-level workspaces) | Journal tab, Tasks tab as MVP; additional tabs added as their initiatives ship | **MVP** (Journal + Tasks); **v1** (Photos); **v2** (Period, Garden, Books) |
| 2.3 Tagging system | Inline `#tag` syntax; tag index; click-to-filter | **v1** |
| 2.4 Search | Keyword full-text; date filter; bullet-type filter (e.g. open tasks); tag filter | **MVP** (keyword + date); **v1** (bullet-type, tag) |
| 2.5 Backlinks | When entry A is referenced from entry B, A shows the link | **Future** |

### 3. Tasks
The bullet-to-todo sync that's a flagship behaviour.

| Epic | Capabilities | Horizon |
|---|---|---|
| 3.1 Bullet → Task sync | Any task bullet (`[ ]`) anywhere appears in the Tasks tab; check-state stays in sync both ways | **MVP** |
| 3.2 Tasks tab views | Open tasks, completed tasks, by date, by source page | **MVP** (open/completed); **v1** (sort/group) |
| 3.3 Defer / reschedule | Mark a task to reappear on a future date | **v1** |
| 3.4 Recurring tasks | Repeat rules (daily, weekly, monthly) | **v2** |

### 4. Photos
Inline media + gallery view that backlinks.

| Epic | Capabilities | Horizon |
|---|---|---|
| 4.1 Inline photo insertion | Paste / drag / pick a photo into an entry | **v1** |
| 4.2 Photo gallery tab | All photos thumbnailed; tap → jumps to source entry | **v1** |
| 4.3 Photo metadata | Captions, alt text, date overrides | **v2** |

### 5. Period & Cycle Tracking
A self-contained domain initiative that depends on Capture + Sync being solid first.

| Epic | Capabilities | Horizon |
|---|---|---|
| 5.1 Cycle calendar view | Month view showing predicted phases (menstrual, follicular, ovulatory, luteal) and predicted period start | **v2** |
| 5.2 Daily cycle log | Structured entry: mood, physical symptoms, weight, discharge type, sexual activity (with protection flag) | **v2** |
| 5.3 Prediction engine | Initial estimate from a few cycles; learns from logged data | **v2** |
| 5.4 Re-calibration | When prediction diverges from reality (period starts early/late), recompute future predictions automatically | **v2** |
| 5.5 Cycle-linked notes | Notes from journal entries can be tagged into the cycle log via `#cycle` or similar | **v2** |
| 5.6 Cycle insights | Pattern surfacing (e.g. "low mood often appears day 23"); strictly opt-in | **Future** |

### 6. Sync & Persistence
The plumbing that makes everything else credible.

| Epic | Capabilities | Horizon |
|---|---|---|
| 6.1 Local-first storage | All reads and writes work offline; UI never blocks on network | **MVP** |
| 6.2 Cloud sync | Changes propagate to all devices on the same account; conflict resolution (last-writer-wins for MVP, CRDT for v1+) | **MVP** (basic); **v1** (robust conflict handling) |
| 6.3 Account & auth | Email/password; OAuth (Google, Apple) added as platforms demand | **MVP** (email/password); **v1** (OAuth) |
| 6.4 Backups & export | One-click export of all journal data as Markdown + asset bundle | **v1** |
| 6.5 Encrypted-at-rest | Server-side encryption of journal content; keys per-user | **v1** |
| 6.6 End-to-end encryption | Server cannot read journal content; key held only on user's devices | **Future** |

### 7. Cross-platform Distribution
Where the app actually runs.

| Epic | Capabilities | Horizon |
|---|---|---|
| 7.1 Web (PWA) | Installable PWA; works in modern browsers; offline cache | **MVP** |
| 7.2 Desktop (Win + Mac) | Native shell (Tauri or similar) with OS integration (system tray, global shortcut) | **v1** |
| 7.3 Mobile (iOS) | Native shell (Capacitor or similar); share-sheet target; widget | **v1** |
| 7.4 Mobile (Android) | Native shell; share-sheet target; widget | **v1** |
| 7.5 Linux desktop | Same shell as Win/Mac if technology permits | **Future** |

### 8. Personalisation
Make it feel like *the user's* journal.

| Epic | Capabilities | Horizon |
|---|---|---|
| 8.1 Theme (color scheme) | Light, dark, and a small library of curated themes | **v1** (light/dark); **v2** (themes) |
| 8.2 Typography | Choice of font families and sizes for content vs. UI | **v2** |
| 8.3 Background / texture | Optional textured background per page or globally | **v2** |
| 8.4 Layout density | Comfortable / compact toggle | **v2** |
| 8.5 Per-tab styling | Different look-and-feel per tab (e.g. garden tab feels organic) | **Future** |

### 9. Domain Tabs (the "fun" tabs)
Composable verticals built on the same primitives.

| Epic | Capabilities | Horizon |
|---|---|---|
| 9.1 Garden journal | Plant entries, planting/harvest dates, photo support, seasonal templates | **v2** |
| 9.2 Books I'm reading | Currently reading, finished, want to read; quotes captured from journal entries | **v2** |
| 9.3 Custom user-defined tabs | User creates their own domain tab from a template | **Future** |

### 10. Integrations
Cross the boundary into other apps in the user's life.

| Epic | Capabilities | Horizon |
|---|---|---|
| 10.1 Bullet → Calendar | Bullet flagged as event/appointment can be pushed to a calendar app | **v2** |
| 10.2 Google Calendar | Push events; optionally import to view in journal | **v2** |
| 10.3 Apple Calendar | Push events on iOS/Mac via native APIs | **v2** |
| 10.4 Outlook Calendar | Push events; import optional | **v2** |
| 10.5 Share-sheet capture | OS share-sheet sends content into today's page | **v1** |

### 11. Quality & Non-functional Requirements
Cross-cutting work that doesn't slot into a feature initiative.

| Epic | Capabilities | Horizon |
|---|---|---|
| 11.1 Friction metrics | Track and budget cold-start time, time-to-first-character, capture-to-saved latency | **MVP** (instrument); **v1** (budgets enforced) |
| 11.2 Accessibility | Keyboard navigation; screen-reader semantics; sufficient contrast | **v1** |
| 11.3 Internationalisation | At minimum English first; structure code so future locales are not a rewrite | **MVP** (structure); **Future** (locales) |
| 11.4 Telemetry & error reporting | Privacy-respecting crash reporting; opt-in usage analytics | **v1** |
| 11.5 Privacy & data export | Account deletion; full data export; clear data handling policy | **v1** |

## How this doc is maintained
- When an epic begins, link it to its Linear initiative/project ID and PRD doc path.
- When a horizon shifts (e.g. an epic gets pulled forward into MVP+1, or pushed out), update the table and add a note.
- When a brand-new capability is requested, decide its horizon *here first*, then create Linear work for it.
- This doc is the answer to "what's the eventual ambition of flow-state?" — keep it honest.
