---
name: product-cards-and-pdp
description: Design product cards and PDPs, image ratios, variants, sticky mobile buy. Use when building catalogs or product detail pages.
---

# Product cards and PDP

Consistent ratios, honest prices, explicit variants: cards that scan as a grid and a PDP that sells without tricks.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Product listing cards and grids.
- PDP galleries, variants, quantity, add-to-cart.
- Stock status and sticky mobile purchase bars.

**Do NOT use when:** fake urgency (use `honest-promotions`), catalog filters (use `filtering-and-pagination`), image CLS basics (use `media-and-file-upload`), or SaaS tiers (use `pricing-tables`).

## Rules

1. **One aspect-ratio per grid.** Every card image `1/1` or `4/5`, `object-fit: cover` (contain on uniform studio backgrounds); title/price/CTA baselines aligned, no jagged rows (see `alignment-edges`).
2. **Disciplined metadata.** Thumbnail, title clamped 2 lines, tabular-numeral price (unit/compare-at when honest, see `font-choice`, `honest-promotions`), stock/rating cue, at most one quick action; never 4+ badges over the photo.
3. **Explicit variant selectors.** Swatches paired with text labels and visible active selection ("Color: Slate Blue"); radio groups or `aria-pressed` buttons ≥44px; unavailable variants struck/disabled or "Notify me", never error-after-click.
4. **Fast keyboard gallery.** Primary image eager `fetchpriority="high"` with dimensions (see `media-and-file-upload`); focusable thumbnails `aria-current` on active; ArrowLeft/Right switching; crisp zoom; mobile counter `2 / 6`.
5. **Purchase controls in reading order.** Title, price, rating anchor, stock, variant picker, accessible quantity stepper, one dominant Add-to-Cart (see `button-rules`).
6. **Immediate confirmation.** Button feedback ("Added") or cart drawer (see `cart-and-checkout-flow`), `aria-live="polite"`. Under 640px slim sticky bottom bar respecting `env(safe-area-inset-bottom)` once inline CTA scrolls away (see `mobile-layout`).
7. **Terms near the button.** Shipping estimate, delivery window, returns beside purchase; deep specs/reviews in tabs/accordions (see `tabs-and-disclosure`).
8. [Enhancement] Out-of-stock PDP keeps price/variants visible with notify capture instead of a dead page.

- **Card composition steps.** Options in one line, price inside the button, one card; sparse-info images fill full width unboxed instead of sitting in an empty box; bigger heading, brighter button colour (merged from Zakaria Ourhou reel, 2026-11-17).
9. **Honest star ratings (`#23` C13).** Separate interactive hover preview from the saved/persisted rating, display exact decimal averages alongside review counts, and render partial stars truthfully — never visually round e.g. `4.4` up to 5 full stars (see `honest-promotions`).

## Checklist

- [ ] Uniform ratio; baselines aligned
- [ ] Star ratings show exact decimal average + review count, honest partial fill (no rounding `4.4` to 5), and separate hover preview from saved rating
- [ ] Metadata disciplined; ≤1 quick action, no badge stack
- [ ] Variants labelled, 44px, unavailable explicit
- [ ] Gallery eager, keyboard arrows, counter, zoom
- [ ] Purchase order tight; confirmation announced; sticky mobile bar safe-area
- [ ] Shipping/returns near CTA; specs in tabs

## Anti-patterns

- Mixed image ratios, jagged grid.
- Colour-only swatches, no names.
- Unavailable size erroring only at Add to Cart.
- Four badges covering the product.
- Visually rounding `4.4` stars to 5 full stars or conflating hover preview with saved user rating.

## Verify

1. Grid scan: ratios uniform, prices/CTAs aligned despite title lengths
2. Keyboard gallery: arrows switch, aria-current correct, counter updates
3. Select unavailable variant: blocked before cart with notify option
4. 375px: sticky bar appears after CTA scrolls off, safe-area respected, add announced
5. Rating check: `4.4` renders fractional fill with exact `4.4` + review count; hovering does not overwrite saved rating until submitted.

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, CSS Paged Media, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Additions beyond those standards are marked `[Enhancement]`.
Design Motion Batch 3 honest star ratings (`#23` C13, 2026-12-30).
