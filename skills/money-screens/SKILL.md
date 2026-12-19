---
name: money-screens
description: Design money screens that feel safe — balance as largest text, signed transactions, confirmation repeating recipient and amount, pending-to-complete status, freeze control on the card screen. Use when building or reviewing banking, payments, wallet, or checkout-confirmation UI.
---

# Money screens

Why one banking app feels safe and another does not: five decisions, all about never making the user guess where the money is.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Balances, transaction lists, send/pay flows.
- Card controls and account safety actions.
- Reviewing checkout or transfer confirmation screens.

**Do NOT use when:** subscription billing management (use `billing-page`) or discount presentation (use `honest-promotions`).

## Rules

1. **Balance is the largest text on the screen.** Users check their money first; transactions below sit in smaller type.
2. **Every transaction is signed.** Who was paid, how much, and a minus sign; money in gets a plus, so a refund never looks like a payment.
3. **Confirmation repeats the facts.** Before sending, one screen repeats who receives it, how much, and when it lands. A wrong name is caught there, before money leaves.
4. **Status after sending is explicit.** Pending, then complete. The user never guesses whether money left the account; failed states say what happens next.
5. **Safety controls live where the risk is.** Freeze card sits on the card screen, one tap, not buried in settings.
6. **Amounts are unambiguous.** Currency shown with the amount, fees stated before confirmation, and the total the user will actually pay or receive — no surprise arithmetic after the tap (see `honest-promotions`).
7. **Irreversible actions get real pending states,** never optimistic completion (see `perceived-performance`).

8. **The pay button carries the total.** "Pay $148", with the total
   visible throughout checkout, so the amount is never a surprise at
   the moment of commitment. (Source partially extracted; see
   SOURCES.md.)

- [Enhancement] Amounts use tabular figures and explicit currency; status changes announce via `aria-live`.

- [Enhancement] Store checkout follows `cart-and-checkout-flow`, not wallet patterns.

## Checklist

- [ ] Balance largest; transactions smaller and signed (+/-)
- [ ] Confirmation repeats recipient, amount, arrival time
- [ ] Pending-to-complete status always visible after sending
- [ ] Freeze/lock control on the card screen itself
- [ ] Currency and fees stated before confirmation
- [ ] No optimistic completion for irreversible transfers

## Anti-patterns

- Balance smaller than promotional banners.
- Unsigned amounts; refunds indistinguishable from payments.
- Send button with no confirmation summary.
- No status after sending; user refreshes and guesses.
- Card freeze buried three settings screens deep.

## Verify

1. Balance is largest text; transactions signed (+/−), refund distinguishable from payment
2. Confirmation repeats recipient, amount, arrival; pay button carries total; fees stated pre-confirm
3. After send: pending→complete status always visible; freeze reachable in one tap from card screen; 375px amounts never truncate

## Source

Design Motion reel, posted 2026-11-09, extracted 2026-12-19 and rewritten in our own words; see `SOURCES.md` in the repo root. The source used one banking app as its example; rules are generalised here and make no claim about any specific product. Fee/total clarity added as an enhancement.

Pay-button-total rule merged from a Design Motion reel (posted 2026-10-14), extracted from on-screen text in the browser; source partial.
