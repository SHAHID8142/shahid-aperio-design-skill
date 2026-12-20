# Reference: Keyboard and focus system — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, and production UI practice (2026-12-20), not from a reel.

## 1. Uniform `:focus-visible`.

**Do:** ≥2px solid outline, 2px offset, ≥3:1 against adjacent light/dark (WCAG 2.4.7/2.4.11). Never `outline:none` without equal replacement; prefer `:focus-visible` over `:focus`.

**Don't:** outline:none with no replacement.

**Why:** Visible focus everywhere, tab order matching reading order, shortcuts that never fight typing.

## 2. Natural DOM order.

**Do:** Native `<button>`, `<a href>`, `<input>`, `<select>`; no clickable divs; positive `tabindex` banned.

**Don't:** Clickable divs unreachable by keyboard.

**Why:** Visible focus everywhere, tab order matching reading order, shortcuts that never fight typing.

## 3. No focus obscurity (2.4.11).

**Do:** Sticky headers/toolbars/bottom bars never hide focused element; `scroll-padding-top/bottom` clears fixed chrome.

**Don't:** Sticky header hiding focused element.

**Why:** Visible focus everywhere, tab order matching reading order, shortcuts that never fight typing.

## 4. Roving tabindex in composites.

**Do:** One `tabindex="0"`, siblings `-1` (or `aria-activedescendant`); Tab jumps regions, arrows move within (toolbars, radios, tablists, menus, trees, grids).

**Don't:** Single-key shortcut firing while typing.

**Why:** Visible focus everywhere, tab order matching reading order, shortcuts that never fight typing.

## 5. Dynamic focus managed.

**Do:** Deleting list item moves focus to next/previous/empty-state CTA, never `<body>`. SPA route change updates `document.title`, focuses `<main tabindex="-1">` or `<h1>`.

**Don't:** Skip this rule when inconvenient.

**Why:** Visible focus everywhere, tab order matching reading order, shortcuts that never fight typing.

## 6. Safe shortcuts (2.1.4).

**Do:** Never override browser/OS shortcuts; single-character shortcuts suppressed in input/textarea/select/contenteditable; cheat sheet + disable option provided.

**Don't:** Skip this rule when inconvenient.

**Why:** Visible focus everywhere, tab order matching reading order, shortcuts that never fight typing.

## 7. Zero traps.

**Do:** Tab/Shift+Tab/Enter/Space/arrows/Escape reach, operate, and exit every control.

**Don't:** Skip this rule when inconvenient.

**Why:** Visible focus everywhere, tab order matching reading order, shortcuts that never fight typing.

## 8. Rule 8

**Do:** [Enhancement] Focus indicator tokenised (`--focus-ring`) so every component inherits identical treatment (see `design-tokens`).

**Don't:** Skip this rule when inconvenient.

**Why:** Visible focus everywhere, tab order matching reading order, shortcuts that never fight typing.

## Bad vs Good

**Bad:**

```html
*:focus{outline:none} <div onclick="save()">Save</div>
```

**Good:**

```html
:focus-visible{outline:2px solid var(--accent);outline-offset:2px} <button>Save</button>
```

**Why the bad pattern fails:** Invisible focus and keyboard traps lock out every non-mouse user completely.

## Quick test

1. Keyboard-only full pass: every control reachable, visible, operable, exitable
2. Tab through sticky-header page: focus never obscured
3. Delete list item: focus lands sensibly; route change focuses main + title updates
4. Type in inputs: no single-key shortcuts fire

## External audit additions (2026-12-20)

**Do:** Apply the [U31/U57] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
