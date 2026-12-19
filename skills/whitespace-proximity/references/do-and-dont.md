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

## Quick test

Shrink a screenshot to a quarter of its size, or blur it. If the groups
still read correctly with no words legible, the spacing is doing its
job. If everything melts into one even texture, the gaps are equal where
they should be unequal.
