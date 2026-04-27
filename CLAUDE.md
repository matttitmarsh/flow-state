# flow-state

A frictionless journaling app with daily pages, bullet primitives, and offline-first sync. Single user (Matt). PWA first; native shells deferred.

## Tech Stack

| Layer | Technology |
|-------|------------|
| UI | React 19, TypeScript (strict), Vite |
| Routing | TanStack Router (file-based, `src/routes/`) |
| Editor | TipTap v2 (`@tiptap/react`), `tiptap-markdown` |
| Styling | Tailwind CSS v4, design tokens via CSS custom properties |
| Local storage | Dexie v4 (IndexedDB) |
| Backend | Supabase — PostgreSQL 16, Auth, Realtime, Edge Functions (Deno/TypeScript), Storage |
| Testing | Vitest, @testing-library/react |
| Lint/Format | ESLint, Prettier |
| CI/CD | GitHub Actions → Vercel (preview + production) |

## Project Structure

```
docs/                   ADRs, vision, MVP scope, glossary
supabase/
  migrations/           SQL migration files (timestamped)
  functions/            Edge Functions (each dir has index.ts)
src/
  routes/               TanStack Router file-based routes
  components/
    editor/
      nodes/            TipTap NodeView components
  extensions/           Custom TipTap extensions
  hooks/                Data access hooks
  lib/                  Supabase client, Dexie schema, shared types
.claude/
  agents/               Sub-agent definitions
  skills/               Skill libraries
  rules/                Path-scoped convention files
```

## Common Commands

```shell
npm install                            # Install dependencies
npx supabase start                     # Start local Supabase stack
npm run dev                            # Start Vite dev server
npm test                               # Run all Vitest tests
npx vitest                             # Watch mode
npx tsc --noEmit                       # Type-check
npx eslint .                           # Lint
npx supabase migration new <name>      # New SQL migration
npx supabase db reset                  # Apply migrations locally
npx supabase gen types typescript --local > src/lib/database.types.ts
npx supabase functions deploy <name>   # Deploy Edge Function
```

## Agent Orchestration

`@feature-lead` is the default entry point for cross-cutting or ambiguous work. It delegates to:

| Agent | Owns |
|-------|------|
| `@backend-dev` | Supabase SQL, RLS, Edge Functions, Dexie schema |
| `@frontend-dev` | React, TipTap, Tailwind CSS, TanStack Router |
| `@infra-ops` | Vite, GitHub Actions, Vercel, Supabase CLI, npm |
| `@code-reviewer` | Quality gate — runs builds, tests, lint; delegates fixes |
| `@git-historian` | Commits, rebases, branch hygiene |
| `@pr-pilot` | PR creation, CI monitoring, review feedback |

Invoke specialists directly only when the scope is fully defined and orchestration is unnecessary (e.g., `@pr-pilot` to address review comments on an existing PR).

## Coding Principles

These apply to every code change, in every agent, every session.

1. **Think before coding** — State assumptions explicitly. If multiple interpretations exist, surface them. If something is unclear, stop and ask. Do not hide confusion behind a plausible-looking implementation.
2. **Simplicity first** — Write the minimum code that solves the problem. No speculative features, no abstractions for single-use code, no "flexibility" that wasn't requested. If 50 lines will do, don't write 200.
3. **Surgical changes** — Touch only what the task requires. Do not improve adjacent code, fix unrelated formatting, or refactor things that aren't broken. Every changed line should trace directly to the request.
4. **Goal-driven execution** — Before starting, state what done looks like in verifiable terms. For multi-step tasks, write a brief plan with a check for each step. Loop until verified.

See `.claude/skills/karpathy-guidelines/SKILL.md` for the full reference.

## Conventions

### General
- No emojis anywhere — code, comments, docs, commit messages
- No `any` types — TypeScript strict mode throughout
- No commented-out code or `console.log`/`debugger` statements
- No hardcoded secrets — use environment variables

### TDD (mandatory)
Write a failing test → confirm it fails → implement → confirm it passes. Test and production code go in the same commit.

### TipTap (CRITICAL — ADR-0001)
- Custom bullet nodes use name `bulletItem`, NOT `listItem`
- Configure: `BulletList.configure({ itemTypeName: 'bulletItem' })`
- Custom nodes must define `parseHTML` and `renderHTML`
- Markdown serialiser/parser rules registered with `tiptap-markdown`
- NodeView components use `ReactNodeViewRenderer`
- NodeViews live in `src/components/editor/nodes/`, extensions in `src/extensions/`

### Supabase / Data Layer
- RLS enabled on every table — no exceptions
- Policies named descriptively: `users_own_data_select`
- `auth.uid()` for user-scoped access
- `uuid` PKs with `gen_random_uuid()`, `timestamptz` with `now()` defaults
- Constraints and indexes named explicitly
- Edge Functions: validate auth via `supabase.auth.getUser()`, explicit error handling, no hardcoded secrets

### React / TypeScript
- Function components only
- Discriminated unions over boolean flags for variants
- Handle loading, error, and empty states explicitly
- Semantic HTML + WCAG 2.1 AA accessibility minimum
- Tailwind utilities only — no inline styles or CSS modules for new code

### Git / Commits
- Atomic commits — one logical change, test + production code together
- Imperative mood, capitalised subject, ≤72 chars, no trailing period
- No `Co-authored-by` trailers
- Rebase onto `main` — never merge `main` into a feature branch
- Squash WIP commits before PR; no `fixup!` commits on origin
