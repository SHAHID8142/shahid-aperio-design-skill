# Reference: Gesture and drag controls — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`.
Adopted 2026-12-20 from the external-skills gap audit; inspiration
credited in `../SKILL.md` Source and `SOURCES.md`, rewritten, not copied.

## 1. Handle cancellation.

**Do:** pointercancel, lost capture, and release outside all end the gesture cleanly and restore a usable state.

**Don't:** Drag that sticks after releasing outside the element.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 2. Second pointer ignored.

**Do:** A second touch during a drag never hijacks or resets the value.

**Don't:** Control trapping page scroll on touch.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 3. Respect the scroll axis.

**Do:** Vertical page scroll over a horizontal control still scrolls; use touch-action deliberately.

**Don't:** Drag that sticks after releasing outside the element.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 4. Keyboard parity.

**Do:** Arrow keys adjust by a stated step, Home/End reach extremes, value announced to assistive tech.

**Don't:** Control trapping page scroll on touch.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 5. Value survives interruption.

**Do:** Mid-drag value is either committed or reverted by a stated rule, never left half-applied.

**Don't:** Drag that sticks after releasing outside the element.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## Bad vs Good

**Bad:** Shipping the anti-pattern above and calling it done.

**Good:** Applying rule 1, then proving it with the first Verify step
in `../SKILL.md` before handoff.

```text
check: rule 1 measured -> pass/fail with value
```

## Quick test

Drag, scroll across, release outside, drag again — still works. If that cannot be shown, the rule is not applied yet.


## Merged: board drag decisions (Design Motion, 2026-09-29)

**Do:** Lifted preview (scale, shadow, tilt), card-sized placeholder, WIP limit on the header, collapsed done column with count, swimlanes over a second board.

**Don't:** Flat preview that looks ungrabbed; thin-line placeholder that makes the column jump; hidden limits; horizontal scroll as navigation; two boards drifting apart.

**Why:** Drag is a gesture but the board is a system; each decision keeps the system's state readable while a card moves.
