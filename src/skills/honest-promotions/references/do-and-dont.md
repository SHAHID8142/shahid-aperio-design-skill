# Reference: Honest promotions — what to do, what not to do

How to run discounts and urgency honestly, and how not to. Read this
with `../SKILL.md`: the skill says when and what, this reference explains
how and why.

## 1. Real reference prices

**Do:** Cross out only a price the product genuinely sold at — in the EU,
the lowest price of the previous 30 days.

**Don't:** Raise the price a week before the sale so the discount looks
bigger.

**Why:** A fake anchor manufactures savings that never existed. It is
also illegal in major markets, and price-history tools make it visible
to anyone who checks.

**Example:** Good — "$79 → $59, Friday to Monday" where $79 was the real
price all month. Bad — $59 last month, raised to $99, "40% off" back to
$59.

## 2. Timers that end

**Do:** Show a real deadline with dates, and let the countdown reach
zero.

**Don't:** Reset the timer on reload, or run an "expires tonight" code
that returns tomorrow morning.

**Why:** Resetting urgency is a lie the customer can catch by pressing
refresh. Once caught, every future deadline from the brand is ignored —
including the real ones.

## 3. Stock counts that move

**Do:** Show "only 3 left" only when inventory is really three and drops
as people buy.

**Don't:** Show every visitor the same low number all week.

**Why:** Scarcity is information when true and manipulation when
fabricated. A static low count is the easiest dark pattern to spot and
the fastest way to lose a careful customer.

## 4. Terms beside the offer

**Do:** Put sale dates, scope, and guarantee terms next to the price.

**Don't:** Hide conditions behind hovers, footnotes, or checkout
surprises.

**Why:** A promotion the customer understands converts without regret,
refunds, or chargebacks. Surprise terms convert once and cost the
relationship.

## Quick test

Reload the page, come back tomorrow, and check the price history. If
the offer still looks honest after all three, ship it. If any check
exposes it, the urgency was fake and the design is the problem.

## Bad vs Good

**Bad:**

```html
<s>$99</s> $59 — Only 3 left! <span id="timer">10:00</span> <!-- resets -->
```

**Good:**

```html
<s>$79</s> $59 until Mon 30 Nov, 23:59. 30-day guarantee.
```

**Why the bad pattern fails:** Fake urgency is caught by one reload and poisons every future real offer.

## External audit additions (2026-12-20)

**Do:** Apply the [U5] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
