# Saga distributed workflows — do and don't

**Do:**

- Check first whether one database transaction covers the steps; if it
  does, use it and skip the saga entirely. [Enhancement]
- Split a cross-service workflow into local steps, each committing in its
  own service: create order, charge payment, reserve stock.
- Design every step's compensating action at the same time as the step:
  cancel order, refund payment, release stock.
- On a later step's failure, run compensations in reverse order so the
  system ends consistent.
- Make steps and compensations idempotent, persist saga state durably, and
  show honest intermediate states (pending, refunding, refunded).
  [Enhancement]

**Don't:**

- Split a single database into services and then add a saga to recover the
  consistency a transaction already provided. [Enhancement]
- Ship forward steps now and compensations "later".
- Present a refund as if the charge never happened.
- Keep saga progress only in memory, or drop a compensation after one
  failure. [Enhancement]
- Mix orchestration and choreography inside one workflow without a recorded
  reason. [Enhancement]

**Why:**

A transaction spanning services does not exist: each service commits to its
own database, so a failure halfway leaves earlier commitments standing —
payment taken, inventory refused, no order. The saga's answer is to make
every commitment reversible by design: each local step pairs with a
compensating action, and failure unwinds them in reverse. The subtlety the
pattern hinges on is that compensation is not rollback. A refund is a real,
separate, visible action that can itself fail or be retried, so it needs the
same idempotency and state honesty as the charge. Persisted saga state and
a human alert for stuck compensations [Enhancement] close the remaining gap:
a crash or a failing refund must never silently orphan a customer's money.

## Bad vs Good

Bad: charge first, discover stock failure, no undo designed.

```text
create order -> charge card -> reserve stock FAILS
result: money taken, no order, support finds out from the customer
```

Good: each step paired with its undo; failure unwinds in reverse.

```text
create order (undo: cancel) -> charge (undo: refund) -> reserve FAILS
compensate: refund payment -> cancel order
result: refunded + cancelled, states visible, retry-safe
```

## Quick test

Force the last step to fail after payment succeeds. The refund and the
cancellation must run in reverse order, exactly once even when retried, and
the customer must see pending → refunding → refunded. Then kill the process
mid-saga and restart: it must resume from persisted state, not orphan the
order. [Enhancement]

## Companions

Money mechanics: `payment-idempotency-and-ledger`. Checkout screens:
`cart-and-checkout-flow`. Schema: `database-schema-migrations`. Failure
testing: `testing-qa-automation`. Alerts for stuck sagas:
`cicd-observability`.
