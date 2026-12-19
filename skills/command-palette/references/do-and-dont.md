# Reference: Command palette — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Cached results show first,

**Do:** refreshed in place as fresh results land; never an empty list while loading (see `perceived-performance`).

**Don't:** Spinner over an empty list on every open.

**Why:** It never shows a spinner. Cached results first, rows refresh in place, keys never move. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Thin progress line, not a spinner.

**Do:** Loading is a hairline; content stays put.

**Don't:** Results jumping as fresh data replaces layout.

**Why:** It never shows a spinner. Cached results first, rows refresh in place, keys never move. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Action bar names the current action

**Do:** with the same keys in the same spot every time (Enter to run, Cmd+K for actions), so no tutorial is needed.

**Don't:** Actions hidden with no key hints.

**Why:** It never shows a spinner. Cached results first, rows refresh in place, keys never move. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Second palette for item actions:

**Do:** Cmd+K on a selected item opens its action panel, keeping primary list clean (see `toolbar-choices`).

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** It never shows a spinner. Cached results first, rows refresh in place, keys never move. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Keyboard complete:

**Do:** arrows, Enter, Escape restoring context (see `data-grid-focus`); mouse optional.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** It never shows a spinner. Cached results first, rows refresh in place, keys never move. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Quick test

Open the palette on a slow connection: previous results instantly, hairline progress, rows update in place, Enter runs, Escape returns focus.

## Bad vs Good

**Bad:**

```html
<div class="palette"><div class="spinner"></div></div>
```

**Good:**

```html
<div role="dialog" aria-label="Command palette"><ul role="listbox">…cached rows…</ul><div class="progress-hairline"></div></div>
```

**Why the bad pattern fails:** A spinner over an empty list makes every open feel slow and breaks keyboard flow.
