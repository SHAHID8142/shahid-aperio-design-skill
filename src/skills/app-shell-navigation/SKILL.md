---
name: app-shell-navigation
description: Design app shell and wayfinding — landmarks, skip link, active route, sidebar, breadcrumbs. Use for shells, navbars or drawers.
---

# App shell navigation

One shell, every page: landmarks, a skip link, and an active state nobody has to guess.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Primary application frame: sidebar, top navbar, breadcrumbs.
- Mobile navigation shell under 640px.
- Reviewing wayfinding and active-route states.

**Do NOT use when:** in-canvas action bars (use `toolbar-choices`), nested file/folder explorers (use `tree-navigation`), or launchers (use `command-palette`).

## Rules

1. **Semantic landmarks + skip link.** `<header>`, `<nav aria-label="Primary">`, `<main id="main">`; a keyboard-visible "Skip to main content" link is the first focusable element.
2. **Active route, never colour alone.** Fill, accent indicator, and weight shift visually; `aria-current="page"` programmatically.
3. **Flat and scannable.** Typically 5–8 primary destinations; overflow grouped under clear section headings, not deep nested dropdowns.
4. **Collapsible sidebar is predictable.** 240–260px expanded, 56–64px collapsed; collapsed state persisted per user; every icon-only item has tooltip + accessible name (see `icon-system`).
5. **Breadcrumbs at 3+ levels.** Current page is plain text with `aria-current="page"`, never a link; separators decorative (`aria-hidden`).
6. **Sticky header capped at 56–64px** so scrolling content keeps breathing room; header never covers anchored content (`scroll-margin-top`).
7. **Under 640px, sidebar becomes drawer or bottom tabs.** Slide-over drawer (see `modals-and-drawers`) or max-5-item bottom tab bar, 44px targets, safe-area inset padding (see `mobile-layout`).
8. [Enhancement] Nav remains fully keyboard-operable; drawer variant traps focus and Escape closes returning focus to the menu button.

9. **Sidebar anatomy: identity top, account bottom, middle scrolls.** Workspace/organisation switcher sits at the top where users look first; settings and account stay pinned at the bottom, outside the scrolling destination list, so they never scroll away. Only the middle destination list scrolls. Active item carries a filled background plus a ~2px accent bar (rule 2), never colour alone; collapsed-rail tooltips appear on keyboard focus as well as hover, with the 400–600ms delay from `menus-and-popovers`, and nav icons stay one size (16–20px) at one stroke width (see `icon-system`).
10. **Zero pointer dead zones (`#31` C1).** Pad the interactive hit-box between adjacent nav/rail items rather than inserting non-interactive margin gaps where hover/pointer state drops while scrubbing across items.
11. **Translucent sticky navbar contrast & solid fallback (`#49` C14).** Translucent or frosted sticky navbars must maintain text/icon contrast over busy scrolling content (sufficient surface tint + blur) AND declare a solid opaque background fallback inside `@supports not (backdrop-filter: blur(1px))` (see `color-system`).

- [Enhancement] Public marketing header/footer follows `footer-and-site-chrome`.

- [Enhancement] System-wide focus/tab-order rules follow `keyboard-and-focus-system`.

**External audit additions (2026-12-20):**
- [U52] Sidebar is earned past roughly seven destinations; modal is the last resort for navigation-level tasks.

## Checklist

- [ ] Landmarks present; skip link first tab stop and visible on focus
- [ ] Active route: fill + indicator + weight + aria-current
- [ ] 5–8 primary destinations, grouped overflow
- [ ] Sidebar widths/persistence/tooltips as specified; switcher top, settings/account pinned bottom, only middle list scrolls; tooltips on focus too
- [ ] Breadcrumbs ≥3 levels, current page not a link
- [ ] Sticky header 56–64px; mobile drawer/bottom tabs 44px + safe area
- [ ] Zero hover/pointer dead zones between adjacent nav items (padded hit-boxes)
- [ ] Translucent sticky navbar passes contrast over scrolling content and keeps solid `@supports not (backdrop-filter)` fallback

## Anti-patterns

- Different sidebar/header per page; active state by colour only.
- No skip link; keyboard users tab through nav on every page.
- Icon rail with unlabelled icons and unpersisted collapse state.
- Settings/account buried inside the scrolling destination list, or workspace switcher competing with destinations mid-list.
- Breadcrumbs where the current page links to itself.
- Frosted glass navbar turning unreadable over bright/noisy scrolling photos with no solid fallback.

## Verify

1. Tab from page top: skip link appears first and jumps to main; landmarks announced correctly
2. Navigate: exactly one aria-current=page, visible without colour (greyscale check)
3. Collapse sidebar, reload: state persisted, icons labelled by tooltip and accessible name
4. 375px: drawer or ≤5 bottom tabs, 44px targets, safe-area clear, no horizontal scroll
5. Long destination list: switcher stays top, settings/account stay pinned bottom while only the middle scrolls; collapsed rail tooltip shows on keyboard focus, not hover only; pointer sweep across adjacent items triggers zero hover dead zones.
6. Scroll-over-busy-content & `@supports not (backdrop-filter)` test: sticky navbar stays readable over imagery and falls back cleanly to solid surface.

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Rules grounded in the WAI-ARIA Authoring Practices Guide patterns, WCAG 2.2 AA criteria, and production frontend practice; additions beyond those standards are marked `[Enhancement]`. Sidebar anatomy (rule 9:
switcher top, settings/account pinned bottom, ~2px accent bar,
focus tooltips, 16–20px single-stroke icons) merged 2026-12-28 from
a Design Motion reel (posted 2026-12-28); its other rules (active
fill never colour alone, ≤7 top-level grouped, 240–280px/64px widths)
were already owned by rules 2–4 and not duplicated — existing
5–8 destinations and 240–260px expanded width kept, not tightened
to the reel's numbers.
Charles Liu zero pointer dead zones (`#31` C1) and Devpulseco translucent sticky navbar contrast/fallback (`#49` C14), 2026-12-30.
