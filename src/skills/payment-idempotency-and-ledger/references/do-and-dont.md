# Payment idempotency and ledger — do and don't

**Do:**

- Generate one UUID idempotency key per payment intent on the client; every retry of that intent reuses the same key.
- Persist the key on the server before calling the provider; a known key returns the stored result instead of charging again.
- Write the payment intent to the ledger before the provider call, then append one immutable row per state change (authorized, captured, refunded, failed).
- Confirm final state from signed provider webhooks, deduped by event ID before appending.
- Scope keys per account/endpoint, reject same-key-different-payload, make first-write atomic with a unique constraint, and reconcile against the provider on a schedule. [Enhancement]

**Don't:**

- Retry a timed-out charge as a brand-new request and hope the first attempt failed.
- Overwrite a payment row's status in place, erasing the history of how it got there.
- Mark an order paid because the browser reached the success page.
- Append webhook events without verifying the signature or checking whether that event ID was already recorded.
- Rely on client-generated keys without server enforcement — the server check is the actual guarantee. [Enhancement]

**Why:**

The dangerous moment in payments is ambiguity: the charge succeeded but the response was lost to a timeout, so the client retries and the customer pays twice. An idempotency key the server stores and honours turns that retry into a lookup of the original result. The append-only ledger covers the other half — proof. Overwritten status rows can say what a payment is now but never how it got there; an immutable row per transition is the audit trail support, finance, and disputes all need. Webhooks close the loop because settlement is asynchronous: the provider's signed event, not the browser, is the truth. None of this makes payments "flawless" — it makes the common failure modes structurally hard and the rest findable, especially with reconciliation. [Enhancement]

## Bad vs Good

Bad: retry with no key, status overwritten, success page trusted.

```http
POST /charge { amount: 500 }        -> timeout (but charge succeeded)
POST /charge { amount: 500 }        -> charged again
UPDATE payments SET status='paid'   -> history gone
```

Good: same key on retry, intent logged first, ledger appends, webhook confirms.

```http
POST /charge  Idempotency-Key: 9f2c…  { amount: 500 }  -> timeout
POST /charge  Idempotency-Key: 9f2c…  { amount: 500 }  -> stored result, no new charge
ledger: intent -> authorized -> captured   (three rows, none edited)
webhook evt_123 (signed, unseen) -> append; same evt_123 again -> ignored
```

## Quick test

Fire the same keyed request twice at once: exactly one provider charge, both responses agree. Replay yesterday's webhook: rejected. Then trace one refunded payment in the ledger — intent, authorized, captured, refunded as separate rows. If any step overwrote or double-charged, the mechanics are not in place.

## Screen-side companions

Checkout screens: `cart-and-checkout-flow`. Subscription/billing page: `billing-page`. Balances and transaction display: `money-screens`. Bundle/API hardening: `app-security-hardening`.

## Gateway selection

**Do:** price flat-fee vs percentage-MDR gateways at your real order values (small orders favour percentage, large favour flat; include tax on fees), confirm the methods your customers actually use are supported, start KYC/live activation early, and prove the full flow in test mode before live keys.

**Don't:** pick a gateway from a reel/ad fee claim — affiliate promotions quote best-case numbers that go stale; verify pricing, limits, and settlement in the provider's own docs.

```text
Bad:  "₹5 flat!" -> integrate -> customers want cards, gateway is UPI-only; KYC pending at launch
Good: cost table at min/avg/max order + method coverage + KYC started + test-mode checkout proven
```
