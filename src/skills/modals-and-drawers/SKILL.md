---
name: modals-and-drawers
description: Design modals, drawers, and bottom sheets with focus trap and Escape. Use when building overlays needing a decision or focused task.
---

# Modals and drawers

The overlay contract: focus trapped, Escape honoured, focus restored, destruction never the default.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Confirmation dialogs, form modals, filter/detail drawers, bottom sheets.
- Reviewing overlay focus, stacking, or scroll behaviour.
- Choosing modal vs drawer vs page.

**Do NOT use when:** access/sharing permissions content (use `share-dialog-safety`), returning focus to a specific grid cell (use `data-grid-focus`), action labels/targets (use `button-rules`), or non-modal menus/popovers (use `menus-and-popovers`).

## Rules

1. **Right container.** Centered modal max-width 420–640px for short decisions/confirmations; side drawer 360–560px for multi-field forms, filters, detail inspection; under 640px drawers become full-screen or bottom sheets.
2. **Native semantics.** `<dialog>` or `role="dialog" aria-modal="true"`, `aria-labelledby` pointing at the visible title.
3. **Focus contract.** Trap Tab/Shift+Tab inside; initial focus logical (safe default or first input); on close restore focus to the exact trigger.
4. **Escape + visible close.** Escape closes; close button `aria-label="Close"`; unsaved edits warn before discard on backdrop click or Escape.
5. **Scroll lock without jump.** Background scroll prevented; `scrollbar-gutter: stable` or padding compensation so layout does not shift.
6. **Destructive confirms name the target.** Copy and button say "Delete invoice #1042"; initial focus on Cancel, never the destructive action.
7. **No stacked modals.** Steps transition inside one dialog; complex workflows move to a dedicated page.
8. [Enhancement] `prefers-reduced-motion`: overlay enter/exit becomes instant or fade-only.

- **Contain scroll chaining (Vercel `web-design-guidelines`
  audit, 2026-12-25).** Modal/drawer/sheet scroll containers
  use `overscroll-behavior: contain` so reaching the end does
  not scroll or rubber-band the page behind (rule 5).
- [Enhancement] Global focus system outside dialogs follows `keyboard-and-focus-system`.


**Choose the container by context (merged from Design Motion reel, posted 2026-10-03, caption + browser watch 2026-12-24; cards 03/05/06 not frozen cleanly, narration complete).** One action, three containers — modal, bottom sheet, side drawer — and only one fits. Keep the page, or stop it: a sheet keeps the page visible (edit the address while the order stays in view); a modal hides it behind a scrim for a full stop (deleting the account). A sheet never sits at a random height: three snap points — peek (summary), half (the form), full (long content) — and a release between two springs to the nearest. Drag-to-dismiss reads speed, not distance: a quick flick closes from anywhere, a slow drag must cross halfway (velocity above threshold OR distance over 50%); distance alone feels stuck. On desktop the sheet becomes a side drawer, minimum 320px or the form breaks, maximum 40% of screen or it becomes a page, with the list readable beside it. Never stack two sheets: tapping an item inside a sheet replaces the content and adds a back arrow — one sheet, one swipe to leave. Flagged: "only one fits" is scoped per breakpoint; the same action may legitimately be a sheet on phone and a drawer on desktop (see `mobile-layout`).

## Checklist

- [ ] Container chosen by task size; mobile sheet behaviour
- [ ] Dialog semantics + labelledby title
- [ ] Focus trap, logical initial focus, trigger restoration
- [ ] Escape/close present; unsaved-edit warning
- [ ] Scroll lock without layout jump; no modal stacking

## Anti-patterns

- Div overlay with no role, focus escaping to background page.
- Focus dumped to body on close; keyboard user lost.
- Delete preselected; Enter destroys.
- Modal on modal on modal.

## Verify

1. Keyboard only: open, Tab cycles inside only, Escape closes, focus back on trigger
2. Destructive dialog: initial focus on Cancel, target named in button
3. Unsaved form: backdrop click/Escape warns before discard
4. 375px: drawer becomes sheet/full-screen, close reachable, background does not scroll or jump

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Rules grounded in the WAI-ARIA Authoring Practices Guide patterns, WCAG 2.2 AA criteria, and production frontend practice; additions beyond those standards are marked `[Enhancement]`.
Audit merge 2026-12-25: Vercel `web-design-guidelines` (MIT, repo README), attributed in `SOURCES.md`; own words, nothing copied.
