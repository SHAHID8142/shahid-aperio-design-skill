# Reference: Whitespace proximity — what to do, what not to do

How to place white space so grouping is obvious, and how not to. Read
this with `../SKILL.md`: the skill says when and what, this reference
explains how and why.

## 1. Labels belong to their field

**Do:** Keep the gap between a label and its field at least 2–3× smaller
than the gap above the label — for example 8px under the label, 24px
above it, expressed on your spacing-token scale.

**Don't:** Use equal gaps above and below every label.

**Why:** The eye groups by closeness before it reads a word. A label
equidistant from two fields belongs to both, so the reader must stop and
reason about something the spacing should have answered instantly.

**Example:** Good — "Email" tight above its input, a clear larger gap
before "Password". Bad — perfectly even rhythm down the form, every
label floating between two fields.

## 2. Headings belong to what follows

**Do:** Give a section heading at least twice as much space above it as
below it.

**Don't:** Center a heading in whitespace with equal space on both
sides.

**Why:** A heading is a label for the content under it. Space above
separates it from the previous section; tight space below attaches it to
its own. Equal space makes it float, and readers attach it to whichever
section they read first — often the wrong one.

## 3. Keep label and value connected

**Do:** On wide rows, bring label and value closer, align values in one
consistent column, connect the pair with leader dots or a hairline, or
stack the value under the label.

**Don't:** Strand a label on the far left and its value on the far right
with an empty middle and no guide.

**Why:** Across a wide gap the eye loses the row. Readers match the
wrong value to the wrong label, especially in settings lists and spec
tables where every row looks alike. A connector or a stack removes the
guessing.

## 4. The button belongs to the form

**Do:** Place the primary button a short gap under the last field,
aligned with the fields. For long forms or mobile flows, a sticky action
bar is fine if it still reads as the form's action.

**Don't:** Pin the submit button in a far corner, far from the fields it
submits, with nothing connecting them.

**Why:** Proximity is ownership. A button beside the fields clearly acts
on them; a button exiled to a corner belongs to nothing, and users hunt
for how to finish the form they just filled.

## 5. Captions hug their image

**Do:** Put a caption at half the gap to its photo, figure, or chart —
or less — compared with the gap to the next paragraph.

**Don't:** Leave a caption equidistant between its image and the text
below.

**Why:** An equidistant caption can be read as the first line of the next
paragraph. Tight to the image, it is unmistakably the image's voice.

## 6. Errors hug their field

**Do:** Sit error and help text tight under its own field, closer than
the next label below it.

**Don't:** Let an error message float midway between two fields.

**Why:** An error midway between fields accuses both. Tight under its
field, it accuses exactly one — the one the user must fix.

## 7. Space first, boxes second

**Do:** Group related controls with smaller gaps and separate groups with
larger gaps before reaching for borders, cards, or dividers.

**Don't:** Wrap everything in bordered boxes to fix grouping that
spacing left ambiguous.

**Why:** Borders add visual noise everywhere to solve a problem spacing
solves silently. When spacing carries the grouping, the few borders that
remain actually mean something.

## 8. Leave room for the eye to start

**Do:** Leave roughly 30–50% of a marketing, editorial, or product
screen empty, and give the most important element at least twice the
gap used anywhere else.

**Don't:** Fill every pixel because the space is there, or give every
element the same modest gap.

**Why:** Empty space is not wasted; it is the entry point. The eye
starts where there is room, then travels to what the room surrounds.
Importance shown by isolation reads instantly, before size or colour
register. The exception is genuinely data-dense screens — dashboards
and tables may run tighter, but their grouping ratios must survive.

**Example:** Good — a headline and one button in a field of white.
Bad — the same headline competing with six badges, three cards, and a
banner, all touching.

## 9. Around a group beats inside a group

**Do:** Make the space around a group at least twice the space inside
it, and decide macro space (between sections) separately from micro
space (inside components).

**Don't:** Use one gap value at every level of the layout.

**Why:** Proximity is relative (Wertheimer, 1923). A group only reads
as a group when the space separating it from neighbours clearly exceeds
the space holding it together.

## 10. Narrow the column

**Do:** Cap body text at 45–75 characters per line and let the rest of
a wide container stay empty.

**Don't:** Stretch paragraphs to fill the full width of a wide screen.

**Why:** Past about 75 characters the eye loses the return path to the
next line; below 45 it stumbles word to word (Bringhurst). The empty
space beside a narrow column is not missing content — it is what makes
the text readable.

## 11. Remove before shrinking

**Do:** When a layout runs out of room, remove one element before
shrinking any gaps. On mobile, protect proportionally more breathing
room around the main element.

**Don't:** Compress every gap a little to squeeze everything in.

**Why:** Shrinking gaps destroys grouping everywhere at once; removing
one element restores it everywhere. Fewer items with space around them
look richer than everything squeezed in — and on a small screen, the
main element needs its room most, not least.

## 12. Separate with space, not lines

**Do:** Replace the line between groups with a clear gap, or put the
group on a slightly shifted background surface. Keep at most one divider
per level, drop any divider that must stay to about 6–8% opacity, and
inset row dividers to start at the text rather than the icon.

**Don't:** Border every card, row, and section until a settings panel
looks like a spreadsheet, or draw the same edge twice with a card border
plus row lines.

**Why:** Lines are the lazy separator: each one adds visual weight, and
a dozen of them shout over the content. Space and surface shifts group
silently. A quiet, inset divider guides the eye along the text column
instead of chopping the list into boxes.

**Example:** Good — settings groups separated by space on a shifted
surface, one faint divider where needed. Bad — every row boxed, every
section outlined, icons cut off from their labels by full-width lines.

## 13. Tables and state keep their borders

**Do:** In data tables keep horizontal lines and drop vertical ones.
Save visible borders for focus and selection, pair selection with more
than colour alone, and always keep an input's border at at least 3:1
contrast. In forced-colours mode, meaningful borders must survive.

**Don't:** Grid every table cell, border everything so focus means
nothing, or fade an input outline to divider opacity.

**Why:** Aligned columns already separate themselves; vertical rules
only add noise. A border is a signal — it works when it is rare. An
input without an edge reads as plain text, so its border is not
decoration but the affordance itself.

## 14. One scale, three values

**Do:** Pick every gap from one spacing scale (4, 8, 16, 24, 32, 48) as
tokens, use about three values per screen — tight, default, section —
and scale padding with the type it surrounds: a 16px label gets 8–12px,
a 48px title gets about 32px of air. Check with an 8px grid overlay.

**Don't:** Invent gaps per element — 13px here, 15px there, 19px under
the cards.

**Why:** Random gaps are felt before they are seen. The eye detects the
irregular rhythm and reads the layout as cheap or careless, even when
every element is fine. A scale makes spacing a system: gaps repeat,
groups form, and edges align on their own.

## Quick test

Shrink a screenshot to a quarter of its size, or blur it. If the groups
still read correctly with no words legible, the spacing is doing its
job. If everything melts into one even texture, the gaps are equal where
they should be unequal.

## Bad vs Good

**Bad:**

```html
<label style="margin-bottom:24px">Email</label><input>
```

**Good:**

```html
<label style="margin-bottom:8px">Email</label><input style="margin-bottom:24px">
```

**Why the bad pattern fails:** Equal gaps erase grouping, so users must read every word to find structure.

## External audit additions (2026-12-20)

**Do:** Apply the [U25] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.


## Merged: diagnostic symptom → fix (Zakaria Ourhou, 2026-11-25)

**Do:** Diagnose first (crowded / messy / hard to read / low contrast / too much text), fix with the owning skill, verify with its check.

**Don't:** Apply one favourite fix (more columns, more colour) to every symptom; columns on a phone for long text.

**Why:** Each symptom has a different cause; the wrong fix adds a second problem.
