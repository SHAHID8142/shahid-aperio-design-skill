# Reference: Gradient color — what to do, what not to do

How to build gradients that keep their colour, and how not to. Read this
with `../SKILL.md`: the skill says when and what, this reference explains
how and why.

## 1. Mix in OKLCH, not sRGB

**Do:** Write `linear-gradient(in oklch, blue, yellow)` for distant hues.

**Don't:** Accept the default sRGB mix between complementary colours.

**Why:** sRGB mixing is a straight line through the RGB cube; blue to
yellow that line runs through the grey centre, and halfway only a
fraction of the colour remains. OKLCH interpolates perceptually, keeping
chroma and curving around the grey through living intermediate hues.

**Example:** Good — blue through teal to yellow, vivid throughout. Bad —
blue, grey-brown mud, yellow.

## 2. Choose the path, check the middle

**Do:** Decide short-way vs long-way hue travel, add a midpoint stop
when neither is right, and inspect the rendered middle before shipping.

**Don't:** Approve a gradient from its two endpoint swatches.

**Why:** The middle is where gradients fail and where text often sits.
Endpoints are the designer's choice; the middle is the interpolation's
choice unless you make it yours.

## 3. Fall back and keep text readable

**Do:** Declare an sRGB gradient first as fallback, then the OKLCH
version, and check text contrast at the lightest point under the text.

**Don't:** Ship OKLCH alone to a browser matrix that includes older
engines, or check contrast only at the dark end.

**Why:** Unsupported syntax drops the whole background. And readability
is decided by the worst point under the words, not the best.

## 4. Grain and lightness behind text

**Do:** Add a faint noise/grain layer on large dark gradients, and keep
gradient stops close in lightness wherever text sits on top.

**Don't:** Ship a smooth dark gradient that bands into stripes, or run
text across a gradient that travels from near-black to near-white.

**Why:** 8-bit colour steps show as visible bands on big smooth areas;
grain dithers them away. Text contrast is decided by the worst point
under the words, so lightness travel behind text guarantees some words
fail.

## 5. Light-source mesh gradient

**Do:** Arrange blurred shapes light → mid → dark so colour spreads
from an implied light source; in code use layered radial gradients or
an exported raster, clipped to one surface, with a flat fallback.

**Don't:** Use a flat two-stop linear gradient and call it dimensional,
or scatter blurred colour blobs on every card as decoration.

**Why:** A linear ramp reads as a stripe; overlapping soft shapes read
as light falling on a surface. Live large-radius blur over scrolling
content is expensive, so bake or layer it instead. [Enhancement]

**Quick test:** Squint at the mobile crop — one light source should be
obvious, text still readable at the brightest point.

## Bad vs Good

**Bad:**

```html
background: linear-gradient(#2563EB, #FACC15);
```

**Good:**

```html
background: linear-gradient(#2563EB, #FACC15); background: linear-gradient(in oklch, #2563EB, #FACC15);
```

**Why the bad pattern fails:** sRGB mixing of complementary hues passes through grey, killing the middle.

## External audit additions (2026-12-20)

**Do:** Apply the [U2] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
