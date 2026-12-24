---
name: whitespace-proximity
description: Place and amount white space so related elements read as belonging together and the eye knows where to start — labels tight to fields, headings closer to their section, generous empty space around what matters. Use when building or reviewing forms, settings rows, headings, captions, cards, landing sections, or any layout that feels crowded or ambiguous.
---

# Whitespace proximity

Space is not empty; it is the grouping signal. Elements closer together
are read as belonging together, so every gap is a claim about what owns
what. Equal gaps make no claim, and the reader has to guess.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Forms: labels, fields, help text, error text, submit buttons.
- Section headings and the content under them.
- Label/value rows, settings lists, spec tables, receipts.
- Captions under photos, figures, and charts.
- Any layout where a reader might ask "which one does this belong to?"
- Screens that feel crowded, filled edge to edge, or with nowhere for the
  eye to start; text columns stretched to full width.

**Do NOT use when:** choosing the spacing scale itself (use `design-tokens`) or aligning edges (use `alignment-edges`).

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

### How much space

8. **Leave a real share of the screen empty.** On marketing, editorial,
   and product screens, roughly 30–50% empty space is where the eye
   starts. Exception: data-dense dashboards and tables legitimately run
   tighter — there, protect grouping ratios instead of chasing a
   percentage.
9. **Space around a group beats space inside it.** The gap around a group
   is at least twice the gaps inside the group (Gestalt proximity,
   Wertheimer 1923). Decide macro space (between sections) and micro
   space (inside components) as separate choices.
10. **The most important element gets the most room.** At least twice the
    gap used anywhere else on the screen. Importance is shown by
    isolation, not only by size or colour.
11. **Narrow the text column.** Body text lines run 45–75 characters
    (Bringhurst). Do not stretch paragraphs to fill a wide container;
    cap the measure and let the rest stay empty.
12. **Remove before shrinking.** Out of room? Remove one element before
    shrinking the gaps. Fewer items with space around them look richer
    than everything squeezed in. On mobile, protect proportionally more
    breathing room around the main element, not less.

### Borders last

13. **Space separates before lines do.** Replace the line between groups
    with space first (a clear gap separates better than a 1px border),
    or with a background shift — the group on a slightly different
    surface tone groups its rows without drawing a line.
14. **One divider per level.** A card border plus a line under every row
    draws the same edge twice. Pick one level to carry the separation.
15. **Leftover lines go quiet.** When a divider must stay, drop it to
    about 6–8% opacity so it guides the eye instead of shouting, and
    inset row dividers to start at the text, not the icon, so icons read
    as one column and the list as one block.
16. **Tables: horizontal lines only.** Drop vertical rules; aligned
    columns already separate themselves. A sticky header may keep one
    divider under it.
17. **Save borders for state.** A border on focus or selection means
    something only when nothing else on screen has one. Selection must
    not rely on the border/colour alone — pair it with a check, weight,
    or label change.
18. **Inputs keep their border.** A field without an edge looks like
    plain text. Input outlines need at least 3:1 contrast against the
    background — never the 6–8% divider treatment. In forced-colours /
    high-contrast modes, borders that carry meaning must remain visible.

### One spacing scale

19. **Every gap from one scale.** Pick gaps from a single scale (for
    example 4, 8, 16, 24, 32, 48) as tokens. No invented 13px or 15px
    values — random gaps read as cheap even when nobody can say why.
20. **Three spacing values per screen are enough** for most layouts —
    tight, default, and section (for example 8, 16, 32). Every additional
    gap value looks like a mistake unless it marks a real level.
21. **Padding follows the type.** A 16px label gets about 8–12px of
    padding; a 48px title gets about 32px of air. Space scales with the
    size of what it surrounds.
22. **Check with a grid overlay.** Overlay the 8px grid: every edge and
    gap should land on the scale. Off-scale values are fixed by snapping
    to the nearest token, not by eye.

- [Enhancement] Error/help text sits within 8px of its field and is linked with `aria-describedby`, so proximity and programmatic association agree.

**External audit additions (2026-12-20):**
- [U25] Surface ladder per seam — whitespace, then hairline, then tinted well, then card (border XOR shadow on marketing surfaces); vary the rung between adjacent seams.

- **Group, don't separate everything.** Elements grouped into blocks read as units; uniform detail size flattens hierarchy — small label above each detail, two-column detail layout (merged from Zakaria Ourhou reel, 2026-11-17, transcript-extracted).


**Diagnostic fixes (merged from Zakaria Ourhou reel, posted 2026-11-25, transcript read 2026-12-24).** Name the symptom, apply the matching fix, then verify with the owning skill: crowded feel → more space between sections (this skill); messy look → fix alignment (`alignment-edges`); hard-to-read text → shorter line length, more line-height (`typography-scale`); low contrast → darken text or lighten background, then prove 4.5:1 (`color-system`); too much text → break it up. Flagged gap: the source's "two or three columns" for excess text only helps at wide measures and hurts on mobile and for sequential reading — columns are a wide-screen option, never the blanket fix; the 45–75ch measure cap still governs.

## Checklist

- [ ] Every label is visibly closer to its field than to the group above
- [ ] Headings have ≥2× space above vs below
- [ ] No label/value pair stranded across a wide row without a connector
- [ ] Primary button sits with the form, or sticky bar reads as the form's
- [ ] Captions closer to their image than to the next element
- [ ] Error/help text tight under its own field
- [ ] Groups readable from spacing alone, without borders
- [ ] A real share of the screen empty (30–50% unless data-dense)
- [ ] Space around each group at least 2× the space inside it
- [ ] Most important element has at least 2× any other gap
- [ ] Body text measure capped at 45–75 characters
- [ ] Crowding fixed by removing an element before shrinking gaps
- [ ] Groups separated by space or surface shift before any line
- [ ] At most one divider per level; leftover dividers quiet and inset
- [ ] No vertical table rules; borders reserved for focus/selection
- [ ] Input borders present at ≥3:1 contrast
- [ ] Every gap from one spacing scale; about three values per screen
- [ ] Padding scaled to the type it surrounds; grid overlay check passed

## Anti-patterns

- Equal vertical gaps everywhere, so nothing belongs to anything.
- Heading centered in whitespace between two sections.
- Label on the far left, value on the far right, empty middle, no guide.
- Submit button pinned in a far corner away from the fields it submits.
- Caption equidistant between its photo and the next paragraph.
- Error message floating midway between two fields.
- Adding card borders to fix grouping that spacing should have done.
- Every pixel filled, so the eye has nowhere to start.
- Paragraphs stretched full-width past 75 characters per line.
- Shrinking all gaps to fit one more element instead of removing one.
- A dozen borders on a settings panel that needed one.
- Card border plus row dividers drawing the same edge twice.
- Borderless inputs that read as plain text.

## Verify

1. Measure: label-to-field gap < field-to-next-group gap (target 8px vs 24px+); heading space above ≥2× below
2. Blur/shrink screenshot to 25%: groups still read from spacing alone
3. 375px: no group collapses into its neighbour; captions stay closer to their image than to following text

## Source

Three Design Motion reels, extracted 2026-12-19 and rewritten in our own
words; see `SOURCES.md` in the repo root. Placement rules (posted
2026-12-18): pixel values converted to spacing ratios, the 600px
label/value figure replaced with connect-or-stack, and sticky-action,
error-text, group-before-boxes, and squint-test guidance added. Amount
rules (posted 2026-12-11), merged into this skill by owner decision:
30–50% empty with a data-dense exception, macro vs micro space, and
mobile breathing room added. Borders-last rules (posted 2026-12-09)
merged under the owner's standing merge rule, with forced-colours,
sticky-header, and selection-not-colour-alone guidance added.

Spacing-scale rules merged from a fourth Design Motion reel (posted 2026-12-03) under the owner's standing merge rule.
