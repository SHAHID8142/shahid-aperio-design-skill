---
name: toast-feedback
description: Design toasts people read, timers, Undo, inline blocking errors. Use when building toasts, snackbars, or transient feedback.
---

# Toast feedback

A toast that disappears before anyone reads it is not feedback; it is a
rumour. Toasts work only when timing, position, and stacking respect the
reader.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Building or reviewing toasts, snackbars, or transient notifications.
- Delete/undo flows, save confirmations, background-task completion.
- Auditing an app where users miss feedback or drown in it.

**Do NOT use when:** blocking errors needing correction (inline, per `form-inputs`) or permanent status (use `status-badges`).

## Rules

1. **Long enough to read.** Keep a toast on screen at least 4 seconds,
   plus about 1 second per 10 words. Pause the timer while the pointer
   hovers it or keyboard focus is inside it, and while the page is
   hidden — a toast must not expire in a background tab.
2. **One position for the whole app.** Bottom center on mobile, bottom
   right on desktop is a sound default. Never cover the primary button
   or the next thing the user wants to click.
3. **Stack three at most.** Newest on top, older ones tucked behind or
   queued. A column of ten toasts is a log, not feedback, and nobody
   reads a log.
4. **Undo lives in the toast.** An undoable delete gets an Undo button
   inside the toast with 5–8 seconds to use it, and the toast does not
   vanish while the user is interacting with it.
5. **Blocking errors are not toasts.** An error that stops the user
   stays inline, next to the field or action that failed, until it is
   fixed. Toasts are for outcomes, not obstacles.
6. **Announce without stealing focus.** Give the toast container
   `role="status"` (polite live region) so screen readers read the
   message without moving focus from the user's task.
7. **Deduplicate repeats.** The same message twice updates the toast
   already on screen and adds a count, instead of stacking a copy.
8. **Respect motion and necessity.** Slide/fade in with reduced-motion
   alternatives honoured. Do not toast trivial confirmations the screen
   already shows; inline confirmation beats a toast for routine success.
9. **Copy-to-clipboard confirmation (`#22` C2).** Flip the copy button/icon state
   immediately on click with a ~2s reset (no toast spam), copy the exact raw
   value without UI formatting noise, announce via `aria-live` (`role="status"`),
   and `[Enhancement]` provide a manual select-and-copy fallback when
   `navigator.clipboard` fails on insecure origins or denied permissions (see `form-inputs`).

- [Enhancement] Non-urgent toasts use `role="status"` (polite); only destructive-action confirmations may use `role="alert"`.

- [Enhancement] Persistent notification inbox and unread state follow `notifications-and-activity-feeds`.

## Checklist

- [ ] Minimum 4s + ~1s per 10 words; timer pauses on hover, focus, hidden tab
- [ ] One consistent position, never covering the primary action
- [ ] At most 3 stacked, newest on top
- [ ] Undo inside the toast for undoable deletes, 5–8s, stable while used
- [ ] Blocking errors inline, never only in a toast
- [ ] `role="status"` live region, focus never stolen
- [ ] Repeated messages update with a count instead of stacking
- [ ] Reduced-motion honoured; no toasts for trivial inline-visible success
- [ ] Copy-to-clipboard flips inline (~2s reset), copies raw value, announces `aria-live`, handles clipboard fallback

## Anti-patterns

- Two-second toasts with a full sentence to read.
- Toasts appearing in different corners on different screens.
- Toast covering the button the user needs next.
- A tall stack of toasts acting as an unread log.
- Delete with no Undo, or Undo that expires mid-reach.
- Form errors announced only in a disappearing toast.
- Five identical "Saved" toasts stacked in a column.

## Verify

1. Trigger toast: visible ≥4s +1s per 10 words; hover and keyboard focus pause the timer
2. Fire 5 events: stack caps at 3, duplicates dedupe with count; switch tab away/back: timer paused while hidden
3. Undo inside toast works for 5–8s and is reachable by keyboard; reduced-motion removes slide animation
4. Copy button test: swaps state immediately (~2s reset), clipboard receives raw value, screen reader hears `aria-live` notice, denied clipboard shows manual fallback.

## Source

Design Motion reel, posted 2026-12-15, extracted 2026-12-19 and rewritten
in our own words; see `SOURCES.md` in the repo root. Pause on keyboard
focus, Undo stability while interacting, reduced-motion, and
no-toast-for-trivial-success guidance were added as owner-approved
enhancements.
Design Motion Batch 2 (`#22` C2 copy-to-clipboard confirmation + `[Enhancement]` clipboard fallback, 2026-12-30).
