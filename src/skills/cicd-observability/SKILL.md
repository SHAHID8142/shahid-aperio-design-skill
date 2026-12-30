---
name: cicd-observability
description: CI/CD and observability for small products — gated PRs, rollback, logs, metrics, alerts. Use for delivery automation or debugging.
---

# CI/CD and observability

Tier 4 skill (Whole-Builds & Backend Systems). The failure this
prevents: deploys done by hand from one laptop, tests that run
"sometimes", a production error nobody sees until a customer
complains, and logs that cannot answer "what happened to this
user at 14:03?" Delivery and observability are one system: the
pipeline decides what reaches users, observability decides how
fast you know whether it should have.

For the explained do / don't version — how to design it and how
not to, with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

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

1. **Every change passes the same gate.** Pull request →
   automated checks (install from lockfile, lint, type-check,
   unit/integration tests, build) → review → merge to a
   protected main branch. No direct pushes to main, no
   "quick fix" deploys from a laptop. If a check can be
   skipped by forgetting, it will be.
2. **Build once, promote the same artifact.** CI builds one
   immutable artifact (image/bundle) tagged with the commit;
   staging and production run that exact artifact with
   different configuration. Rebuilding per environment means
   production runs code that was never tested.
3. **Configuration and secrets stay out of the artifact.**
   Environment variables and secret-store values per
   environment; the pipeline fails fast when a required value
   is missing. [Enhancement] Prefer short-lived OIDC
   credentials over long-lived cloud keys stored in CI.
4. **Preview before production.** Each pull request gets a
   preview environment or equivalent rehearsal with seeded,
   non-production data. Staging mirrors production shape
   (same services, smaller size) and never emails real users,
   charges real cards, or writes to the production database.
5. **Migrations are pipeline steps, not surprises.** Schema
   changes ship as migration files, rehearsed on staging,
   backward-compatible with the running version (expand →
   deploy → contract), with a backup immediately before
   production migration. A failed migration stops the deploy;
   it never half-applies and continues.
6. **Deploys are boring, small, and reversible.** Frequent
   small releases over rare big ones; previous artifact
   redeployable in minutes; rollback steps written (three
   lines or fewer) and rehearsed. Know what rollback cannot
   undo — data written, emails sent, charges made — and keep
   a forward-fix plan for those. Risky features sit behind
   flags so "off" is a switch, not a deploy.
7. **Proportionate rollout.** [Enhancement] Small product:
   deploy, watch error rate and key journeys for a defined
   window, auto-rollback or halt on a breached threshold.
   Larger blast radius earns canary/blue-green. Do not copy a
   big-company rollout machine onto a two-user product — but
   never deploy unwatched either.
8. **Flaky tests are defects, not weather.** A test that
   fails intermittently is quarantined visibly with an owner
   and a fix date, or fixed; never re-run until green and
   forgotten. A gate people ignore protects nothing. Track
   pipeline duration; a 40-minute CI trains people to batch
   risky changes.
9. **Supply chain is part of the pipeline.** Lockfile
   committed, dependencies audited in CI, actions/plugins
   pinned to versions (ideally digests), secret scanning on
   every push, least-privilege pipeline tokens scoped per
   environment. [Enhancement] Generate an SBOM/provenance
   record where the platform supports it cheaply.
10. **Logs are structured and searchable.** JSON (or platform
    equivalent) with timestamp, level, service, environment,
    release version, and a correlation/request ID that follows
    one user action across services. No secrets, passwords,
    tokens, or full personal data in logs — ever. "It printed
    something" is not a log strategy.
11. **Errors are tracked, grouped, and owned.** Front-end and
    back-end error tracking with release version attached,
    source maps uploaded, new-vs-regressed distinguished.
    Every alertable error has an owner and a next action;
    an error inbox nobody triages is decoration.
12. **Metrics, per-endpoint SLO error budgets & burn-rate alerts (`#19` 12).** Track latency, traffic, errors, saturation plus core product journeys. Set per-endpoint / per-journey SLO error budgets and fast/slow burn-rate alerts rather than relying only on global average uptime (skip SLO theatre for internal tools) `[Enhancement]`.
13. **Traces connect the story.** [Enhancement] Where more
    than one service/database/queue is involved, distributed
    tracing (OpenTelemetry or platform equivalent) with the
    same correlation ID as logs, sampled sensibly. One slow
    request should be explainable without guessing.
14. **Alerts must be actionable or they are deleted.** Alert
    on symptoms users feel (error rate, failed checkouts,
    uptime, queue backlog, disk/cert expiry), each with a
    runbook link: what it means, first checks, rollback step,
    who to wake. Test alerts with a deliberate failure.
    Alert fatigue is a monitoring outage in slow motion.
15. **Releases are visible in the data.** Deploy markers on
    dashboards and error graphs; every log/metric/error
    carries the release version. "Did this start with the
    14:00 deploy?" must be a glance, not an investigation.
16. **Dashboards are few and honest.** One operational view
    (health, errors, latency, deploys, cost) the owner can
    read in plain words, plus deep views for debugging.
    Charts follow `honest-charts`; vanity graphs that are
    always green are removed.
17. **Cost and capacity are observable too.** Pipeline
    minutes, log/metric ingestion, and hosting spend get
    budget alerts before they surprise (see `ship-safely`
    for launch cost ceilings). Retention for logs/metrics is
    set deliberately — long enough to debug last month,
    short enough to afford.
18. **Incident loop closes into the pipeline.** Every
    production incident ends with: timeline, root cause,
    the check/alert/runbook that would have caught it sooner,
    added as a chunk. Postmortem is blameless and written;
    the fix lands in CI or observability, not in memory.

19. **Background jobs are outbox-first, never inline-or-hope.**
    Slow work (email, reports, webhooks) leaves the request
    path for a queue + worker. State change and job record
    commit in ONE database transaction (transactional
    outbox); a crash between save and enqueue must not lose
    the job. Delivery is at-least-once: workers are
    idempotent on a unique job ID, visibility/lease timeout
    exceeds worst-case job time, retries back off, and
    poison jobs land in a dead-letter queue with an alert
    and a replay path — never silent drop, never infinite
    retry. [Enhancement] Relay publishes outbox rows and
    marks them sent; duplicate publish is expected and safe.

20. **Pipeline shape scales, stages do not disappear.**
    Trunk-based: small PRs to main often, never week-long
    branches. Parallel CI with build/dependency caching;
    red required check blocks merge. Promoted artifact
    signed + signature verified where supported
    [Enhancement]; staging runs integration checks.
    Larger blast radius: staged canary (e.g. 1→10→50→100%)
    with predeclared thresholds that halt/auto-roll-back;
    percentages illustrative, thresholds not. GitOps only
    when already on Kubernetes/multi-service — never adopt
    that machinery to copy this shape (rule 7 wins).
- **Workflow trust boundary.** Untrusted code (fork PR/issue comment) never runs with protected secrets/write tokens; workflow expressions never reach a shell unquoted; cache/artifact/workspace never mix trust levels; private names must not resolve publicly; build inputs pinned; test/sign/publish bind one immutable digest; update metadata binds version/channel/expiry/rollback; install enforces the lockfile.
21. **Telemetry that can reconstruct one request (Addy Osmani audit).** Correlation ID at the boundary, attached to every log/span/outbound call; name shared entry points. Metric labels only from small fixed sets (route template, status class, provider) — never user IDs, raw URLs, error text (cardinality explosion). Define "working" before instrumenting; signal by question (log = what, metric = how much, trace = where time went). Alerts link a minimum runbook, updated after incidents. Verify telemetry: fire a known staging event, find it end-to-end.
22. **Queue vs event log by consumption shape, not brand.** Task queue (competing consumers, ack removes) = one job done once; event log (consumer-group offsets, retained replay) = one fact needed independently by several consumers. Brokers overlap (choose semantics, not brand); ordering stays per-key/partition, consumers idempotent, schemas versioned, lag alerted; small apps start with outbox queues (rule 19) `[Enhancement]`.
23. **Circuit breakers on unreliable dependencies (`#25` C7).** Wrap slow or unreliable downstream dependencies in circuit breakers with fast fallbacks, timeout caps, and half-open recovery probes so one flaky dependency never exhausts worker pools.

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

1. Gate test: open a pull request with a failing test and a
   committed fake secret — merge is blocked by both checks.
2. Artifact test: the commit tag running in production is
   the same artifact that passed staging; config differs,
   code does not.
3. Rollback test: redeploy the previous artifact to staging
   using only the written steps; time it.
4. Trace test: pick one real user action; follow its
   correlation ID through logs, trace, and error tracker
   without asking a developer.
5. Alert test: force an error-rate breach in staging; the
   alert reaches a person with its runbook, and the deploy
   marker shows which release introduced it.

7. Pipeline test: red required check blocks merge; staging/production run the same signed artifact; canary halt threshold predeclared.
6. Job test: kill worker mid-job, crash between save and enqueue — job runs exactly once in effect, poison job reaches DLQ with alert.
8. Shape test: one job reaches exactly one worker; one event reaches every consumer group; new group replays retained events, existing offsets undisturbed.
9. SLO & circuit-breaker check: fast error-budget burn fires alert per endpoint; forced downstream stall opens breaker cleanly to fallback and recovers via half-open probe.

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
