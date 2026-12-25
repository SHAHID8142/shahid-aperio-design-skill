# Reference: Pricing tables — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, Core Web Vitals, and production UI practice (2026-12-20), not from a reel.

## 1. Cap at 3 tiers

**Do:** (4 max with compact Enterprise). Stack single-column below 768px, recommended tier first or clearly marked (see `mobile-layout`).

**Don't:** Five near-identical tiers, choice paralysis.

**Why:** Three tiers, one recommended, truthful toggle math, and decision blockers answered below the cards.

## 2. One recommended tier.

**Do:** Label ("Most popular"), border accent, primary CTA; other CTAs secondary (see `button-rules`).

**Don't:** "Save 50%" that maths to 17%.

**Why:** Three tiers, one recommended, truthful toggle math, and decision blockers answered below the cards.

## 3. Truthful billing toggle.

**Do:** Segmented control/switch (`aria-pressed` or `role="switch"`, see `tabs-and-disclosure`); prices update immediately with tabular numerals; cadence beside number ("$29/month, billed $348 yearly"); "Save X%" matches real math (see `honest-promotions`).

**Don't:** Colour-only dots in comparison matrix.

**Why:** Three tiers, one recommended, truthful toggle math, and decision blockers answered below the cards.

## 4. Scannable feature lists.

**Do:** 5–8 differentiating bullets per card, higher tiers start "Everything in Pro, plus…". Exhaustive checklists go in a collapsible matrix below with sticky plan headers and Yes/No icons + screen-reader text, never colour-only dots.

**Don't:** Recommended tier buried third on mobile.

**Why:** Three tiers, one recommended, truthful toggle math, and decision blockers answered below the cards.

## 5. Aligned grid.

**Do:** Price blocks and CTA buttons on shared horizontal lines across cards regardless of description length (see `alignment-edges`).

**Don't:** Skip this rule when inconvenient.

**Why:** Three tiers, one recommended, truthful toggle math, and decision blockers answered below the cards.

## 6. Decision blockers below cards.

**Do:** Currency note, plain refund/cancel policy, short FAQ accordion on seats/upgrades/custom quotes.

**Don't:** Skip this rule when inconvenient.

**Why:** Three tiers, one recommended, truthful toggle math, and decision blockers answered below the cards.

## 7. Rule 7

**Do:** [Enhancement] Toggle state reflected in URL (`?billing=yearly`) so shared links show the same prices.

**Don't:** Skip this rule when inconvenient.

**Why:** Three tiers, one recommended, truthful toggle math, and decision blockers answered below the cards.

## Bad vs Good

**Bad:**

```html
<div class="plans">5 tiers, Save 50%! (really 17%)</div>
```

**Good:**

```html
<div role="group" aria-label="Billing period"><button aria-pressed="true">Yearly</button></div><p>$29/month, billed $348 yearly</p>
```

**Why the bad pattern fails:** Dishonest toggle math and tier overload destroy trust at the exact moment of purchase.

## Quick test

1. Toggle monthly/yearly: every price updates, cadence and Save % verified by hand
2. 375px: single column, recommended tier first/marked, CTAs ≥44px
3. Keyboard/screen reader: toggle state announced, matrix Yes/No readable as text
4. Prices and CTAs align across cards with uneven descriptions

## External audit additions (2026-12-20)

**Do:** Apply the [U54] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
