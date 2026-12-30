---
name: alignment-edges
description: Align layout edges and contrast levels — one main edge, exact or clear offset. Use when layouts, forms, tables or scales look messy.
---

# Alignment edges

Five blocks with five different left edges look broken even when every
block is fine on its own. Alignment is the invisible structure readers
feel before they can name it.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Any screen, section, form, card list, or dashboard layout.
- Tables and numeric columns.
- Reviewing a layout that feels messy, cheap, or "off" without an obvious
  cause.

**Do NOT use when:** composition of imagery/heroes (use `rule-of-thirds-layout`) or spacing amounts (use `whitespace-proximity`).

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
   small nudge past the measured edge to look aligned. Concrete
   optical overshoot ratios (`#16`): round and pointed glyphs overshoot
   cap-height/baseline by ~1–3% so they read level beside flat glyphs;
   on a 24px icon grid, pair an ~18px square with an ~20px circle to
   equalize visual mass (`icon-system`); triangles require a larger
   bounding area than squares to match visual weight, and balance about
   one third up from their base. Align what the eye sees, then check the
   numbers. Vertically, visual center sits above the measured one, so a
   lone centered block (empty state, splash logo) lifts by ~5% of
   container height, and a dialog rests near 45% from top; framed art
   gets more margin below than above. [Enhancement] Verify optical
   balance in actual rendered screenshots at 1x/2x sizes, not raw
   bounding-box math alone; small viewports, keyboards, and scrollable
   dialogs override lift when space is tight.
7. **Baselines for mixed text.** Text of different sizes on one line
   aligns on the baseline, not the top or center, so it reads as one
   line of type.
8. **Mirror the main edge in RTL.** In right-to-left layouts the main
   edge flips to the right; alignment logic mirrors with it instead of
   staying pinned to the left.

### Contrast: identical or very different

9. **Near-same looks like a mistake.** If two things are not the same,
   make them very different (Robin Williams, *The Non-Designer's Design
   Book*, 1994). A difference under about 10% reads as an error, not a
   decision — the same near-miss logic as rule 2, applied to every
   property.
10. **Type levels jump clearly.** A heading is at least 1.5× its body
    size (24 over 16, never 18 over 16). Build the type scale from a
    clear ratio and use only its steps.
11. **Greys and colours separate clearly.** Two greys placed side by side
    in the UI are identical or at least about 15 points of lightness
    apart; near-twin greys look like a printing fault. (Scoped 2026-12-24:
    steps inside the grey ramp itself may sit 6–10 OKLCH lightness points
    apart — see `color-system` — the 15-point rule governs adjacent
    surfaces, not ramp construction.) Contrast for text still meets accessibility ratios
    — separation never excuses unreadable text.
12. **Gaps are equal or doubled.** Two gaps on screen are equal, or one
    is about twice the other. Never 12 next to 14. This is the spacing
    scale doing the same work as the alignment grid.
13. **Three or four levels per property.** Size, weight, colour, and
    spacing each get three or four clearly distinct levels — small,
    medium, large — and nothing in between. Weight steps jump clearly
    too (400 to 600, not 400 to 450) where the font allows.

- **Side-menu titles share the icons' edge.** Group titles in a sidebar
  start at the icons' left edge, not at the hover highlight's edge. If
  titles align to the grey highlight box, they stick out past the icons
  (8px in the source example) and the menu looks broken. Measure title
  to icon: 0px offset.

- [Enhancement] Optical alignment adjustments are documented per component, never ad-hoc pixel nudges in page CSS.
14. **Proportional index-row grids, tabular figures & mobile arrow pinning (`[Enhancement]`).** Lock wide-screen list/index rows to strict proportional grid columns (never loose `space-between` pushing trailing arrows across dead air), set `font-variant-numeric: tabular-nums` on years/specs/metrics (see `table-density`, `typography-scale`), and pin mobile trailing row arrows top-right so arrows never wrap onto a third line on the left.

## Checklist

- [ ] One main edge; two or three edges total at most
- [ ] No edge sits 1–4px away from another — exact or clearly offset
- [ ] Every edge lands on the spacing grid
- [ ] Table text left, numbers right, decimals aligned, tabular numerals
- [ ] Every element shares an edge with at least one other
- [ ] Icons/round shapes optically nudged where needed
- [ ] Lone centered blocks/dialogs lifted to the visual center (~45–47%), judged on screen
- [ ] Mixed-size text baseline-aligned
- [ ] RTL layout mirrors the main edge
- [ ] No near-miss differences under ~10% in size, colour, or spacing
- [ ] Heading at least 1.5× body; type scale uses clear ratio steps only
- [ ] Greys identical or ≥15 lightness points apart; text contrast passes
- [ ] Gaps equal or roughly doubled, never near-equal
- [ ] Three or four distinct levels per property, nothing in between
- [ ] Index rows use proportional grid columns (no `space-between` dead air), `tabular-nums` specs, and top-right pinned mobile arrows

## Anti-patterns

- Each block starting at its own left position.
- Near-miss alignment: edges almost, but not quite, lining up.
- Centered numeric columns that cannot be compared.
- Proportional numerals in a data column, digits shifting width per row.
- A lone element floating with no shared edge.
- Mathematically aligned icons that visibly sit off the text edge.
- Heading 18px over 16px body, near-twin greys, 12px gap beside 14px.
- A scale with seven almost-identical levels nobody can tell apart.
- Wide index rows using `justify-content: space-between` over wide dead voids or wrapping trailing arrows onto a third left line on phones.

## Verify

1. Draw verticals through left edges in a screenshot: ≤3 distinct edges; no pair 1–4px apart
2. Numbers right-aligned with tabular figures; decimals align in tables
3. RTL check: edges mirror without near-miss offsets; sidebar titles at icons' edge (0px)
4. Screenshot the empty state/dialog: block sits at the visual center, not sinking at measured 50%
5. Index-row scan: desktop columns lock vertically with tabular metrics; 390px rows pin trailing arrows top-right without wrapping left.

## Source

Two Design Motion reels, extracted 2026-12-19 and rewritten in our own
words; see `SOURCES.md` in the repo root. Alignment rules (posted
2026-12-16) with decimal/tabular, optical, baseline, and RTL guidance
added. Contrast rules (posted 2026-12-07) merged into this skill under
the owner's standing merge rule, with type-ratio, accessibility-contrast,
and weight-step guidance added.

Sidebar-title alignment merged from a ReUI reel (posted 2026-12-16) under the owner's standing merge rule.

Visual-center numbers and optical overshoot ratios merged from Design Motion reels (posted
2026-12-26 and `#16` extracted 2026-12-30; promoted Figma plugin skipped).
Field-test promotion (2026-12-30): proportional index-row grid columns, `tabular-nums` specs, and mobile top-right trailing arrow pinning `[Enhancement]`.
