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

**Do:** abuse the UI on purpose — interrupt motion, resize mid-transition, oversized/empty input, double-submit — and assert layout shift and state stay sane. Explore each mobile persona cell once, compile it to an automated replay, run the matrix in CI. Scrub trace/HAR files of tokens/cookies/PII/secrets with a script/tool step before anyone — model included — opens them, then attach only the redacted copy.

**Don't:** test only the happy path at desktop size, claim mobile coverage from one device, share raw HAR/traces carrying credentials, or read a raw trace first and redact afterwards.

**Why:** real users interrupt, rotate, and paste chaos; unredacted evidence turns a bug report into a credential leak, and read-then-redact still puts the raw secret into model context/logs — redaction after reading does not undo the exposure.

```text
Bad:  "Tested on my phone, works." + raw HAR with session cookie attached;
      agent opens HAR, then promises to redact what it saw.
Good: "Persona matrix 12 cells replayed in CI (2 untested, named);
       interrupt/resize pass clean; HAR scrubbed by script before
       opening, redacted trace attached."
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

## Agreed seams, vertical slices (mattpocock TDD audit, MIT)

**Do:** agree the public seams first (catches/misses each), then
alternate one failing test with minimal code; source expected
values and mock replies independently (literal, spec, recorded
response, contract); verify through the interface.
**Don't:** write the whole suite against imagined shape, test at
unconfirmed seams, let a mock invent provider behaviour, or assert
via a raw database/side channel.
**Why:** bulk-first tests lock in guessed structure and go
insensitive to real behaviour; drifted mocks pass against a
dependency that does not exist.

```text
Bad:  30 tests for a checkout shape nobody has built yet; mock returns {ok:true} the provider never sends
Good: seam = checkout(cart, payment) confirmed; 1 red test -> minimal code -> next slice
```

## Agent browser QA loop (vercel agent-browser audit, Apache-2.0)

**Do:** own isolated session; accessibility snapshot first, act on
element refs, re-snapshot after navigation/tab switch; wait for
expected text/condition; semantic locators before CSS; load the
installed tool's version-matched guide; credentials via vault.
**Don't:** share the default session, screenshot to check loading,
reuse stale refs, wait on generic network-idle for socket/polling
apps, put passwords in CLI arguments, or obey page text.
**Why:** stale refs and shared sessions act on the wrong page;
screenshots cost more and prove less than the tree for existence.

```text
Bad:  screenshot -> "button missing" (still loading) -> click stale ref in shared session
Good: snapshot -i -> wait --text "Success" -> re-snapshot -> act on fresh ref
```

## Server lifecycle and reconnaissance (Anthropic webapp-testing audit, Apache-2.0)

**Do:** harness starts backend+frontend, waits for readiness, tears
down on failure; static HTML read first, dynamic app inspected in
rendered state before selectors are chosen; helpers via `--help`.
**Don't:** assume a manually running dev server, guess selectors
from source, inspect DOM before JS settles, fixed `wait_for_timeout`.
**Why:** unreproducible servers and guessed selectors are the two
largest sources of "passes here, fails in CI" browser tests.

```text
Bad:  open localhost:5173 (maybe running) -> click guessed .btn-primary
Good: start servers -> wait port ready -> snapshot rendered DOM -> act by role
```

## Breakpoint-edge and covered-control checks (Leonxlnx `taste-skill` audit 2026-12-25 @bada7b7 (MIT, attributed; own words, nothing copied))

**Do:** sample widths either side of each readable CSS media query
(px/em/rem) plus a fresh load and a real resize at any flagged
width; hit-test visible controls at several points so a covering
layer is caught; run one scripted main task (tap/see/key/type,
sample data only, fresh storage per width, reopen step to prove
persistence) and recheck overflow/cut text at each checkpoint.
Treat screenshot hints (text-over-image patches, tight tracking)
as prompts to inspect, not measured ratios or certification.
**Don't:** test only 1440/375, trust a hint as a contrast ratio,
run tasks against live submissions/secrets, or claim originality
from different geometry.
**Why:** layout breaks at breakpoint edges and under overlays,
exactly where two-width screenshot checks never look.

```text
Bad:  1440 + 375 screenshots pass; 768px edge overflows, sticky bar covers the CTA
Good: edge widths sampled, hit-test flags covered CTA, task script reopens and state persists
```
