---
name: image-code-treatments
description: Apply code-rendered image treatments — glyph, halftone, and dither effects — on one main visual within a strict canvas pixel budget. Use when a hero visual gets a canvas or shader treatment.
---

# Image code treatments

Apply code-rendered image treatments — glyph, halftone, and dither effects — on one main visual within a strict canvas pixel budget..

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Canvas/halftone/dither hero treatments.

**Do NOT use when:** Ordinary image rendering (`media-and-file-upload`) or grain texture (`human-texture`).

## Rules

1. **One treated visual.** The effect applies to the main visual only; repeated treatments read as a filter, not a design.
2. **Pixel budget.** Read pixels once, render at 8–12fps maximum for ambient effects, cap devicePixelRatio at 2.
3. **Pause off-screen.** Intersection and visibility changes stop the loop; hidden tabs do no canvas work.
4. **Static fallback.** Reduced-motion and no-canvas states show the untreated image, fully legible.
5. **Text stays out.** Headlines and UI never sit inside the treated raster where contrast becomes unmeasurable.

6. [Enhancement] State the check result in handoff with the measured value, not an adjective.


**Fluted glass (merged from Charles Liu reel, posted 2026-12-23, transcript read 2026-12-24; source credit line "IB: Easya" preserved in `SOURCES.md`).** Ribbed/fluted glass over a photo acts like tiny lenses: the image breaks into strips but stays recognisable, while text sits above the treatment and stays sharp. Crop so the subject fills most of the frame, grade the background deep, keep the title large and thin with small text in the corners, and apply the effect to the photo only — never over the type. Scoped as a deliberate material treatment on one hero/poster visual, not decorative glassmorphism (see `gradient-color`). Flagged gaps: the source names no implementation (rib width, displacement values) and its font name was unreadable in transcription, so neither is copied. [Enhancement] Check text contrast at the brightest rib behind the words, keep a static fallback, and stop distorting before the subject stops being recognisable.

## Checklist

- [ ] One treated visual
- [ ] Pixel budget
- [ ] Pause off-screen
- [ ] Static fallback
- [ ] Text stays out

## Anti-patterns

- Per-frame pixel reads janking scroll.
- Every card image halftoned.

## Verify

1. Profiler shows no per-frame pixel reads.
2. Treatment count on page equals one; loop pauses off-screen.
3. Handoff names the measured result for each check above.

## Source

Gap-audit adoption 2026-12-20, inspired by Unslop by Damir Sokolovsky (CC BY 4.0) — gap-audit inspiration, rewritten; no endorsement. Rules rewritten in
SADS measurable format; no external text copied.
