---
description: React, TypeScript, and Tailwind CSS conventions for the flow-state web client
paths:
  - "src/**/*.tsx"
  - "src/**/*.ts"
  - "src/routes/**"
  - "src/components/**"
  - "src/hooks/**"
---

# Frontend Conventions

## React

- Function components only
- Discriminated unions over boolean flags for component variants
- Memoize expensive computations with `useMemo`; memoize callbacks with `useCallback` only when passed to memoized children
- Use `React.lazy` + `Suspense` for code-split routes
- Handle loading, error, and empty states explicitly — never leave a component in an undefined visual state
- Use `ErrorBoundary` (`react-error-boundary`) for fault isolation
- No inline components defined inside render functions

## TypeScript

- Strict mode — no `any` types
- Props interfaces explicitly typed and exported alongside components
- Discriminated unions over boolean flags for variants
- No unused variables, parameters, or imports
- Handle `null`/`undefined` explicitly with narrowing, `??`, or `?.`

## Tailwind CSS

- Utility classes for all new styling — no inline styles or CSS modules
- Design tokens via CSS custom properties for colours, spacing, typography — no hardcoded values
- Responsive classes required for layout components (test 320px, 768px, 1280px breakpoints)
- Logical properties (`ms-`, `me-`, `ps-`, `pe-`) over physical where supported
- Minimum colour contrast: 4.5:1 normal text, 3:1 large text
- `prefers-reduced-motion` respected for all animations

## Accessibility (WCAG 2.1 AA)

- Semantic HTML: `button`, `nav`, `main`, `section`, `dialog`
- `aria-label`/`aria-labelledby` for non-text interactive elements
- All interactive elements keyboard-accessible
- Focus management for modals, drawers, and dynamic content

## Testing

- Test files alongside source: `*.test.tsx` or `__tests__/`
- Meaningful assertions — not just "it renders"
- Assert specific text content, DOM structure, CSS classes, handler invocations, ARIA attributes
- Cover: happy path, edge cases (empty/null props), error states, loading states, user interactions, accessibility
- Every bug fix requires a regression test
