# Reference: Table density — what to do, what not to do

How to design density presets for tables and lists, and how not to. Read
this with `../SKILL.md`: the skill says when and what, this reference
explains how and why.

## 1. Move three things together

**Do:** Define each preset as coupled tokens — row height, cell padding,
and font size changing as one set.

**Don't:** Shrink only the font and call it density.

**Why:** Row height is mostly padding. Smaller text in the same tall row
gains no rows per screen; it just leaves empty air around tiny text.
Density is a spacing decision with a type component, not a type
decision alone.

**Example:** Good — comfortable 48px rows / 16px text, compact 40/14,
dense 32/13, padding stepping with each. Bad — a "compact" toggle that
drops text to 12px inside unchanged 48px rows.

## 2. Three presets, no slider

**Do:** Offer comfortable, compact, and dense — three named, designed
choices.

**Don't:** Offer a continuous density slider.

**Why:** Nobody wants to drag a slider hunting for a readable table, and
fifty unnamed stops cannot be designed, tested, or remembered. Three
presets cover the real spread of preference; large products ship
exactly this shape.

## 3. Tables and lists, never forms

**Do:** Apply density to tables, lists, and inboxes. Keep forms at
comfortable targets and readable type whatever the setting.

**Don't:** Let a density preference cramp inputs, labels, and buttons.

**Why:** In a table, density trades comfort for overview. In a form,
the same trade buys errors: smaller targets are harder to tap and
smaller text is harder to proofread before submitting.

## 4. Save per user, per view

**Do:** Persist the choice per user and per view.

**Don't:** Store one global density for the whole app.

**Why:** The same person wants a dense invoice table for scanning
numbers and a comfortable inbox for reading. One global setting forces
them to re-choose on every screen, so they stop choosing and live with
the wrong one.

## 5. Default from the pointer

**Do:** Start touch screens comfortable and mouse-driven screens
compact. Keep row actions at a usable target size and text readable
even in the densest preset, and respect zoom and text scaling.

**Don't:** Ship one default for every device, or let dense shrink
targets below what a finger can hit.

**Why:** A finger is wider and less precise than a cursor; row height is
target height. Density is a preference, but usability floors are not
negotiable by preset.

## 6. Change spacing, not structure

**Do:** Keep columns, alignment, sticky headers, and row actions stable
across presets, and preserve scroll position and selection when
switching.

**Don't:** Reflow the table, drop columns, or jump the scroll position
when density changes.

**Why:** The user changed how much they see, not what they are looking
at. Losing their place punishes the exact adjustment meant to help them
scan.

## Quick test

Count rows per screen in each preset: the steps should be obvious, text
readable at every step, and the row you were reading still on screen
after switching. Then open a form — it should look exactly as before.

## Bad vs Good

**Bad:**

```html
<tr style="height:28px"><td><button style="height:20px">Edit</button></td></tr>
```

**Good:**

```html
<tr class="density-dense"><td><button class="target-44">Edit</button></td></tr>
```

**Why the bad pattern fails:** Dense rows with tiny targets trade a settings feature for mis-taps.

## External audit additions (2026-12-20)

**Do:** Apply the [U57] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
