---
name: font-choice
description: Choose a UI font with its own voice: loaded properly, one family, tabular numbers, licence checked. Use when selecting typography.
---

# Font choice

Swap one font and the whole dashboard changes. The default stack makes an app feel generated before a word is read.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Choosing a typeface for a new product or redesign.
- UI that looks like every other template.
- Dense dashboards where numbers must align.

**Do NOT use when:** type scale/measure rules (use `typography-scale`) or icon stroke matching alone (use `icon-system`).

## Rules

1. **Pick from the product's world.** A bank, a fintech, and a workshop should not share a voice; the font is the fastest identity signal on screen.
2. **Actually load the chosen font.** If the font file/link is missing, visitors get the system fallback while your machine shows the intended face — test on a clean profile.
3. **One family, two weights.** Regular plus one emphasis weight — semibold or bold, chosen once per product (see `typography-scale`, which owns the weight rule) with a small scale beats three mixed families. See `typography-scale`.
4. **Tabular numbers for data.** Figures keep a fixed edge instead of proportional digits wobbling in tables and balances — same font, one setting (`font-variant-numeric: tabular-nums`).
5. **Know the candidates' character.** A ubiquitous default reads as already-seen; tighter tracking suits UI text with mono for IDs; larger x-height holds up dense; rounder faces pair with larger corner radius; geometric faces feel premium. Verify current licence terms (OFL, Fontshare, commercial) before shipping, including redistribution limits.
6. **Mono for copyable values.** Domains, hashes, IDs in monospace; prose in sans. Neither everywhere.
7. **Evaluate UI faces at 12–16px copy sizes (`#42` C9).** Judge candidate UI typefaces at actual body/label sizes (12–16px) by x-height, open counters/apertures (c/e/s/a distinctness), and stem weight clarity — never pick a UI font from display/headline specimens alone.

- [Enhancement] `font-display: swap` with metric-compatible fallback to limit layout shift (CLS).

**External audit additions (2026-12-20):**
- [U39/U59] Subset fonts, preload critical faces only, ship used weights only, `font-synthesis:none`, banned-default list enforced; mono never used as a label costume. Dense app surfaces may use a deliberate system stack (C13 split); marketing surfaces may not.

- **Test the face on the real words (taste-skill merge).** Judge a
  candidate on the product's actual names, labels, numbers, and
  writing system, not a Latin sample: check accents/diacritics,
  touching ascenders/descenders at tight leading, and names kept
  with their quantities on short headings. For a variable font,
  compare each axis used at minimum, default, and maximum
  separately; a width/weight extreme that breaks line breaks is
  ruled out before tokens are set. Adjust width and breaks before
  tightening tracking.

## Checklist

- [ ] Font chosen for product character, not default habit
- [ ] Font loading verified on a clean profile, fallback intentional
- [ ] One family, two weights, small scale
- [ ] Tabular numbers in data contexts
- [ ] Candidate evaluated at 12–16px UI sizes (x-height, open counters/apertures, stem weight)
- [ ] Licence verified including redistribution

## Anti-patterns

- Default stack shipped because nobody chose.
- Font specified in CSS but never loaded.
- Three families competing on one screen.
- Proportional numbers wobbling in a table column.

## Verify

1. Clean browser profile: intended font actually loads (Network panel shows font files, no fallback flash to system-ui)
2. Numeric column: tabular figures keep a fixed digit edge
3. Licence terms recorded, including redistribution limits; one family, two weights; 12–16px dense-label legibility checked (counters/apertures open, x-height legible).

## Source

Two Design Motion reels merged as one skill under the owner's standing merge rule, extracted 2026-12-19/20 from on-screen text in the browser (no transcript exists); see `SOURCES.md`. App-voice reel posted 2026-11-02 and font-swap reel posted 2026-10-30. Font examples are the source's; licence terms must be re-verified.
Leonxlnx `taste-skill` audit 2026-12-25 @bada7b7 (MIT, attributed; own words, nothing copied): merged rule above.
Memorisely 12–16px typeface evaluation (`#42` C9, 2026-12-30).
