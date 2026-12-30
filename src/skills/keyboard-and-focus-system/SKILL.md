---
name: keyboard-and-focus-system
description: Own keyboard and focus system-wide: focus-visible, tab order, roving tabindex, no traps. Use when auditing keyboard access.
---

# Keyboard and focus system

Visible focus everywhere, tab order matching reading order, shortcuts that never fight typing.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- System-wide keyboard/focus audit.
- Focus styling, tab order, roving tabindex.
- SPA route focus and shortcut safety.

**Do NOT use when:** dialog traps (use `modals-and-drawers`), grid cell restore (use `data-grid-focus`), menu arrows (use `menus-and-popovers`), tablist keys (use `tabs-and-disclosure`), or skip links (use `app-shell-navigation`).

## Rules

1. **Uniform `:focus-visible`.** ≥2px solid outline, 2px offset, ≥3:1 against adjacent light/dark (WCAG 2.4.7/2.4.11). Never `outline:none` without equal replacement; prefer `:focus-visible` over `:focus`.
2. **Natural DOM order.** Native `<button>`, `<a href>`, `<input>`, `<select>`; no clickable divs; positive `tabindex` banned.
3. **No focus obscurity (2.4.11).** Sticky headers/toolbars/bottom bars never hide focused element; `scroll-padding-top/bottom` clears fixed chrome.
4. **Roving tabindex in composites.** One `tabindex="0"`, siblings `-1` (or `aria-activedescendant`); Tab jumps regions, arrows move within (toolbars, radios, tablists, menus, trees, grids).
5. **Dynamic focus managed.** Deleting list item moves focus to next/previous/empty-state CTA, never `<body>`. SPA route change updates `document.title`, focuses `<main tabindex="-1">` or `<h1>`.
6. **Safe shortcuts (2.1.4).** Never override browser/OS shortcuts; single-character shortcuts suppressed in input/textarea/select/contenteditable; cheat sheet + disable option provided.
7. **Zero traps.** Tab/Shift+Tab/Enter/Space/arrows/Escape reach, operate, and exit every control.
8. [Enhancement] Focus indicator tokenised (`--focus-ring`) so every component inherits identical treatment (see `design-tokens`).
9. **Protect focus visibility inside `clip-path` containers (`#67` C5).** Shaped buttons, avatars, and cards using `clip-path` must never slice off `:focus-visible` outlines, labels, or accessible hit regions — apply the focus ring on an unclipped parent wrapper or use an inset indicator verified at all corners (see `modern-web-platform`).

**External audit additions (2026-12-20):**
- [U31/U57] Focus ring appears instantly, never fades, at ≥3:1 against both element and page; shortcuts rendered as keycaps.

## Checklist

- [ ] Focus-visible 2px/2px offset/3:1 everywhere (never clipped by `clip-path` or `overflow: hidden` shapes)
- [ ] Native elements; DOM order = visual order; no positive tabindex
- [ ] Scroll padding clears sticky chrome
- [ ] Roving tabindex in composites
- [ ] Delete/route focus managed, never body drop
- [ ] Shortcuts safe in inputs; cheat sheet + disable; zero traps

## Anti-patterns

- outline:none with no replacement.
- Clickable divs unreachable by keyboard.
- Sticky header hiding focused element.
- Single-key shortcut firing while typing.

## Verify

1. Keyboard-only full pass: every control reachable, visible, operable, exitable (including `clip-path` shaped items)
2. Tab through sticky-header page: focus never obscured
3. Delete list item: focus lands sensibly; route change focuses main + title updates
4. Type in inputs: no single-key shortcuts fire

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Additions beyond those standards are marked `[Enhancement]`.
Html Css Js Developers held follow-up B2 (`#67` C5, 2026-12-30): `clip-path` focus-outline preservation.
