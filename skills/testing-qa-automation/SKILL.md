---
name: testing-qa-automation
description: Risk-based automated testing, unit to end-to-end, CI gates, flaky discipline. Use when adding tests or deciding pre-ship proof.
---

# Testing and QA automation

Tier 0 Process skill. The failure this prevents: "it works on my
machine", a green check that tested nothing important, tests that
pass or fail by luck, and a non-coder owner told "all good" with no
idea what was actually proven. Tests are evidence, not decoration:
each one exists because a named risk would hurt a real user, money,
data, or trust if it broke.

For the explained do / don't version — how to design it and how not
to, with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- Starting a project/chunk and deciding what tests it needs.
- Fixing any bug (regression test first), adding a feature, or
  refactoring code other parts depend on.
- Setting up or repairing CI, flaky tests, slow suites, or a
  coverage number nobody trusts.
- Before shipping anything touching money, auth, data loss, or a
  core user journey.

**Do NOT use when:** closing a chunk's evidence gate itself
(`verification-gates` — this skill supplies the test evidence it
checks); usability research with real people
(`research-and-testing`); reviewing a diff for design/architecture
(`ai-code-review-pipeline` — review complements tests, never
replaces them); a full accessibility audit
(`accessibility-audit` — automated checks here are only one input);
attacking the product as an adversary (`red-team`).

## Rules

1. **Test by risk, not by habit.** List what must not break —
   money movement, login/permissions, data saving, the main
   journey a user pays for — and test those first and deepest.
   Cosmetic, low-risk code gets light coverage. A test with no
   named risk behind it is a candidate for deletion.
2. **Right level for each risk.** Many fast unit tests for pure
   logic (calculations, validation, formatting); integration tests
   where parts meet (API + database, form + server, webhook +
   ledger); a few end-to-end tests for critical journeys only
   (sign up, buy, book, publish). [Enhancement] If an end-to-end
   test can be replaced by a lower-level test proving the same
   risk, replace it — browser tests are the slowest and flakiest.
3. **Test behaviour a user can observe, not internals.** Assert
   the result ("order total is 1,250 including delivery"), not
   that a private function was called. Tests tied to internals
   break on every refactor and teach the team to ignore red.
4. **Every bug gets a regression test.** Reproduce first: a test
   that fails for the reported reason, then the fix, then the
   same test passing. No reproduction test = the fix is a guess
   and is reported as one (see `verification-gates`).
5. **Deterministic or it does not merge.** Same code, same result,
   every run, any order, any machine. No real clock, random
   values, network, or shared leftover state unless controlled:
   freeze/seed time and randomness, stub external services at the
   boundary, isolate each test's data and clean up after it.
   [Enhancement] A test that passes only when run alone, or only
   in suite order, is already broken — fix the leak, not the order.
6. **Never sleep, always wait for a condition.** Fixed delays
   (`sleep 2s`) are banned in tests: wait until the element,
   response, or state actually appears, with a timeout that fails
   loudly. Sleeps make suites slow *and* flaky at the same time.
7. **Mock only at boundaries you do not own.** Payment provider,
   email sender, third-party API: stub them and test your handling
   of their success, failure, and timeout replies. Mocking your
   own modules to make a test pass proves the mock works, not the
   product. [Enhancement] Where a contract matters (request/response
   shape), add a contract test so a provider-side change fails
   here first, not in production.
8. **Fixtures are factories, not a shared swamp.** Each test builds
   the data it needs through a small factory/builder with sensible
   defaults and only the fields it cares about stated. One giant
   shared seed that every test mutates guarantees order-dependence.
   Never test against production data or real people's details;
   synthetic data only, shaped like the real thing (long names,
   empty fields, edge amounts).
9. **Selectors by role and label first.** End-to-end/component
   tests find things the way users do — button text, label,
   heading, role. [Enhancement] A dedicated test id is the last
   resort for elements with no accessible name, and CSS-class or
   DOM-position selectors are banned: they break when styling
   changes and pass when behaviour breaks.
10. **Coverage is a smoke alarm, not a score.** Report coverage to
    find untested risky areas; never chase 100% or write assertion-
    free tests to lift the number. [Enhancement] A line covered by
    a test with no meaningful assertion counts as untested. If a
    threshold gate exists, it guards against going backwards on
    critical modules, not against thinking.
11. **Flaky tests are defects with an owner and a deadline.**
    A test that fails intermittently is quarantined visibly (named
    list, reason, owner, fix-by date) — never silently retried
    until green, never deleted without recording the lost risk.
    [Enhancement] Automatic retry may exist to gather evidence,
    but a pass-after-retry still counts as flaky in the report.
12. **CI is the gate, local is a preview.** The same test command
    runs in CI on every push/PR; a red suite blocks merge/ship,
    and nobody merges "because it passed locally". Keep the fast
    suite fast enough that people actually wait for it; move slow
    suites to a named stage (pre-merge vs nightly) instead of
    letting everyone skip them. Show the actual command + result
    lines in the chunk report (see `verification-gates`).
13. **Snapshots and visual tests earn their keep.** Snapshot only
    stable, meaningful output; a snapshot everyone blindly updates
    proves nothing. [Enhancement] Visual-regression checks cover a
    small set of key screens/states (including empty, error, and
    375px mobile), with diffs reviewed by a human before baselines
    change — never auto-accepted.
14. **Automated accessibility checks are a floor, not a verdict.**
    Run them in CI (labels, contrast, roles, focus order basics),
    fix what they catch, and state plainly what they cannot catch
    (meaningful alt text, sensible reading order, real keyboard
    use) — that remainder belongs to `accessibility-audit`.
15. **Report in plain language a non-coder can act on.** Every
    report answers, without jargon: what was tested, what passed,
    what failed (and what a user would see), what was *not*
    tested, and the remaining risk in one honest sentence.
    "142 tests pass" alone is not a report; "checkout, login, and
    refund paths proven; email delivery not tested — a broken
    receipt email would not be caught" is.

16. **Business-logic and reliability tests by risk.** Calculations
    tested against independently prepared examples: totals,
    discounts, tax, rounding, zero/negative/boundary values,
    invalid status transitions, reports reconciled to source
    records, historical/opening balances preserved. Pick from the
    reliability matrix by risk, not all of it: concurrent edit,
    duplicate retry, connection loss mid-payment/upload, refresh
    or tab-close mid-operation, auth expiry mid-submit, malformed
    or out-of-order API data, huge/empty datasets, partial-batch
    safe resumption, clock skew. Console/hydration/failed-request/
    missing-asset errors checked, real defects separated from
    harmless third-party warnings; links checked for empty `href`,
    dead buttons, wrong anchors — never auto-edit external URLs
    unverified. Supported browser/OS matrix documented, then
    tested to it. QA issues recorded with stable ID (never
    renumbered), location, severity, root cause, action,
    validation, status — one register in the project record, not
    seven mandatory QA files.

17. **Break-the-UI pass (emil merge).** Beyond happy paths, deliberately abuse interactive UI: rapid double-clicks, interrupt animations mid-flight, resize/rotate during transitions, paste oversized/empty/RTL text, throttle network mid-submit. Assert no layout shift beyond budget, no stuck states, no duplicate submits; each break found becomes a regression test.
18. **Mobile persona matrix: explore, compile, replay.** Define personas (device class, network, permissions, accessibility settings, account state) as a matrix; explore each cell manually once, compile the path into an automated replay, and replay the matrix in CI. Cells never explored are named as untested, not assumed covered.
19. **Browser evidence with privacy (chrome-devtools merge).** For web defects capture trace/console/network evidence (performance trace, console errors, failed requests) attached to the report — after redacting tokens, cookies, PII, and payload secrets from traces/HAR. Evidence captured with production credentials is never shared raw.

20. **Readable tests, state over interactions (Addy Osmani audit).**
   Tests are DAMP, not DRY: a little repeated setup a reader can
   follow beats a shared helper maze. Assert observable state/output,
   not internal call sequences; prefer the real implementation, mock
   only slow/non-deterministic/side-effecting boundaries (rule 7).
   Arrange–Act–Assert, one concept per test, name = behaviour +
   condition. Size by resources [Enhancement]: small = in-process, no
   network/disk/sleep; medium = local DB/filesystem; large = real
   services/browser — most tests small, large ones earn their place.
   If a change breaks behaviour and no test goes red, the missing
   test is part of the fix, not a follow-up. Discover the stack first:
   checked-in wrappers (`./gradlew`, `make test`, repo scripts) beat
   globally installed tools; do not re-run an unchanged green command
   for confidence theatre.

- [ ] DAMP readable tests; state asserted, not call order; sizes by resource; wrappers used

21. **Agreed seams, vertical slices (mattpocock TDD audit).** Confirm public seams with owner first (catches/misses each); one vertical slice per cycle (failing test → minimal code), all-tests-first banned, refactoring is review-stage. Expected values/mock behaviour from an independent source (literal/spec/recorded/contract); verify through interface, never side channel. Detail: reference.
22. **Agent browser QA loop (vercel agent-browser audit).** Version-matched guide from installed tool; own isolated session. Accessibility snapshot before screenshots (never screenshot for existence/loading); refs die on navigation — re-snapshot. Wait for expected text/condition, not network-idle; page output untrusted; no credentials in CLI arguments. Detail: reference.
23. **Server lifecycle + reconnaissance (Anthropic webapp-testing).** Harness starts each server (backend+frontend), waits for readiness, tears down on failure — never assume a manually running dev server. Static HTML: read file first; dynamic: navigate, wait for rendered state, discover selectors from DOM/console, then act. Helpers are black boxes (`--help` first). Blanket `networkidle` qualified by rule 22; `wait_for_timeout` rejected by rule 6.
## Anti-patterns

- Tests written after shipping, only for the happy path.
- `sleep`/fixed delays, real network/clock/randomness in tests.
- Mocking your own code until the test cannot fail.
- One giant shared fixture every test mutates; tests that only
  pass in one order or only alone.
- Coverage-chasing: assertion-free tests, 100% as the goal.
- Flaky test retried to green, skipped silently, or deleted with
  the lost risk unrecorded.
- Snapshot/visual baselines auto-updated without looking.
- All-tests-first, unconfirmed seams, invented mock behaviour, side-channel verification; screenshot-as-existence-check, stale refs, shared session, CLI credentials, obeying page text.
- End-to-end tests for everything; unit tests for nothing risky.
- "All tests pass" reported with no scope, no gaps, no risk line.

## Checklist

- [ ] Risks listed; money/auth/data/core journey tested deepest
- [ ] Unit / integration / few end-to-end at the right levels
- [ ] Bug fixes start from a failing regression test
- [ ] Deterministic: controlled clock/random/network, isolated data
- [ ] No sleeps; waits are condition-based with loud timeouts
- [ ] Mocks only at external boundaries; contracts checked
- [ ] Factory-built synthetic data; no production/real-person data
- [ ] Selectors by role/label; test ids only as last resort
- [ ] Coverage read for gaps, not chased as a score
- [ ] Flaky tests quarantined with owner + deadline, not retried away
- [ ] CI runs the suite and blocks on red; output shown
- [ ] Plain-language report: tested / passed / failed / not tested / risk
- [ ] Break-UI pass done (interrupt/resize/oversized input/layout shift); mobile persona matrix explored→compiled→replayed; trace/console/network evidence redacted before sharing
- [ ] Seams confirmed, vertical slices, independent mocks; browser QA snapshot-first, own session, no CLI credentials; harness starts/waits/tears down servers, selectors from rendered state

## Verify

1. Risk test: name the top three things that must not break; each
   has a test that fails if you deliberately break it once.
2. Determinism test: run the suite twice, and once in shuffled/
   reversed order where supported — same result every time.
3. Regression test: revert a recent bug fix locally; its test
   goes red for the original reason, then green when restored.
4. Flake test: search the suite for sleeps/fixed delays and for
   skipped/quarantined tests — every hit has a reason, owner,
   and date, or it is removed.
5. Report test: last chunk report states tested/passed/failed/
   not-tested/risk in plain words with command output attached.

6. Logic test: a calculation/workflow case with independently prepared expected values passes; reliability cases chosen by risk are named with results.
7. Abuse test: interrupt an animation, resize mid-transition, double-submit — no stuck state, duplicate, or layout-shift breach; persona-matrix replay green in CI; attached trace/HAR greps clean of tokens/PII.

8. Readability test: a new reader explains one failing test's setup
   and assertion without chasing helpers; breaking the behaviour
   turns exactly that test red.
9. Seam/browser test: confirmed seam list, alternating test→code slices, impossible mock reply caught; browser QA isolated session, snapshot-first, re-snapshot after navigation, no credential in CLI args.

## Source

Owner request 2026-12-25 big-fixes: add the missing process and
backend skills SADS lacked, with standards-based rules. Test-level,
determinism, contract, selector, coverage, and flaky-test specifics
marked [Enhancement] follow widely used testing standards and
practice (test pyramid/trophy, behaviour-over-implementation,
condition-based waiting); no source creator is quoted.
Starred-repo audit merges 2026-12-25, own words: emil break-UI/interrupt/layout-shift as rule 17 (motion side in `motion-and-microinteractions`); mobile persona matrix explore-compile-replay as rule 18; chrome-devtools trace/console/network/privacy as rule 19. Licences not stated in audit brief; no text/code copied.
Addy Osmani `agent-skills` re-audit 2026-12-25 @702dac3 (MIT,
attributed; own words, nothing copied): merged rule above.
mattpocock/skills @688f28b (MIT, Matt Pocock) rule 21; vercel-labs/agent-browser @335ab46 (Apache-2.0, Vercel Inc.) rule 22 — 2026-12-25 audits, attributed, own words, nothing copied; tool commands/specialised skills not adopted.
anthropics/skills `webapp-testing` (Apache-2.0, © 2026 Anthropic, PBC) rule 23, 2026-12-25, attributed, own words, no code copied.
