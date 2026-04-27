# flow-state — Glossary

Domain language for the project. Defined here once so PRDs, Linear tickets, and code stay consistent.

## Content primitives

**Entry**
A single piece of journaling content — typically created by writing on a Page. An entry is a stream of Blocks. The most common entry is "today's entry" on the daily Journal page.

**Page**
A named, persistent container of one or more Entries. Pages are user-visible nodes in the page tree (e.g. "Everyday", "Banking", "2026-04-27"). Pages can have sub-pages.

**Sub-page**
A Page whose parent is another Page. There is no semantic difference between a Page and a Sub-page — only a structural one.

**Block**
The smallest renderable unit inside an Entry. A paragraph is a block. A bullet is a block. A heading is a block. An embedded photo is a block. Blocks have types (paragraph, bullet, heading, image, code, …) and persist as Markdown source.

**Bullet**
A specific Block type carrying bullet-journal semantics. Every Bullet has a *kind* (task, note, event, …) and may have *signifiers* (priority, idea, etc.). Distinguished from a generic Markdown list item — a Bullet is structured, queryable, and may sync to other tabs.

**Bullet kinds (MVP)**
- **Task** — `[ ]` open, `[x]` done. Synced to the Tasks tab.
- **Note** — `•` plain observation.

**Bullet kinds (post-MVP)**
- **Event** — `○` something that happened or will happen at a specific time.
- **Migrated** — `>` task moved to a future page.
- **Scheduled** — `<` task moved to a specific calendar date.
- **Signifier** — `*` priority, `!` idea (modifies a Bullet rather than being one).

**Snippet** *(post-MVP)*
A reusable text fragment the user can insert by command. E.g. a daily-standup template.

**Tag** *(post-MVP)*
An inline `#word` token that classifies content. Tags are queryable; clicking a tag filters by it.

## Containers and navigation

**Tab**
A top-level workspace in the app's primary navigation. MVP ships with **Journal** and **Tasks**. Later tabs include **Photos**, **Period**, **Garden**, **Books**.

**Journal tab**
The default tab. Always opens to today's daily Page, with the page tree visible alongside.

**Tasks tab**
A view aggregating every open and recently-completed Task Bullet across all Pages.

**Daily page**
The Page representing a specific calendar date (e.g. "2026-04-27"). Auto-created the first time the user opens the app on that date.

## Sync and storage

**Local-first**
The user's writes commit to local storage first; sync to the cloud is asynchronous. Reads never require the network.

**Sync**
The process of replicating changes between the user's devices via the cloud backend. MVP uses last-writer-wins; later versions move to a conflict-resolution scheme that preserves both edits.

**Conflict**
Two devices edit the same content while disconnected. Resolution policy defined per release horizon.

## Period & cycle (v2 vocabulary, defined now to avoid drift)

**Cycle**
One full menstrual cycle, from the first day of a period to the day before the next period begins.

**Phase**
A named segment within a Cycle: menstrual, follicular, ovulatory, luteal. Predicted, not measured.

**Cycle log entry**
A daily structured log of mood, physical symptoms, weight, discharge type, sexual activity. Distinct from a journal Entry but cross-referenceable.

**Prediction**
The model-generated estimate of when the next period will begin. Re-calibrates when reality diverges.

## Process / project terms

**Initiative**
A multi-epic theme of work, e.g. "Capture Foundation". Maps to a Linear Project.

**Epic**
A meaningful slice of an Initiative — multiple stories long. Maps to a Linear Issue with `type:epic`.

**Story**
A user-facing slice of value, INVEST-sized. The unit Matt would write acceptance criteria for. Maps to a Linear Issue with `type:story`.

**Task**
An engineering or design step under a Story. Maps to a Linear Sub-issue.

**Spike**
A time-boxed investigation to answer a specific question (e.g. "can TipTap render bullets the way we need?"). Output is a decision or an ADR, not shipped code. Labelled `type:spike`.

**ADR (Architecture Decision Record)**
A short doc capturing a non-trivial decision, the alternatives considered, and the reasoning. Lives in `/docs/adr/`. Numbered sequentially.

**PRD (Product Requirements Document)**
A short doc per Epic capturing problem, goals, non-goals, scope, open questions. Lives in `/docs/prd/`.

**Horizon**
The release window an item is targeted for: MVP, v1, v2, Future. See `feature-taxonomy.md`.
