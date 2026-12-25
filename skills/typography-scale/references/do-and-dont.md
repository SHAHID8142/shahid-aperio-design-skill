# Reference: Typography scale — what to do, what not to do

How to set type that reads as hierarchy, and how not to. Read this with
`../SKILL.md`: the skill says when and what, this reference explains how
and why.

## 1. One ratio, few sizes

**Do:** Generate sizes from one ratio — 16 × 1.25 gives 20, 25, 31, 39 —
and use four or five sizes per screen.

**Don't:** Pick a size per element until seven near-identical sizes
share a screen.

**Why:** Hierarchy needs clear jumps. Sizes a pixel apart do not read as
levels; they read as mistakes. A ratio guarantees every step is a
visible decision.

**Example:** Good — 16 body, 20 lead, 31 heading. Bad — 15, 16, 17, 19,
22px all competing on one card.

## 2. Body size and line height

**Do:** Start body text at 16px on the web, line height about 1.5,
headings about 1.2, and add line height as lines get longer. Use two
weights: regular for text, semibold for what leads.

**Don't:** Shrink paragraphs to fit a layout, or give a 39px title the
body's 1.5 line height.

**Why:** Small body text taxes every reader to save the designer space.
Large text with loose leading falls apart into separate lines instead of
one statement. Size plus weight already carry hierarchy; extra weights
mostly add noise.

## 3. Short lines, left aligned

**Do:** Keep body lines at 45–75 characters, about 65 ideal, with
`max-width: 65ch` on the text element itself. Align body text left and
keep about 16px side padding on mobile.

**Don't:** Stretch paragraphs across a wide container, put the max-width
on the whole page, or justify body text on the web.

**Why:** Past 75 characters the eye loses the way back to the next line
and readers quit — not because the article is long, but because the
lines are. Justification stretches word spacing into rivers of white.
The measure belongs to the paragraph, so the layout can stay wide while
the reading stays narrow.

## Quick test

Count the characters on one full line and list the font sizes on the
screen. 45–75 characters and four or five ratio sizes: the typography
is a system. Anything else is decoration by accident.

## Bad vs Good

**Bad:**

```html
<p style="font-size:14px;max-width:120ch">…</p>
```

**Good:**

```html
<p style="font-size:16px;line-height:1.5;max-width:65ch">…</p>
```

**Why the bad pattern fails:** Small text on very long lines makes readers lose the return path and quit.

## External audit additions (2026-12-20)

**Do:** Apply the [U9/U41/U57/U59] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.


## Merged: typography as a system (Design Motion, 2026-09-19)

**Do:** Five ratio sizes, three text colours, two weights, leading inverse to size, tracking by size, 45–75ch measure, tabular numbers.

**Don't:** Hand-picked pixel sizes; ten sizes doing the work of three colours; bold everywhere; one line-height for headings and body.

**Why:** A small system of decisions ranks every line consistently; ad-hoc sizes rank nothing.

## Merged: display headline values (NextGOC, 2026-12-25)

**Do:** Display headlines (~40px+) at about −0.03em tracking, line-height near 1.0.

**Don't:** Apply −0.03em/lh 1.0 to body or small headings, or below the −0.04em tracking floor. [Enhancement] If descenders collide, 1.05 beats the round number.

**Why:** Big type has loose default spacing; tightening makes multi-line titles one block.
