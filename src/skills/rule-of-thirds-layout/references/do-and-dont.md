# Reference: Rule of thirds — what to do, what not to do

How to compose a layout with thirds, and how not to. Read this with
`../SKILL.md`: the skill says when and what, this reference explains how
and why.

## 1. Put the subject on an intersection

**Do:** Divide the frame 3×3 in your head and place the main subject on
one of the four intersections. Pick one primary intersection and let
everything else support it.

**Don't:** Default to dead center, and don't place two subjects on
opposite intersections as equals.

**Why:** Center is where the eye rests and stops; an intersection is
where the eye lands and keeps moving through the frame. Two competing
focal points cancel each other, and the layout has no leader.

**Example:** Good — a product shot sitting on the left third, headline
in the open right two thirds. Bad — product dead center, headline above
it, equal empty space on both sides saying nothing.

## 2. Split unequal: 1/3 + 2/3

**Do:** In a two-part section, give one side a third and the other two
thirds. Text usually takes the larger side, with a readable line length;
media or a supporting element takes the smaller.

**Don't:** Split 50/50 by habit.

**Why:** Equal halves claim equal importance, so the eye doesn't know
where to start. An unequal split is a decision made visible: this side
matters more. Hierarchy you can see is hierarchy you don't have to read.

## 3. Horizontal lines at a third

**Do:** Place horizons, image edges, and dividers at a third of the
height — upper third for weight below, lower third for weight above.

**Don't:** Let a horizon or divider sit at exactly half height by
default.

**Why:** A halfway line cuts the frame into two competing rectangles.
A third gives one area dominance and the other room to breathe, which is
what makes an image feel composed instead of sliced.

## 4. Give faces and products look room

**Do:** Sit a face or product on a vertical third with the open two
thirds in the direction it faces or points. For portraits, keep the eye
line near the upper horizontal third.

**Don't:** Trap a subject facing into the nearest edge, or leave a band
of dead space above a head with eyes at half height.

**Why:** Viewers follow a gaze. Space in the facing direction feels like
room to move and think; space behind the head feels like a wall. The
composition either agrees with the subject or fights it.

## 5. Recompose for mobile, don't inherit the crop

**Do:** When the frame narrows and the split stacks, keep the subject
first, preserve the look-room direction, and re-check the intersection
placement in the stacked frame.

**Don't:** Reuse the desktop crop and let the subject land centered, cut,
or facing into an edge by luck.

**Why:** Thirds are relative to the frame. A new frame is a new
composition; inheriting the old one is how a deliberate desktop layout
becomes an accidental mobile one.

## 6. Center on purpose, or not at all

**Do:** Center a single symmetric object, a logo, centered hero type, an
empty state, a form, or a data table — symmetry is the point there.

**Don't:** Force thirds onto symmetric content, and don't center
multi-element layouts just because centering is easy.

**Why:** Thirds are a convention for creating hierarchy among elements,
not a law. Centering is a strong statement of balance and formality;
spend it where balance is the message, not as a default.

## 7. Balance the weights

**Do:** Judge a layout by visual weight — size, darkness, saturation,
and distance from the centre (Arnheim, 1954). Use a small bright accent
as counterweight to a grey block three or four times its size, remember
the lever rule (twice as far from centre needs half the weight), and
keep more mass in the lower half so the screen looks grounded.

**Don't:** Balance by counting elements, or pile everything heavy on one
side until the screen tips over.

**Why:** The eye feels weight, not inventory. One dark block can
outweigh five light ones, and a bright accent outweighs its area.
Faces and text carry extra weight too. Fold the screen in half: if one
half holds more than about 60% of the dark mass, it will feel lopsided
no matter how tidy the grid is. Deliberate imbalance is an editorial
device; in product UI it reads as a mistake. Recheck after mobile
stacking and in dark mode, where bright areas gain weight.

## Quick test

Screenshot the section, overlay a 3×3 grid, and ask three questions:
Is the subject on an intersection? Is the split visibly unequal? Does
the open space agree with the subject's direction? Three yeses means the
composition is working; any no is a specific, fixable decision.

## Bad vs Good

**Bad:**

```html
<div style="display:grid;grid-template-columns:1fr 1fr">…</div>
```

**Good:**

```html
<div style="display:grid;grid-template-columns:1fr 2fr">…</div>
```

**Why the bad pattern fails:** A dead-centre 50/50 split is static; the eye finds no entry point.
