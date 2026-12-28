# Elevation shadow system — do and don't

**Do:** Pick one light source and let every shadow fall the same way.
Straight down is the safe default.

```css
--shadow-card:   0 4px 8px rgb(0 0 0 / 0.16);
--shadow-menu:   0 12px 24px rgb(0 0 0 / 0.12);
--shadow-dialog: 0 24px 48px rgb(0 0 0 / 0.08);
```

(Opacities above are an illustrative falloff — the source specifies lighter
as height grows, not exact values. [Enhancement] Tune them per product.)

**Don't:** Let each component choose its own direction and strength.

```css
.card   { box-shadow: -6px 2px 4px rgb(0 0 0 / 0.3); }
.menu   { box-shadow: 8px 8px 10px rgb(0 0 0 / 0.25); }
.dialog { box-shadow: 0 2px 30px rgb(0 0 0 / 0.4); }
```

**Why:** Shadows are lighting, not decoration. Mixed directions mean mixed
lamps, and components lit by different lamps look unrelated even when each
shadow is fine alone.

## One number per height

**Do:** Choose the vertical drop for a level; set blur to double the drop.
Card 4 → blur 8, menu 12 → blur 24, dialog 24 → blur 48.

**Don't:** Tune drop and blur as two independent dials per component.

**Why:** One decision per level keeps the ladder coherent and makes new
levels trivial to derive. [Enhancement] The 2× ratio is a heuristic, not a
law — if you change it, change it once for the whole scale.

## Higher, softer, lighter

**Do:** As elements rise, grow the drop, soften the blur, and reduce the
opacity together. The dialog's shadow is the largest and the faintest.

**Don't:** Make the highest layer's shadow the darkest, or keep a tight
blur under a big drop.

**Why:** A high surface is further from its shadow's plane, so the shadow
spreads and fades. Big-plus-dark reads as a hole; big-plus-tight reads as a
sticker.

## Tokens, not guesses

**Do:** Store each level as a named design token and have components
reference the token for their height.

**Don't:** Paste shadow values inline wherever a surface needs one.

**Why:** Inline values drift. Tokens make the scale auditable in one place
and guarantee the card on one screen matches the card on every other.

## Beyond the source lesson

- [Enhancement] Spread: the source scale uses none; add it per token level
  only, for example a slight negative spread to contain a large blur.
- [Enhancement] Tint: derive shadow colour from the surface hue instead of
  pure black, which greys out coloured surfaces.
- [Enhancement] Dark mode: shadows weaken or vanish on dark fills, so
  carry elevation with lighter surfaces and reduced shadows.
- [Enhancement] Pressed states: swap to an inset shadow, same light
  direction, to read as pushed in.
- [Enhancement] Small screens and settings: a near-full-screen phone
  dialog needs less shadow; forced-colours and reduced-transparency modes
  need borders/fills to keep layers separable without shadows.

## Bad vs Good

Bad: card shadow falling left, menu shadow falling right, dialog shadow
small, tight, and near-black; values invented inline per component.
Good: one downward light, card `0 4px 8px`, menu `0 12px 24px`, dialog
`0 24px 48px`, opacity falling as height rises, all from named tokens.

## Quick test

1. Card, menu, and dialog on one screen: same shadow direction, height
   order obvious at a glance.
2. Each token's blur is double its drop; opacity decreases up the ladder.
3. No raw shadow values outside the token definitions.
4. [Enhancement] Dark mode and forced-colours: layers still separable.

## Merged: layered shadows (NextGOC, 2026-12-25)

**Do:** Two shadows per level — tight darker contact + wide soft ambient, both derived from the level's height number and stored in its token.

**Don't:** One single blur per level; it reads fake, like a sticker.

**Why:** Real light makes a sharp contact shadow and a diffuse ambient one at the same time.

## Merged: bleed margin + opaque fill (issue #2, 2026-12-28)

**Do:** Give floating surfaces and wrap-content overlay windows unclipped
room of at least drop + blur spread on the shadow side, so the shadow
fades out before the container edge. Pair hardware elevation
(`shadowElevation`/`elevation`) only with an opaque fill.

```css
/* menu token 0 12px 24px → reserve ≥36px below, ≥24px other sides */
.overlay-window { padding: 24px 24px 36px; overflow: visible; }
```

**Don't:** Wrap a floating button in a tight wrap-content window, or put
elevation on a transparent fill.

**Why:** A container bound inside the blur clips the soft shadow into a
straight-edged rectangle; a transparent fill lets the hardware shadow
bleed through as muddy grey. Check on light and dark backgrounds.

## Merged: layer order + state matrix (issue #3, enhanced 2026-12-28)

**Do:** State layer outside bleed padding, padding outside shadow/clip/fill.

```kotlin
// Good: alpha layer bounds include padding + shadow
Modifier
    .graphicsLayer { alpha = idleAlpha }        // outermost: fade
    .padding(bleed)                              // > 2× ambient blur + drop
    .shadow(elevation, shape)                    // shadow takes the shape
    .clip(shape)                                 // clip rounds content only
    .background(opaqueFill, shape)
```

**Don't:** Fade inside the padding, or clip outside the shadow.

```kotlin
// Bad: alpha < 1 forces an offscreen layer bounded by the inner box;
// the circular shadow square-clips only while idle/dimmed
Modifier.padding(bleed).graphicsLayer { alpha = idleAlpha }.shadow(elevation, shape)
// Bad: clip amputates everything outside it, shadow included
Modifier.clip(shape).shadow(elevation)
```

**Why:** Alpha below 1 (and blur/render effects, blend, mask) rasterises
into an offscreen layer whose bounds are whatever the chain/tree gives
it at that position. Web mirror: `opacity < 1` / `transform` / `filter`
/ `clip-path` create a stacking context, and any ancestor
`overflow: hidden/auto` clips the shadow — wrapper outside the bleed
padding, overflow chain visible, or `overflow-clip-margin`.

### State matrix — check every row, not just rest

| State | Shadow behaviour | Trap |
| --- | --- | --- |
| Idle/dimmed | Fades with surface | Alpha layer inside padding square-clips it |
| Mid-fade | Crosses alpha = 1 | Offscreen toggles; edge appears only in transit |
| Pressed | Drops or goes inset | Ripple clipped to shadow instead of shape |
| Hover/focus | Rises one level | Bleed sized for rest, max elevation clips |
| Disabled | Flattened + dimmed | Shadow still implies tappable; label illegible |
| Dragged/lifted | Grows with scale | Scale also scales drop/blur past the margin |
| Rotated | Rotates or stays world-aligned — choose | Diagonal footprint exceeds resting bleed |
| Dark / reduced transparency | Weaker, fill/border carries | Copied light shadow vanishes or muddies |

[Enhancement] Bleed padding is transparent but still a window: restrict
the touchable region to the surface so padding never eats taps meant
for the app beneath. `box-shadow` follows the border box;
`filter: drop-shadow()` follows the alpha mask and creates a stacking
context — pick per shape, knowingly.
