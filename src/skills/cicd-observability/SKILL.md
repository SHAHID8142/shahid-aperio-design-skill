---
name: cicd-observability
description: CI/CD and observability for small products — gated PRs, rollback, logs, metrics, alerts. Use for delivery automation or debugging.
---

# CI/CD and observability

Tier 4 skill (Whole-Builds & Backend Systems). Delivery and observability are one system: CI/CD decides what reaches users, and observability decides how fast you know whether it should have. Reference: [references/do-and-dont.md](references/do-and-dont.md).

## When to use

**Use when:**

- Setting up or fixing CI: checks on pull requests, build,
  test, lint, type-check, dependency and secret scanning.
- Setting up CD: preview environments, staging, production
  deploys, migrations in the pipeline, rollback, feature flags.
- Adding observability: structured logs, error tracking,
  metrics, traces, uptime checks, dashboards, alerts, runbooks.
- A deploy broke production and nobody can say when, what
  changed, or which users were affected.

**Do NOT use when:** first launch readiness as a whole
(`ship-safely` owns domain, backups, payments-live, email);
closing a single build chunk (`verification-gates`); AI review
prompts on pull requests (`ai-code-review-pipeline` — it is one
stage inside this pipeline, not the pipeline); pre-launch
security audit (`app-security-hardening`); slow database
queries (`database-indexing-and-query-performance`).

## Rules

1. **Every change passes the same gate.** PR -> automated checks (lockfile install, lint, types, tests, build) -> review -> protected main. No direct main pushes or unreviewed laptop deploys.
2. **Build once, promote the same artifact.** Build one commit-tagged immutable artifact; staging and prod run that same artifact with env-specific config only.
3. **Configuration and secrets outside the artifact.** Inject env/secrets per environment, fail fast if missing; prefer short-lived OIDC over long-lived cloud keys `[Enhancement]`.
4. **Preview before production.** Rehearse PRs in seeded non-prod previews; staging mirrors prod without touching real users, cards, or prod DB.
5. **Migrations are pipeline steps.** Rehearse backward-compatible migrations (expand -> deploy -> contract) on staging; take a backup immediately before prod migrate; halt deploy on failure.
6. **Boring, small, reversible deploys.** Ship small changes frequently; keep a `<=3`-line rehearsed rollback, name non-reversible side effects (data/emails/charges), and gate risky features behind flags.
7. **Proportionate rollout `[Enhancement]`.** Small apps watch error rates/core journeys after deploy and halt/rollback on threshold breach; higher blast radius earns canary/blue-green.
8. **Quarantine flaky tests.** Assign owner + fix date or repair immediately; never re-run until green and ignore; watch CI runtime so long queues do not incentivize huge PRs.
9. **Supply-chain checks in CI.** Commit lockfiles, audit deps, pin CI actions/plugins (ideally digests), scan secrets every push, scope deploy tokens per environment, emit SBOM/provenance where cheap `[Enhancement]`.
10. **Structured searchable logs.** JSON with timestamp, level, service, env, release version, and cross-service correlation ID; zero secrets/tokens/raw PII.
11. **Grouped owned error tracking.** Front+back error tracking tagged with release version, source maps uploaded, new-vs-regressed split, every alertable issue owned.
12. **Metrics, per-endpoint SLO error budgets & burn-rate alerts (`#19` 12).** Track golden signals (latency, traffic, errors, saturation) + core journeys; set per-endpoint/journey SLO error budgets and fast/slow burn-rate alerts instead of relying only on global average uptime (skip SLO theatre on internal tools) `[Enhancement]`.
13. **Distributed tracing `[Enhancement]`.** Connect multi-service/DB/queue calls via OpenTelemetry (or equivalent) sharing log correlation IDs.
14. **Actionable alerts only.** Alert on user-facing symptoms (errors, checkouts, uptime, queue backlog, disk/cert expiry) linked to a runbook (meaning, checks, rollback, owner); test alerts deliberately.
15. **Deploy markers in telemetry.** Attach release version + deploy markers to dashboards and error graphs.
16. **Minimal honest dashboards.** One plain-language health board plus deep debug views (`honest-charts`); remove vanity green charts.
17. **Cost & retention observability.** Set alerts on CI minutes, log/metric ingestion, and hosting spend (`ship-safely`); tune retention intentionally.
18. **Blameless incident feedback loop.** Record timeline, root cause, and missing check/alert/runbook as an immediate CI/observability chunk.
19. **Outbox-first background jobs.** Move slow work (email/reports/webhooks) onto queues; commit state + job in one transaction (transactional outbox) + relay `[Enhancement]`. Workers stay idempotent on unique IDs, visibility timeout > worst-case duration, backoff retries, and poison messages route to an alerted replayable DLQ.
20. **Scalable trunk-based pipeline.** Keep small PRs, parallel cached CI, signed promoted artifacts `[Enhancement]`, staging integration checks, and canary halt thresholds predeclared when used (GitOps only on Kubernetes/multi-service stacks, rule 7).
- **Workflow trust boundary.** Fork PR/untrusted triggers never receive protected secrets/write tokens; quote workflow inputs safely; never mix trust caches; prevent private-package dependency confusion; pin build inputs; bind test/sign/publish to one immutable digest; verify lockfiles.
21. **Telemetry reconstruction & low-cardinality labels (Addy Osmani).** Attach boundary correlation IDs end-to-end; use fixed low-cardinality metric labels (route template, status class, provider — never user IDs/raw URLs/error strings); test telemetry end-to-end in staging.
22. **Queue vs event log by consumption shape.** Task queue (competing consumers, ack removes) = one job done once; event log (consumer-group offsets, retained replay) = one fact needed independently by multiple consumers. Keep per-key ordering, idempotent consumers, versioned schemas, lag alerts, and outbox-first on small apps `[Enhancement]`.
23. **Circuit breakers on unreliable dependencies (`#25` C7).** Wrap slow/flaky downstream dependencies in circuit breakers with fast fallbacks, timeout caps, and half-open recovery probes so one dependency never exhausts worker pools.

## Checklist

- [ ] Protected main; PR checks: lint, types, tests, build
- [ ] One immutable artifact promoted staging → production
- [ ] Secrets/config per environment, outside artifact, fail-fast
- [ ] Preview per PR; staging production-shaped, data-safe
- [ ] Migrations in pipeline, rehearsed, backward-compatible
- [ ] Small frequent deploys; rollback rehearsed, ≤3 steps
- [ ] Risky features behind flags; watched deploy window
- [ ] Flaky tests quarantined with owner; CI duration tracked
- [ ] Lockfile, dependency audit, pinned actions, secret scan
- [ ] Structured logs with correlation ID, no secrets/PII
- [ ] Error tracking front+back, release version, triaged
- [ ] Golden signals + per-endpoint SLO error budgets & burn-rate alerts configured
- [ ] Downstream dependencies wrapped in circuit breakers with fast fallbacks and half-open recovery probes
- [ ] Traces across services where more than one is involved
- [ ] Alerts actionable, runbook-linked, test-fired
- [ ] Deploy markers + release version on all telemetry
- [ ] One plain-words health dashboard; spend alerts set
- [ ] Incident → new check/alert/runbook, written postmortem
- [ ] Small frequent PRs; parallel cached CI; red check blocks
- [ ] Signed artifact verified; staged rollout thresholds predeclared
- [ ] Queue (one worker/job) vs log (independent groups/replay) chosen by shape


## Anti-patterns

- Deploying from a laptop; production code exists nowhere in
  version control, or differs from what staging ran.
- CI that is red so often the team merges anyway; flaky tests
  re-run until green.
- Long-lived cloud keys pasted into CI variables; pipeline
  token can delete production.
- Logs as unstructured text with passwords/tokens inside, no
  request ID, retention "forever" until the bill arrives.
- Monitoring dashboard nobody opens; alerts to a channel
  nobody reads; first alert is a customer complaint.
- Big-bang monthly release with an unrehearsed rollback and a
  destructive migration in the same deploy.
- Copying a big-company Kubernetes/GitOps/canary stack onto a
  small product; tool names treated as requirements.

## Verify

1. Gate test: PR with failing test + fake secret is blocked by both checks.
2. Artifact test: prod runs the exact commit-tagged artifact tested in staging (config differs, code does not).
3. Rollback & trace test: redeploy prior artifact in `<=3` written steps (timed); trace one action correlation ID across logs, metrics, and error tracker.
4. Alert & pipeline test: simulated error breach fires runbook-linked alert with deploy marker; red check blocks merge; signed artifact verified.
5. Job & shape test: mid-job crash runs once in effect and poison jobs alert in DLQ; task queue hits one worker while log replays independently for new groups.
6. SLO & breaker check: fast error-budget burn alerts per endpoint; forced downstream stall trips breaker to fallback and recovers via half-open probe.

## Source

Owner request (Shahidul, 2026-12-25): new skill in the
owner-requested gap set, Tier 4 Whole-Builds & Backend Systems.
Rules grounded in standard delivery/observability practice
(build-once-promote, golden signals, actionable alerts,
backward-compatible migrations) and marked [Enhancement] where
mechanisms or thresholds are judgement calls. Provider limits
and prices must be re-checked live per `verification-gates`.
No source creator is quoted or paraphrased.

Merge 2026-12-25: KodeKloud background jobs reel (caption + media summary, no transcript) — outbox, visibility timeout, at-least-once idempotent workers, DLQ; relay/lease [Enhancement]. Deploy Skool CI/CD reel (caption+transcript) — rule 20; 20-minute/millions framing flagged marketing, tool names examples not mandates, CrowdStrike line oversimplified, not copied. Addy Osmani re-audit 2026-12-25 @702dac3 (MIT, own words): rule 21.


Merge 2026-12-26: Cookthecode Kafka vs RabbitMQ reel (caption+full transcript; on-screen text not separately read) — rule 22. Flagged simplification (fan-out queues, partition-split groups); semantics-not-brand, ordering/retention/schema/lag [Enhancement].
Batch 2 merges (2026-12-30): `#19` item 12 (per-endpoint SLO error budgets + burn-rate alerts) and `#25` C7 (circuit breakers + half-open recovery probes).
