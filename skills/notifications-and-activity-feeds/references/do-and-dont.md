# Reference: Notifications and activity feeds — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, and production UI practice (2026-12-20), not from a reel.

## 1. Restrained badge.

**Do:** Cap at `99+`, hide at 0, exact count on bell (`aria-label="Notifications, 4 unread"`).

**Don't:** Badge showing 0 or 1,248.

**Why:** Unread state unmistakable, every item actionable to its exact target, live updates never yank scroll.

## 2. Unread unmistakable.

**Do:** At least two signals: tinted background + dot + heavier title weight, never colour alone (see `status-badges`).

**Don't:** Unread marked by colour alone.

**Why:** Unread state unmistakable, every item actionable to its exact target, live updates never yank scroll.

## 3. Fast triage.

**Do:** Mark all as read (hidden/disabled at 0), per-item read/unread toggle, All/Unread filtering (see `tabs-and-disclosure`).

**Don't:** Click lands on generic dashboard.

**Why:** Unread state unmistakable, every item actionable to its exact target, live updates never yank scroll.

## 4. Actionable and specific.

**Do:** Actor, event, target object, timestamp; link to exact target view/anchor, marking read on click — never a generic dashboard dump.

**Don't:** Live update yanking scroll position.

**Why:** Unread state unmistakable, every item actionable to its exact target, live updates never yank scroll.

## 5. Scannable timestamps.

**Do:** Today/Yesterday/Earlier buckets or relative times backed by `<time datetime>` with exact tooltip.

**Don't:** Skip this rule when inconvenient.

**Why:** Unread state unmistakable, every item actionable to its exact target, live updates never yank scroll.

## 6. Graceful scroll/live/empty.

**Do:** Popover max-height with internal scroll + sticky "View all" footer (see `menus-and-popovers`); live arrivals show "3 new updates" pill, never yank scroll; "All caught up" distinct from "No notifications yet".

**Don't:** Skip this rule when inconvenient.

**Why:** Unread state unmistakable, every item actionable to its exact target, live updates never yank scroll.

## 7. Collapse bursts.

**Do:** "Rafi and 4 others commented on INV-1042"; preferences link in popover/page header.

**Don't:** Skip this rule when inconvenient.

**Why:** Unread state unmistakable, every item actionable to its exact target, live updates never yank scroll.

## 8. Rule 8

**Do:** [Enhancement] Keyboard shortcut to open notifications, documented in the bell tooltip.

**Don't:** Skip this rule when inconvenient.

**Why:** Unread state unmistakable, every item actionable to its exact target, live updates never yank scroll.

## Bad vs Good

**Bad:**

```html
<button aria-label="Notifications">🔔<span>1248</span></button>
```

**Good:**

```html
<button aria-label="Notifications, 4 unread">…<span>4</span></button>
```

**Why the bad pattern fails:** Vague, uncountable notifications train users to ignore the bell entirely.

## Quick test

1. Bell aria-label reads exact unread; badge hides at zero
2. Mark all read, toggle one back, filter Unread
3. Click item: lands on exact target, item now read
4. Simulate live arrival while scrolled: pill appears, position kept
