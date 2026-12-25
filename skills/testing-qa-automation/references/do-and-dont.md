# Testing and QA automation — do and don't

## Rules

**Do:** Start from risk — money, login/permissions, saved data,
the core journey — and test those deepest; let low-risk cosmetic
code stay lightly covered.
**Don't:** Spread tests evenly, or test whatever is easiest to
reach 100% coverage.
**Why:** A suite that proves trivia while checkout can silently
double-charge is worse than no suite: it manufactures confidence.

**Do:** Put each risk at the cheapest level that proves it — unit
for pure logic, integration where parts meet, a few end-to-end
tests for critical journeys.
**Don't:** Drive a real browser for every validation rule.
**Why:** Browser tests are slow and flaky; when everything is
end-to-end, people stop running the suite, and then nothing is
proven at all.

**Do:** Assert what a user would observe — the total, the saved
record, the error message shown.
**Don't:** Assert that internal functions were called in a
particular order.
**Why:** Behaviour tests survive refactors; internal tests break
on harmless change and train everyone to ignore red.

**Do:** For every bug, first write a test that fails for the
reported reason, then fix, then watch it pass.
**Don't:** Patch by reading the code and declare it fixed.
**Why:** Without the failing-first test nobody knows the bug
existed, or that it is actually gone — the owner cannot check
by reading code.

**Do:** Control clock, randomness, network, and data so the same
code gives the same result on every run, in any order.
**Don't:** Use real time, live third-party services, shared
leftover rows, or `sleep 2s` and hope.
**Why:** Non-deterministic tests fail by luck; a suite that cries
wolf gets ignored on the day it tells the truth.

**Do:** Stub only boundaries you do not own (payment, email,
third-party API) and test your handling of success, failure,
and timeout.
**Don't:** Mock your own modules until the test cannot fail.
**Why:** That proves the mock works. The product remains
unproven exactly where users will meet it.

**Do:** Build each test's data with a small factory stating only
the fields that matter; use synthetic data shaped like reality.
**Don't:** Mutate one giant shared seed, or test on production
data / real people's details.
**Why:** Shared mutable fixtures create order-dependence and
mystery failures; real data in tests is a privacy incident
waiting for a screenshot.

**Do:** Find elements by role, label, and visible text; keep a
test id as the last resort.
**Don't:** Select by CSS class or DOM position.
**Why:** Class/position selectors break when styling changes and
pass when behaviour breaks — the exact opposite of a test.

**Do:** Treat a flaky test as a defect: quarantine it visibly
with owner, reason, and fix-by date; count pass-after-retry as
flaky.
**Don't:** Retry until green, skip silently, or delete it and
forget the risk it covered.
**Why:** Silent retries hide real intermittent bugs — often the
race conditions users hit first.

**Do:** Report in plain words: tested, passed, failed (what a
user would see), not tested, remaining risk — with the actual
command output.
**Don't:** Report "142 tests pass, all good."
**Why:** The owner decides ship/no-ship from this report; a bare
count hides the gaps he is actually accepting.

## Bad vs Good

Bad — sleep, class selector, proves nothing:

```js
await page.waitForTimeout(2000);            // hope it loaded
await page.click('.btn-primary-v2');        // breaks on restyle
expect(true).toBe(true);                    // coverage theatre
```

Good — condition wait, user-facing selector, real assertion:

```js
await page.getByRole('button', { name: 'Pay 1,250' }).click();
await expect(page.getByText('Order confirmed')).toBeVisible();
await expect(page.getByText('Total charged: 1,250')).toBeVisible();
```

Bad — report:

```text
All tests pass. Done!
```

Good — plain-language report:

```text
Tested: checkout, login, refund. Passed: all three journeys.
Not tested: receipt email delivery.
Risk left: a broken receipt email would reach users unnoticed.
```

## Quick test

1. Break one critical rule on purpose (e.g. delivery fee): a
   named test goes red. Restore it: green again.
2. Run the suite twice back-to-back: identical results, no
   retry-to-green hiding in the log.
3. Search tests for sleeps/fixed delays: zero, or each explained.
4. Pick a skipped/quarantined test: it has an owner and a date.
5. Read the last report aloud: a non-coder can say what is proven
   and what risk remains.

## Calculation and reliability tests

**Do:** independently prepared expected values; reliability cases picked by risk.

**Don't:** assert the code's own output back at itself, or run the whole matrix as ceremony.

**Why:** totals/tax/rounding bugs pass self-referential tests and fail customers.

```text
Bad:  expect(total()).toBe(total())
Good: fixture cart + known tax/discount -> expected 1,240.00 prepared by hand
```

## Break the UI, persona matrix, browser evidence (starred-repo merges)

**Do:** abuse the UI on purpose — interrupt motion, resize mid-transition, oversized/empty input, double-submit — and assert layout shift and state stay sane. Explore each mobile persona cell once, compile it to an automated replay, run the matrix in CI. Attach trace/console/network evidence with tokens/PII redacted.

**Don't:** test only the happy path at desktop size, claim mobile coverage from one device, or share raw HAR/traces carrying credentials.

**Why:** real users interrupt, rotate, and paste chaos; unredacted evidence turns a bug report into a credential leak.

```text
Bad:  "Tested on my phone, works." + raw HAR with session cookie attached.
Good: "Persona matrix 12 cells replayed in CI (2 untested, named);
       interrupt/resize pass clean; trace attached, tokens redacted."
```

## DAMP, state, sizes (Addy Osmani audit, MIT)

**Do:** repeat small setup inline, assert end state, keep most tests
in-process, run the repo's own wrapper command.
**Don't:** hide setup in layered factories, assert mock call order,
or re-run unchanged green suites as proof.
**Why:** tests are documentation that executes; unreadable tests get
deleted under pressure, and interaction tests break on refactors that
changed nothing users see.

```text
Bad:  expect(service.save).toHaveBeenCalledTimes(1)  // internals
Good: expect(await repo.find(id)).toMatchObject({ status: 'paid' })
```
