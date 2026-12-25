# Reference: Cart and checkout flow — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, CSS Paged Media, and production UI practice (2026-12-20), not from a reel.

## 1. Fast cart editing.

**Do:** Thumbnail, title, variant, unit/line totals tabular; quantity −/+ ≥44px mobile; one-click Remove with Undo toast (see `toast-feedback`), not a modal; live subtotal. Drawer focus trap/Escape per `modals-and-drawers`.

**Don't:** Forced account creation before payment.

**Why:** Guest checkout always, full costs early, final total on the button: no surprises between cart and confirmation.

## 2. Guest checkout always.

**Do:** Clearly beside Sign In; never force registration before payment; optional account creation on confirmation.

**Don't:** Shipping cost revealed at final step.

**Why:** Guest checkout always, full costs early, final total on the button: no surprises between cart and confirmation.

## 3. Focused checkout header.

**Do:** Brand, Back to cart, support link — no full marketing nav leaking progress.

**Don't:** Promo field baiting coupon hunts.

**Why:** Guest checkout always, full costs early, final total on the button: no surprises between cart and confirmation.

## 4. Costs early and persistent.

**Do:** Shipping/free threshold, tax estimate, discounts before payment; summary sticky right desktop, collapsible "Order summary • $142.00" accordion under 768px.

**Don't:** Declined card wiping the whole form.

**Why:** Guest checkout always, full costs early, final total on the button: no surprises between cart and confirmation.

## 5. Promo behind disclosure.

**Do:** "Have a promo code?" toggle; inline validation, exact deduction, one-click Remove (see `honest-promotions`).

**Don't:** Skip this rule when inconvenient.

**Why:** Guest checkout always, full costs early, final total on the button: no surprises between cart and confirmation.

## 6. Autofill-optimised inputs.

**Do:** Exact tokens (`shipping street-address`, `cc-number`, `cc-exp`, `cc-csc`), `inputmode="numeric"`, billing-same-as-shipping default checked, final button states total ("Pay $142.00"), fields preserved on decline (see `form-inputs`, `form-flows-and-validation`, `error-and-recovery-states`).

**Don't:** Skip this rule when inconvenient.

**Why:** Guest checkout always, full costs early, final total on the button: no surprises between cart and confirmation.

## 7. Concrete confirmation.

**Do:** Order number, itemised totals, destination, delivery window, email notice, print/save receipt button (see `print-and-invoice-views`).

**Don't:** Skip this rule when inconvenient.

**Why:** Guest checkout always, full costs early, final total on the button: no surprises between cart and confirmation.

## 8. Rule 8

**Do:** [Enhancement] Cart persists across sessions/devices for signed-in users, with price-change notices on return.

**Don't:** Skip this rule when inconvenient.

**Why:** Guest checkout always, full costs early, final total on the button: no surprises between cart and confirmation.

## Bad vs Good

**Bad:**

```html
<form>Register to continue… shipping calculated later</form>
```

**Good:**

```html
<button>Pay $142.00</button> <a href="/checkout/guest">Guest checkout</a>
```

**Why the bad pattern fails:** Forced registration and late costs are the two fastest ways to lose a ready buyer.

## Quick test

1. Guest checkout completable without account; summary total matches Pay button
2. Remove item: Undo restores quantity and totals
3. Decline test payment: every field preserved, error inline
4. 375px: summary accordion, quantity targets ≥44px, drawer Escape closes
