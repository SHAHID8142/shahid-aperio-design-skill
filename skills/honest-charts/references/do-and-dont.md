# Reference: Honest charts — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Bar charts start at zero.

**Do:** A truncated bar axis exaggerates small differences into drama (the source example: a 1.08x difference stretched by an 85–100 axis).

**Don't:** Truncated bar chart manufacturing growth.

**Why:** Five fixes, zero new data. Most chart lies are axis choices, not data choices. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Line charts may skip zero only with a clearly labelled axis,

**Do:** so readers know the scale they are judging.

**Don't:** Unlabelled axis hiding the real range.

**Why:** Five fixes, zero new data. Most chart lies are axis choices, not data choices. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Annotate spikes and events

**Do:** on the chart itself (launch, outage, campaign), so anomalies explain themselves instead of looking like trends.

**Don't:** Spike with no annotation, read as trend.

**Why:** Five fixes, zero new data. Most chart lies are axis choices, not data choices. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Label units and time range

**Do:** on the chart, not in surrounding prose users may not read.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Five fixes, zero new data. Most chart lies are axis choices, not data choices. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Same scale for compared series

**Do:** unless dual axes are explicitly labelled; colour distinguishes series consistently with status meanings (see `status-badges`). (Source partial; rules beyond zero-baseline and annotation are enhancements.)

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Five fixes, zero new data. Most chart lies are axis choices, not data choices. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Quick test

Read the axis before the shape: baseline, units, range. Check the visual ratio matches the numeric ratio for bars.

## Bad vs Good

**Bad:**

```html
<svg><!-- bars, y-axis 85–100 --></svg>
```

**Good:**

```html
<svg role="img" aria-label="Weekly signups, bars from zero"><!-- y-axis 0–100 --></svg>
```

**Why the bad pattern fails:** A truncated bar axis manufactures growth that the data does not contain.

## External audit additions (2026-12-20)

**Do:** Apply the [U14/U58] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
