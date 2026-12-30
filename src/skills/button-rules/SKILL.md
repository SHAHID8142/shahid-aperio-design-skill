---
name: button-rules
description: Design buttons that behave — 44px targets, action labels, one primary, visible focus. Use for buttons, CTAs and form actions.
---

# Button rules

Six rules, most buttons break all six. Target, label, hierarchy, loading, focus, disabled — in that order.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Primary and secondary actions on any screen.
- Dialogs, forms, checkout, destructive actions.
- Reviewing screens where every button shouts equally.

**Do NOT use when:** row-level icon actions (use `table-row-actions`) or toolbar composition (use `toolbar-choices`).

## Rules

1. **Tap target at least 44px tall,** even if the visible button looks smaller. Padding counts; the finger does not aim at pixels.
2. **Label says the action.** Create workspace, not Submit. The label is the promise; vague labels make users hesitate.
3. **One primary button per screen.** Cancel and secondary actions go ghost or quiet so the eye knows where to land.
4. **Loading keeps the width.** Swap the label for a spinner in place, ignore the second click, and prevent double-submit. Layout must not jump (see `perceived-performance`).
5. **Focus ring stays visible** for keyboard users. Never ship `outline: none` without a replacement ring.
6. **Disabled says why.** Name your workspace first — a disabled button with an explanation nearby, or better, keep it enabled and explain on tap when the reason is not obvious.
7. **Destructive actions look destructive** and sit apart from the primary path, with confirmation naming the consequence (see `share-dialog-safety`).
8. **Enforce primary `min-width` floor (`#43` C5).** Give primary buttons a sensible `min-width` so short labels (`OK`, `Go`, `Add`, `Save`) never look visually collapsed next to wider sibling buttons.
9. **Context-scaled button heights (`#45` C9).** Scale visual heights deliberately by context (`48 / 40 / 32 / 28 / 24px` from hero CTAs down to dense desktop toolbars) while keeping `[Enhancement]` invisible hit-area padding `>= 44×44px` on touch/coarse pointers (rule 1).
10. **Unambiguous button affordance & paired-card hierarchy (`#64` C8, C9; `#67` C2).** Interactive buttons require clear clickable affordance beyond an ambiguous flat fill or neumorphic soft shadow alone (never rely solely on extruded/inset canvas-matched shadows — pair clear boundary contrast, label, and hover/focus/active state deltas; see `accessibility-audit`). Equal-width paired action buttons in compact profile/action cards keep at most ONE primary-emphasis fill (rule 3; see `container-discipline`).

- [Enhancement] Loading buttons set `aria-busy="true"` and keep their accessible name stable.

- [Enhancement] Button label wording (verb+noun) follows `ux-microcopy-and-labels`.

**External audit additions (2026-12-20):**
- [U32/U38/U42] Eight states per control; disabled combines opacity, not-allowed cursor, and native attribute; success styling only from a server result; copy-button swaps its label for ~2.5s with no toast; optically trim label cap-height so text sits visually centred at every size.

## Checklist

- [ ] Target at least 44px tall (hit-area expansion on dense 24–32px variants on touch) and primary button obeys a sensible `min-width` floor
- [ ] Label names the specific action
- [ ] Exactly one primary per screen (and at most one primary-emphasis fill in equal-width card pairs); secondaries quiet; clear affordance cues beyond flat fill
- [ ] Loading state same width, double-click ignored
- [ ] Visible keyboard focus ring
- [ ] Disabled state explained, or enabled with explanation on tap

## Anti-patterns

- Submit, OK, Yes as labels for consequential actions.
- Three primary-coloured buttons competing.
- Button shrinking to spinner width and shifting the layout.
- Double-submit creating duplicates.
- Grey disabled button with no hint what unlocks it.
- Short-label primary button collapsing into a tiny pill beside wide secondary actions.

## Verify

1. Measure targets: ≥44px tall hit-area on coarse pointers (even on 24–32px compact visual variants); primary `min-width` holds on short 2–4 char labels; exactly one primary per screen (and in equal-width paired cards); interactive buttons pass grayscale/low-vision affordance checks without relying on soft shadow cues alone.
2. Double-click primary on slow request: one submission, width unchanged while loading
3. Keyboard: visible focus ring; disabled state explains why or stays enabled with explanation

## Source

Design Motion reel, posted 2026-11-08, extracted 2026-12-19 and rewritten in our own words; see `SOURCES.md` in the repo root. Destructive-action and enabled-with-explanation guidance added as enhancements under the owner's standing enhanced-version rule.
Memorisely primary `min-width` floor (`#43` C5) and context height ladder 48/40/32/28/24px (`#45` C9); Zander clickable affordance + equal-width paired card hierarchy (`#64` C8, C9); Html Css Js Developers neumorphic non-sole-affordance check (`#67` C2), 2026-12-30.
