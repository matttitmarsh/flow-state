---
description: Supabase and data layer conventions for migrations, RLS, Edge Functions, and Dexie
paths:
  - "supabase/**"
  - "src/lib/db.ts"
  - "src/lib/supabase.ts"
  - "src/hooks/**"
---

# Supabase & Data Layer Conventions

## Migrations

- Create with `npx supabase migration new <descriptive_name>`
- Files live in `supabase/migrations/` as timestamped SQL
- Always enable RLS when creating a table: `ALTER TABLE ... ENABLE ROW LEVEL SECURITY`
- `uuid` PKs with `gen_random_uuid()` defaults
- `timestamptz` for all timestamps with `now()` defaults for `created_at`
- Name constraints and indexes explicitly: `idx_journal_pages_user_id`, `fk_bullets_page_id`
- No destructive operations (DROP TABLE, DROP COLUMN) without explicit intent

## RLS Policies

- Every table must have RLS enabled — no exceptions
- Name policies descriptively: `users_own_data_select`, `users_own_data_insert`
- Use `auth.uid()` to scope data to the authenticated user
- Separate policies for SELECT, INSERT, UPDATE, DELETE when access rules differ
- Test policies: verify cross-user access is denied

## Edge Functions

- Each function in its own directory: `supabase/functions/<name>/index.ts`
- Entry point: `Deno.serve()`
- Validate auth via `supabase.auth.getUser()` from the Authorization header
- Return proper HTTP status codes and JSON responses
- Handle errors explicitly — no unhandled promise rejections
- Use environment variables for secrets — never hardcode
- Set CORS headers when needed

## Dexie Schema (`src/lib/db.ts`)

- Increment version number for every schema change
- Define TypeScript interfaces for all table shapes
- Handle migration logic in Dexie `upgrade()` callbacks
- Use single-column indexes; compound indexes only when necessary

## TypeScript (data layer)

- Strict mode — no `any` types
- Explicit return types on exported functions
- `interface` for data shapes, `type` for unions/intersections
