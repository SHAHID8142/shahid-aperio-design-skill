---
name: billing-page
description: Design billing pages in the order users need — next charge first, card warnings, invoices with download, prorated plan changes, plain cancel link with honest confirmation. Use when building or reviewing subscription billing, plan management, or invoice screens.
---

# Billing page

Users open billing for one number. Put it first, and arrange the rest in the order of their anxiety.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Subscription billing and plan settings.
- Invoice lists and payment-method management.
- Reviewing cancel flows for dark patterns.

**Do NOT use when:** one-off checkout/payment (use `money-screens`) or discount marketing (use `honest-promotions`).

## Rules

1. **Charge first.** Next charge amount and date at the top, above the plan — not lost mid-page.
2. **Card warnings before failure.** Expiry warning with Update card action ahead of the charge it would break; billing contact and receipt details live here.
3. **Invoices: date, amount, status, ID last,** with download. Show count (5 of 14), upcoming invoice, export, and billed-to details.
4. **Plan changes show prorated due today** before confirming, plus the new recurring amount and start date, per-seat maths visible.
5. **Cancel is a plain link at the bottom,** not an alarm or a maze. Confirmation states when access ends, that invoices remain downloadable, and that resuming is possible (see `honest-promotions`).

- [Enhancement] Invoice table follows `table-density`/`alignment-edges`; amounts tabular, download actions labelled per invoice.

- [Enhancement] Pre-signup public pricing comparison follows `pricing-tables`.

- [Enhancement] E-commerce cart/checkout follows `cart-and-checkout-flow`; printable invoices follow `print-and-invoice-views`.

## Checklist

- [ ] Next charge amount/date first on the page
- [ ] Card expiry warned before it breaks a charge
- [ ] Invoices downloadable, date-first ordering
- [ ] Prorated amount due today shown pre-confirm
- [ ] Cancel plain, confirmation honest about end date

## Anti-patterns

- Charge buried under plan marketing.
- Expired card discovered by failed payment.
- Plan change confirmed before price maths shown.
- Cancel hidden in menus with guilt copy.

## Verify

1. First screenful answers: next charge amount + date; card-expiry warning precedes the charge it breaks
2. Plan change shows prorated due-today + new recurring amount/date before confirm
3. Cancel is a plain link; confirmation states access end date and invoice availability; failed-payment state designed

## Source

Design Motion reel, posted 2026-10-28, extracted 2026-12-19/20 from on-screen text in the browser (no transcript exists); see `SOURCES.md`. Example amounts are the source's illustrations.
