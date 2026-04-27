---
description: Testing conventions — TDD workflow, Vitest, and Supabase migration tests
paths:
  - "src/**/*.test.tsx"
  - "src/**/*.test.ts"
  - "src/**/__tests__/**"
  - "supabase/tests/**"
---

# Testing Conventions

## TDD Workflow (mandatory)

1. Write a failing test that describes the expected behavior
2. Run it (`npm test`) — confirm it fails for the right reason
3. Write the minimum code to make it pass
4. Confirm it passes
5. Refactor while keeping tests green

Test and production code belong in the **same commit**.

## Test Runners

| Scope | Location | Command |
|-------|----------|---------|
| Unit / component | `src/**/*.test.tsx`, `src/**/*.test.ts` | `npm test` |
| Watch mode | — | `npx vitest` |
| Single file | — | `npx vitest src/components/Foo.test.tsx` |
| Supabase migrations | `supabase/tests/` | `npx supabase test db` |

## Coverage Requirements

Every deliverable must include:

- **Happy path**: primary use case works
- **Edge cases**: empty/null inputs, boundary values, missing optional fields
- **Error paths**: unauthorized access, missing resources, validation failures
- **RLS tests**: cross-user access is denied (user A cannot read user B's data)
- **Regression tests**: every bug fix reproduces the original failure in a test

## Assertions

- Make meaningful assertions — not just "it doesn't throw" or "it renders"
- Assert specific values, row counts, DOM content, side effects, and ARIA attributes
- Aim for complete behavioral coverage: every stated requirement has a test

## Anti-patterns to Avoid

- No over-mocking — avoid mocking the database; integration tests should use real data
- No testing implementation details — test behavior, not internals
- No tests that pass vacuously — every assertion must be able to fail
- No test-only production code changes (conditional `process.env.NODE_ENV === 'test'` bypasses)
