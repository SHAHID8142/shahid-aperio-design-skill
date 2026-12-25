---
name: image-code-treatments
description: Apply code-rendered image treatments and one showcase effect — glyph, halftone, dither, shader/noise, magnetic/spotlight hover — on one main visual within a strict canvas pixel budget. Use when a hero visual gets a canvas or shader treatment.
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

**Showcase effects catalogue (merged from Den Kravchu reel, posted 2026-12-16, caption+transcript read 2026-12-25).** Nine live-site techniques, each named by its mechanism: curl-noise particles dragged by scroll through a swirling noise field; holographic shader (colour waves over a model surface, glowing rim); magnetic button (label leans toward cursor, springs back); ASCII preloader (per-character thresholds print the art top-down); canvas textures (2D canvas drawn, mapped onto 3D planes); god rays (sharpened sine wave turns soft bands into light beams); spotlight hover (pointed piece stays lit, the rest dims); letter parallax (alternate letters scroll at different speeds); domain warping (noise bends noise, colours flow). Choose at most one per page as the treated visual (rule 1) — a catalogue to pick from, never a stack. [Enhancement] Guardrails resolving conflicts with `motion-and-microinteractions`: showcase/marketing surface only, never utility/app UI; reduced-motion, touch, and keyboard get the static, fully legible end-state; magnetic/spotlight are pointer enhancements only — the control works identically without them and focus state is never dimmed; an ASCII preloader never gates content (real progress or nothing, content usable behind it); letter parallax only on display type, never body copy, and the words stay readable at rest; shader/particle effects obey the pixel budget, pause off-screen, and ship a static poster fallback. Flagged gap: the reel names mechanisms only — no parameters, performance numbers, or fallbacks — so none are copied; thresholds here are SADS guardrails, not the creator's claims.

## Checklist

- [ ] One treated visual
- [ ] Pixel budget
- [ ] Pause off-screen
- [ ] Static fallback
- [ ] Text stays out
- [ ] At most one showcase effect; static/touch/keyboard end-state legible; preloader gates nothing

## Anti-patterns

- Per-frame pixel reads janking scroll.
- Every card image halftoned.
- Stacking catalogue effects (particles + god rays + letter parallax) on one page.
- Magnetic/spotlight as the only affordance; dimmed focus state.

## Verify

1. Profiler shows no per-frame pixel reads.
2. Treatment count on page equals one; loop pauses off-screen.
3. Handoff names the measured result for each check above.

## Source

Gap-audit adoption 2026-12-20, inspired by Unslop by Damir Sokolovsky (CC BY 4.0) — gap-audit inspiration, rewritten; no endorsement. Rules rewritten in
SADS measurable format; no external text copied.
