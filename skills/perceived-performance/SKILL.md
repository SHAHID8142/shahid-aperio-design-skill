---
name: perceived-performance
description: Make waiting feel instant — optimistic updates for safe actions, pending marks, quiet retries with rollback, and skeletons that match real content without layout jump. Use when building or reviewing loading states, likes, toggles, lists, or any action with network latency.
---

# Perceived performance

An 800ms API should not feel like 800ms. Update on tap where safe, preview shape where not, and never make users stare at a spinner.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Likes, checks, toggles, reorders, and other frequent taps.
- List, feed, and dashboard loading states.
- Reviewing spinners, layout jumps, or silent failures.

**Do NOT use when:** irreversible actions such as payments/deletes (real pending state, use `money-screens`) or palette loading (use `command-palette`).

## Rules

1. **Update on tap, then send.** Change the screen in the same frame as the tap; send the request after. The like appears instantly, not after a round trip.
2. **Only for actions that almost never fail.** Likes, checks, reorders: optimistic. Payments and irreversible deletes: real pending state, never optimistic.
3. **Mark new items pending.** About 60% opacity until the server confirms — subtle enough to ignore, clear enough to notice if it sticks.
4. **Retry quietly, queue offline.** Background retries and an offline queue; a tap should never show a spinner for a routine action.
5. **Roll back visibly.** When retries run out, undo the change with a short shake and a toast saying what failed — never silently (see `toast-feedback`).
6. **Skeletons preview shape.** Match real content: circle for avatar, short bar for name, long lines for text. Shimmer moves left to right, the reading direction.
7. **No layout jump.** When data lands, every block fills its exact slot; skeleton dimensions equal final dimensions.
8. **Respect reduced motion.** Shimmer and shake become static or fade under reduced-motion settings; pending state remains visible without animation.

9. **One skeleton row per real row.** A table loading five rows shows
   five grey rows, each as tall as a real row. One grey row for five
   real rows makes everything below jump when data lands (231px in the
   source example) — and users click the wrong thing. Test on a slow
   connection: content below must move 0px.

- [Enhancement] Loading regions use `aria-busy="true"` and skeletons are `aria-hidden`, so screen readers hear one loading state, not fake content.

- [Enhancement] Timeouts, offline, and failure recovery follow `error-and-recovery-states`; transition timing follows `motion-and-microinteractions`.

**External audit additions (2026-12-20):**
- [U44] Core Web Vitals budgets LCP <2.5s and INP <200ms; reserve embed space, never inject content above existing content, `will-change` only during animation, virtualise long lists.

## Checklist

- [ ] Safe actions update on tap; payments/deletes show real pending
- [ ] Pending items visibly marked until confirmed
- [ ] Retries and offline queue behind the scenes
- [ ] Failure rolls back with explanation, never silently
- [ ] Skeletons match final layout dimensions exactly
- [ ] One skeleton row per real row; below-content moves 0px on load
- [ ] Reduced-motion users get non-animated equivalents

## Anti-patterns

- Spinner after every tap, however routine.
- Optimistic payment or delete that later un-happens.
- Silent rollback: the like vanishes with no explanation.
- Skeleton blocks a different size from the content, causing jump.
- Shimmer running right to left, feeling broken.

## Verify

1. Throttle network: tap responds in one frame; pending mark (~60% opacity) until confirm
2. Force failure: rollback with explanatory toast, never silent; offline taps queue
3. Skeleton rows equal real rows in count and height: content below moves 0px on load; reduced-motion disables shimmer/shake

## Source

Two Design Motion reels merged as one skill under the owner's standing merge rule, extracted 2026-12-19 and rewritten in our own words; see `SOURCES.md` in the repo root. Optimistic UI (posted 2026-11-22) and skeleton loading (posted 2026-11-06). Reduced-motion guidance added as an enhancement.

Skeleton-rows rule merged from a ReUI reel (posted 2026-12-15) under the owner's standing merge rule.
