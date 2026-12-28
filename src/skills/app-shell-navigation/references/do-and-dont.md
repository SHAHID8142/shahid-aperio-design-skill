# Reference: App shell navigation — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, and production UI practice (2026-12-20), not from a reel.

## 1. Semantic landmarks + skip link.

**Do:** `<header>`, `<nav aria-label="Primary">`, `<main id="main">`; a keyboard-visible "Skip to main content" link is the first focusable element.

**Don't:** Different sidebar/header per page; active state by colour only.

**Why:** One shell, every page: landmarks, a skip link, and an active state nobody has to guess. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Active route, never colour alone.

**Do:** Fill, accent indicator, and weight shift visually; `aria-current="page"` programmatically.

**Don't:** No skip link; keyboard users tab through nav on every page.

**Why:** One shell, every page: landmarks, a skip link, and an active state nobody has to guess. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Flat and scannable.

**Do:** Typically 5–8 primary destinations; overflow grouped under clear section headings, not deep nested dropdowns.

**Don't:** Icon rail with unlabelled icons and unpersisted collapse state.

**Why:** One shell, every page: landmarks, a skip link, and an active state nobody has to guess. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Collapsible sidebar is predictable.

**Do:** 240–260px expanded, 56–64px collapsed; collapsed state persisted per user; every icon-only item has tooltip + accessible name (see `icon-system`).

**Don't:** Breadcrumbs where the current page links to itself.

**Why:** One shell, every page: landmarks, a skip link, and an active state nobody has to guess. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Breadcrumbs at 3+ levels.

**Do:** Current page is plain text with `aria-current="page"`, never a link; separators decorative (`aria-hidden`).

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** One shell, every page: landmarks, a skip link, and an active state nobody has to guess. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 6. Sticky header capped at 56–64px

**Do:** so scrolling content keeps breathing room; header never covers anchored content (`scroll-margin-top`).

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** One shell, every page: landmarks, a skip link, and an active state nobody has to guess. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 7. Under 640px, sidebar becomes drawer or bottom tabs.

**Do:** Slide-over drawer (see `modals-and-drawers`) or max-5-item bottom tab bar, 44px targets, safe-area inset padding (see `mobile-layout`).

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** One shell, every page: landmarks, a skip link, and an active state nobody has to guess. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 8. Rule 8

**Do:** [Enhancement] Nav remains fully keyboard-operable; drawer variant traps focus and Escape closes returning focus to the menu button.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** One shell, every page: landmarks, a skip link, and an active state nobody has to guess. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 9. Sidebar anatomy: identity top, account bottom, middle scrolls.

**Do:** Workspace/organisation switcher at the top; settings and account pinned at the bottom outside the scrolling list; only the middle destination list scrolls. Active item: filled background plus ~2px accent bar, never colour alone. Collapsed-rail tooltips on keyboard focus as well as hover (400–600ms delay); nav icons one size, 16–20px, one stroke width.

**Don't:** Settings/account as ordinary items inside the scrolling list where a long list pushes them off-screen; hover-only tooltips keyboard users never see; mixed icon sizes/strokes down the rail.

**Why:** Users look top-first for "which workspace am I in" and bottom for account/settings by convention; pinning both ends keeps wayfinding stable no matter how long the destination list grows.

```css
/* Good: pinned ends, scrolling middle */
.sidebar { display: flex; flex-direction: column; }
.sidebar nav { flex: 1; overflow-y: auto; }
.sidebar .account { margin-top: auto; }
.sidebar a[aria-current="page"] { background: var(--fill); box-shadow: inset 2px 0 var(--accent); }
```

```css
/* Bad: everything in one scroll, active by colour only */
.sidebar { overflow-y: auto; }
.sidebar a.active { color: var(--accent); }
```

## Bad vs Good

**Bad:**

```html
<div class="sidebar"><a class="active">Home</a></div>
```

**Good:**

```html
<a class="skip-link" href="#main">Skip to main content</a><nav aria-label="Primary"><a aria-current="page" class="active">Home</a></nav><main id="main">…</main>
```

**Why the bad pattern fails:** Colour-only active state and missing landmarks leave keyboard and screen-reader users without wayfinding.

## Quick test

1. Tab from page top: skip link appears first and jumps to main; landmarks announced correctly
2. Navigate: exactly one aria-current=page, visible without colour (greyscale check)
3. Collapse sidebar, reload: state persisted, icons labelled by tooltip and accessible name
4. 375px: drawer or ≤5 bottom tabs, 44px targets, safe-area clear, no horizontal scroll

## External audit additions (2026-12-20)

**Do:** Apply the [U52] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
