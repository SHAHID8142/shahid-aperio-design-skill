---
name: elevation-shadow-system
description: Build one elevation shadow scale: single light source, blur double the drop, softer as elements rise. Use when defining shadows.
---

# Elevation shadow system

Tier 1 foundation. Shadows tell the eye how high each surface floats and
where the light is. One light source for the whole interface, one number
per elevation height, and the values stored as tokens — that is the whole
system. Components that each invent their own shadow look like they were
photographed in different rooms.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Defining the shadow/elevation scale for a design system or a new build.
- Cards, menus, popovers, or dialogs cast shadows in inconsistent
  directions, sizes, or darkness.
- Adding a new floating layer and needing its shadow derived, not guessed.

**Do NOT use when:** setting the token architecture itself (use
`design-tokens`), menu or dialog behaviour (use `menus-and-popovers` and
`modals-and-drawers`), or dark-theme surfaces beyond shadow strength (use
`dark-mode-craft`).

## Rules

1. **One light source for the whole UI.** Every shadow falls in the same
   direction, as if lit by a single lamp. Straight down — horizontal offset
   zero — is the safe default.
2. **Inconsistent directions break the scene.** If one component's shadow
   falls left and another's falls right, the components look unrelated, no
   matter how well each shadow is drawn on its own.
3. **One number per elevation height.** Choose the vertical drop for the
   level; set the blur to double the drop. Height is the only decision —
   blur is derived, never picked separately.
   - [Enhancement] Blur = 2× drop is a heuristic that produces a coherent
     scale, not a law of optics; adjust the ratio once, globally, if the
     product's surfaces demand it — never per component.
4. **Use the three-step scale as the starting ladder.** Card:
   `0 4px 8px`. Menu: `0 12px 24px`. Dialog: `0 24px 48px`. Each step
   roughly triples the height of the one below, so layers read as clearly
   separated planes.
5. **Higher means larger drop and softer blur together.** As an element
   rises, its shadow moves further down and spreads softer at the same
   time. Raising the drop while keeping a tight blur looks like a hard
   sticker, not a floating surface.
6. **Higher elements cast lighter shadows.** Reduce shadow opacity at each
   step up the ladder, so the biggest shadows are also the faintest. The
   source specifies the direction — lighter as height grows — but not exact
   opacity values; choose them for your surfaces and record them in the
   tokens.
   - [Enhancement] As an illustrative starting point only, something like
     0.16 → 0.12 → 0.08 across card/menu/dialog shows the intended falloff;
     tune against real backgrounds and text contrast.
7. **Each level is two shadows, not one.** A tight, darker contact shadow close under the surface plus a wide, soft ambient shadow further out (merged from NextGOC reel, posted 2026-12-25). A single blur reads fake. [Enhancement] Both layers derive from the level's one height number — contact drop/blur smaller, ambient larger — and both are stored in the level token, so the one-number rule above still holds.
8. **Store the scale in design tokens; never guess per component.** Each
   elevation level is one named token (see `design-tokens`) that components
   reference. A new layer picks the token for its height; it does not
   author a new shadow.
9. [Enhancement] **Decide spread deliberately.** The source scale uses no
   spread term; if a surface needs one (for example a slight negative
   spread to keep a large blur from washing out), set it per token level,
   not per component.
10. [Enhancement] **Tint the shadow from the surface hue.** Pure black
   shadows grey out coloured surfaces; deriving the shadow colour from the
   background/surface hue keeps elevation feeling like shade rather than
   dirt. Keep the tint consistent across the scale.
11. [Enhancement] **Dark mode needs weaker shadows plus lightness.** On dark
    surfaces shadows nearly vanish, so elevation there is carried mainly by
    lighter surface fills, with shadows reduced rather than copied from
    light mode (see `dark-mode-craft`).
12. [Enhancement] **Pressed states go inset.** A pressed/active control can
    swap its drop shadow for an inset shadow to read as pushed into the
    surface; keep the same light direction so the scene stays coherent.
13. [Enhancement] **Respect small screens and user settings.** A dialog
    that fills most of a phone screen needs less shadow than a floating
    desktop dialog; under forced-colours or reduced-transparency settings,
    elevation must still read through borders/outlines when shadows are
    removed or flattened.
14. **Reserve unclipped shadow bleed margin (issue #2).** Around floating
    surfaces (FAB, popover, menu) and wrap-content native overlay windows,
    every ancestor/window bound must leave at least vertical drop + blur
    spread of unclipped space on the shadow side (blur reach on the other
    sides), so the shadow fades to zero alpha before any container edge.
    Padding smaller than that clips the soft shadow into a harsh
    rectangular mask — the tell is a straight shadow edge. Fix by growing
    the window/container or insetting the surface, never by shrinking the
    shadow token.
15. **Hardware elevation needs an opaque fill (issue #2).** Never apply a
    platform elevation shadow (Compose `shadowElevation`, Android
    `elevation`) to a transparent/translucent surface fill: the shadow
    bleeds through the surface as muddy grey. Pair elevation with an
    opaque fill, or drop hardware elevation and draw layered contact +
    ambient shadows (rule 7) under an opaque shape. Verify floating
    surfaces on both light and dark backgrounds.

## Checklist

1. One light source chosen; every shadow in the UI falls the same
   direction (straight down unless there is a deliberate reason).
2. Each elevation level defined by one drop number, blur = 2× drop.
3. Each token carries both layers: tight contact + wide soft ambient.
4. Ladder in place: card `0 4px 8px`, menu `0 12px 24px`, dialog
   `0 24px 48px`, or a documented equivalent scale.
5. Higher levels have larger drop, softer blur, and lower opacity together.
6. Exact opacities chosen, recorded in tokens, and not attributed to the
   source, which did not specify them.
7. All shadows referenced from named tokens; no component-level shadow
   values invented inline.
8. [Enhancement] Spread, shadow tint, dark-mode treatment, inset pressed
   states, small-screen dialogs, and forced-colours/reduced-transparency
   fallbacks decided at token level.
9. Floating surfaces/overlay windows have unclipped bleed margin ≥ drop +
   blur spread; no straight shadow edge at any container bound.
10. No hardware elevation on transparent fill; elevated surfaces opaque.

## Anti-patterns

- Each component with its own shadow direction, so the screen looks lit by
  several lamps at once.
- Picking blur independently of drop, producing tight dark blobs under
  high dialogs or huge soft halos under resting cards.
- Making higher shadows darker as well as bigger, so dialogs sit in a black
  pit instead of floating.
- One shadow value reused for card, menu, and dialog alike, flattening the
  layer hierarchy the shadows exist to show.
- Shadow values scattered inline across components, drifting a few pixels
  and a few percent at a time until no two surfaces match.
- [Enhancement] Copying light-mode shadows unchanged into dark mode, where
  they either disappear or turn into muddy outlines.
- [Enhancement] Relying on shadow alone to separate a surface, with no
  border or fill difference to survive forced-colours mode.
- Wrap-content overlay/FAB container tighter than drop + blur: shadow
  clipped into a rectangular mask with a straight edge.
- Hardware elevation shadow on a transparent fill: muddy grey bleed
  through the surface.

## Verify

1. Screenshot a screen containing a card, an open menu, and a dialog:
   all shadows fall the same direction, and height order reads at a glance
   — dialog highest and faintest, card lowest and tightest.
2. Grep the codebase for raw shadow values outside the token definitions:
   none; every component references an elevation token.
3. Check each token: blur equals double the vertical drop, opacity
   decreases as drop increases.
4. [Enhancement] Toggle dark mode and forced-colours/reduced-transparency:
   layers remain distinguishable by fill/border when shadows weaken or
   vanish; check the dialog shadow at phone width.
5. Every floating surface/overlay window on light and dark backgrounds:
   shadow reaches zero alpha before all container edges (no straight
   clipped edge), and no grey bleed shows through the surface fill.

## Source

Design Motion, Facebook reel
https://www.facebook.com/reel/1499501438916518/ posted 2026-12-23; caption
and transcript read complete. Exact shadow opacities were not specified in
the source and are not attributed to it. Additions beyond the source
lesson are marked [Enhancement]. Layered contact+ambient shadow
composition merged from NextGOC reel https://www.facebook.com/reel/1152977117654116/
posted 2026-12-25, caption+transcript read. Rules 14–15 merged from
agent-feedback issue #2 (field gap, Compose/WindowManager/CSS; evidence
developer.android.com Compose graphics, accessed 2026-12-28).
