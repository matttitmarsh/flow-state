# ADR-0001: Tech Stack

**Date:** 2026-04-27
**Status:** Accepted
**Deciders:** Matt Titmarsh

---

## Context

flow-state must run on Windows, Mac, iOS, Android, and web from a single codebase maintained by one developer. The MVP is a web-first release; native shells (desktop and mobile) follow in v1.

The hardest technical bet in the app is the **editor** — WYSIWYG-over-markdown with custom bullet primitives (task, note, and later event/signifier). The editor library chosen at the start shapes the entire architecture; switching later is a large rewrite.

Other constraints:
- Matt has React experience; no Svelte experience.
- Flutter is ruled out (Matt dislikes it).
- Cold-start time and time-to-first-character are tracked as quality metrics.
- Offline-first write path.

---

## Options considered

### Option A — Web-first PWA (React + Vite) + Tauri (desktop v1) + Capacitor (mobile v1) ✅ chosen
A single React + TypeScript codebase that runs as a PWA for MVP. Tauri (lightweight native shell using the OS's WebView) wraps it for desktop in v1. Capacitor (Ionic's cross-platform native shell) wraps it for iOS/Android in v1.

**Editor candidates on the web:** TipTap v2, Lexical (Meta), ProseMirror (lower-level).

### Option B — Expo (React Native) + React Native Web
One codebase targeting native mobile via React Native, shared with web via React Native Web.

### Option C — Flutter
Ruled out immediately. Matt dislikes it.

### Option D — SvelteKit + Tauri + Capacitor
Same shell strategy as Option A but with Svelte instead of React. Ruled out — Matt has no Svelte experience, which adds ramp time to a solo project.

---

## Decision

**Option A: Vite + React + TypeScript PWA, with Tauri (v1) and Capacitor (v1) as native shells.**

Within Option A:

| Concern | Decision | Rationale |
|---|---|---|
| Build tool | **Vite** | Fast dev server, first-class TypeScript, no SSR complexity (journal app has no SEO need) |
| Framework | **React 19 + TypeScript** | Matt's existing experience; largest editor library ecosystem |
| Routing | **TanStack Router** | Better TypeScript types than React Router, no framework lock-in |
| Editor | **TipTap v2** | See rationale below |
| Styling | **Tailwind CSS v4** | Utility-first, good with theming tokens, minimal runtime |
| Desktop shell (v1) | **Tauri 2** | Rust backend, uses OS WebView (not bundled Chromium like Electron), very small install footprint, good Windows + Mac support |
| Mobile shell (v1) | **Capacitor 6** | Web-native bridge, works with any web framework, same HTML/CSS renders on mobile |

---

## Rationale

### Why web-first for MVP
A PWA is installable on every target platform today — Android (Chrome), iOS (Safari with Web App Manifest), Windows (Edge/Chrome), Mac (Chrome/Safari). This gives Matt cross-device coverage immediately without the complexity of native release pipelines. Native shells are an upgrade to PWA, not a prerequisite.

### Why TipTap over alternatives

The editor is the product. This choice matters most.

| | TipTap v2 | Lexical | ProseMirror |
|---|---|---|---|
| Abstraction level | High (React-native API, ProseMirror underneath) | Medium (Meta's abstraction, its own node model) | Low (raw API, build everything yourself) |
| Custom node API | ✅ First-class, documented | ✅ Yes | ✅ Yes (more work) |
| Markdown source | ✅ Via `tiptap-markdown` extension | ⚠️ Possible but less idiomatic | ✅ Via `prosemirror-markdown` |
| React bindings | ✅ Official `@tiptap/react` | ✅ Official | ⚠️ Community |
| Bullet types (custom) | ✅ Extend `ListItem` node with a `kind` attribute | ✅ Custom nodes | ✅ Yes |
| Maturity | ✅ v2 stable, large community | ✅ Meta production-grade | ✅ 10+ years old |
| Solo dev overhead | Low | Medium | High |

**TipTap wins** because it gives us the highest-level API over ProseMirror, has first-class React bindings, and its custom node extension API maps directly to our Bullet primitive (we add a `kind` attribute — `task`, `note`, etc. — to a custom `Bullet` node that extends `ListItem`). We get ProseMirror's full power without building on raw primitives.

The key spike to validate before writing a line of feature code (see `mvp-scope.md` open questions): **can TipTap's custom node + `tiptap-markdown` serialise our Bullet kinds cleanly to Markdown?** This is the spike that must happen before we scaffold the app.

### Why Tauri over Electron (desktop v1)
Tauri uses the OS's WebView (WebView2 on Windows, WKWebView on Mac) rather than bundling a full Chromium. Result: install sizes of 3–10 MB vs Electron's 100–200 MB, and significantly less RAM. The tradeoff is minor WebView2 API surface differences across OS versions — acceptable risk for a personal productivity app with a known user.

### Why Capacitor over Expo (mobile v1)
Expo is an opinionated layer on top of React Native. Our web codebase is plain React; Capacitor wraps it in a native shell with JavaScript bridge access to device APIs (camera for photo capture in v1, local notifications, etc.). Capacitor's philosophy is "web code first, native when needed" — a much closer fit than Expo, which expects React Native patterns. Matt found Expo "okay I guess"; Capacitor should be cleaner given our web-first choice.

---

## Consequences

**Positive:**
- Matt can build the MVP entirely as a React web app with no native tooling setup.
- TipTap's extension model directly implements our Bullet node architecture.
- Tauri and Capacitor are additive in v1 — they wrap the same React app with no code changes to the app itself (beyond accessing native APIs where needed).
- React ecosystem access for state management, testing, DX tooling.

**Negative / risks:**
- PWA on iOS has limitations: limited push notification support (Safari 16.4+ supports Web Push on iOS but inconsistently), storage limits (though sufficient for text journaling). Capacitor shell in v1 resolves this.
- TipTap is not free at scale — the core is open source (MIT) but some advanced extensions (collaborative editing, AI) are paid. We will use only the open-source extensions; collaborative editing is off-roadmap.
- Tauri requires a Rust toolchain to build the desktop app — new tool to install. Matt doesn't need this until v1.

---

## Deferred decisions (blocked on this ADR)
- State management approach (Zustand vs Redux Toolkit vs TanStack Query alone) — deferred to spike.
- Service worker / offline cache strategy — deferred to MVP build.
- Test framework (Vitest + Testing Library is the obvious choice; confirm in first coding session).

---

## Addendum: `bulletItem` node naming (2026-04-27)

**Context:** During the TipTap spike (APP-18), we discovered a naming collision when using `listItem` as our custom Bullet node's type name.

### Problem

TipTap's `BulletList` and `OrderedList` extensions both expect child nodes of type `listItem` by default. If we register our custom Bullet node as `listItem`, its NodeView fires for **every** list item in the document — including ordered list items. The result: ordered list numbers are replaced with `•` symbols.

The spike worked around this by detecting the parent node type inside the NodeView:

```ts
// ❌ Code smell — spike workaround, do not ship
if (resolved.parent.type.name === 'orderedList') {
  return // render plain <li> without bullet chrome
}
```

This works, but it couples the Bullet node to knowledge of its parent, which is fragile and will compound as we add more bullet kinds.

### Decision

Name the custom node **`bulletItem`** and explicitly wire it to `BulletList`:

```ts
// ✅ Clean separation — ship this
BulletList.configure({ itemTypeName: 'bulletItem' })
```

StarterKit's default `listItem` remains untouched and continues to serve `OrderedList` without interference.

### Why this matters

| Approach | Ordered lists work? | NodeView needs parent detection? | Two node types cleanly separated? |
|---|---|---|---|
| Node named `listItem` | ⚠️ Only with workaround | Yes — code smell | No — shared type |
| Node named `bulletItem` + `itemTypeName` config | ✅ Natively | No | Yes |

### Consequences

- `bulletItem` is a custom node type that **only** appears inside `bulletList` nodes.
- `listItem` is the stock TipTap/ProseMirror node that **only** appears inside `orderedList` nodes.
- Future bullet kinds (event, signifier) extend `bulletItem`, not `listItem`.
- Any schema queries for tasks (e.g., Tasks tab sync in Epic 3.1) target `bulletItem` nodes exclusively.

> **Source:** Spike findings comment on APP-18 (2026-04-27). Validated in `tiptap-spike/` scratch project during APP-20 through APP-23.

---

## References
- `feature-taxonomy.md` — Epic 7 (cross-platform distribution)
- `mvp-scope.md` — open questions 1 (tech stack) and 3 (editor library)
- ADR-0002 — sync backend (complements this decision)
- APP-18 spike findings — TipTap bullet node serialisation (Linear comment, 2026-04-27)
