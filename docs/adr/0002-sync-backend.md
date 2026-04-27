# ADR-0002: Sync Backend

**Date:** 2026-04-27
**Status:** Accepted
**Deciders:** Matt Titmarsh

---

## Context

flow-state requires:
- **Offline-first writes** — no network round-trip on capture.
- **Multi-device sync** — the same journal available on any signed-in device.
- **File/blob storage** — for photo attachments in v1.
- **Auth** — email/password for MVP, OAuth in v1.
- **Conflict resolution** — personal app, single active user, so conflicts are rare; last-writer-wins is acceptable for MVP.
- **Solo dev, personal project** — running cost matters. Free tier must be viable for months of personal use.

Additionally: Supabase has an MCP server available in this development environment, which means Claude can interact with it directly (run queries, apply migrations, inspect schema) — a non-trivial tooling advantage for a solo developer.

---

## Options considered

### Option A — Supabase ✅ chosen
Postgres-backed BaaS. Includes: auth, realtime subscriptions, object storage, edge functions. Generous free tier (500 MB database, 1 GB storage, 50K MAU). Open source; can self-host later.

### Option B — Firebase (Firestore + Firebase Auth + Cloud Storage)
Google's NoSQL BaaS. Very mature, excellent SDKs, generous free tier. Strong offline support via Firestore's built-in offline persistence. Vendor lock-in concern; NoSQL is a worse fit than relational for the structured data (pages, entries, bullets, cycle logs) we have.

### Option C — PowerSync + Supabase backend
PowerSync is a local-first sync layer that sits in front of a Postgres backend (Supabase, Neon, etc.). Writes to local SQLite; syncs to Postgres automatically. Best-in-class conflict resolution via their sync protocol. More complex setup; paid service above the free tier.

### Option D — ElectricSQL
Local-first Postgres sync, CRDT-based. Very new (early 2024 stable). Higher innovation risk for a personal project.

### Option E — Custom Postgres + sync logic
Self-managed Postgres (Neon, Railway, etc.) with a hand-rolled sync API. Maximum control, maximum work. Wrong call for solo dev.

---

## Decision

**Supabase for backend + Dexie (IndexedDB) for local store + simple last-writer-wins sync.**

### Architecture

```
Device
┌─────────────────────────────┐
│  React App                  │
│  ┌──────────────────────┐   │
│  │ Dexie (IndexedDB)    │◄──┼── All reads/writes go here first
│  └──────────┬───────────┘   │
│             │ sync worker   │
└─────────────┼───────────────┘
              │ online only
              ▼
         Supabase (Postgres)
         ┌─────────────────────┐
         │ Auth                │
         │ Database (Postgres) │
         │ Realtime            │
         │ Storage (photos v1) │
         └─────────────────────┘
```

- **All reads and writes** hit Dexie (local IndexedDB) synchronously — zero network latency for capture.
- A background sync worker (a `useEffect` or Web Worker) propagates local changes to Supabase and pulls remote changes on reconnect.
- **Conflict resolution:** per-row `updated_at` timestamps. Remote wins if `remote.updated_at > local.updated_at`; otherwise local wins. This is last-writer-wins per row. Sufficient for a solo user who is rarely editing the same entry from two devices simultaneously.
- Supabase Realtime subscriptions trigger sync refreshes when another device pushes a change.

---

## Rationale

### Why Supabase over Firebase
The data model for flow-state is inherently relational:
- A `Page` has many `Entries`.
- An `Entry` has many `Blocks`.
- A `Block` of kind `task` has a mirrored record in a `tasks` view.
- A `CycleLog` references a `Page` (via journal entry tag).

Modelling this in Firestore's document/collection NoSQL would require denormalisation, manual indexing, and complexity that Postgres handles natively with joins, views, and foreign keys. Supabase gives us Postgres — the right data model — with BaaS ergonomics.

Additionally: the Supabase MCP server is available in this dev environment. That means schema exploration, SQL queries, migration generation, and RLS policy checks can all be done without leaving the editor. For a solo dev, this is a significant productivity multiplier.

### Why not PowerSync
PowerSync is a better long-term sync architecture (true CRDT, bidirectional, robust conflict handling). It's the right upgrade path if MVP sync causes real pain. For MVP, the complexity isn't justified: single user, low conflict probability, last-writer-wins is almost always correct. If we experience actual sync issues post-MVP, migrating to PowerSync over Supabase is a clean upgrade path (same Postgres backend).

### Why Dexie for local storage
Dexie is a thin, typed wrapper over IndexedDB. It gives us:
- Typed schema definitions (matches our Postgres schema shape).
- Indexed queries (fast local search by date, bullet kind, page ID).
- Promise-based API that integrates cleanly with React Query / Zustand.
- Well-maintained, 10+ years old, large community.

Alternative considered: SQLite via WASM (`wa-sqlite`, `PGlite`). More powerful query engine but heavier bundle, more setup complexity, and not needed for MVP's data volumes (a journal with years of entries is tens of MB at most, well within IndexedDB's practical limits).

### Free tier viability
Supabase free tier: 500 MB database, 1 GB file storage, 50,000 MAU, 2 GB bandwidth. A personal journaling app with one user and text-heavy content will stay comfortably within this for the foreseeable future. Photos (v1) are the only storage concern; 1 GB covers a lot of journal photos at compressed mobile resolution.

---

## Consequences

**Positive:**
- Local-first architecture satisfies the offline-write requirement from day one.
- Postgres schema can be designed relationally and migrated cleanly as the schema evolves.
- Auth, storage, and realtime in one platform — no separate services to wire together.
- MCP server enables Claude to assist directly with schema, migrations, and debugging.
- If traffic ever requires it, Supabase is self-hostable (no lock-in risk).

**Negative / risks:**
- IndexedDB has browser-specific storage limits (typically 60–80% of available disk, but iOS Safari enforces 1 GB hard limit without a native shell). The Capacitor shell in v1 resolves the iOS storage concern.
- Hand-rolled sync is a surface for bugs — particularly around initial device setup ("first sync" when a new device pulls down a full journal history). This must be a dedicated story in the MVP backlog.
- Last-writer-wins will occasionally produce wrong results (edit on phone, open laptop before sync completes, edit same entry). These are accepted as a known limitation of MVP. A `conflict_log` table can record these for inspection without losing data.

---

## Schema design (initial, subject to spike)

```sql
-- to be refined during TipTap spike
pages          (id, user_id, parent_id, title, updated_at)
entries        (id, page_id, content_md, updated_at)      -- markdown source
blocks         (id, entry_id, kind, content, position, checked, updated_at)
tasks          VIEW over blocks WHERE kind = 'task'
cycle_logs     (id, user_id, date, mood, physical, weight, discharge_type, activity, updated_at)
photos         (id, entry_id, storage_path, caption, taken_at)
```

The spike will determine whether `blocks` is a separate table or whether `entries.content_md` is the source of truth and `blocks` is a derived/parsed view. (TipTap renders from a JSON document; the markdown representation must be a faithful round-trip of that document.)

---

## Upgrade path
MVP → v1: add PowerSync or ElectricSQL if sync conflicts prove painful.
v1 → v2: add Supabase Edge Functions for calendar integration webhooks.
Future: Supabase self-host if privacy requirements demand it.

---

## References
- `feature-taxonomy.md` — Epic 6 (sync & persistence)
- `mvp-scope.md` — open question 2 (sync backend)
- ADR-0001 — tech stack (Vite + React; Dexie must work in a Vite build — confirmed: standard npm package)
