---
name: pricing-tables
description: Design public pricing comparison cards, billing-period toggles, recommended-tier highlights, comparison matrices, and pricing FAQs. Use when building or reviewing pre-signup pricing pages.
---

# Pricing tables

Three tiers, one recommended, truthful toggle math, and decision blockers answered below the cards.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Pre-signup pricing cards and billing toggles.
- Feature comparison matrices and pricing FAQs.
- Reviewing confusing or dishonest pricing.

**Do NOT use when:** post-signup subscription management (use `billing-page`) or wallet/transfer screens (use `money-screens`).

## Rules

1. **Cap at 3 tiers** (4 max with compact Enterprise). Stack single-column below 768px, recommended tier first or clearly marked (see `mobile-layout`).
2. **One recommended tier.** Label ("Most popular"), border accent, primary CTA; other CTAs secondary (see `button-rules`).
3. **Truthful billing toggle.** Segmented control/switch (`aria-pressed` or `role="switch"`, see `tabs-and-disclosure`); prices update immediately with tabular numerals; cadence beside number ("$29/month, billed $348 yearly"); "Save X%" matches real math (see `honest-promotions`).
4. **Scannable feature lists.** 5–8 differentiating bullets per card, higher tiers start "Everything in Pro, plus…". Exhaustive checklists go in a collapsible matrix below with sticky plan headers and Yes/No icons + screen-reader text, never colour-only dots.
5. **Aligned grid.** Price blocks and CTA buttons on shared horizontal lines across cards regardless of description length (see `alignment-edges`).
6. **Decision blockers below cards.** Currency note, plain refund/cancel policy, short FAQ accordion on seats/upgrades/custom quotes.
7. [Enhancement] Toggle state reflected in URL (`?billing=yearly`) so shared links show the same prices.

**External audit additions (2026-12-20):**
- [U54] Featured tier distinguished by button and word, not card colour alone; taller tier via grid rows, never negative margins.

## Checklist

- [ ] ≤3 tiers (4 with Enterprise); stacked <768px, recommended first/marked
- [ ] Exactly one recommended tier, primary CTA only there
- [ ] Toggle accessible, tabular numerals, cadence stated, Save % true
- [ ] 5–8 bullets/card; matrix collapsible with sticky headers + SR text
- [ ] Prices/CTAs aligned across cards
- [ ] Currency, refund policy, FAQ below cards

## Anti-patterns

- Five near-identical tiers, choice paralysis.
- "Save 50%" that maths to 17%.
- Colour-only dots in comparison matrix.
- Recommended tier buried third on mobile.

## Verify

1. Toggle monthly/yearly: every price updates, cadence and Save % verified by hand
2. 375px: single column, recommended tier first/marked, CTAs ≥44px
3. Keyboard/screen reader: toggle state announced, matrix Yes/No readable as text
4. Prices and CTAs align across cards with uneven descriptions

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Core Web Vitals, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Additions beyond those standards are marked `[Enhancement]`.
