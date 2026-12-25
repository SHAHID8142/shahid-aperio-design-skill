# Reference: UX laws — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Jakob's Law: familiar beats clever.

**Do:** Put conventions where users expect them (cart top-right, logo home, search magnifier); novelty taxes every first visit (see `app-shell-navigation`, `search-bar-obvious`).

**Don't:** Clever navigation nobody recognises.

**Why:** Familiar beats clever, fewer choices act faster, and big near targets win: psychology designers apply, not reinvent.

## 2. Hick's Law: fewer options, faster action.

**Do:** Decision time grows with choice count; cap visible options, group or stage the rest (see `toolbar-choices`, `menus-and-popovers`).

**Don't:** 14 equal options with no grouping.

**Why:** Familiar beats clever, fewer choices act faster, and big near targets win: psychology designers apply, not reinvent.

## 3. Miller's Law: chunk to 7±2.

**Do:** Group long content (checkout steps, form sections, nav) so users never count or memorise across screens (see `form-flows-and-validation`).

**Don't:** Form fields spaced so labels attach to the wrong input.

**Why:** Familiar beats clever, fewer choices act faster, and big near targets win: psychology designers apply, not reinvent.

## 4. Proximity: spacing groups.

**Do:** Fields and labels near each other read as one unit; gaps separate. The law most often still broken in forms (see `whitespace-proximity`).

**Don't:** Tiny far-corner primary button on mobile.

**Why:** Familiar beats clever, fewer choices act faster, and big near targets win: psychology designers apply, not reinvent.

## 5. Similarity: same look, same job.

**Do:** Identical styling must mean identical behaviour; different jobs must look different (see `button-rules`, `status-badges`).

**Don't:** Skip this rule when inconvenient.

**Why:** Familiar beats clever, fewer choices act faster, and big near targets win: psychology designers apply, not reinvent.

## 6. Common Region: containers unify.

**Do:** A border or shared background makes items read instantly as one unit — use deliberately, not decoratively (see `alignment-edges`).

**Don't:** Skip this rule when inconvenient.

**Why:** Familiar beats clever, fewer choices act faster, and big near targets win: psychology designers apply, not reinvent.

## 7. Continuity: lead the eye.

**Do:** A peeking next card signals swipe/scroll; aligned edges and paths guide scanning (see `layout-grid-system`).

**Don't:** Skip this rule when inconvenient.

**Why:** Familiar beats clever, fewer choices act faster, and big near targets win: psychology designers apply, not reinvent.

## 8. Serial Position: ends are remembered.

**Do:** First and last items stick; put key offers/actions at list ends, not buried mid-list.

**Don't:** Skip this rule when inconvenient.

**Why:** Familiar beats clever, fewer choices act faster, and big near targets win: psychology designers apply, not reinvent.

## 9. Fitts's Law: big and near wins.

**Do:** Primary actions large and within thumb reach (source example ~0.5s near+big vs ~2.4s far+tiny); 44px minimum targets (see `mobile-layout`, `button-rules`).

**Don't:** Skip this rule when inconvenient.

**Why:** Familiar beats clever, fewer choices act faster, and big near targets win: psychology designers apply, not reinvent.

## 10. Rule 10

**Do:** [Enhancement] Audit order: Jakob (conventions) → Hick/Miller (load) → Gestalt grouping (proximity/similarity/region/continuity) → Serial Position → Fitts. Fix in that order; later laws cannot rescue broken conventions.

**Don't:** Skip this rule when inconvenient.

**Why:** Familiar beats clever, fewer choices act faster, and big near targets win: psychology designers apply, not reinvent.

## Bad vs Good

**Bad:**

```html
<nav><!-- cart bottom-left, 14 equal links, 24px checkout --></nav>
```

**Good:**

```html
<header><!-- cart top-right (Jakob), 5 nav items (Hick), 56px thumb-reach CTA (Fitts) --></header>
```

**Why the bad pattern fails:** Breaking conventions and overloading choice makes users think instead of act.

## Quick test

1. Walk the screen naming each law; flag every violation with its fix
2. Count visible choices at each decision point; stage anything beyond a scannable set
3. 375px: primary action thumb-reachable and ≥44px; grouping readable without borders
4. First/last list items carry the key offer or action

## External audit additions (2026-12-20)

**Do:** Apply the [C1] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
