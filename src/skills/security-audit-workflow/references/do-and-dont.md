# Security audit workflow — do and don't

An audit is a measurement instrument: same scope, same IDs, diff
against baseline — or it is an opinion with a scary title.

## Baseline and diff

**Do:** record scope, commit, lockfile, and exclusions first;
report every later audit as new / fixed / regressed / unchanged
against that baseline.

**Don't:** produce a fresh prose list each time with no memory of
the last one.

**Why:** without a baseline nobody can tell whether posture
improved, and fixed findings silently regress.

## Disposable and read-only

**Do:** audit a throwaway copy with synthetic data and read-only
access; reproduce proofs there.

**Don't:** audit production with live credentials "just to check".

**Why:** the audit itself must never become the incident, and
read-only scope keeps findings honest about what was proven.

## Disproof and stable IDs

**Do:** a verifier who did not find the issue tries to refute it
before it counts as confirmed; IDs (e.g. `SEC-2026-001`) persist
across reports with an explicit lifecycle.

**Don't:** let the finder confirm their own list, report scanner
counts as vulnerabilities, or renumber findings between reports.

**Why:** false positives burn fix time and trust; renumbering
destroys the diff that makes re-audits cheap.

## Bad vs Good

```text
Bad:  "Security review done. 47 vulnerabilities found and fixed.
       The app is now secure." (no scope, no IDs, prod creds used)

Good: "Baseline 2026-12-25 @ <sha>, scope: web app + API, excl.
       payments provider. Diff: 2 new (SEC-2026-014/015, medium,
       verifier-reproduced in sandbox), 5 fixed+retested,
       1 regressed (SEC-2026-003, reopened), 3 scanner leads
       rejected as false positives with reasons. Unproven:
       mobile client (out of scope)."
```

## Quick test

Open the last two reports. Pass = same finding IDs traceable
across both, a baseline diff up front, verifier reproductions for
confirmed items, and zero production secrets or credentials used.

## Re-audit additions (Cloudflare security-audit-skill, MIT, 2026-12-25)

**Do:** write the threat model, gate candidates, ledger coverage,
hunt absent controls, fail the diff gate closed.
**Don't:** present scanner output, partial coverage, or a clean
scan of unstated scope as "secure".
**Why:** most missed findings are missing controls on parallel
paths, not wrong lines in reviewed code.

```text
candidate: principal -> input -> missing control -> boundary -> result
verdict: confirmed | needs_validation | rejected | primitive | conditional
coverage: unit -> covered(paths,checks) | deferred(reason) | incomplete
```
