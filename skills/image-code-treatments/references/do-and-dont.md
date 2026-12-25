# Reference: Image code treatments — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`.
Adopted 2026-12-20 from the external-skills gap audit; inspiration
credited in `../SKILL.md` Source and `SOURCES.md`, rewritten, not copied.

## 1. One treated visual.

**Do:** The effect applies to the main visual only; repeated treatments read as a filter, not a design.

**Don't:** Per-frame pixel reads janking scroll.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 2. Pixel budget.

**Do:** Read pixels once, render at 8–12fps maximum for ambient effects, cap devicePixelRatio at 2.

**Don't:** Every card image halftoned.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 3. Pause off-screen.

**Do:** Intersection and visibility changes stop the loop; hidden tabs do no canvas work.

**Don't:** Per-frame pixel reads janking scroll.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 4. Static fallback.

**Do:** Reduced-motion and no-canvas states show the untreated image, fully legible.

**Don't:** Every card image halftoned.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 5. Text stays out.

**Do:** Headlines and UI never sit inside the treated raster where contrast becomes unmeasurable.

**Don't:** Per-frame pixel reads janking scroll.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## Bad vs Good

**Bad:** Shipping the anti-pattern above and calling it done.

**Good:** Applying rule 1, then proving it with the first Verify step
in `../SKILL.md` before handoff.

```text
check: rule 1 measured -> pass/fail with value
```

## Quick test

Profiler shows no per-frame pixel reads. If that cannot be shown, the rule is not applied yet.


## Merged: fluted glass (Charles Liu, 2026-12-23)

**Do:** Fluted/ribbed treatment on the photo only, subject filling the frame, sharp type above it, one treated visual per surface.

**Don't:** Effect over the text; glass as generic decoration on cards and panels; distortion so strong the subject is lost.

**Why:** The strips create material and depth while the untouched type keeps the poster readable.

## Merged: showcase effects catalogue (Den Kravchu, 2026-12-16)

**Do:** Pick one mechanism (curl noise, holographic shader, magnetic label, ASCII preloader, canvas texture, god rays, spotlight hover, letter parallax, domain warping) as the page's single treated visual, with a static poster/end-state for reduced-motion, touch, and keyboard.

**Don't:** Stack several effects; gate content behind a preloader; make magnetic/spotlight the only way to use a control; parallax body copy; run shaders off-screen.

**Why:** One named mechanism reads as craft; a stack reads as a demo reel and costs performance, legibility, and input parity.

```text
check: effects on page = 1; reduced-motion end-state legible; focus never dimmed
```
