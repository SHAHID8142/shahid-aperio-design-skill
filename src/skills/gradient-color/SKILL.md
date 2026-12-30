---
name: gradient-color
description: Build CSS gradients that keep colour: interpolate in OKLCH, with fallbacks and contrast checks. Use when building gradients.
---

# Gradient color

Blue to yellow through sRGB passes through grey. The middle of a
gradient is a colour decision, not an accident of arithmetic.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- CSS gradients between distant or complementary hues.
- Brand ramps, hero backgrounds, chart colour scales, heatmaps.
- Reviewing a gradient whose middle looks muddy or grey.

**Do NOT use when:** flat colour systems or palette proportions (use `color-system`).

## Rules

1. **Interpolate in OKLCH.** `linear-gradient(in oklch, #2563EB, #FACC15)`
   keeps chroma through the middle, curving around the grey centre
   (blue to yellow passes through teal) instead of the straight sRGB
   line through it, where only a fraction of the colour survives.
2. **Choose the hue path deliberately.** OKLCH hue interpolation can go
   the short or long way around the wheel; pick the direction whose
   intermediate colours belong in the design, and add an explicit
   midpoint stop when neither path is right.
3. **Provide a fallback.** Declare the plain sRGB gradient first, then
   the OKLCH version; supporting browsers use the second. Verify current
   support for the product's browser matrix instead of assuming.
4. **Check text contrast across the whole gradient,** not just the ends.
   The lightest point under text decides readability.
5. **Similar hues may stay sRGB.** Neighbouring colours interpolate
   cleanly either way; OKLCH matters most across complementary or
   distant hues. Do not churn working gradients without a visible gain.

6. **Add grain on big dark gradients.** A faint noise layer hides colour
   banding where smooth steps would show as stripes.
7. **Behind text, keep stops close in lightness.** Every word must stay
   readable across the whole span; wide lightness travel behind text
   makes some words vanish.

8. **Light-source mesh, not flat linear.** When a surface should feel lit
   rather than striped, place blurred colour shapes from light to dark
   (highlight, mid hue, deep base) so colour spreads like light from a
   source. In code, reproduce with layered radial gradients / blurred
   pseudo-elements clipped to the surface, or export a raster from the
   design tool; never ship a huge live blur over scrolling content.
   [Enhancement] Keep it one deliberate surface, check text contrast at
   the lightest blob, and provide a flat fallback colour.
9. **4-stop light-model gradient (`#43` C2).** For natural dimensional depth instead of flat or muddy 2-stop blends, structure tonal ramps as 4 stops within one consistent hue family: `light source -> hold -> falloff -> anchor`.

- [Enhancement] Animated gradients respect `prefers-reduced-motion` (static end state).

**External audit additions (2026-12-20):**
- [U2] No gradient text, coloured glows, neon borders, or glass highlight as decoration; grep `background-clip:text` returns zero on marketing surfaces.

## Checklist

- [ ] Distant-hue gradients interpolate in OKLCH
- [ ] Hue path (short/long/midpoint stop) chosen deliberately
- [ ] sRGB fallback declared before the OKLCH version
- [ ] Text contrast checked at the lightest point under text
- [ ] Middle of the gradient inspected, not just the endpoints
- [ ] Grain layer on large dark gradients to hide banding
- [ ] Stops behind text close in lightness
- [ ] Mesh/light gradient: light-to-dark shapes, clipped, flat fallback, no costly live blur
- [ ] Tonal depth ramps use 4-stop light model (`light source -> hold -> falloff -> anchor`) in consistent hue family

## Anti-patterns

- Blue-to-yellow (or any complementary pair) mixed in sRGB: grey middle.
- Gradient approved from endpoint swatches without viewing the middle.
- White text over a gradient whose centre washes it out.
- OKLCH with no fallback for older browsers in the support matrix.
- Flat two-stop linear gradient where a lit, dimensional surface was intended; or blurred blobs as decoration on every card.

## Verify

1. Sample gradient midpoint: deliberate hue, not grey-brown mud; complementary pairs interpolate in OKLCH
2. Text over gradient: contrast ≥4.5:1 at the lightest point under text, light and dark themes
3. Fallback: sRGB declaration precedes OKLCH; large dark gradient shows grain, no banding stripes
4. Mesh gradient: highlight/mid/base read as one light source at mobile crop, text contrast passes at lightest blob, scroll performance unaffected; tonal ramps inspect clean 4-stop light-to-anchor transition.

## Source

Design Motion reel, posted 2026-12-03, extracted 2026-12-19 and rewritten
in our own words; see `SOURCES.md` in the repo root. Browser versions
stated in the source must be re-verified against the current support
matrix. Hue-path, fallback, and contrast guidance added as enhancements
under the owner's standing enhanced-version rule.

Vivid-gradient rules merged from a second Design Motion reel (posted 2026-11-12) under the owner's standing merge rule: middle stop, grain against banding, lightness discipline behind text.

Light-source mesh-gradient rule merged from AyzZthedesinger reel (posted 2026-11-28) under the owner's standing merge rule; performance, contrast, and fallback guardrails are [Enhancement].
Memorisely 4-stop light-model gradient (`#43` C2, 2026-12-30).
