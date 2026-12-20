---
name: app-shell-navigation
description: Design the application frame and wayfinding — semantic landmarks, skip link, active route, flat primary nav, collapsible sidebar, breadcrumbs, sticky header cap, mobile drawer or bottom tabs. Use when building or reviewing app shells, sidebars, top navbars, or breadcrumbs.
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

- [Enhancement] Public marketing header/footer follows `footer-and-site-chrome`.

- [Enhancement] System-wide focus/tab-order rules follow `keyboard-and-focus-system`.

**External audit additions (2026-12-20):**
- [U52] Sidebar is earned past roughly seven destinations; modal is the last resort for navigation-level tasks.

## Checklist

- [ ] Landmarks present; skip link first tab stop and visible on focus
- [ ] Active route: fill + indicator + weight + aria-current
- [ ] 5–8 primary destinations, grouped overflow
- [ ] Sidebar widths/persistence/tooltips as specified
- [ ] Breadcrumbs ≥3 levels, current page not a link
- [ ] Sticky header 56–64px; mobile drawer/bottom tabs 44px + safe area

## Anti-patterns

- Different sidebar/header per page; active state by colour only.
- No skip link; keyboard users tab through nav on every page.
- Icon rail with unlabelled icons and unpersisted collapse state.
- Breadcrumbs where the current page links to itself.

## Verify

1. Tab from page top: skip link appears first and jumps to main; landmarks announced correctly
2. Navigate: exactly one aria-current=page, visible without colour (greyscale check)
3. Collapse sidebar, reload: state persisted, icons labelled by tooltip and accessible name
4. 375px: drawer or ≤5 bottom tabs, 44px targets, safe-area clear, no horizontal scroll

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Rules grounded in the WAI-ARIA Authoring Practices Guide patterns, WCAG 2.2 AA criteria, and production frontend practice; additions beyond those standards are marked `[Enhancement]`.
