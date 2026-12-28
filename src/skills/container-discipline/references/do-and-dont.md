# Container discipline — do and don't

**Do:** Give a screen one visible container level for grouping, and let
spacing, dividers, and headings do the inner grouping.

```css
/* One panel, flat inside */
.panel        { border: 1px solid var(--line); border-radius: 12px; padding: 20px; }
.panel h3     { margin: 0 0 4px; }              /* type marks the group */
.panel .group + .group { border-top: 1px solid var(--line); margin-top: 16px; padding-top: 16px; }
.row          { display: flex; justify-content: space-between; padding: 10px 0; }
.row + .row   { border-top: 1px solid var(--line); }  /* hairline, not a card */
```

**Don't:** Wrap every group in its own bordered, rounded, shadowed card,
then wrap those cards in a panel, then the panel in a section card.

```css
.section-card { border: 1px solid #ddd; border-radius: 16px; padding: 16px; box-shadow: 0 4px 8px rgb(0 0 0/.08); }
.panel-card   { border: 1px solid #ddd; border-radius: 12px; padding: 16px; box-shadow: 0 4px 8px rgb(0 0 0/.08); }
.stat-card    { border: 1px solid #ddd; border-radius: 10px; padding: 12px; box-shadow: 0 4px 8px rgb(0 0 0/.08); }
/* 375px phone: content gets 375 − 2×(16+16+12) = 287px. Frames ate 23%. */
```

**Why:** A container claims "one separate thing." Stacked containers make
that claim at every level, so nothing reads as more separate than
anything else — and each level taxes width and height with its padding.
Grouping is usually already handled by proximity; the extra frames only
shrink the content.

## The nesting budget

**Do:** Cap visible containers at two deep (page → panel → content, or
page → cards as siblings). Need a third grouping? The outer layer goes
flat — spacing and a heading instead of a border.

**Don't:** Treat "wrap it in a card" as the default grouping move at
every level of the tree.

**Why:** Two levels already say "region" and "object." A third visible
frame adds no new meaning, only padding. [Enhancement] Invisible layout
wrappers don't count — the budget is about frames the eye sees, not DOM
depth.

## Earn every signal

**Do:** Choose per container which of border, fill, shadow, radius, and
padding it actually needs, and be able to say why. A list needs dividers;
a floating menu needs shadow; a distinct object may need a border.

**Don't:** Apply the full card recipe (border + fill + radius + shadow +
padding) to every group by reflex.

**Why:** Each signal is a claim about separation or elevation. Repeating
all five at every level flattens the hierarchy the signals exist to show.

## Flatten in order: spacing, dividers, type, tint

**Do:** First try proximity (tight inside a group, 2–3× gap between
groups), then a hairline divider, then a heading/label step. Use one
background tint step per region at most.

**Don't:** Reach for a bordered box first, or stack tint inside similar
tint until surfaces turn muddy and contrast needs re-checking per level.

**Why:** Spacing and dividers group at near-zero space cost. A card costs
border + radius + padding on all four sides, every time, at every depth.

## Card, section, panel, or row?

**Do:** Card = one distinct actionable object (product, post, task),
repeated as siblings. Section = named page region, heading + space.
Panel = one working surface holding a tool (chart + filters). List-row =
one of many homogeneous items sharing a container, divided by hairlines.

**Don't:** Make each settings row, stat, or form group its own card, or
put cards inside a card because the parent "needed structure."

**Why:** The four shapes mean different things to the user. A card per
row promises each row is an independent object; when it isn't, the
promise is noise and the padding is waste.

## Padding math, especially on mobile

**Do:** Compute innermost content width at 375px before nesting. Keep
frames to roughly 15% or less; on small screens drop the outermost
container's border/radius/padding first (full-bleed section).

**Don't:** Fix crowding by shrinking inner padding and font sizes while
keeping every frame.

**Why:** Padding compounds from both sides at every layer, and phones
have the least width to tax. Removing one frame returns more room than
shaving every padding value.

## Dashboards, forms, settings

**Do:** One panel per dashboard widget, flat inside (dividers + labels).
Forms grouped by heading and spacing inside at most one container.
Settings as hairline rows in flat sections.

**Don't:** Bordered stat cards inside a bordered dashboard panel, or a
card per field group inside a card-shaped form.

**Why:** These are the screens agents box most reflexively, and the ones
where density matters most. The outer panel already made the grouping
claim; inner boxes only repeat it.

## Exceptions

**Do:** Allow the extra layer where it is real: a modal floating over a
page, a selected/dragging state ring, media cards in a feed, kanban
cards on a board.

**Don't:** Use an exception as a licence to nest everywhere else.

**Why:** Exceptions work because they are visibly different from the
flat norm. If everything is nested, nothing is exceptional.

## Seamless default: the separation ladder

**Do:** Start with content directly on the background. Separate by
spacing first, then a type step, then one tint step. Add a hairline
only when rows are dense/homogeneous or tappable boundaries are
unclear without it; add a card only for a distinct actionable object
or a floating layer. For each line/box, say what breaks without it.

**Don't:** Card every section; or, told to drop cards, put a hairline
under every group instead. Both are boxing by reflex.

**Why:** Human-made native design reads as one continuous surface
organised by space and type. Lines and boxes are punctuation: used
everywhere, they stop meaning anything and the screen looks assembled
from parts instead of designed as a whole.

```text
Bad:  [card: title+rows] [card: title+rows] [card: button]
      or title/row/hairline/row/hairline/title/hairline/row…
Good: Title (type step)   rows spaced tight inside, wide gap between
      groups, one tint region where a tool surface is real,
      hairline only between dense tappable rows.
```

## Negative-reference examples (global illustrations)

Examples for any project — adapt by the necessity test, never copy
as a fixed template or absolute ban.

**Don't:** Box a transparent/cutout visual (illustration, product,
object asset with no background) inside a card. **Do:** Place it
directly on the screen background, grouped by spacing. **Why:** The
asset already blends; the card adds a frame claiming separation
nothing needs. Card only to crop/clip, give a backdrop legibility
requires, or bind visual + caption + actions as one tappable object.

**Don't:** Hairline under every list row and group heading. **Do:**
Separate rows by spacing, icon/title/meta structure, and type steps.
**Why:** When those already read as separate items, lines are noise.
Hairline only where dense homogeneous tappable rows would blur.

**Don't:** Card-on-card (section card → group card → row card).
**Do:** Keep the one level that is a distinct object; flatten the
rest to heading + space. **Why:** Only one level means "object";
the others tax padding and flatten hierarchy.

**Do (justified surface):** One hero/summary panel with distinct
state, data, or actions may be a real surface — flat inside.
**Don't:** Treat that as licence to box every section below it.
**Why:** Justification is per-surface; the hero earns its frame,
ordinary sections earn spacing and type.

```text
Bad:  [card: transparent visual]  row/hairline/row/hairline…
      [section card [group card [row card]]]
Good: visual on background · rows spaced, type-stepped ·
      one hero panel (flat inside) · sections = heading + space
```

## Bad vs Good

Bad: section card → panel card → stat cards, each bordered, rounded,
shadowed, and padded; on a phone the numbers sit in a 287px tunnel and
the screen is mostly frames.
Good: flat section with a heading, one panel (or none), stats separated
by spacing and hairlines, full content width preserved, one shadow only
where something truly floats.

## Quick test

1. Outline every bordered/filled surface: deepest stack ≤ 2.
2. Remove the weakest container's border/fill: grouping still reads from
   spacing, dividers, and headings — if yes, delete it for real.
3. Innermost content width at 375px: frames ≤ ~15%, content not pushed
   below the fold by stacked vertical padding.
4. Repeated rows share one container with hairlines; cards are distinct
   objects only.
5. [Enhancement] Nested radii concentric; shadow only on the topmost
   floating layer; contrast re-checked on tinted surfaces.
