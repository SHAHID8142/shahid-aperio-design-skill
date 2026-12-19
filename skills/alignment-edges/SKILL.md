---
name: alignment-edges
description: Align layout edges so screens look deliberate — one main edge, exact alignment or clear offset, spacing-grid edges, numbers right and text left in tables. Use when building or reviewing any layout, form, card list, or table that looks messy or broken.
---

# Alignment edges

Five blocks with five different left edges look broken even when every
block is fine on its own. Alignment is the invisible structure readers
feel before they can name it.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

- Any screen, section, form, card list, or dashboard layout.
- Tables and numeric columns.
- Reviewing a layout that feels messy, cheap, or "off" without an obvious
  cause.

## Rules

1. **One main edge, few edges total.** Count the vertical lines the left
   edges draw: one main edge per screen, two or three in total at most.
   Every new edge must earn its place.
2. **Exact, or clearly offset.** A 1–4px difference between two edges
   reads as a mistake. Align edges exactly, or offset by a clear step
   (16px or more on a typical scale) so the difference looks intended.
3. **Edges on the spacing grid.** Put every edge on the project's spacing
   scale (an 8px grid: 16, 24, 32, …). When all edges share the grid,
   they line up with each other on their own.
4. **Tables: numbers right, text left.** Text columns align left, numeric
   columns align right so magnitudes compare by position. Money and
   measurements align on the decimal point, with tabular numerals so
   digits share one width and columns do not wobble.
5. **Nothing aligns with nothing.** Every element shares an edge with at
   least one other element. An element aligned with nothing looks dropped
   there by accident.
6. **Optical alignment beats mathematical.** Icons, round shapes, and
   letterforms with curves or points (O, A, play triangles) often need a
   small nudge past the measured edge to look aligned. Align what the eye
   sees, then check the numbers.
7. **Baselines for mixed text.** Text of different sizes on one line
   aligns on the baseline, not the top or center, so it reads as one
   line of type.
8. **Mirror the main edge in RTL.** In right-to-left layouts the main
   edge flips to the right; alignment logic mirrors with it instead of
   staying pinned to the left.

## Checklist

- [ ] One main edge; two or three edges total at most
- [ ] No edge sits 1–4px away from another — exact or clearly offset
- [ ] Every edge lands on the spacing grid
- [ ] Table text left, numbers right, decimals aligned, tabular numerals
- [ ] Every element shares an edge with at least one other
- [ ] Icons/round shapes optically nudged where needed
- [ ] Mixed-size text baseline-aligned
- [ ] RTL layout mirrors the main edge

## Anti-patterns

- Each block starting at its own left position.
- Near-miss alignment: edges almost, but not quite, lining up.
- Centered numeric columns that cannot be compared.
- Proportional numerals in a data column, digits shifting width per row.
- A lone element floating with no shared edge.
- Mathematically aligned icons that visibly sit off the text edge.

## Verify

Screenshot the screen and draw vertical lines through every left edge:
count them, and flag any pair 1–4px apart. Check table columns for
right-aligned numbers and aligned decimals. Zoom into icon-and-text rows
to confirm optical alignment. Repeat in an RTL locale if the product
supports one.

## Source

Design Motion reel, posted 2026-12-16, extracted 2026-12-19 and rewritten
in our own words; see `SOURCES.md` in the repo root. Decimal alignment
with tabular numerals, optical alignment, baseline alignment, and RTL
mirroring were added as owner-approved enhancements.
