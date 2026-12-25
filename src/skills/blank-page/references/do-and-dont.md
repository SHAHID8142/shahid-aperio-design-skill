# Reference: Blank page — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Focus starts in the title.

**Do:** The title is the first field; no separate Create step before writing.

**Don't:** Blank page with no focus and no hint: is it broken?

**Why:** A blank page should never feel empty or broken. Focus, one hint, and starting points that disappear once writing begins. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Chrome hidden until hover.

**Do:** Icon, cover, and comment actions appear on hover; zero chrome at rest.

**Don't:** Toolbars and chrome crowding an empty page.

**Why:** A blank page should never feel empty or broken. Focus, one hint, and starting points that disappear once writing begins. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. One grey hint line teaches the command

**Do:** (for example press '/' for blocks). One hint, not a tutorial overlay.

**Don't:** Bright placeholder mistaken for real title.

**Why:** A blank page should never feel empty or broken. Focus, one hint, and starting points that disappear once writing begins. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Placeholder pale, gone on first keystroke.

**Do:** Too bright and it looks already filled; it must read as invitation, not content — while still meeting contrast needs for its role (see `color-system`).

**Don't:** Template gallery permanently occupying the page.

**Why:** A blank page should never feel empty or broken. Focus, one hint, and starting points that disappear once writing begins. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Starting points fold away.

**Do:** Table/board/list/template choices offered up front, disappearing on first keystroke into a clean page.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** A blank page should never feel empty or broken. Focus, one hint, and starting points that disappear once writing begins. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Quick test

Open a new page: type immediately without clicking. Hover: chrome appears. First keystroke: placeholder and starting points gone.

## Bad vs Good

**Bad:**

```html
<div class="toolbar">…chrome over empty page…</div><h1 style="color:#ccc">Untitled</h1>
```

**Good:**

```html
<h1 contenteditable aria-label="Page title" data-placeholder="Untitled"></h1>
```

**Why the bad pattern fails:** Chrome over a blank page and a near-invisible placeholder read as broken, not inviting.

## External audit additions (2026-12-20)

**Do:** Apply the [U13] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
