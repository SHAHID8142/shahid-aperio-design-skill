# Reference: Money screens — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Balance is the largest text on the screen.

**Do:** Users check their money first; transactions below sit in smaller type.

**Don't:** Balance smaller than promotional banners.

**Why:** Why one banking app feels safe and another does not: five decisions, all about never making the user guess where the money is. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 2. Every transaction is signed.

**Do:** Who was paid, how much, and a minus sign; money in gets a plus, so a refund never looks like a payment.

**Don't:** Unsigned amounts; refunds indistinguishable from payments.

**Why:** Why one banking app feels safe and another does not: five decisions, all about never making the user guess where the money is. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 3. Confirmation repeats the facts.

**Do:** Before sending, one screen repeats who receives it, how much, and when it lands. A wrong name is caught there, before money leaves.

**Don't:** Send button with no confirmation summary.

**Why:** Why one banking app feels safe and another does not: five decisions, all about never making the user guess where the money is. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 4. Status after sending is explicit.

**Do:** Pending, then complete. The user never guesses whether money left the account; failed states say what happens next.

**Don't:** No status after sending; user refreshes and guesses.

**Why:** Why one banking app feels safe and another does not: five decisions, all about never making the user guess where the money is. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 5. Safety controls live where the risk is.

**Do:** Freeze card sits on the card screen, one tap, not buried in settings.

**Don't:** Card freeze buried three settings screens deep.

**Why:** Why one banking app feels safe and another does not: five decisions, all about never making the user guess where the money is. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 6. Amounts are unambiguous.

**Do:** Currency shown with the amount, fees stated before confirmation, and the total the user will actually pay or receive — no surprise arithmetic after the tap (see `honest-promotions`).

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** Why one banking app feels safe and another does not: five decisions, all about never making the user guess where the money is. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 7. Irreversible actions get real pending states,

**Do:** never optimistic completion (see `perceived-performance`).

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** Why one banking app feels safe and another does not: five decisions, all about never making the user guess where the money is. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## Quick test

Walk the send flow and list every point where the user could wonder where money is: each must have an on-screen answer. Check a refund and a payment side by side for sign clarity. Time finding the freeze control from the card screen: one tap.

## Bad vs Good

**Bad:**

```html
<button>Pay</button>
```

**Good:**

```html
<button>Pay $148.00</button> <!-- total visible throughout -->
```

**Why the bad pattern fails:** A pay button without the total makes the amount a surprise at commitment.
