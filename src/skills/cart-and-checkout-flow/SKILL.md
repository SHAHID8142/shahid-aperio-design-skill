---
name: cart-and-checkout-flow
description: Design cart and checkout — guest checkout, early costs, promo disclosure, autofill payment. Use for e-commerce cart/checkout.
---

# Cart and checkout flow

Guest checkout always, full costs early, final total on the button: no surprises between cart and confirmation.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Cart drawers and cart pages.
- Shipping/billing/payment checkout forms.
- Promo codes, order summary, confirmation.

**Do NOT use when:** SaaS subscriptions (use `billing-page`) or fintech wallets (use `money-screens`).

## Rules

1. **Fast cart editing.** Thumbnail, title, variant, unit/line totals tabular; quantity −/+ ≥44px mobile; one-click Remove with Undo toast (see `toast-feedback`), not a modal; live subtotal. Drawer focus trap/Escape per `modals-and-drawers`.
2. **Guest checkout always.** Clearly beside Sign In; never force registration before payment; optional account creation on confirmation.
3. **Focused checkout header.** Brand, Back to cart, support link — no full marketing nav leaking progress.
4. **Costs early and persistent.** Shipping/free threshold, tax estimate, discounts before payment; summary sticky right desktop, collapsible "Order summary • $142.00" accordion under 768px.
5. **Promo behind disclosure.** "Have a promo code?" toggle; inline validation, exact deduction, one-click Remove (see `honest-promotions`).
6. **Autofill-optimised inputs.** Exact tokens (`shipping street-address`, `cc-number`, `cc-exp`, `cc-csc`), `inputmode="numeric"`, billing-same-as-shipping default checked, final button states total ("Pay $142.00"), fields preserved on decline (see `form-inputs`, `form-flows-and-validation`, `error-and-recovery-states`).
7. **Concrete confirmation.** Order number, itemised totals, destination, delivery window, email notice, print/save receipt button (see `print-and-invoice-views`).
8. [Enhancement] Cart persists across sessions/devices for signed-in users, with price-change notices on return.
9. **Card input grouping preserving caret (`#23` C12).** Format payment card numbers into readable groups (`4-4-4-4`, brand-aware `4-6-5` for Amex `[Enhancement]`) while preserving the user's logical caret position during mid-string edits, deletions, and paste (see `form-inputs`).

## Checklist

- [ ] Cart editable fast; Remove+Undo; live subtotal
- [ ] Card number input formats by card brand while preserving caret on mid-string edits and paste
- [ ] Guest checkout clear; no forced registration
- [ ] Focused header; costs early; summary persistent
- [ ] Promo disclosed, exact deduction, removable
- [ ] Autocomplete tokens; Pay button shows total; fields preserved on decline
- [ ] Confirmation concrete with print receipt

## Anti-patterns

- Forced account creation before payment.
- Shipping cost revealed at final step.
- Promo field baiting coupon hunts.
- Declined card wiping the whole form.
- Card input formatter jumping the cursor to the end after deleting or editing a middle digit.

## Verify

1. Guest checkout completable without account; summary total matches Pay button
2. Remove item: Undo restores quantity and totals
3. Decline test payment: every field preserved, error inline
4. 375px: summary accordion, quantity targets ≥44px, drawer Escape closes
5. Card input edit/paste test: formatting groups cleanly without jumping caret during mid-string edits.

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, CSS Paged Media, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Additions beyond those standards are marked `[Enhancement]`.
Design Motion Batch 3 card-input formatting + caret preservation (`#23` C12, 2026-12-30).
