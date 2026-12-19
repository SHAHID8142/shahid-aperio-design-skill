---
name: notifications-and-activity-feeds
description: Design notification bell popovers, inboxes, unread counters, triage controls, and chronological activity feeds. Use when building or reviewing in-app notifications or audit/activity logs.
---

# Notifications and activity feeds

Unread state unmistakable, every item actionable to its exact target, live updates never yank scroll.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Bell popovers and notification inboxes.
- Unread counters and mark-read triage.
- Activity/audit chronological feeds.

**Do NOT use when:** transient confirmations (use `toast-feedback`), popover mechanics alone (use `menus-and-popovers`), or empty canvases (use `blank-page`).

## Rules

1. **Restrained badge.** Cap at `99+`, hide at 0, exact count on bell (`aria-label="Notifications, 4 unread"`).
2. **Unread unmistakable.** At least two signals: tinted background + dot + heavier title weight, never colour alone (see `status-badges`).
3. **Fast triage.** Mark all as read (hidden/disabled at 0), per-item read/unread toggle, All/Unread filtering (see `tabs-and-disclosure`).
4. **Actionable and specific.** Actor, event, target object, timestamp; link to exact target view/anchor, marking read on click — never a generic dashboard dump.
5. **Scannable timestamps.** Today/Yesterday/Earlier buckets or relative times backed by `<time datetime>` with exact tooltip.
6. **Graceful scroll/live/empty.** Popover max-height with internal scroll + sticky "View all" footer (see `menus-and-popovers`); live arrivals show "3 new updates" pill, never yank scroll; "All caught up" distinct from "No notifications yet".
7. **Collapse bursts.** "Rafi and 4 others commented on INV-1042"; preferences link in popover/page header.
8. [Enhancement] Keyboard shortcut to open notifications, documented in the bell tooltip.

## Checklist

- [ ] Badge capped 99+, hidden at 0, exact aria-label
- [ ] Unread = 2+ signals, never colour alone
- [ ] Mark all/per-item triage; All/Unread filter
- [ ] Items specific, deep-linked, mark read on click
- [ ] Buckets/relative time + exact datetime tooltip
- [ ] No scroll yank; caught-up vs none distinguished; bursts collapsed

## Anti-patterns

- Badge showing 0 or 1,248.
- Unread marked by colour alone.
- Click lands on generic dashboard.
- Live update yanking scroll position.

## Verify

1. Bell aria-label reads exact unread; badge hides at zero
2. Mark all read, toggle one back, filter Unread
3. Click item: lands on exact target, item now read
4. Simulate live arrival while scrolled: pill appears, position kept

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Additions beyond those standards are marked `[Enhancement]`.
