---
name: mobile-layout
description: Make desktop layouts survive phones — tables become cards under 640px, inputs never zoom on iOS, thumb-sized buttons, bottom bar clears home indicator, test at 375px. Use when building or reviewing responsive layouts, mobile web, or dashboards on phones.
---

# Mobile layout

It fits the laptop. On a 375px phone, five things break — unless the mobile rules are designed, not squeezed.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Responsive dashboards and data-heavy screens.
- Mobile web forms and bottom navigation.
- Reviewing layouts at phone widths.

**Do NOT use when:** desktop-first composition (use `rule-of-thirds-layout`) or density presets on desktop (use `table-density`).

## Rules

1. **Under 640px, tables become cards** — or keep only key columns. A squeezed table with horizontal hunting is not a mobile design (see `table-density`).
2. **Typing never zooms the page.** Input text at least 16px stops iOS focus zoom (see `form-inputs`).
3. **Buttons grow for thumbs.** Targets at least 44px, primary actions in thumb reach (see `button-rules`).
4. **Bottom bar clears the home indicator.** Safe-area padding so navigation never collides with system gestures.
5. **Test at 375px, the unforgiving width.** Design and screenshot at 375px before shipping; breakages found there are the ones users live with. (Source partial; see SOURCES.md.)

- [Enhancement] Use `env(safe-area-inset-bottom)` padding and test with `prefers-reduced-motion` for layout transitions.

- [Enhancement] Page grid above 640px follows `layout-grid-system`; navigation shell follows `app-shell-navigation`.

**External audit additions (2026-12-20):**
- [U10/U55] Detect input capability with pointer/hover queries, not device or width alone (touch laptop and tablet-with-keyboard both correct); leave 30–40% text-expansion room; dense previews are simplified on mobile, never shrunk until illegible.

## Checklist

- [ ] Tables as cards or key columns under 640px
- [ ] Inputs 16px+, no iOS zoom
- [ ] Thumb targets 44px+, primary in reach
- [ ] Safe-area padding on bottom bars
- [ ] 375px screenshot checked

## Anti-patterns

- Desktop table shrunk until unreadable.
- Page zooming on every input tap.
- Bottom nav under the home indicator.
- Mobile checked only by resizing a desktop browser a bit.

## Verify

1. 375px viewport: no horizontal scroll; tables as cards or key columns under 640px
2. Tap every input: no iOS zoom (≥16px text); targets ≥44px; bottom bar clears home indicator (safe-area)
3. Landscape and 200% zoom: primary action still reachable

## Source

Two Design Motion reels merged as one skill under the owner's standing merge rule, extracted 2026-12-19/20 from on-screen text/caption in the browser (no transcript exists); see `SOURCES.md`. Mobile-rules reel posted 2026-10-22 and 375px reel posted 2026-10-19; second source partial.
