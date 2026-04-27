# Definition of Ready / Definition of Done

A solo PM-developer's safety net. These checklists exist so Matt doesn't accidentally ship half-built work to *himself* — the most forgiving customer in the world, and therefore the most dangerous.

Both checklists are deliberately short. If they grow past one screen, they stop being followed.

---

## Definition of Ready (DoR) — applies to a Story before work starts

A Story is ready to be picked up when:

- [ ] **Linked to an Epic.** No orphan stories.
- [ ] **User-facing value is stated in one sentence.** Format: *"As [user], I want [behaviour], so that [outcome]."* If you can't finish the sentence, the story isn't ready.
- [ ] **Acceptance criteria are written.** 2–6 bullets. Each one is testable by reading it (no "works well", "is fast" — say *how fast*).
- [ ] **Out-of-scope is named.** At least one bullet under "Not in this story" — forces a scope boundary.
- [ ] **Dependencies identified.** Other stories or external accounts/services that must exist first are linked.
- [ ] **Estimate vibe-checked.** Not a story-point ritual — just: small (< half a day), medium (half-day to two days), or large (split it).
- [ ] **Open questions resolved or accepted.** Either answered, or an explicit "we'll find out during the work" with a fallback.

If a story fails DoR, it goes back to the backlog with a comment about what's missing — *don't* start it anyway.

---

## Definition of Done (DoD) — applies to a Story before it's marked complete

### Code & functionality
- [ ] All acceptance criteria pass when exercised manually.
- [ ] No console errors, no failing type checks, no failing tests.
- [ ] Friction-relevant changes (anything that touches capture, sync, or open-app flow) measured against the budgets in `mvp-scope.md` — regressions block done.

### Quality
- [ ] Edge cases the story implies are exercised (empty state, offline, very large input, very small viewport).
- [ ] Logged data does not leak journal content (privacy-by-default applies to telemetry too).
- [ ] If user-facing copy was added, it reads naturally and uses the glossary terms (not synonyms).

### Maintenance
- [ ] Any new domain term is added to `/docs/glossary.md`.
- [ ] Any non-trivial decision is captured in an ADR.
- [ ] If a horizon shifted (item pulled in or pushed out), `feature-taxonomy.md` is updated.

### Real-world
- [ ] Matt has used the change in real journaling for at least **one full day** before declaring it done. The product is for daily use; one-day soak is the cheapest test against "looked fine in dev, broken in life".

A story is *not* done because the PR merged. It's done when it survives the next morning's daily capture.

---

## A note on solo discipline
The reason these checklists exist is that **the customer (Matt) cannot complain to the engineer (also Matt)**. There is no second pair of eyes catching a half-finished feature. The checklists are that second pair of eyes.

If a checkbox feels like ceremony in the moment, that's exactly when it's most useful — that's the moment where corner-cutting compounds into a tool that's "almost good enough", which is the death state for a personal productivity app.
