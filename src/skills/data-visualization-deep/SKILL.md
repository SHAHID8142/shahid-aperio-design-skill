---
name: data-visualization-deep
description: Choose charts by question: comparison, trend, distribution, composition, with honest scales. Use when dashboards need deep charts.
---

# Data visualization deep

A chart is an answer to a question. Pick the form from the question, keep the scale honest, annotate the insight, and always offer the numbers behind the picture.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Building dashboards, analytics, or reports with multiple chart types.
- Choosing between bar, line, area, scatter, heatmap, or table.
- Charts are pretty but nobody can state the takeaway.

**Do NOT use when:** basic chart honesty rules alone (use `honest-charts`) or KPI layout alone (use `dashboard-overview`).

## Rules

1. **Question first, form second.** Comparison wants bars, trend wants lines, distribution wants histograms, composition wants stacked or treemap, relationship wants scatter.
2. **Scales stay honest and labelled.** Bars from zero, axes named with units, truncated axes flagged where allowed at all (see `honest-charts`).
3. **Annotate the insight on the chart.** The spike, launch, or anomaly is labelled in place; readers should not need the meeting notes.
4. **Small multiples beat spaghetti.** Many series become repeated small charts with shared scales, not twelve overlapping lines.
5. **Colour encodes, never decorates.** Categorical palettes stay distinguishable including colour-vision deficiency; sequential means more, diverging means either side of a centre (see `color-system`).
6. **Every chart pairs with its table.** Exact values reachable by toggle, tooltip, or adjacent table; screen readers get the data, not a picture of it (see `accessibility-audit`).
7. **Time ranges are explicit and comparable.** Range picker, comparison period, and timezone stated; partial current periods marked as partial (see `state-management`).
8. **Density matches the decision.** Overview charts simplify, analyst views expose; one chart never serves both by adding clutter.
9. **Empty and sparse data are designed.** Zero, one point, and gaps render deliberately, never as broken lines to zero.
10. **Titles state the takeaway.** Revenue fell after the price change beats Revenue by month; subtitle carries method and range.

- [Enhancement] Add a chart-choice table to the design system: question, form, scale rule, example.
- [Enhancement] Test charts with the five-second rule: a new reader states the takeaway unprompted.

- **Maps are charts with geography (ui-ux-pro-max merge).** Keep
  tile/data attribution visible on load, never hidden by CSS.
  Name the map region and pair it with a text summary plus a
  feature list/table that follows the same filters. Keyboard
  operation needs no drag: arrows pan, +/- zoom, markers
  focusable, zoom buttons and search/coordinate input present.
  Choropleth fills encode rates/densities, never raw counts (raw
  totals get proportional symbols); sequential/perceptually
  uniform ramps, no rainbow; categories carry label/shape as well
  as hue. Popup attributes render as text, never interpolated
  HTML. Cluster dense points at low zoom with counts; camera
  flights are non-essential and off under reduced motion.

## Anti-patterns

- A pie chart for a trend, or twelve overlapping lines instead of small multiples.
- Truncated bar axis, unlabelled units, a partial month compared against full months.
- Rainbow categorical colour as decoration, indistinguishable under colour-vision deficiency.
- Title says "Revenue by month" with no takeaway; the insight exists only in the meeting.
- Chart as image only, no data table for screen readers; data gaps drawn down to zero.

## Verify

1. Each chart form matches its question type from the choice table.
2. Scales, units, ranges, and partial periods are labelled.
3. Insight annotated on the chart, title states the takeaway.
4. Data table alternative reachable and screen-reader friendly.
5. Empty, single-point, and gapped data render deliberately.

## Source

Owner-curated gap research, 2026-12-24 (SADS gap analysis): no existing skill covered this ground. Rules written from web standards and production UI practice, cross-linked to existing SADS skills.

## Checklist

1. Question-led form, honest labelled scales.
2. Annotation and takeaway titles on every chart.
3. Colour encodes meaning, accessible palettes.
4. Table pairing and sparse-data states designed.
nextlevelbuilder `ui-ux-pro-max-skill` audit 2026-12-25 @ec6f956 (MIT, attributed; own words, nothing copied): merged rule above.
