# Reference: Web performance budget — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`.
Adopted 2026-12-20 from the external-skills gap audit; inspiration
credited in `../SKILL.md` Source and `SOURCES.md`, rewritten, not copied.

## 1. Split by route.

**Do:** Initial JavaScript covers the first screen only; other routes load on demand.

**Don't:** Admin-only code shipped to marketing visitors.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 2. Drop unused dependencies.

**Do:** Every shipped dependency is imported by shipped code; audit on a schedule.

**Don't:** Budget claimed with no measured number.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 3. Lazy below the fold.

**Do:** Non-critical widgets, charts, and embeds load after first paint or on approach.

**Don't:** Admin-only code shipped to marketing visitors.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 4. Budget with a number.

**Do:** State an initial-JS ceiling and fail review when a change crosses it without justification.

**Don't:** Budget claimed with no measured number.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 5. Measure on throttled profiles.

**Do:** Budget checks run on mid-tier mobile CPU/network, not the developer machine.

**Don't:** Admin-only code shipped to marketing visitors.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## Bad vs Good

**Bad:** Shipping the anti-pattern above and calling it done.

**Good:** Applying rule 1, then proving it with the first Verify step
in `../SKILL.md` before handoff.

```text
check: rule 1 measured -> pass/fail with value
```

## Quick test

Bundle analyser shows initial JS equals first-screen code. If that cannot be shown, the rule is not applied yet.


## Merged: dependency audit cadence (The Faction Group LLC, 2026-05-12)

**Do:** Monthly audit, committed lockfile, triage by severity/reachability, fixes verified by tests.

**Don't:** Count only direct dependencies; blind auto-fix on a release branch; floating versions with no lockfile.

**Why:** Transitive dependencies are shipped code you did not choose; unreviewed, they carry both weight and vulnerabilities.

## Asset deletion safety

**Do:** inventory first, search every reference kind, keep-and-flag when uncertain.

**Don't:** delete by filename search alone or blind-convert formats for a lab score.

**Why:** CMS/runtime references are invisible to import search; a deleted live asset is a production break.

```text
Bad:  rm hero-old.png  (no import found)
Good: referenced-by: CMS field + OG template -> keep, flag for owner
```

## Ordered speed audit

**Do:** time first on a fixed profile, fix in stack order
(images → delivery/cache → code/fonts/widgets → database →
search/skeleton) only where measured cost exists, re-time
the same way, show both numbers.

**Don't:** paste a generic fix prompt and declare victory,
compare timings across different connections, or cache
private/stale pages for speed.

**Why:** unmeasured optimisation moves cost around; the
before/after pair on identical conditions is the proof.

```text
Bad:  applied 19 fixes -> feels faster
Good: 8.4s -> 2.1s, same throttled profile, fixes listed by cost removed
```

## Keep or revert (Addy Osmani audit, MIT)

**Do:** same-condition re-measure, repeat past variance, revert
neutral changes, log dead ends.
**Don't:** compare cold baseline to warm result, bundle three
optimisations into one number, or keep unmeasured complexity.
**Why:** performance work without attribution accretes code that
never bought speed.

```text
Bad:  "feels faster" after caching + splitting + memoising together
Good: baseline 2.40s±0.10 → 2.05s±0.08 same profile; kept, logged
```
