---
name: perceived-performance
description: Make waiting feel instant with optimistic updates, rollback, and skeletons. Use when building loading states or network actions.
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
10. **Milestone-truthful progress bars (`#49` C2).** Never fake determinate
    progress or hold artificially at `99%`: bind determinate progress bars
    strictly to real completed milestones, and use indeterminate loaders
    whenever actual completion percentage is unknown.

- [Enhancement] Loading regions use `aria-busy="true"` and skeletons are `aria-hidden`, so screen readers hear one loading state, not fake content.

- [Enhancement] Timeouts, offline, and failure recovery follow `error-and-recovery-states`; transition timing follows `motion-and-microinteractions`.

**External audit additions (2026-12-20):**
- [U44] Core Web Vitals budgets LCP <2.5s and INP <200ms; reserve embed space, never inject content above existing content, `will-change` only during animation, virtualise long lists.


**Photo placeholders, cached opening (merged from GadirLabs reel, posted 2026-12-24, transcript read 2026-12-24).** For photos specifically, show a tiny blurred placeholder copy immediately and fade the real image in over it; skeletons (rule 6) remain for layout/text shape — that boundary resolves the apparent clash. Open the app on the last screen from cache and fetch fresh data in the background (stale-while-revalidate), never on a blank loading screen. Flagged: the source's "~200 bytes" placeholder figure is unrealistic for an image file (a BlurHash-style string is ~30 chars, a real low-quality placeholder is usually KBs) and is not copied. [Enhancement] Never reopen on a logged-out or another user's cached screen; cached content carries a visible staleness path when refresh fails (see `state-management`). The reel's optimistic-like/offline-queue point duplicates rules 1 and 4 and is logged as reinforcement only.


- **Optimism has a boundary (merged from Design Motion reel, posted 2026-07-31):** "fast apps cheat" with optimistic UI only where rule 2 allows — safe, reversible actions. Orders and payments confirm from the server response, never from local assumption; see `app-security-hardening`.

- **Stream and transition, don't block (Vercel
  `vercel-react-best-practices` audit, 2026-12-25; React
  projects only).** Suspense boundaries wrap slow regions so
  the shell and fast content stream first, with skeletons per
  rules 6–9 — one boundary around the whole page is a spinner
  with extra steps. Non-urgent updates (filtering, tab
  switches, search results) run as transitions
  (`startTransition`/`useTransition`) or deferred values
  (`useDeferredValue`) so typing and tapping stay responsive;
  the pending state is shown on the stale content, never by
  blanking it.

## Checklist

- [ ] Safe actions update on tap; payments/deletes show real pending
- [ ] Pending items visibly marked until confirmed
- [ ] Retries and offline queue behind the scenes
- [ ] Failure rolls back with explanation, never silently
- [ ] Skeletons match final layout dimensions exactly
- [ ] One skeleton row per real row; below-content moves 0px on load
- [ ] Reduced-motion users get non-animated equivalents
- [ ] Determinate progress binds strictly to real milestones (no fake percentages or `99%` stalls)

## Anti-patterns

- Spinner after every tap, however routine.
- Optimistic payment or delete that later un-happens.
- Silent rollback: the like vanishes with no explanation.
- Skeleton blocks a different size from the content, causing jump.
- Shimmer running right to left, feeling broken.
- Fake determinate bar racing to `99%` and stalling indefinitely.

## Verify

1. Throttle network: tap responds in one frame; pending mark (~60% opacity) until confirm
2. Force failure: rollback with explanatory toast, never silent; offline taps queue
3. Skeleton rows equal real rows in count and height: content below moves 0px on load; reduced-motion disables shimmer/shake
4. Progress test: determinate bars step only on real milestone completion; unknown waits render indeterminate spinners/pulses.

## Source

Two Design Motion reels merged as one skill under the owner's standing merge rule, extracted 2026-12-19 and rewritten in our own words; see `SOURCES.md` in the repo root. Optimistic UI (posted 2026-11-22) and skeleton loading (posted 2026-11-06). Reduced-motion guidance added as an enhancement.

Skeleton-rows rule merged from a ReUI reel (posted 2026-12-15) under the owner's standing merge rule.
Audit merge 2026-12-25: Vercel `vercel-react-best-practices` (MIT), attributed in `SOURCES.md`; own words, nothing copied.
Devpulseco truthful milestone-bound progress (`#49` C2, 2026-12-30).
