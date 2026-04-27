# flow-state — Vision

## One-liner
A frictionless, customisable journaling app that makes daily reflection, task capture, and life-tracking feel like *yours* — across every device you own.

## Who it's for (right now)
The first user is **Matt**. A product manager who:
- Wants the structured calm of bullet journaling without the upkeep of pen and paper.
- Has been let down by Obsidian/Logseq complexity (configuration overwhelm, plugin churn, blank-canvas paralysis).
- Carries a phone, sits at a Windows machine, owns a Mac, and occasionally wants to open the journal in a browser.
- Tracks more than just thoughts: tasks, period/cycle, garden, books, photos.

If we get this right *for Matt*, the audience expands naturally to anyone who finds existing tools either too heavy (Obsidian, Notion, Logseq) or too narrow (Apple Notes, paper notebooks, single-purpose period trackers).

## The problem
Existing journaling tools force a choice:
- **Paper notebooks**: zero friction to open, but no search, no sync, no structure, no media, no automation.
- **Heavyweight apps (Obsidian, Logseq, Notion)**: powerful, but configuration-first. The user has to design the system before they can use it.
- **Single-purpose trackers (period apps, todo apps, photo apps)**: each solves one slice; together they fragment the user's life across five icons.

There is no tool that delivers the **calm of bullet journaling**, the **page-and-subpage structure of Notion**, the **WYSIWYG-over-markdown** feel of Obsidian, **multi-domain tracking** (period, garden, books), and **device-spanning sync** — without overwhelming the user.

## The vision (target state)
A unified journaling platform with these qualities:

1. **Lower friction than pen and paper.** Today's page is already open. Capture is one tap from anywhere. If it's faster to grab the notebook, we've failed.
2. **Bullet-journal native.** Tasks, notes, events, and signifiers are first-class primitives, not formatting tricks.
3. **Page hierarchy.** Notion/Loop-style parent → sub-page nesting. "Everyday" can contain "Banking", "Calendar", whatever the user invents.
4. **Markdown underneath, WYSIWYG on top.** Users write naturally; the source remains portable, exportable, plain-text-forever.
5. **Domain-aware tabs.** Journal, Tasks, Period, Garden, Books, Photos — each with its own templates, fields, and views, but all sharing the same underlying primitives.
6. **Cross-context sync.** A bullet marked as a task appears in the Tasks tab. A photo in an entry appears in the gallery. A bullet flagged as an appointment can be pushed to a real calendar.
7. **Multi-device, offline-first.** Windows, Mac, iOS, Android, web. Works on a plane. Syncs automatically when reconnected.
8. **Personal aesthetic.** Background, color scheme, font, layout — the journal looks and feels like *the user's* journal, not a generic SaaS chrome.
9. **Search that just works.** Find by keyword, date, tag, item type (e.g. "all unticked tasks from March", "all entries that mention 'rosemary'").
10. **Honest about media.** Photos inline, gallery view that backlinks to the entry where the photo lives.

## Non-negotiable principles
These override feature debates. If a decision violates one, it's the wrong decision.

- **The pen-and-paper test.** Daily capture must be measurably easier than reaching for a notebook. Cold-start time, taps-to-write, and clarity of the empty page are tracked as quality metrics.
- **Configuration-free defaults.** The app must be useful out of the box without setup. Customisation is opt-in, never required.
- **Plain-text portability.** Markdown source is the source of truth. The user can walk away with their data at any time.
- **Privacy by default.** A daily journal contains the most intimate data a person produces (mood, cycle, relationships, health). It is never sold, mined, or shared without explicit user action.
- **Offline-first.** Capture never depends on a network round-trip.

## Long-term success criteria
We've succeeded when:
- Matt has not opened a paper notebook for daily capture in 90 consecutive days.
- Matt has used the app on at least three of his devices in the same week.
- Period predictions self-correct without manual intervention and are accurate within ±2 days.
- A friend Matt shares it with can be productive on day one without reading docs.
- We can add a new domain tab (e.g. workout log, recipe log) by composing existing primitives, not by writing a new app.

## Explicit non-goals
- A second-brain / knowledge graph (we're not Roam or Obsidian's bidirectional-link experience).
- A team / collaborative editing tool (single-user; sharing comes later, if ever).
- A note-everything-everywhere kitchen sink (we're a journal first; structure comes from the daily page, not from arbitrary docs).
- An AI writing assistant. The journal is the user's voice; LLM features are off-roadmap until proven valuable.

## How this doc is used
- The **vision is the ceiling.** The MVP is the floor. Every release climbs toward this ceiling.
- When we cut scope, we cut to defer — never to abandon. Deferred items live in `feature-taxonomy.md` with a release horizon.
- When we add scope, we check it against this vision. If it doesn't serve a principle here, it doesn't ship.
