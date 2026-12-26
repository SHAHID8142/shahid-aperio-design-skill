# Reference: Alignment edges — what to do, what not to do

How to align a layout so it looks deliberate, and how not to. Read this
with `../SKILL.md`: the skill says when and what, this reference explains
how and why.

## 1. One main edge

**Do:** Give the screen one main left edge that most blocks share, with
two or three edges in total at most.

**Don't:** Let every block start at its own position — five blocks, five
left edges.

**Why:** Shared edges are the structure the eye uses to organise a
screen. Each extra edge is another line the eye must track; past three,
the screen reads as broken even when every block is well designed alone.

**Example:** Good — heading, paragraph, form, and button all starting on
one edge, cards indented one clear step. Bad — heading at 20px, text at
24px, form at 16px, button at 28px, nothing lining up.

## 2. Exact, or clearly offset

**Do:** Align edges exactly, or offset them by a clear step — 16px or
more on a typical scale — so the difference reads as a decision.

**Don't:** Leave edges 1–4px apart.

**Why:** A near miss is worse than a clear difference. The eye detects
the almost-alignment and reads it as carelessness; a clear offset reads
as hierarchy, such as an indent.

## 3. Edges on the spacing grid

**Do:** Place every edge on the spacing scale — an 8px grid gives 16,
24, 32, and so on — using tokens, not one-off values.

**Don't:** Nudge elements by eye to arbitrary positions like 19px or
27px.

**Why:** When every edge comes from the same small set of values, edges
coincide with each other automatically. Alignment becomes a property of
the system instead of a fresh decision per element.

## 4. Tables: text left, numbers right, decimals aligned

**Do:** Align text columns left and numeric columns right. Align money
and measurements on the decimal point, and use tabular numerals so every
digit has the same width.

**Don't:** Center numeric columns, left-align numbers of different
lengths, or use proportional numerals in data.

**Why:** Right-aligned numbers compare by magnitude at a glance — the
longest number is the biggest. Decimal alignment keeps units in one
column. Proportional digits change width per row, so even a right-aligned
column wobbles.

## 5. Nothing aligns with nothing

**Do:** Make every element share an edge with at least one other
element.

**Don't:** Drop an element at a position no other element uses.

**Why:** A shared edge is evidence of intention. An element aligned with
nothing looks placed by accident, and one accidental-looking element
makes the whole screen feel unfinished.

## 6. Align optically, not just mathematically

**Do:** Nudge icons, circles, and pointed or curved letterforms slightly
past the measured edge when they look off, and align mixed-size text on
its baseline.

**Don't:** Trust the pixel measurement when the eye disagrees — a play
triangle or an "O" mathematically flush with text still looks indented.

**Why:** People judge alignment by perceived edges, not bounding boxes.
Round and pointed shapes carry less visual weight at their extremes, so
they must overshoot slightly to look flush.

## 7. Mirror in RTL

**Do:** In right-to-left layouts, flip the main edge to the right and
mirror the alignment logic with it.

**Don't:** Keep left-edge alignment pinned in an RTL interface.

**Why:** Reading starts at the right in RTL; the main edge is the
reading edge. Alignment that ignores reading direction fights the
reader on every line.

## 8. Identical or very different

**Do:** Make any two sizes, colours, weights, or gaps either exactly the
same or clearly different — a heading at least 1.5× its body (24 over
16), greys identical or about 15 lightness points apart, gaps equal or
roughly doubled. Give each property three or four distinct levels and
use only those.

**Don't:** Leave near misses anywhere: 18px heading over 16px body, two
near-twin greys, a 12px gap beside a 14px gap, seven almost-identical
levels of anything.

**Why:** A difference under about 10% does not read as a decision; it
reads as an error (Robin Williams, 1994). Clear contrast is how hierarchy
is seen. Near contrast is how sloppiness is seen — the same near-miss
logic as misaligned edges, applied to every property. Separation never
excuses unreadable text: contrast ratios for accessibility still apply.

**Example:** Good — 16px body, 24px heading, 40px title; one grey for
secondary text, clearly lighter than primary. Bad — 16, 18, 20, 22px
text sizes and three greys nobody can tell apart, so nothing leads.

## Quick test

Draw vertical lines through every left edge in a screenshot. One strong
line, at most two weaker ones, and no pair of lines a few pixels apart:
that screen is aligned. A comb of near-miss lines is the mess you were
feeling but could not name.

## Sidebar titles and icons share one edge

**Do:** Start side-menu group titles at the icons' left edge, ignoring
where the hover highlight box begins. Measure title-to-icon offset: 0px.

**Don't:** Align titles to the grey highlight background, leaving them
sticking out past the icons below.

**Why:** The eye follows the vertical edge formed by icons and titles.
Two competing edges a few pixels apart read as a mistake — the classic
near-miss this skill exists to prevent.

## Bad vs Good

**Bad:**

```html
<h3 style="margin-left:18px">Group</h3><!-- icons at 16px -->
```

**Good:**

```html
<h3 style="margin-left:16px">Group</h3><!-- icons at 16px -->
```

**Why the bad pattern fails:** A 2px near-miss reads as a rendering bug, not a design choice.

## Visual center, not measured center

**Do:** Lift a lone centered block about 5% of the height; rest a dialog
near 45% from the top; balance a triangle one third up from its base;
give framed art more margin below than above. Judge on screen.

**Don't:** Park everything at exact 50% and call it centered — it reads
as sinking. Don't apply the lift on small screens where space is tight.

**Why:** The eye's center sits above the measured one; optical placement
is what users actually perceive as centered.

**Bad:**

```css
.dialog { top: 50%; transform: translateY(-50%); } /* reads as sinking */
```

**Good:**

```css
.dialog { top: 45%; transform: translateY(-50%); }
```
