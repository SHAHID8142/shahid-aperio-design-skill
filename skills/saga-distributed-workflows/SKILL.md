---
name: saga-distributed-workflows
description: Keep multi-service workflows consistent with saga steps and compensating actions when one database transaction cannot span payment, inventory, booking, or fulfilment services. Use when designing or reviewing order, checkout, reservation, or provisioning flows split across services or external providers, where a later step can fail after an earlier one already committed.
---

# Saga distributed workflows

One database transaction rolls back cleanly. Separate services with separate
databases cannot share that transaction, so a payment can succeed while
inventory then refuses — money taken, no order. A saga replaces the one big
transaction with a chain of local steps, each with a named undo, so a failure
midway runs the undos in reverse and the system lands consistent again.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- A workflow crosses service or provider boundaries: order → payment →
  inventory, booking → payment → confirmation, signup → provisioning →
  billing.
- A later step can fail after an earlier step has already committed and
  cannot simply be rolled back.
- Reviewing why a customer was charged without an order, or stock was
  reserved without payment.

**Do NOT use when:** all steps live in one database — use one ordinary
transaction there; reaching for a saga (or microservices) to solve a
single-database problem is the anti-pattern, not the fix [Enhancement].
Checkout screens stay with `cart-and-checkout-flow`, money mechanics with
`payment-idempotency-and-ledger`, schema with
`database-schema-migrations`.

## Rules

1. **[Enhancement] One database first.** If the steps can share one
   database transaction, do that and stop. A saga is the price of a boundary
   that already exists (separate services, an external payment provider),
   never a reason to create the boundary.
2. **Break the workflow into local steps.** Each step commits in its own
   service's database: create the order, charge the payment, reserve the
   stock. No step holds another service's transaction open.
3. **Every step ships with its compensating action, designed at the same
   time.** Create order ↔ cancel order, charge ↔ refund, reserve ↔ release.
   A step with no undo is a step the saga cannot recover from.
4. **On failure, compensate in reverse order.** If reserving stock fails,
   refund first, then cancel the order. Reverse order undoes the most recent
   commitment first, while its context is still valid.
5. **Compensation is not rollback.** The payment really happened; a refund
   is a new, visible action with its own delay, fees, and failure modes.
   Design the user-facing states for it (pending, refunding, refunded) —
   never pretend the charge never occurred (see `money-screens`).
6. **Every step and every compensation must be safe to retry.** Retrying a
   charge must not double-charge and retrying a refund must not
   double-refund: idempotency keys and dedupe on each side (see
   `payment-idempotency-and-ledger`).
7. **[Enhancement] Persist saga state; never keep it only in memory.**
   Record which steps completed, which compensation is owed, and the current
   status in durable storage, so a crash or deploy mid-saga resumes the
   compensation instead of orphaning a paid-but-unfulfilled order.
8. **[Enhancement] Choose orchestration or choreography deliberately.** An
   orchestrator (one coordinator driving steps) is easier to trace and
   retry; choreography (services reacting to events) couples less but hides
   the flow. Pick one, write the choice and its reason in the decision log,
   and do not mix both in one workflow.
9. **[Enhancement] Make intermediate states honest and visible.** Between
   steps the system is temporarily inconsistent by design. Orders show
   pending/confirming, stock holds carry an expiry, and support can see
   which step a saga is stuck on — eventual consistency the user cannot see
   reads as a bug.
10. **[Enhancement] Compensation failure is a first-class path.** A refund
    that keeps failing goes to a retry queue with backoff, then to a human
    with an alert — never silently dropped. A stuck saga is a money bug
    until a person closes it (see `cicd-observability`).
11. **[Enhancement] Order steps so the hardest-to-undo runs last.** Reserve
    cheap-to-release things before charging where the business allows it;
    the fewer compensations that move money, the smaller the blast radius.
12. **[Enhancement] Test every failure point, not just the happy path.**
    For each step, simulate its failure and prove the compensations run in
    reverse, exactly once, and the end state is consistent (see
    `testing-qa-automation`).

## Checklist

- [ ] Confirmed the steps truly cannot share one database transaction [Enhancement]
- [ ] Workflow split into local steps, each committing in its own service
- [ ] Every step has a named compensating action designed alongside it
- [ ] Failure runs compensations in reverse order
- [ ] Compensation treated as a new visible action (refund), not rollback
- [ ] Steps and compensations idempotent — retry never double-charges/refunds
- [ ] Saga state persisted durably; crash mid-saga resumes compensation [Enhancement]
- [ ] Orchestration vs choreography chosen deliberately and recorded [Enhancement]
- [ ] Intermediate states visible to user and support; holds expire [Enhancement]
- [ ] Failed compensation retries, then alerts a human [Enhancement]
- [ ] Every step's failure simulated in tests [Enhancement]

## Anti-patterns

- Splitting one database into services, then needing a saga to recover the
  consistency the transaction already gave for free [Enhancement].
- Building the forward steps first and "adding refunds later" — the first
  real failure arrives before later does.
- Treating a refund as if the charge never happened: hiding the pending and
  refunded states from the customer and support.
- Compensations that are not idempotent, so a retry refunds twice.
- Saga progress kept in process memory; a deploy mid-workflow orphans the
  order with no record of what is owed [Enhancement].
- A compensation that fails once and is dropped, leaving money taken and no
  order — the exact failure the saga exists to prevent [Enhancement].

## Verify

1. Simulate inventory failure after a successful charge: refund runs, then
   order cancels, end state shows refunded + cancelled, nothing stuck.
2. Retry the charge step and the refund step with the same keys: one charge,
   one refund [Enhancement].
3. Kill the coordinator after payment but before inventory: on restart the
   persisted saga state resumes and either completes or compensates — no
   orphan [Enhancement].
4. Make the refund endpoint fail repeatedly: retries with backoff, then a
   human alert fires; the saga stays visibly open until closed [Enhancement].
5. Walk the customer view through a compensated order: pending → refunding →
   refunded states are honest at each point, never "paid" with no order.

## Source

Distilled from CodeCupps Facebook reel (posted 2026-12-17,
https://www.facebook.com/reel/1127609116776640/), read 2026-12-25 from
caption and transcript. Rewritten in own words; standards additions
(single-database-first guardrail, persisted saga state,
orchestration-vs-choreography choice, visible intermediate states,
compensation-failure handling, step ordering, failure-point testing) marked
[Enhancement]. The reel teaches the pattern for multi-service systems; it
does not argue for splitting a single database, and that guardrail is SADS's.
