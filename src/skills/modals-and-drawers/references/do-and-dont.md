# Reference: Modals and drawers — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, and production UI practice (2026-12-20), not from a reel.

## 1. Right container.

**Do:** Centered modal max-width 420–640px for short decisions/confirmations; side drawer 360–560px for multi-field forms, filters, detail inspection; under 640px drawers become full-screen or bottom sheets.

**Don't:** Div overlay with no role, focus escaping to background page.

**Why:** The overlay contract: focus trapped, Escape honoured, focus restored, destruction never the default. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Native semantics.

**Do:** `<dialog>` or `role="dialog" aria-modal="true"`, `aria-labelledby` pointing at the visible title.

**Don't:** Focus dumped to body on close; keyboard user lost.

**Why:** The overlay contract: focus trapped, Escape honoured, focus restored, destruction never the default. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Focus contract.

**Do:** Trap Tab/Shift+Tab inside; initial focus logical (safe default or first input); on close restore focus to the exact trigger.

**Don't:** Delete preselected; Enter destroys.

**Why:** The overlay contract: focus trapped, Escape honoured, focus restored, destruction never the default. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Escape + visible close.

**Do:** Escape closes; close button `aria-label="Close"`; unsaved edits warn before discard on backdrop click or Escape.

**Don't:** Modal on modal on modal.

**Why:** The overlay contract: focus trapped, Escape honoured, focus restored, destruction never the default. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Scroll lock without jump.

**Do:** Background scroll prevented; `scrollbar-gutter: stable` or padding compensation so layout does not shift.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** The overlay contract: focus trapped, Escape honoured, focus restored, destruction never the default. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 6. Destructive confirms name the target.

**Do:** Copy and button say "Delete invoice #1042"; initial focus on Cancel, never the destructive action.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** The overlay contract: focus trapped, Escape honoured, focus restored, destruction never the default. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 7. No stacked modals.

**Do:** Steps transition inside one dialog; complex workflows move to a dedicated page.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** The overlay contract: focus trapped, Escape honoured, focus restored, destruction never the default. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 8. Rule 8

**Do:** [Enhancement] `prefers-reduced-motion`: overlay enter/exit becomes instant or fade-only.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** The overlay contract: focus trapped, Escape honoured, focus restored, destruction never the default. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Bad vs Good

**Bad:**

```html
<div class="modal"><button>Delete</button></div>
```

**Good:**

```html
<dialog aria-labelledby="t"><h2 id="t">Delete invoice #1042?</h2><button autofocus>Cancel</button><button>Delete invoice #1042</button></dialog>
```

**Why the bad pattern fails:** An untrapped overlay strands keyboard users in the background page and defaults them into destruction.

## Quick test

1. Keyboard only: open, Tab cycles inside only, Escape closes, focus back on trigger
2. Destructive dialog: initial focus on Cancel, target named in button
3. Unsaved form: backdrop click/Escape warns before discard
4. 375px: drawer becomes sheet/full-screen, close reachable, background does not scroll or jump


## Merged: container choice (Design Motion, 2026-10-03)

**Do:** Sheet when context must stay visible, modal for a full stop, drawer on desktop (320px–40%); snap points peek/half/full; flick velocity dismisses; replace content instead of stacking sheets.

**Don't:** Modal for a quick edit that needs the page; random sheet heights; distance-only dismiss; two stacked sheets; drawer so wide it becomes a page.

**Why:** The container decides whether the user keeps their place or loses it; fit is a context decision, not a style choice.
