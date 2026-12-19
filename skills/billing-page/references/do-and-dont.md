# Reference: Billing page — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Charge first.

**Do:** Next charge amount and date at the top, above the plan — not lost mid-page.

**Don't:** Charge buried under plan marketing.

**Why:** Users open billing for one number. Put it first, and arrange the rest in the order of their anxiety. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Card warnings before failure.

**Do:** Expiry warning with Update card action ahead of the charge it would break; billing contact and receipt details live here.

**Don't:** Expired card discovered by failed payment.

**Why:** Users open billing for one number. Put it first, and arrange the rest in the order of their anxiety. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Invoices: date, amount, status, ID last,

**Do:** with download. Show count (5 of 14), upcoming invoice, export, and billed-to details.

**Don't:** Plan change confirmed before price maths shown.

**Why:** Users open billing for one number. Put it first, and arrange the rest in the order of their anxiety. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Plan changes show prorated due today

**Do:** before confirming, plus the new recurring amount and start date, per-seat maths visible.

**Don't:** Cancel hidden in menus with guilt copy.

**Why:** Users open billing for one number. Put it first, and arrange the rest in the order of their anxiety. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Cancel is a plain link at the bottom,

**Do:** not an alarm or a maze. Confirmation states when access ends, that invoices remain downloadable, and that resuming is possible (see `honest-promotions`).

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Users open billing for one number. Put it first, and arrange the rest in the order of their anxiety. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Quick test

Open billing as a user asking 'what will I pay and when': answer in the first screenful. Walk plan change and cancel: every amount and date stated before commitment.

## Bad vs Good

**Bad:**

```html
<section>Plan: Pro</section>…charge buried mid-page…
```

**Good:**

```html
<section>Next charge: $240 on Nov 14, 2026</section><section>Card…</section>
```

**Why the bad pattern fails:** Burying the charge makes users hunt for the one number they came for.
