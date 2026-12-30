---
name: honest-charts
description: Draw charts that do not lie: bars from zero, labelled axes, annotated events. Use when building dashboards or data visualisation.
---

# Honest charts

Five fixes, zero new data. Most chart lies are axis choices, not data choices.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Dashboard and analytics charts.
- Reports where trends drive decisions.
- Reviewing visualisations for exaggeration.

**Do NOT use when:** dashboard layout/status (use `dashboard-overview`) or KPI number formatting alone.

## Rules

1. **Bar charts start at zero.** A truncated bar axis exaggerates small differences into drama (the source example: a 1.08x difference stretched by an 85–100 axis).
2. **Line charts may skip zero only with a clearly labelled axis,** so readers know the scale they are judging.
3. **Annotate spikes and events** on the chart itself (launch, outage, campaign), so anomalies explain themselves instead of looking like trends.
4. **Label units and time range** on the chart, not in surrounding prose users may not read.
5. **Same scale for compared series** unless dual axes are explicitly labelled; colour distinguishes series consistently with status meanings (see `status-badges`). (Source partial; rules beyond zero-baseline and annotation are enhancements.)

- [Enhancement] Charts expose a text/table alternative (`role="img"` + description or visually-hidden table).
- **CSS `conic-gradient()` pie/donut pairing (`#67` C1).** When drawing simple pie or donut charts with CSS `conic-gradient()`, pair the visual strictly with an accessible text summary or semantic data table and non-colour labels (never colour-only or gradient-only data communication; see `data-visualization-deep`).

**External audit additions (2026-12-20):**
- [U14/U58] One dominant chart at least two-thirds width, one accent series, chart type chosen by the data question, parts-of-whole as stacked bar never pie/gauge, over 7 categories becomes a table; no decorative sparklines.

## Checklist

- [ ] Bars from zero; line truncation labelled
- [ ] Events annotated on the chart
- [ ] Units and range on the chart
- [ ] Compared series share a scale

## Anti-patterns

- Truncated bar chart manufacturing growth.
- Unlabelled axis hiding the real range.
- Spike with no annotation, read as trend.

## Verify

1. Bar axis starts at zero; any line truncation labelled on-axis; visual ratio matches numeric ratio
2. Units, time range, and event annotations on the chart itself
3. Empty-data and loading states designed; dark-theme series colours pass contrast; `conic-gradient()` visuals pair with accessible text/data-table alternative.

## Source

Design Motion reel, posted 2026-10-17, extracted 2026-12-19/20 from on-screen text in the browser (no transcript exists); see `SOURCES.md`. Source partial: fixes 1 and 5 read cleanly; enhancements labelled.
Html Css Js Developers held follow-up B2 (`#67` C1, 2026-12-30): CSS `conic-gradient()` pie/donut paired text/table requirement.
