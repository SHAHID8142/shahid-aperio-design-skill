---
name: security-audit-workflow
description: Run a repeatable security audit — baseline and diff, independent disproof of findings, disposable read-only scope, stable IDs.
---

# Security audit workflow

Tier 0 process skill. Necessity Test: `red-team` attacks a plan,
`app-security-hardening` builds controls, `verification-gates`
closes chunks — none owns the repeatable audit itself. The failure
this prevents: the one-off "security review" that produces an
unverifiable list, half false positives, no baseline to compare
against next time, run with production credentials against live
data, and quietly forgotten once the report is delivered.

For the explained do / don't version, read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- Auditing a codebase/app for security before launch, after a
  major feature, or on a recurring schedule.
- Re-auditing after fixes, or comparing posture between releases.
- Triaging a pile of scanner/AI findings into proven vs noise.

**Do NOT use when:** adversarial attack planning (use `red-team`);
building the controls themselves (use `app-security-hardening`,
`backend-auth-rbac`); chunk-close evidence (use
`verification-gates`); legal/compliance certification (not a
lawyer/auditor — say so).

## Rules

1. **Scope and baseline before findings.** Record scope (repos,
   surfaces, commit SHA, dependency lockfile, config), exclusions,
   and threat assumptions first. The first audit establishes the
   baseline; every later audit is a diff against it — new,
   fixed, regressed, unchanged — never a fresh pile of prose.
2. **Disposable, read-only environment.** Audit in a throwaway
   copy/sandbox with read-only access, synthetic data, and no
   production credentials. Auditors (human or agent) never get
   write access to production to "check" something; proof-of-
   concept runs against the disposable copy only.
3. **Stable finding IDs.** Every finding gets a permanent ID
   (e.g. `SEC-2026-001`) that survives re-audits, status changes,
   and report rewrites. Status lifecycle is explicit: open →
   confirmed → fixed → retest-passed, or rejected with reason.
   Renumbering findings between reports is banned — it destroys
   the diff.
4. **Independent verifier tries to disprove.** The agent/person
   who found an issue does not confirm it. A separate verifier
   attempts to refute each finding (reproduce in the sandbox, or
   show the control that blocks it) before it is reported as
   confirmed. Unreproduced findings are labelled unconfirmed,
   never padded into the headline count.
5. **Evidence, severity, owner per finding.** Each confirmed
   finding carries: location, reproduction steps in the sandbox,
   impact in plain words, severity with reasoning, the owning
   fix skill/area, and a retest step. No secret values in the
   report — locations and shapes only.
6. **Scanner output is leads, not findings.** Automated/AI scan
   results enter as candidates; each is confirmed, rejected as
   false positive (reason recorded so it is not re-litigated next
   audit), or marked unconfirmed. Accepted risks are owner-signed
   with expiry, not silently dropped.
7. **Fix, retest, regress-check.** Fixes land through the owning
   skills, then the verifier retests the exact reproduction and
   the baseline diff is updated. A fixed finding that reappears
   is a regression with its original ID, escalated — not a new
   finding.
8. **Report the diff, plainly.** Owner report opens with what
   changed since baseline (new/fixed/regressed/open by severity),
   what was out of scope, and what remains unproven. A clean
   report states its scope limits; "secure" without scope is a
   banned claim.
9. **Threat-model file before hunting.** Keep an owner-approved
   `THREAT-MODEL.md` (<=250 lines): principals least-to-most trusted
   and what each controls, assets, Wanted / Not wanted with reason,
   validation proof required, surfaces with path globs and testable
   invariants naming the enforcing file/symbol, stable IDs retired
   never renumbered. No secrets or open defects in it. Two
   exceptions only: code contradicts it (believe code, report the
   correction) and a critical defect (report it, name the entry).
   Agent drafts are marked `(assumed)` and are not owner guidance
   until corrected. Diff review reads it from the base commit so a
   change cannot switch off its own review.
10. **Candidate gate and verdicts.** A candidate must name the
    lower-trust principal, controlled input, missing/wrong control,
    crossed boundary, affected resource, and concrete result.
    Verdicts: `confirmed`; `needs_validation` (exact blocker plus
    owner-observed check, no severity); `rejected` (reason kept);
    `primitive` (real weakness needing another defect, state
    would-need/would-give); `conditional` (outside fact it holds
    on). A TODO or "accepted" comment never drops a candidate.
    Severity = gain beyond current access x blast radius x
    preconditions; confidence high means every step was read.
11. **Coverage ledger, critic, two terminal states.** Units are
    surface x boundary x subsystem x attack class, each planned /
    covered / candidate / blocked / deferred / out-of-scope with
    reason; covered needs reviewed paths and checks, not "auth
    reviewed". Reserve budget for a coverage critic (unmapped entry
    points, parallel paths, unjustified exclusions) and validation
    before hunting. An audit ends only as complete with artifacts,
    or `incomplete` with the exact reason — never implied coverage.
12. **Two-pass hunting: present, then absent.** Pass 1 traces
    input to sink in present code. Pass 2 lists controls that must
    exist before reading implementation, compares siblings, checks
    every transport/retry/fallback path to the same effect, state
    outliving the request, limits before auth, check-form vs
    use-form disagreement, and whether failure paths fail closed.
    Add lifecycle pass (one stored-state family: sessions, tokens,
    grants, codes — every create/use/end/copy flow), entry-point
    peer-outlier pass (control most peers have, one lacks), variant
    search for the same root cause, and chain step for primitives.
13. **Diff gate fails closed.** Gate on severity + confidence +
    scope; partial coverage is incomplete, malformed reviewer
    output is "did not run", never "no findings". Baseline
    findings do not re-block unless the change worsens them.
    Pipeline: pinned reviewer copy from target branch, model
    credential only in the reviewer job, comments from a separate
    job, fork PRs get no secrets; start report-only, then tighten.
14. **Framework defaults and dependency reachability.** When
    config exists, check defaults it does not override (CSRF
    exemptions, debug, cookie flags, CORS, admin, host check) and
    trace what sets each mode flag and its unset value. An advisory
    is not a finding without locked version plus a path from
    lower-trust input to affected code. Sending package names to
    an advisory service needs owner approval; never send private
    registry packages.
15. **Ban safeguard-stripped models (`#12` item 22).** Ban
    abliterated or safeguard-stripped LLM weights in production and
    agent toolchains.
16. **Untrusted repo opening = arbitrary code execution (`#13` item 2).**
    Treat opening/running untrusted repositories (`.vscode/tasks.json`,
    workspace trust, package lifecycle scripts, devcontainers) as
    arbitrary code execution; inspect in a disposable sandbox before
    trusting.
17. **Audit instruction files & persistent tool grants (`#13` items 9–10).**
    Audit repo instruction files (`AGENTS.md`, `CLAUDE.md`,
    `.cursor/rules`) and persistent `"always-allow"` tool permission
    grants for hidden exfiltration or privilege escalation.
18. **Containment-first incident response (`#26` C1).** During an
    active incident, contain first (isolate and revoke compromised
    tokens, endpoints, or blast radius), preserve forensic logs, and
    only then root-cause and remediate.

## Checklist

- [ ] Scope, exclusions, commit/lockfile baseline recorded before findings
- [ ] Disposable read-only sandbox; no production credentials or real data
- [ ] Stable IDs on every finding; lifecycle status explicit
- [ ] Independent verifier attempted disproof; unconfirmed labelled as such
- [ ] Confirmed findings carry repro, impact, severity reasoning, owner, retest
- [ ] Scanner leads triaged; false positives reasoned; accepted risks owner-signed with expiry
- [ ] Fixes retested by verifier; regressions keep original ID
- [ ] Report leads with baseline diff and scope limits; no secret values
- [ ] Safeguard-stripped models banned; untrusted repos sandboxed; instruction files/`always-allow` grants audited; containment-first IR enforced

## Anti-patterns

- Auditing production with live credentials and real customer data.
- A findings list with no baseline, so next audit cannot say what
  improved or regressed.
- Finder confirms own findings; scanner count reported as
  vulnerability count.
- Findings renumbered/reworded each report until history is
  untraceable; fixed items quietly vanishing without retest.
- "Fully secure" claims from a scoped, partial audit.

## Verify

1. Baseline test: scope + commit + lockfile recorded; this report
   diffs against the previous baseline or declares itself the
   first.
2. ID test: pick three findings from the last report; same IDs,
   current statuses, no renumbering.
3. Disproof test: every confirmed finding shows a verifier
   reproduction in the sandbox distinct from the finder.
4. Access test: audit environment credentials are read-only and
   disposable; no production secret appears in the report
   (grep secret shapes = 0 values).
5. Regression test: one previously fixed finding retested this
   run, result recorded under its original ID.
6. Toolchain & IR test: confirm no safeguard-stripped models, no untrusted workspace tasks auto-executed, instruction/permission grants audited, and IR playbook leads with containment + forensic preservation.

## Source

Starred-repo audit, 2026-12-25: Cloudflare's security-audit skill
(MIT — credited here, rules rewritten in SADS's own words, nothing
copied). Baseline/diff audits, independent disproof, disposable
read-only scope, and stable IDs distilled from that audit; ID
format and lifecycle wording are [Enhancement] SADS conventions.
Necessity Test: distinct trigger (repeatable audit), distinct
verification (baseline diff + disproof + ID stability), distinct
domain (audit process) — attack and control-building skills do
not cover it.
Batch 2 additions (2026-12-30): The Faction Group LLC `#12` item 22 (ban abliterated models), `#13` items 2 & 9-10 (untrusted repo exec risk, instruction/`always-allow` audits); Harun R. Rayhan `#26` C1 (containment-first incident response).
