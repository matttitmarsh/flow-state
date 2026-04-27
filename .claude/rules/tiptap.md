---
description: TipTap editor conventions (ADR-0001) for extensions and NodeView components
paths:
  - "src/extensions/**"
  - "src/components/editor/**"
---

# TipTap Conventions (ADR-0001)

## Critical Naming Rule

Custom bullet nodes use name `bulletItem` — **NOT** `listItem`.

Always configure BulletList with:
```ts
BulletList.configure({ itemTypeName: 'bulletItem' })
```

This avoids collisions with ordered list items. Any `listItem` usage for bullet nodes is a violation of ADR-0001 and must be fixed.

## Custom Nodes

- Extend `Node.create({})` from `@tiptap/core`
- Must define both `parseHTML` and `renderHTML` for serialisation
- Register custom markdown serialiser/parser rules with `tiptap-markdown`
- Use `ReactNodeViewRenderer` for NodeView components that need React rendering

## File Layout

- NodeView components: `src/components/editor/nodes/`
- Custom extensions: `src/extensions/`
- NodeView components receive `NodeViewProps` (`node`, `updateAttributes`, `deleteNode`, etc.)

## Markdown

- `tiptap-markdown` is the serialisation layer
- Every custom node must have corresponding serialiser and parser rules registered
- Markdown source is the source of truth — ensure round-trip fidelity

## Testing TipTap Code

- Test `parseHTML`/`renderHTML` round-trips
- Test markdown serialisation/deserialisation
- Test NodeView interactions via `@testing-library/react`
