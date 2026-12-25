# Reference: Human texture — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Name a material reference.

**Do:** Risograph, clay, porcelain, matchbox art, spray paint, hand-drawn scrawl: a real process gives rules; an adjective gives mush. Half of 'new' aesthetics are old processes returning.

**Don't:** Grain filter slapped over a generic SaaS hero.

**Why:** Imperfection is proof a person made it: grain, texture, and the human hand differentiate from perfect AI gradients.

## 2. Add controlled imperfection.

**Do:** Grain, slight misregistration, uneven edges, visible hand marks — deliberate and consistent, never random noise over everything.

**Don't:** Texture destroying text contrast.

**Why:** Imperfection is proof a person made it: grain, texture, and the human hand differentiate from perfect AI gradients.

## 3. Texture carries the brand, layout stays disciplined.

**Do:** Imperfection in surface, not in alignment, spacing, or type hierarchy (see `alignment-edges`, `typography-scale`).

**Don't:** Three aesthetics fighting on one page.

**Why:** Imperfection is proof a person made it: grain, texture, and the human hand differentiate from perfect AI gradients.

## 4. Contrast with clean AI defaults.

**Do:** Perfect gradients, flawless faces, and symmetric layouts read machine-made; one human layer breaks that read (see `gradient-color` for dirty-gradient technique).

**Don't:** Imperfection in alignment instead of surface.

**Why:** Imperfection is proof a person made it: grain, texture, and the human hand differentiate from perfect AI gradients.

## 5. Keep text legible over texture.

**Do:** Texture behind type must pass contrast (WCAG AA) and never fight reading; test at final size (see `color-system`).

**Don't:** Skip this rule when inconvenient.

**Why:** Imperfection is proof a person made it: grain, texture, and the human hand differentiate from perfect AI gradients.

## 6. One texture system per surface.

**Do:** Mixing risograph grain + holographic foil + clay shadows is costume, not craft.

**Don't:** Skip this rule when inconvenient.

**Why:** Imperfection is proof a person made it: grain, texture, and the human hand differentiate from perfect AI gradients.

## 7. Rule 7

**Do:** [Enhancement] Print-origin textures (risograph, letterpress, screen print) suit print-adjacent brands: the medium of the business becomes the look of the site.

**Don't:** Skip this rule when inconvenient.

**Why:** Imperfection is proof a person made it: grain, texture, and the human hand differentiate from perfect AI gradients.

## Bad vs Good

**Bad:**

```html
<section class="hero gradient-perfect"><!-- flawless AI look --></section>
```

**Good:**

```html
<section class="hero risograph"><!-- grain + misregistered accent, disciplined grid --></section>
```

**Why the bad pattern fails:** Perfectly clean output now signals machine-made; controlled imperfection signals a person.

## Quick test

1. Squint test: surface reads human-made, hierarchy still instant
2. Contrast-check all text over texture at final size
3. Remove the texture: if nothing changes, it was decoration, not system
4. 375px: texture scales without moiré or muddiness

## External audit additions (2026-12-20)

**Do:** Apply the [U50/U56] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
