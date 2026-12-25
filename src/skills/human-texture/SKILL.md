---
name: human-texture
description: Add human texture: grain, hand marks, print imperfections so work reads made by a person. Use when a screen must not look AI-made.
---

# Human texture

Imperfection is proof a person made it: grain, texture, and the human hand differentiate from perfect AI gradients.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Brand, hero, poster, and editorial surfaces.
- Work that must not read as AI-generated.
- Choosing an aesthetic direction with a material reference.

**Do NOT use when:** dense admin/data UI (keep those clean; see `dashboard-overview`, `table-density`) or gradient mechanics (use `gradient-color`).

## Rules

1. **Name a material reference.** Risograph, clay, porcelain, matchbox art, spray paint, hand-drawn scrawl: a real process gives rules; an adjective gives mush. Half of 'new' aesthetics are old processes returning.
2. **Add controlled imperfection.** Grain, slight misregistration, uneven edges, visible hand marks — deliberate and consistent, never random noise over everything.
3. **Texture carries the brand, layout stays disciplined.** Imperfection in surface, not in alignment, spacing, or type hierarchy (see `alignment-edges`, `typography-scale`).
4. **Contrast with clean AI defaults.** Perfect gradients, flawless faces, and symmetric layouts read machine-made; one human layer breaks that read (see `gradient-color` for dirty-gradient technique).
5. **Keep text legible over texture.** Texture behind type must pass contrast (WCAG AA) and never fight reading; test at final size (see `color-system`).
6. **One texture system per surface.** Mixing risograph grain + holographic foil + clay shadows is costume, not craft.
7. [Enhancement] Print-origin textures (risograph, letterpress, screen print) suit print-adjacent brands: the medium of the business becomes the look of the site.

**External audit additions (2026-12-20):**
- [U50/U56] Texture budget: one family per page, opacity caps, never animated, `pointer-events:none`, contrast verified on the textured result; grain applied in code, not baked into generated imagery.


- **Fluted glass as material (merged from Charles Liu reel, posted 2026-12-23):** ribbed-glass distortion over one photo, type sharp above it — a human-made material cue for hero/poster surfaces. Mechanics and limits live in `image-code-treatments`.
- **Texture budget.** Opacity at most 0.08 page, 0.15 plate, 0.05
  or nothing under body text; low-frequency wash at most 0.12 with
  contrast measured on the result; aria-hidden, no image requests
  (data-URI only); halftone never over type; misregistration 1-3px,
  one focal word, settle once; deckle one edge, one class. Affinity
  rule: texture only where the lineage earns it, never modern-minimal
  ambience.

## Checklist

- [ ] Material reference named, with its process rules
- [ ] Controlled imperfection, consistent across surface
- [ ] Layout/type discipline intact under texture
- [ ] Contrast over texture passes AA at final size
- [ ] One texture system, not a costume mix

## Anti-patterns

- Grain filter slapped over a generic SaaS hero.
- Texture destroying text contrast.
- Three aesthetics fighting on one page.
- Imperfection in alignment instead of surface.

## Verify

1. Squint test: surface reads human-made, hierarchy still instant
2. Contrast-check all text over texture at final size
3. Remove the texture: if nothing changes, it was decoration, not system
4. 375px: texture scales without moiré or muddiness

## Source

Denny Kurien (Facebook reel, extracted 2026-12-20 by browser watch, signed-out mobile viewport; caption/on-screen text read, narration not transcribed). Source listed 10 aesthetics; items 6 and 9 were not captured and are not invented here. Rewritten in own words; additions beyond the source are marked `[Enhancement]`.
