---
name: font-choice
description: Choose a UI font that gives a product its own voice — font from the product's world, actually loaded, one family two weights, tabular numbers, licence checked. Use when selecting typography for a dashboard, app, or brand, or reviewing a generic-looking UI.
---

# Font choice

Swap one font and the whole dashboard changes. The default stack makes an app feel generated before a word is read.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

- Choosing a typeface for a new product or redesign.
- UI that looks like every other template.
- Dense dashboards where numbers must align.

## Rules

1. **Pick from the product's world.** A bank, a fintech, and a workshop should not share a voice; the font is the fastest identity signal on screen.
2. **Actually load the chosen font.** If the font file/link is missing, visitors get the system fallback while your machine shows the intended face — test on a clean profile.
3. **One family, two weights.** Regular and bold (or the product's chosen pair) with a small scale beats three mixed families. See `typography-scale`.
4. **Tabular numbers for data.** Figures keep a fixed edge instead of proportional digits wobbling in tables and balances — same font, one setting (`font-variant-numeric: tabular-nums`).
5. **Know the candidates' character.** A ubiquitous default reads as already-seen; tighter tracking suits UI text with mono for IDs; larger x-height holds up dense; rounder faces pair with larger corner radius; geometric faces feel premium. Verify current licence terms (OFL, Fontshare, commercial) before shipping, including redistribution limits.
6. **Mono for copyable values.** Domains, hashes, IDs in monospace; prose in sans. Neither everywhere.

## Checklist

- [ ] Font chosen for product character, not default habit
- [ ] Font loading verified on a clean profile, fallback intentional
- [ ] One family, two weights, small scale
- [ ] Tabular numbers in data contexts
- [ ] Licence verified including redistribution

## Anti-patterns

- Default stack shipped because nobody chose.
- Font specified in CSS but never loaded.
- Three families competing on one screen.
- Proportional numbers wobbling in a table column.

## Verify

Load the product in a clean browser profile and confirm the intended font renders. Check a numeric column for a fixed digit edge. Confirm the licence file/terms are recorded.

## Source

Two Design Motion reels merged as one skill under the owner's standing merge rule, extracted 2026-12-19/20 from on-screen text in the browser (no transcript exists); see `SOURCES.md`. App-voice reel posted 2026-11-02 and font-swap reel posted 2026-10-30. Font examples are the source's; licence terms must be re-verified.
