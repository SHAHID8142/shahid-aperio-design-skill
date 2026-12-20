---
name: ux-laws
description: Apply the classic UX laws — Jakob, Hick, Miller, Proximity, Similarity, Common Region, Continuity, Serial Position, Fitts — as concrete layout and interaction rules. Use when designing or auditing any screen for usability fundamentals.
---

# UX laws

Familiar beats clever, fewer choices act faster, and big near targets win: psychology designers apply, not reinvent.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Auditing a screen for usability fundamentals.
- Layout, grouping, choice-count, and target-size decisions.
- Explaining why a design feels hard to use.

**Do NOT use when:** a single component's detailed spec (use that component's skill, e.g. `toolbar-choices`, `button-rules`, `whitespace-proximity`).

## Rules

1. **Jakob's Law: familiar beats clever.** Put conventions where users expect them (cart top-right, logo home, search magnifier); novelty taxes every first visit (see `app-shell-navigation`, `search-bar-obvious`).
2. **Hick's Law: fewer options, faster action.** Decision time grows with choice count; cap visible options, group or stage the rest (see `toolbar-choices`, `menus-and-popovers`).
3. **Miller's Law: chunk to 7±2.** Group long content (checkout steps, form sections, nav) so users never count or memorise across screens (see `form-flows-and-validation`).
4. **Proximity: spacing groups.** Fields and labels near each other read as one unit; gaps separate. The law most often still broken in forms (see `whitespace-proximity`).
5. **Similarity: same look, same job.** Identical styling must mean identical behaviour; different jobs must look different (see `button-rules`, `status-badges`).
6. **Common Region: containers unify.** A border or shared background makes items read instantly as one unit — use deliberately, not decoratively (see `alignment-edges`).
7. **Continuity: lead the eye.** A peeking next card signals swipe/scroll; aligned edges and paths guide scanning (see `layout-grid-system`).
8. **Serial Position: ends are remembered.** First and last items stick; put key offers/actions at list ends, not buried mid-list.
9. **Fitts's Law: big and near wins.** Primary actions large and within thumb reach (source example ~0.5s near+big vs ~2.4s far+tiny); 44px minimum targets (see `mobile-layout`, `button-rules`).
10. [Enhancement] Audit order: Jakob (conventions) → Hick/Miller (load) → Gestalt grouping (proximity/similarity/region/continuity) → Serial Position → Fitts. Fix in that order; later laws cannot rescue broken conventions.

**External audit additions (2026-12-20):**
- [C1] Decision points offer at most four options (C1); Miller 7±2 governs chunking of information, not choices presented for a decision.

- **Fitts, Hick, Doherty as premium checks.** Big and close beats tiny and far (Fitts); every extra choice slows decisions, cut the menu (Hick); respond under 400ms or it feels broken (Doherty threshold) (merged from Heyyali reel, 2026-12-18).

## Checklist

- [ ] Conventions where users expect them (Jakob)
- [ ] Choice count capped/staged (Hick); content chunked 7±2 (Miller)
- [ ] Grouping by spacing/similarity/region; eye led by continuity
- [ ] Key items at list ends (Serial Position)
- [ ] Primary targets big, near, ≥44px (Fitts)

## Anti-patterns

- Clever navigation nobody recognises.
- 14 equal options with no grouping.
- Form fields spaced so labels attach to the wrong input.
- Tiny far-corner primary button on mobile.

## Verify

1. Walk the screen naming each law; flag every violation with its fix
2. Count visible choices at each decision point; stage anything beyond a scannable set
3. 375px: primary action thumb-reachable and ≥44px; grouping readable without borders
4. First/last list items carry the key offer or action

## Source

Strategy Fox (Facebook saved reel, extracted 2026-12-20 by browser watch, signed-out mobile viewport; on-screen text read, narration not transcribed). Law 8 of the source's 10 was not captured between frames and is not invented here; the nine laws above are as shown. Rewritten in own words; additions beyond the source are marked `[Enhancement]`.
