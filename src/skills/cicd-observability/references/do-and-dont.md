# CI/CD and observability — do and don't

## Rules

**Do:** Gate every change the same way: pull request,
automated lint/type/test/build checks, review, protected
main branch.
**Don't:** Allow direct pushes to main or deploys from one
person's laptop "just this once".
**Why:** The exception path becomes the normal path, and the
gate protects nothing on the day it matters.

**Do:** Build one immutable artifact per commit and promote
that exact artifact staging → production, changing only
configuration.
**Don't:** Rebuild per environment.
**Why:** A rebuilt artifact is untested code wearing a tested
version number.

**Do:** Keep secrets and config outside the artifact, per
environment, fail-fast when missing; prefer short-lived
OIDC credentials for cloud access.
**Don't:** Bake keys into images or store long-lived cloud
keys in CI variables.
**Why:** Artifacts get copied; baked-in secrets get copied
with them, forever.

**Do:** Give each pull request a preview environment and keep
staging production-shaped with safe, seeded data.
**Don't:** Let staging email real users, charge real cards,
or share the production database.
**Why:** Rehearsal must be realistic in shape and harmless
in effect; both, not either.

**Do:** Ship migrations as pipeline steps: rehearsed,
backward-compatible (expand → deploy → contract), backup
immediately before, failure stops the deploy.
**Don't:** Hand-edit the production schema or drop columns
in the same release that stops using them.
**Why:** Old code plus new schema is how deploys eat data;
compatibility buys a safe way back.

**Do:** Deploy small and often, watch a defined window,
rehearse rollback to the previous artifact in minutes, flag
risky features.
**Don't:** Big-bang monthly releases with an untested
rollback plan written during the outage.
**Why:** Blast radius is a design choice; small releases
make failure cheap and diagnosis obvious.

**Do:** Quarantine flaky tests visibly with an owner and fix
date; track CI duration.
**Don't:** Re-run until green and merge.
**Why:** A gate people ignore trains everyone to ignore
real failures too.

**Do:** Pin pipeline actions/plugins, audit dependencies,
scan for committed secrets, scope pipeline tokens per
environment.
**Don't:** Run unpinned third-party actions with a token
that can delete production.
**Why:** The pipeline is production access with extra steps;
treat its supply chain accordingly.

**Do:** Log structured records with timestamp, level,
service, environment, release, and correlation ID; keep
secrets and personal data out.
**Don't:** Scatter unstructured print statements containing
tokens, passwords, or full user records.
**Why:** Debugging is searching; unsearchable logs are just
storage bills, and leaked secrets in logs are breaches.

**Do:** Track errors front and back with release version,
grouped new-vs-regressed, triaged by an owner.
**Don't:** Install an error tracker nobody opens.
**Why:** Unread telemetry is decoration; the first alert
should never be a customer.

**Do:** Measure golden signals (latency, traffic, errors,
saturation) plus core-journey success; set a simple SLO
where users depend on the service.
**Don't:** Graph vanity metrics that are always green.
**Why:** Observability exists to answer "are users
succeeding, and if not, since when?" — nothing else first.

**Do:** Alert on user-felt symptoms with a runbook link,
and test alerts by forcing failure.
**Don't:** Alert on every internal blip to a channel nobody
reads.
**Why:** Alert fatigue is a monitoring outage in slow
motion; actionable-or-deleted keeps the signal alive.

**Do:** Mark deploys on dashboards and stamp release version
on every log, metric, and error.
**Don't:** Make "did the 14:00 deploy cause this?" an
archaeology project.
**Why:** Most incidents start at a change; visible change
markers halve diagnosis time.

**Do:** Close every incident with timeline, root cause, and
a new check/alert/runbook added to the pipeline.
**Don't:** Fix the bug, skip the lesson, repeat next quarter.
**Why:** Memory does not scale; the pipeline is where
lessons become permanent.

## Bad vs Good

Bad — deploy story:
```text
"Deployed from my laptop, tests passed locally earlier.
Users say checkout broke sometime today. Logs are on the
server somewhere. Rolling back means rebuilding."
```
Good — deploy story:
```text
"PR #482 merged 14:02, artifact a1b2c3 promoted from
staging. Error rate on checkout rose 14:05; alert fired
14:07 with runbook. Rolled back to 9f8e7d in 3 minutes;
errors normal 14:11. Postmortem + new CI check by Friday."
```

Bad — log line:
```text
error happened for user rahima@example.com token=sk_live_...
```
Good — structured, safe, traceable:
```json
{"ts":"2026-12-25T14:03:11Z","level":"error","service":"api",
 "env":"production","release":"a1b2c3","request_id":"req_9f2",
 "event":"checkout_failed","reason":"payment_declined"}
```

Bad — alert:
```text
CPU 81% on web-2 (no link, no owner, fires nightly)
```
Good — alert:
```text
Checkout success below 98% for 10 min (release a1b2c3).
Runbook: <link> — first check payment provider status,
then rollback steps. Owner: on-call.
```

## Quick test

Ask: "Set up delivery and monitoring for this app." Pass =
protected main with gated checks, one artifact promoted
through preview/staging/production, rehearsed rollback,
structured logs with correlation IDs, error tracking with
release versions, symptom alerts with runbooks test-fired,
and deploy markers on the dashboard. Fail = "CI runs tests
and we have a monitoring dashboard" with no rollback
rehearsal, no alert test, and logs nobody can search.

## Background jobs: outbox, not hope

**Do:** write the state change and an outbox job row in one
transaction; a relay publishes to the queue; the worker checks
the unique job ID before acting, so a duplicate delivery is a
no-op. Set the visibility/lease timeout above the slowest
legitimate job, retry with backoff, and dead-letter poison jobs
with an alert plus a safe replay.

**Don't:** save to the database, then enqueue, and hope nothing
crashes in between; send email inline in the request; retry
forever; or assume exactly-once delivery from any queue.

**Why:** the gap between save and enqueue is where accounts get
created but welcome emails never exist. At-least-once plus
idempotency is the honest guarantee; exactly-once is a claim
to verify, never assume.

```text
Bad:  save account -> crash -> enqueue never happens
Good: BEGIN; save account; insert outbox(job_id); COMMIT
      relay -> queue -> worker(job_id, idempotent) -> DLQ on poison
```

## Pipeline shape, scaled

**Do:** small PRs to main often; parallel cached CI; red
required check blocks merge; one signed artifact promoted;
staging integration checks; staged rollout with thresholds
declared before it starts.

**Don't:** adopt Kubernetes/GitOps/canary machinery because a
reel showed it, or treat named tools as requirements.

**Why:** the stages protect users; the machinery must match
blast radius, or a small product pays big-company cost for
no extra safety.

```text
Bad:  monthly branch -> manual deploy -> everyone at once
Good: small PR -> parallel CI -> signed artifact -> staging
      -> staged rollout, halt on threshold -> monitor
```

## Reconstructable telemetry (Addy Osmani audit, MIT)

**Do:** correlation ID everywhere, bounded label sets, three-line
runbooks updated after incidents, staging proof the pipeline works.
**Don't:** log whole bodies, label metrics by user, or trust a
dashboard never exercised before the incident.
**Why:** observability that cannot rebuild one request is storage,
not evidence.

```text
Bad:  metric http_requests{user="8123", url="/orders/991?x=1"}
Good: metric http_requests{route="/orders/:id", status="5xx"} + trace id in logs
```

## Queue vs event log

**Do:** name the consumption shape first. A task one worker
must complete once goes on a queue with competing consumers
and ack-on-done. A fact several services each need, including
services that do not exist yet, goes on a retained event log
where each consumer group keeps its own offset and can replay.

**Don't:** pick by product name or fashion; assume a queue
broker cannot fan out or a log delivers every event to every
worker in one group; treat retention as permanent archive;
or adopt a log platform when a database outbox queue suffices.

**Why:** the wrong shape either duplicates work (every worker
sends the same SMS) or loses audiences (first consumer deletes
the event others needed). Semantics decide, brands follow.

```text
Bad:  order event on a task queue -> SMS worker acks, restaurant never sees it
Good: task queue for "send SMS" job; event log for OrderPlaced fact,
      restaurant/delivery/SMS groups each at their own offset
```
