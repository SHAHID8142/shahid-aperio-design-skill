# Reference: Mobile layout — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Under 640px, tables become cards

**Do:** — or keep only key columns. A squeezed table with horizontal hunting is not a mobile design (see `table-density`).

**Don't:** Desktop table shrunk until unreadable.

**Why:** It fits the laptop. On a 375px phone, five things break — unless the mobile rules are designed, not squeezed. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Typing never zooms the page.

**Do:** Input text at least 16px stops iOS focus zoom (see `form-inputs`).

**Don't:** Page zooming on every input tap.

**Why:** It fits the laptop. On a 375px phone, five things break — unless the mobile rules are designed, not squeezed. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Buttons grow for thumbs.

**Do:** Targets at least 44px, primary actions in thumb reach (see `button-rules`).

**Don't:** Bottom nav under the home indicator.

**Why:** It fits the laptop. On a 375px phone, five things break — unless the mobile rules are designed, not squeezed. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Bottom bar clears the home indicator.

**Do:** Safe-area padding so navigation never collides with system gestures.

**Don't:** Mobile checked only by resizing a desktop browser a bit.

**Why:** It fits the laptop. On a 375px phone, five things break — unless the mobile rules are designed, not squeezed. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Test at 375px, the unforgiving width.

**Do:** Design and screenshot at 375px before shipping; breakages found there are the ones users live with. (Source partial; see SOURCES.md.)

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** It fits the laptop. On a 375px phone, five things break — unless the mobile rules are designed, not squeezed. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Quick test

Open at 375px: no horizontal scroll, tables readable as cards, tap every input (no zoom), bottom bar clear of the indicator.

## Bad vs Good

**Bad:**

```html
<table style="min-width:900px">…</table>
```

**Good:**

```html
@media (max-width:639px){ .table{display:none} .cards{display:block} }
```

**Why the bad pattern fails:** A squeezed desktop table forces horizontal hunting on every phone.

## External audit additions (2026-12-20)

**Do:** Apply the [U10/U55] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
