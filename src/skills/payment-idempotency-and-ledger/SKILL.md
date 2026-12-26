---
name: payment-idempotency-and-ledger
description: Make payments safe to retry with idempotency keys and an append-only ledger. Use when building checkout, refunds, or payouts.
---

# Payment idempotency and ledger

Networks time out after the charge succeeds but before the answer arrives, and users tap Pay twice. The system must treat a retry as the same payment, not a new one — and must be able to prove, row by row, what happened to the money.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Charging a card, wallet, or bank account from checkout, subscription renewal, or in-app purchase.
- Handling refunds, captures, voids, or payouts — any state change that moves money.
- Receiving payment-provider webhooks that confirm, fail, or dispute a payment.
- Auditing why a customer was charged, or reconciling your records against the provider's.

**Do NOT use when:** designing the checkout screens themselves (use `cart-and-checkout-flow`), the subscription management page (use `billing-page`), or balance/transaction display (use `money-screens`). General bundle and API hardening stays with `app-security-hardening`; this skill is the money-movement mechanics underneath those screens.

## Rules

1. **Every payment request carries an idempotency key.** The client generates a UUID per payment attempt-intent (one per checkout confirmation, not per retry) and sends it with the request, so a timeout retry or double-tap repeats the same key instead of looking like a new purchase.
2. **The server persists the key before charging.** On first sight of a key, store it with the request details; only then call the provider. A duplicate request with a known key returns the stored result — it never charges again.
3. **[Enhancement] Server enforcement is what counts.** Client-generated keys alone stop nothing; a buggy or malicious client can mint fresh keys. The guarantee comes from the server checking, storing, and honouring keys on every money-moving endpoint.
4. **[Enhancement] Scope keys and expire them.** A key is unique per account and endpoint, not globally trusted across customers. Keep keys at least as long as retries and webhook delays can plausibly arrive (commonly 24 hours or more), then expire them on a stated schedule.
5. **[Enhancement] Same key, different payload is an error.** If a key returns with a different amount, currency, or recipient, reject it loudly instead of returning the old result — that mismatch means a bug or an attack, never a legitimate retry.
6. **[Enhancement] Make the first-write atomic.** A unique constraint on the key (insert-or-conflict) decides which of two simultaneous duplicates proceeds; a read-then-write check races and can charge twice. The loser of the race gets the winner's result or a pending response.
7. **[Enhancement] In-flight duplicates get "pending", not a second charge.** If the original request is still processing, the duplicate returns a clear in-progress status the client can poll, rather than starting parallel work or failing confusingly.
8. **Write the payment intent to the ledger before calling the provider.** Record what you are about to attempt — amount, currency, customer, idempotency key — first, so a crash mid-charge leaves evidence to reconcile instead of a mystery charge.
9. **Never overwrite a payment row to change its status.** The ledger is append-only: each state change (authorized, captured, refunded, failed, disputed) is a new immutable row. Current status is derived from the latest entries, and the full history is the audit trail.
10. **Treat payments as asynchronous; webhooks are the confirmation.** The provider's signed webhook — not the browser redirect or the initial API response — is what settles the final state. The UI shows pending until the ledger says otherwise (see `money-screens`).
11. **Verify and dedupe every webhook before appending.** Check the signature, then record the provider's event ID; an event ID already in the ledger is acknowledged and ignored, because providers retry deliveries and duplicates must not double-append state.
12. **[Enhancement] Bound webhook replay and disorder.** Reject signatures outside a short timestamp window so captured webhooks cannot be replayed later, and handle out-of-order events (a refund event arriving before capture) by ordering on provider timestamps/state rules instead of arrival order.
13. **[Enhancement] Reconcile on a schedule.** A periodic job compares ledger totals and states against the provider's records and flags mismatches for a human. Idempotency and webhooks reduce drift; reconciliation is how you find what still slipped through.
14. **Choose the gateway on total cost and coverage, not the headline fee.** Compare flat per-transaction fees against percentage MDR at your real average order value — a flat fee wins on large orders and loses on small ones, and taxes on the fee change the maths. Check which payment methods it actually supports (a UPI-only gateway cannot take cards or EMI), settlement timing, and what live activation needs (KYC/business documents take lead time — start before launch week). Verify current pricing and limits in the provider's own docs; reel/ad fee figures are marketing, often affiliate-paid, and go stale. Build and test in the provider's test/sandbox mode first, where no real money moves, then switch keys for live. [Enhancement: settlement timing and docs-verification emphasis]
15. **Do not promise flawless.** These mechanics make duplicate charges and lost history structurally hard; they do not make payments error-proof. Keep the pending, failed, and dispute paths designed and honest (see `error-and-recovery-states`).

## Checklist

- [ ] Client sends one UUID idempotency key per payment intent; retries reuse it
- [ ] Server stores the key before charging; duplicates return the stored result
- [ ] Keys scoped per account/endpoint, expired on a stated schedule [Enhancement]
- [ ] Same key with different payload rejected; unique constraint makes first-write atomic [Enhancement]
- [ ] Payment intent written to the ledger before the provider call
- [ ] Ledger append-only: one immutable row per state change, no status overwrites
- [ ] Webhooks signature-verified, event IDs deduped, replay window enforced [Enhancement]
- [ ] Reconciliation job compares ledger against provider records [Enhancement]
- [ ] Gateway chosen on total cost at real order value + method coverage; KYC/live activation started early; test mode proven before live keys

## Anti-patterns

- Retrying a timed-out charge with a fresh request and no key, hoping the first one failed.
- Updating `payments.status` in place, erasing how the payment got there.
- Marking an order paid because the browser landed on the success page.
- Appending webhook events without checking the signature or the event ID, so a replayed or forged event moves money state.
- Trusting the client to be well-behaved: keys generated but never enforced server-side [Enhancement].
- Deleting or editing ledger rows to "fix" a mistake instead of appending a correcting entry.

## Verify

1. Send the same payment request twice with one key (including concurrently): one charge at the provider, both responses agree [Enhancement].
2. Resend the key with a different amount: rejected, no charge [Enhancement].
3. Kill the process after the provider call but before the response; retry with the same key: stored result returned, ledger shows the intent and outcome.
4. Replay a captured webhook and deliver the same event twice: signature window rejects the stale replay, duplicate event ID appends nothing [Enhancement].
5. Walk one payment through authorize → capture → refund: three ledger rows, none edited, derived status correct at each step.
6. Run reconciliation against provider records with one planted mismatch: the job flags exactly that payment [Enhancement].
7. Price the gateway at your smallest, average, and largest order against the alternative: the cheaper one at your real mix is chosen, and a full test-mode checkout settles before any live key is used.

## Source

Distilled from KodeKloud Facebook reel (posted 2026-05-27, https://www.facebook.com/reel/2217862142359829/), read 2026-12-24 from caption and media summary only — no transcript was available, so detail beyond those is not claimed as the source's. The source's "flawless" framing is an overclaim and is not repeated. Rewritten in own words; standards additions (key scoping/expiry, payload-mismatch rejection, atomic insert, in-flight handling, replay window, out-of-order events, reconciliation, server-enforcement emphasis) marked [Enhancement].

Merged 2026-12-26 from how2windows Facebook reel (posted 2026-12-23, https://www.facebook.com/reel/1182797884333892/), caption + full transcript read via connector; on-screen text not separately read. The reel is a disclosed ad/affiliate promotion for one UPI gateway; its specific fee figures are not copied as fact — rule 14 keeps only the transferable selection method (flat vs percentage cost at real order value, method coverage, KYC lead time, test mode first) and requires verifying current provider docs.
