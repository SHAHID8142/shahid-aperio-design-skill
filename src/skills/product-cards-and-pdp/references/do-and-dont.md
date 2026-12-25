# Reference: Product cards and PDP — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, CSS Paged Media, and production UI practice (2026-12-20), not from a reel.

## 1. One aspect-ratio per grid.

**Do:** Every card image `1/1` or `4/5`, `object-fit: cover` (contain on uniform studio backgrounds); title/price/CTA baselines aligned, no jagged rows (see `alignment-edges`).

**Don't:** Mixed image ratios, jagged grid.

**Why:** Consistent ratios, honest prices, explicit variants: cards that scan as a grid and a PDP that sells without tricks.

## 2. Disciplined metadata.

**Do:** Thumbnail, title clamped 2 lines, tabular-numeral price (unit/compare-at when honest, see `font-choice`, `honest-promotions`), stock/rating cue, at most one quick action; never 4+ badges over the photo.

**Don't:** Colour-only swatches, no names.

**Why:** Consistent ratios, honest prices, explicit variants: cards that scan as a grid and a PDP that sells without tricks.

## 3. Explicit variant selectors.

**Do:** Swatches paired with text labels and visible active selection ("Color: Slate Blue"); radio groups or `aria-pressed` buttons ≥44px; unavailable variants struck/disabled or "Notify me", never error-after-click.

**Don't:** Unavailable size erroring only at Add to Cart.

**Why:** Consistent ratios, honest prices, explicit variants: cards that scan as a grid and a PDP that sells without tricks.

## 4. Fast keyboard gallery.

**Do:** Primary image eager `fetchpriority="high"` with dimensions (see `media-and-file-upload`); focusable thumbnails `aria-current` on active; ArrowLeft/Right switching; crisp zoom; mobile counter `2 / 6`.

**Don't:** Four badges covering the product.

**Why:** Consistent ratios, honest prices, explicit variants: cards that scan as a grid and a PDP that sells without tricks.

## 5. Purchase controls in reading order.

**Do:** Title, price, rating anchor, stock, variant picker, accessible quantity stepper, one dominant Add-to-Cart (see `button-rules`).

**Don't:** Skip this rule when inconvenient.

**Why:** Consistent ratios, honest prices, explicit variants: cards that scan as a grid and a PDP that sells without tricks.

## 6. Immediate confirmation.

**Do:** Button feedback ("Added") or cart drawer (see `cart-and-checkout-flow`), `aria-live="polite"`. Under 640px slim sticky bottom bar respecting `env(safe-area-inset-bottom)` once inline CTA scrolls away (see `mobile-layout`).

**Don't:** Skip this rule when inconvenient.

**Why:** Consistent ratios, honest prices, explicit variants: cards that scan as a grid and a PDP that sells without tricks.

## 7. Terms near the button.

**Do:** Shipping estimate, delivery window, returns beside purchase; deep specs/reviews in tabs/accordions (see `tabs-and-disclosure`).

**Don't:** Skip this rule when inconvenient.

**Why:** Consistent ratios, honest prices, explicit variants: cards that scan as a grid and a PDP that sells without tricks.

## 8. Rule 8

**Do:** [Enhancement] Out-of-stock PDP keeps price/variants visible with notify capture instead of a dead page.

**Don't:** Skip this rule when inconvenient.

**Why:** Consistent ratios, honest prices, explicit variants: cards that scan as a grid and a PDP that sells without tricks.

## Bad vs Good

**Bad:**

```html
<div class="card"><img style="height:random">SALE NEW HOT -50%</div>
```

**Good:**

```html
<article class="card"><img style="aspect-ratio:4/5;object-fit:cover" alt="…"><h3>…</h3><p class="price">$49.00</p></article>
```

**Why the bad pattern fails:** Jagged cards and hidden variant states make catalogs feel broken and carts fail late.

## Quick test

1. Grid scan: ratios uniform, prices/CTAs aligned despite title lengths
2. Keyboard gallery: arrows switch, aria-current correct, counter updates
3. Select unavailable variant: blocked before cart with notify option
4. 375px: sticky bar appears after CTA scrolls off, safe-area respected, add announced
