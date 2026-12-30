---
name: database-scaling-and-sharding
description: Scale an outgrown database: indexes, caching, replicas, partitioning, then sharding. Use when one database is saturated.
---

# Database scaling and sharding

One database on one server has a ceiling: storage fills, requests compete
for the same CPU and disk, and a bigger machine gets expensive fast.
Sharding answers that by splitting the data across servers — each shard
holds only part of the data, a router reads the shard key on each request
and sends it to the right shard, and capacity grows by adding shards. It
is also the most expensive answer on the ladder: cross-shard queries get
slower and more complicated, a bad shard key creates a hot shard, and
redistributing data later is painful. Earn it; do not start there.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- One database is measurably saturated: storage, write throughput, or
  connection load stays at the ceiling after the cheaper steps below.
- Reviewing a proposal to shard, add read replicas, partition tables, or
  split tenants across databases — including proposals to do it "early,
  for scale".
- Choosing a shard key, or diagnosing a hot shard / slow cross-shard query
  in a system that already shards.

**Do NOT use when:** the app is merely slow — that is
`database-indexing-and-query-performance` first; schema shape and
migrations stay with `database-schema-migrations`; cross-service
consistency stays with `saga-distributed-workflows`. A new or small
product does not need this skill's answer yet, only its ladder.

## Rules

1. **[Enhancement] Climb the ladder and prove each rung.** Indexes/query fixes (`database-indexing-and-query-performance`), hot-read caching, vertical scale, read replicas, partitioning — shard only when measured write/storage ceilings remain.
2. **Sharding splits data; replication copies it.** Replication adds read scale and failover; sharding adds write/storage scale. Name the bottleneck before choosing.
3. **Shard key decides everything.** Pick a key (tenant/user ID) matching real queries so core work hits one shard evenly.
4. **Bad keys create hot shards.** Skewed tenants or sequential keys saturate one shard while others sit idle.
5. **Cross-shard work is the standing tax.** Global uniqueness, joins, and scatter-gather aggregates cost latency and partial failures; core product queries must stay single-shard.
6. **[Enhancement] No cross-shard transactions.** Multi-shard writes require sagas (`saga-distributed-workflows`) or single-shard data co-location.
7. **Plan resharding early.** Use logical shards / consistent hashing over rigid ranges (`[Enhancement]`).
8. **[Enhancement] Prefer managed platform options.** Use hosted partitioning/replicas/sharding before maintaining custom routers.
9. **[Enhancement] Tenant-per-database middle rung.** Isolate large B2B tenants by DB before adding a shard router (`backend-auth-rbac`).
10. **[Enhancement] Ops multiply per shard.** Budget backup/restore, migrations, and alerts per shard (`ship-safely`, `database-schema-migrations`, `cicd-observability`).
11. **Pool connections first (Supabase audit).** Put PgBouncer-class pooling between app and DB (transaction mode; disable named prepared statements or use session mode). Size from CPU (`max_connections * work_mem` within RAM) and set `idle_in_transaction_session_timeout`.
12. **Locking discipline (Supabase audit).** Keep transactions short (never wrap external HTTP inside `BEGIN`), order multi-row locks (`ORDER BY id FOR UPDATE`), claim jobs via `FOR UPDATE SKIP LOCKED`, and coordinate singletons with `pg_advisory_xact_lock` + `statement_timeout`.
13. **Partitioning mechanics (Supabase audit).** Range-partition huge date-bounded tables inside one DB (instant partition drop vs slow `DELETE`); queries must include partition key; pre-create future partitions.
14. **Provider quotas are ceilings (Vibecodingiseasy reel).** Audit auth-email sender limits (move to real SMTP), realtime sockets, API rates, storage/egress, and token caps before launch.
15. **Bounded queues, backpressure, load shedding (Ananta Sahu).** Cap queues/pools, push back fast (`429`/`503` + retry hint), and shed low-priority traffic first to protect the slowest downstream store `[Enhancement]`.
16. **Replication lag & failover (Ananta Sahu).** Choose sync vs async per data class; route read-your-writes to primary or lag-token wait; fence old primary to stop split-brain; name async loss window; monitor lag `[Enhancement]`.
17. **Single-writer per contended partition (KodeKloud).** Only when atomic conditional updates fail contention: sequence arrivals through one partition writer + WAL-before-apply replay `[Enhancement]`.
18. **Isolate OLAP analytics from OLTP (`#27` C7).** Route heavy reporting, BI, and analytical scans onto read replicas or dedicated analytics stores so they cannot starve OLTP production traffic.
19. **DR topology by RPO/RTO & scheduled restore drills (`#60` C3).** Select disaster-recovery topology (`backup/restore`, `pilot light`, `warm standby`, `active-active`) from explicit project RPO/RTO targets and verify via scheduled restore drills matching those targets (`ship-safely`; verify cadence per project, never assume a fixed universal schedule).

## Checklist

- [ ] Saturation measured, not assumed; cheaper rungs tried and recorded [Enhancement]
- [ ] Problem named: copies (replication) vs scale (sharding), or both
- [ ] Shard key spreads load evenly and matches real query patterns
- [ ] Hot-shard risk checked: largest tenant/account simulated against the key
- [ ] Cross-shard queries listed; core query stays single-shard
- [ ] Multi-shard writes designed as saga or avoided by key choice [Enhancement]
- [ ] Growth scheme leaves room: resharding path planned before launch
- [ ] Managed platform option checked against hand-rolled routing [Enhancement]
- [ ] Per-shard backup/restore, migrations, and alerts budgeted [Enhancement]
- [ ] Connections pooled (mode matches prepared-statement use); pool/`max_connections`/`work_mem` budgeted; idle-in-transaction timeout set
- [ ] No external call inside a transaction; consistent lock order; queues claim via SKIP LOCKED; singletons via advisory lock
- [ ] Queues/concurrency bounded; backpressure + load shedding shed low-priority work; queue depth/lag alerted
- [ ] Replication: sync/async chosen per data class; read-your-writes routed to primary until lag clears; failover fences old primary, loss window named, lag alerted
- [ ] Provider quotas audited: real email service configured (not demo sender), realtime/API/storage limits named with upgrade path + alert
- [ ] Contended ordered resource: single writer per partition, sequenced arrivals, WAL-before-apply, replay recovery rehearsed; atomic DB update tried first [Enhancement]
- [ ] If partitioned: queries carry partition key; future partitions created ahead; retention = partition drop
- [ ] Heavy OLAP/reporting isolated from OLTP primary; DR topology tied to explicit RPO/RTO with scheduled restore drills matching project targets

## Anti-patterns

- Sharding a new product "for scale" before one database is even warm —
  paying cross-shard costs for traffic that may never arrive [Enhancement].
- Choosing the shard key by alphabet or signup date, then discovering the
  newest shard takes every write (hot shard by design).
- Confusing replication with sharding: adding read replicas and expecting
  write capacity, or sharding and expecting failover copies.
- Global uniqueness, joins, and search designed as if one database still
  existed, discovered as scatter-gather after launch.
- Hand-rolled router code with no resharding path, so growth means a
  manual, downtime data migration [Enhancement].

## Verify

1. Show the measurement that saturates one server (storage, write rate,
   or load) and the cheaper rungs already tried, with numbers [Enhancement].
2. Replay the top real queries against the chosen key: each names the
   shard(s) it touches; the core query touches one.
3. Simulate the largest tenant/account's traffic: no single shard exceeds
   its share by a wide margin (hot-shard check).
4. Kill one shard in staging: its replica takes over or the failure is
   contained to that shard's users, with an alert firing [Enhancement].
5. Restore one shard's backup into scratch and time it, as with any
   database (see `ship-safely`) [Enhancement].
6. Load test past pool size: requests queue at the pooler, database
   connection count stays at pool size; two workers claim jobs
   concurrently and never receive the same job; no transaction in
   `pg_stat_activity` sits idle-in-transaction holding locks.
7. Send auth emails (signup, reset) through the production sender at
   expected launch volume and confirm delivery; open realtime
   connections to the plan limit in staging and confirm the failure
   mode is a graceful message, not a crash.
8. Flood staging past consumer capacity: queue stops at its cap,
   low-priority work is shed with fast retryable errors, core path
   stays up, and depth/lag alerts fire.
9. In staging, write then immediately read via replica path: own
   update visible (primary routing or lag wait); kill primary:
   exactly one new primary accepts writes, old primary fenced,
   lag/loss reported.
10. Fire concurrent claims at one partition: exactly one wins per
    unit, order matches sequence numbers; kill the writer, replay
    the log, rebuilt state matches pre-crash state.
11. OLAP & DR check: analytics queries route off OLTP primary; DR topology maps to RPO/RTO targets with recorded scheduled restore drill proof.

## Source

Distilled from CodeCupps Facebook reel "System Design Part 16 - Database
Sharding Explained" (posted 2026-11-16,
https://www.facebook.com/reel/2433676487407616/), read 2026-12-25 from
caption and transcript. Rewritten in own words; standards additions
(scaling ladder before sharding, no cross-shard transaction, growth
scheme, managed-platform preference, tenant-per-database rung, per-shard
operations cost) marked [Enhancement]. The reel teaches the pattern; it
does not argue for sharding early, and that guardrail is SADS's.
Starred-repo audit merge 2026-12-25, own words: rules 11–13 from
supabase/agent-skills `supabase-postgres-best-practices` (MIT, Copyright
2026 Supabase; attributed, nothing copied verbatim).
Merges 2026-12-26 (caption+transcript, on-screen not separately read): rule 14 Vibecodingiseasy https://www.facebook.com/reel/2406972653169874/; rule 15 Ananta Sahu https://www.facebook.com/reel/1173026441783013/; rule 16 Ananta Sahu https://www.facebook.com/reel/1687623756050799/; rule 17 KodeKloud https://www.facebook.com/reel/29814306088205005/ (vendor benchmark not copied).
Batch 2 merges (2026-12-30): Harun R. Rayhan `#27` C7 (isolate OLAP onto replicas/analytics store) and SADS `#60` C3 (DR topology by RPO/RTO + scheduled restore drills).
