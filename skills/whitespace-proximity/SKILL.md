---
name: whitespace-proximity
description: Place white space so related elements read as belonging together — labels tight to their fields, headings closer to their section, captions closer to their image. Use when building or reviewing forms, settings rows, headings, captions, cards, or any layout where grouping feels ambiguous.
---

# Whitespace proximity

Space is not empty; it is the grouping signal. Elements closer together
are read as belonging together, so every gap is a claim about what owns
what. Equal gaps make no claim, and the reader has to guess.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

- Forms: labels, fields, help text, error text, submit buttons.
- Section headings and the content under them.
- Label/value rows, settings lists, spec tables, receipts.
- Captions under photos, figures, and charts.
- Any layout where a reader might ask "which one does this belong to?"

## Rules

1. **Label tight to its field, loose to the previous group.** The gap
   between a label and its own field is at least 2–3× smaller than the
   gap above the label (for example 8px below the label, 24px above it).
   Express the ratio on the project's spacing-token scale, not as fixed
   pixels, so it survives density and type-size changes.
2. **Headings belong to what follows.** A section heading gets at least
   twice as much space above it as below it. A heading with equal space
   on both sides floats between two sections and belongs to neither.
3. **Keep label and value connected.** On wide rows, do not strand a
   value far from its label. Either bring them closer, align values in a
   consistent column, connect the pair (leader dots or a hairline), or
   stack value under label. Distance without a connector reads as
   unrelated.
4. **The action belongs to the form.** Place the primary button a short
   gap under the last field (roughly 16–24px on a typical scale), aligned
   with the fields. Exception: long forms and mobile flows may use a
   sticky action bar, but it must still read as the form's action —
   same width or alignment language, not a floating unrelated button.
5. **Captions hug their image.** A caption sits at half the gap to its
   photo, figure, or chart — or less — compared with the gap to the next
   paragraph or element.
6. **Errors and help hug their field.** Error text and help text sit
   tight under their own field, closer than the next label below, so the
   message is never mistaken for the next field's instruction.
7. **Group by gap before grouping by boxes.** Related controls sit closer
   to each other than to unrelated ones. Reach for spacing first;
   borders, cards, and dividers only when spacing alone cannot carry the
   grouping.

## Checklist

- [ ] Every label is visibly closer to its field than to the group above
- [ ] Headings have ≥2× space above vs below
- [ ] No label/value pair stranded across a wide row without a connector
- [ ] Primary button sits with the form, or sticky bar reads as the form's
- [ ] Captions closer to their image than to the next element
- [ ] Error/help text tight under its own field
- [ ] Groups readable from spacing alone, without borders

## Anti-patterns

- Equal vertical gaps everywhere, so nothing belongs to anything.
- Heading centered in whitespace between two sections.
- Label on the far left, value on the far right, empty middle, no guide.
- Submit button pinned in a far corner away from the fields it submits.
- Caption equidistant between its photo and the next paragraph.
- Error message floating midway between two fields.
- Adding card borders to fix grouping that spacing should have done.

## Verify

The squint test: screenshot the screen, shrink it to a quarter size or
blur it, and check that groups still read correctly from spacing alone.
Then measure three gaps — label-to-field vs label-to-previous-group,
heading above vs below, caption-to-image vs caption-to-next — and confirm
each ratio is at least 2:1 in the right direction. Repeat at mobile
width, where stacked label/value pairs must stay tight.

## Source

Design Motion reel, posted 2026-12-18, extracted 2026-12-19 and rewritten
in our own words; see `SOURCES.md` in the repo root. The source's pixel
values were converted to spacing ratios, its 600px label/value figure was
replaced with a connect-or-stack rule, and sticky-action, error-text,
group-before-boxes, and squint-test guidance were added as owner-approved
enhancements.
