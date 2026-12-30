---
name: honest-promotions
description: Design promotions honestly: real reference prices, timers that end, no fake urgency. Use when building pricing or sales UI.
---

# Honest promotions

A fake discount is a dark pattern with a price tag. Urgency that resets
is not urgency; it is a lie with a timer.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Pricing pages, sale banners, discount badges, promo codes.
- Countdown timers, stock indicators, limited-time offers.
- Reviewing checkout or marketing UI for deceptive urgency.

**Do NOT use when:** billing/subscription management (use `billing-page`) or checkout totals (use `money-screens`).

## Rules

1. **The reference price must be real.** A crossed-out price the product
   never actually sold at is fake. In the EU, the prior price shown must
   be the lowest price of the previous 30 days — design to that standard
   everywhere; verify current law for the market you sell in.
2. **Countdowns must end (`#39` C4).** Compute countdowns from an absolute UTC/server deadline timestamp (never client `setInterval` decrement drift or reload-reset fake urgency; see `state-management`). A timer that resets on reload or never reaches zero is banned in the EU and dishonest anywhere. Show a real deadline with a date, or show no timer.
3. **Promo codes expire when stated.** A code that "expires tonight" and
   returns tomorrow morning trains customers to distrust every deadline
   you publish.
4. **Stock counts must move.** "Only 3 left" shown to every visitor all
   week is fabrication. Show a stock count only when it is real and
   drops as people buy; otherwise say nothing.
5. **State the real terms plainly.** Sale dates, what the discount
   applies to, and guarantee terms belong beside the offer, not behind
   a hover or a footnote hunt.
6. **Urgency must survive scrutiny.** Before shipping any urgency
   element, ask: if the customer reloads, returns tomorrow, or compares
   history, does this still look honest? If not, remove it.

- [Enhancement] Countdowns are not announced repeatedly to screen readers (`aria-hidden` on ticking digits, deadline in text).

- [Enhancement] Pricing-page toggle math and Save-% honesty follow `pricing-tables`.

- [Enhancement] Product-card compare-at pricing and checkout promo honesty follow `product-cards-and-pdp` and `cart-and-checkout-flow`.

**External audit additions (2026-12-20):**
- [U5] Never invent proof — metrics, testimonials, logos, ratings trace to owner material or are removed/visibly marked unverified; a bare figure carries unit, source, and meaning.

## Checklist

- [ ] Reference price is a price actually charged (EU: lowest in 30 days)
- [ ] Countdown derives from absolute UTC/server deadline timestamp, never resets on reload, and reaches zero
- [ ] Promo expiry honoured; no identical code returning next day
- [ ] Stock badges reflect real, moving inventory or are absent
- [ ] Dates, scope, and guarantee terms stated beside the offer
- [ ] Every urgency element passes the reload/return/compare test

## Anti-patterns

- Price raised a week before the sale so the discount looks bigger.
- Evergreen countdown resetting to 10 minutes on every reload.
- "Expires tonight" banner running for a month.
- Static "only 3 left" for every visitor, indefinitely.
- Fake crossed-out prices beside real ones, poisoning both.

## Verify

1. Reload during countdown and check background-tab drift: timer tracks the same absolute UTC/server deadline without resetting; after stated expiry, offer ends.
2. Reference price matches lowest price in prior 30 days (EU rule) in price history
3. Stock badge value changes with purchases or is absent; terms beside the offer, not behind hover

## Source

Design Motion reel, posted 2026-11-27, extracted 2026-12-19 and rewritten
in our own words; see `SOURCES.md` in the repo root. EU rules are stated
as in the source and must be re-verified against current law for the
selling market before relying on them. Plain-terms and scrutiny-test
guidance added as enhancements under the owner's standing
enhanced-version rule.
Html Css Js Developers UTC/server-timestamp countdowns (`#39` C4, 2026-12-30).
