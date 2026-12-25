# Reference: Perceived performance — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Update on tap, then send.

**Do:** Change the screen in the same frame as the tap; send the request after. The like appears instantly, not after a round trip.

**Don't:** Spinner after every tap, however routine.

**Why:** An 800ms API should not feel like 800ms. Update on tap where safe, preview shape where not, and never make users stare at a spinner. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 2. Only for actions that almost never fail.

**Do:** Likes, checks, reorders: optimistic. Payments and irreversible deletes: real pending state, never optimistic.

**Don't:** Optimistic payment or delete that later un-happens.

**Why:** An 800ms API should not feel like 800ms. Update on tap where safe, preview shape where not, and never make users stare at a spinner. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 3. Mark new items pending.

**Do:** About 60% opacity until the server confirms — subtle enough to ignore, clear enough to notice if it sticks.

**Don't:** Silent rollback: the like vanishes with no explanation.

**Why:** An 800ms API should not feel like 800ms. Update on tap where safe, preview shape where not, and never make users stare at a spinner. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 4. Retry quietly, queue offline.

**Do:** Background retries and an offline queue; a tap should never show a spinner for a routine action.

**Don't:** Skeleton blocks a different size from the content, causing jump.

**Why:** An 800ms API should not feel like 800ms. Update on tap where safe, preview shape where not, and never make users stare at a spinner. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 5. Roll back visibly.

**Do:** When retries run out, undo the change with a short shake and a toast saying what failed — never silently (see `toast-feedback`).

**Don't:** Shimmer running right to left, feeling broken.

**Why:** An 800ms API should not feel like 800ms. Update on tap where safe, preview shape where not, and never make users stare at a spinner. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 6. Skeletons preview shape.

**Do:** Match real content: circle for avatar, short bar for name, long lines for text. Shimmer moves left to right, the reading direction.

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** An 800ms API should not feel like 800ms. Update on tap where safe, preview shape where not, and never make users stare at a spinner. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 7. No layout jump.

**Do:** When data lands, every block fills its exact slot; skeleton dimensions equal final dimensions.

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** An 800ms API should not feel like 800ms. Update on tap where safe, preview shape where not, and never make users stare at a spinner. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 8. Respect reduced motion.

**Do:** Shimmer and shake become static or fade under reduced-motion settings; pending state remains visible without animation.

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** An 800ms API should not feel like 800ms. Update on tap where safe, preview shape where not, and never make users stare at a spinner. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## Quick test

Throttle the network and tap: the UI must respond in one frame, pending marks show, and forced failure rolls back with a toast. Load a list slowly and compare skeleton slots with final layout for jump.

## One grey row per real row

**Do:** Show as many skeleton rows as will load, each the height of a
real row, and verify on a throttled connection that nothing below moves.

**Don't:** Show a single grey placeholder for a whole table.

**Why:** The jump when data lands moves buttons out from under the
user's finger or cursor. Zero-pixel movement is the test, not "looks
close".

## Bad vs Good

**Bad:**

```html
<div class="spinner"></div>
```

**Good:**

```html
<div class="skeleton-row" aria-hidden="true"></div> ×5 <!-- = real rows -->
```

**Why the bad pattern fails:** A lone spinner says only 'wait' and a short skeleton makes buttons jump under the finger.

## External audit additions (2026-12-20)

**Do:** Apply the [U44] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.


## Merged: photo placeholder + cached opening (GadirLabs, 2026-12-24)

**Do:** Blurred tiny placeholder for photos, skeleton for layout; reopen on the cached last screen, refresh behind it.

**Don't:** Skeleton blocks where a photo will land; blank loading screen on every launch; another account's cached screen after sign-out.

**Why:** The eye recognises a blurred photo instantly; a remembered screen feels like the app never left.
