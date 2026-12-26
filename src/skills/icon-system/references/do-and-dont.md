# Reference: Icon system — what to do, what not to do

How to choose and apply icons so a product looks like itself, and how
not to. Read this with `../SKILL.md`: the skill says when and what, this
reference explains how and why.

## 1. One set per product

**Do:** Pick one icon family and use it everywhere — navigation,
toolbars, lists, empty states.

**Don't:** Mix sets because one had a nicer trash can.

**Why:** Every set has its own stroke width, corner radius, and drawing
logic. Mixed sets put those logics side by side, and the eye reads the
seams as carelessness even when each icon is fine alone.

**Example:** Good — one family at one stroke across the app. Bad —
outline icons from one set, chunky filled icons from another, and a
duotone marketing icon in the settings list.

## 2. Choose for character

**Do:** Match the family to the product: a multi-weight set when app and
landing page must share one voice, a small clean set for a focused tool,
a huge set when obscure objects (a forklift) must exist, a light
editorial line for calm reading interfaces.

**Don't:** Ship the most common default set at default settings and
wonder why the app looks like every other app.

**Why:** The default is recognisable precisely because everyone ships
it. Character comes from a deliberate choice — and from verifying the
set's current size and licence before committing the product to it.

## 3. Match stroke to font weight

**Do:** Tune icon stroke so icons and their labels look drawn by the
same hand.

**Don't:** Pair light, refined text with heavy 2px icons, or bold text
with hairline icons.

**Why:** Stroke is visual weight. When icon weight and type weight
agree, the pair reads as one designed object; when they fight, both
look borrowed. This single adjustment makes a stock set look custom.

## 4. Style means state

**Do:** Use outline as the default and solid/filled for active or
selected, consistently. Keep duotone and decorative weights for
marketing surfaces.

**Don't:** Alternate filled and outline by taste within one screen.

**Why:** Users learn state language fast. If filled sometimes means
selected and sometimes means nothing, the signal dies and every icon
must be read from scratch.

## 5. Sizes on a grid

**Do:** Use a small size set (16, 20, 24) on the spacing grid, optically
centred in targets.

**Don't:** Scale icons to whatever size fits each spot.

**Why:** Consistent sizes create rhythm; arbitrary sizes create the
near-miss mess — icons almost the same size look like mistakes, not
choices.

## 6. Label what icons cannot say

**Do:** Give icon-only controls an accessible name, add tooltips or
visible labels for uncommon actions, and hide purely decorative icons
from assistive technology.

**Don't:** Assume a glyph is universal, or leave screen readers to guess
"button".

**Why:** Icon meanings are learned conventions, not universal language.
A labelled control works for everyone; an unlabelled one works only for
people who already know the app.

## Quick test

Cover the labels on a toolbar screenshot. If the icons share one stroke,
one style logic, and one size rhythm, the system is working. If three
drawing styles compete, no single icon redesign will fix it — the set
choice will.

## Bad vs Good

**Bad:**

```html
<button><svg>…</svg></button>
```

**Good:**

```html
<button aria-label="Delete row"><svg aria-hidden="true">…</svg></button>
```

**Why the bad pattern fails:** An unnamed icon button is announced as just 'button', unusable by screen reader.

## External audit additions (2026-12-20)

**Do:** Apply the [U3/U51/U58] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.

## Animated icons

**Do:** Animate an icon only when the motion says something — a check
drawing itself on save, a chevron rotating on expand — triggered by
hover, focus, or code, with a static variant as default and
`prefers-reduced-motion` respected. Import each icon individually so
the bundle carries only what ships.

**Don't:** Make every toolbar icon bounce on hover, loop decorative
motion, or import a whole multi-thousand-icon library for twelve glyphs.

**Why:** Motion everywhere is noise everywhere; one meaningful animation
reads as feedback, thirty read as a toy. Reduced-motion and static
fallbacks keep the meaning for users who opt out of movement.

```tsx
// Bad: whole library, always animating
import * as Icons from 'animated-icons'
// Good: one icon, static by default, animates on state change
import { CheckIcon } from 'animated-icons/check'
<CheckIcon animate={saved} />
```
