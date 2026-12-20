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
