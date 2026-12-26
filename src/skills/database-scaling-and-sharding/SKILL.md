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

1. **[Enhancement] Climb the ladder in order, and prove each rung.**
   Indexes and query fixes (`database-indexing-and-query-performance`),
   then caching hot reads, then a bigger instance, then read replicas for
   read load, then table partitioning inside one database. Shard only
   when a measured ceiling remains — write throughput or storage that no
   single server holds. "We might grow" is not a measurement.
2. **Sharding splits different data; replication copies the same data.**
   Replication gives copies (read scale, failover); sharding gives scale
   (write and storage capacity). Name which problem you have before
   choosing; big systems often run both, each shard replicated.
3. **The shard key decides everything.** The router checks the key (often
   the user or tenant ID) and sends each request to one shard. Choose a
   key that spreads load evenly and matches how queries actually arrive,
   so most requests touch exactly one shard.
4. **A bad key makes a hot shard.** If one key value carries most of the
   traffic — one huge tenant, one celebrity account, sequential IDs
   landing on the newest shard — that shard saturates while the others
   sit idle, and you have paid sharding's costs for one server's capacity.
5. **Cross-shard work is the standing tax.** Queries needing data from
   several shards (global search, joins, aggregates, uniqueness checks)
   scatter to every shard and merge results: slower, more code, partial
   failure modes. List the queries that must stay cross-shard before
   committing; if the core product query is cross-shard, the key is wrong
   or sharding is.
6. **[Enhancement] No cross-shard transaction.** Once data splits, one
   atomic transaction across shards is gone; multi-shard writes need the
   saga pattern with compensations (`saga-distributed-workflows`) or a
   design that keeps each write inside one shard.
7. **Resharding later is painful, so plan the exit on day one.** Moving
   data between shards as the app grows means copying live rows while
   writes continue. Prefer a scheme with room to grow (more logical
   shards than physical servers, consistent hashing) over a fixed
   range split you will outgrow. [Enhancement: scheme choice]
8. **[Enhancement] Prefer the platform's managed answer.** Hosted
   databases with built-in partitioning, replicas, or sharding
   (provider-specific, check current docs) beat hand-rolled routing code
   an agent maintains forever. Hand-roll only with a recorded reason.
9. **[Enhancement] Tenant-per-database is a middle rung.** For B2B SaaS,
   one database per large tenant (or per tenant group) isolates noisy
   neighbours and simplifies backup/restore per customer, without a
   general shard router. Weigh it before full sharding (see
   `backend-auth-rbac` for tenancy isolation).
10. **[Enhancement] Backups, migrations, and monitoring multiply per
    shard.** Every shard needs its own backup/restore proof, schema
    migration run, and alerting (see `ship-safely`,
    `database-schema-migrations`, `cicd-observability`). Budget that
    operational cost in the decision, in plain words the owner can weigh.

11. **Pool connections before scaling anything (Supabase audit).**
    Postgres connections are heavyweight processes; one connection per
    request exhausts the server long before query load does. Put a
    pooler (PgBouncer class, or the platform's) between app and
    database: transaction mode for most apps, session mode only where
    prepared statements/temp tables/session state require it — named
    prepared statements break under transaction pooling (next request
    may land on another connection), so disable them in the driver or
    use session mode. Size the pool from CPU, not user count, and
    budget memory honestly: `max_connections` and `work_mem` multiply
    (their product must stay a sane fraction of RAM); raising
    `max_connections` blindly trades a queue for OOM. Set
    `idle_in_transaction_session_timeout` so abandoned transactions
    stop holding locks and slots.
12. **Locking discipline under concurrency (Supabase audit).**
    Transactions stay short and never wrap external calls (payment
    HTTP inside `BEGIN` holds row locks for seconds) — validate/call
    outside, lock only for the write, guard with a status predicate
    (`WHERE status='pending'`) where possible; `statement_timeout`
    caps runaways. Multi-row updates lock rows in one consistent
    order (e.g. ascending id, `SELECT ... ORDER BY id FOR UPDATE`) or
    as a single statement — inconsistent order is how deadlocks are
    manufactured. Worker queues claim with `FOR UPDATE SKIP LOCKED`
    (atomic claim-and-update in one statement) so workers take
    different jobs instead of queueing behind one lock; advisory
    locks (`pg_advisory_xact_lock`) coordinate app-level singletons
    (report generator, cron) without dummy lock rows — try-lock and
    skip when another instance already runs it.
13. **Partitioning mechanics (Supabase audit).** Range-partition by
    time when a table is huge, queries are date-bounded, and old data
    is dropped by period: dropping a partition is instant where
    `DELETE` of the same rows is hours of bloat. Queries must carry
    the partition key or they scan every partition; create future
    partitions ahead (job/alert), never by hand at midnight. This is
    still one database — it precedes sharding on the ladder (rule 1).

14. **Provider quotas are ceilings too (Vibecodingiseasy reel).** A
    managed platform's defaults are sized for demos, not launch: the
    built-in auth email sender is heavily rate-limited (verify the
    current limit in provider docs), so configure a real email
    service/custom SMTP before real signups or password resets
    silently stop arriving. Same audit for every quota the launch
    hits first — realtime/websocket concurrent connections, API rate
    limits, storage/egress, AI provider tokens: name the limit, the
    plan that raises it, and the alert before it bites.
    [Enhancement] The reel's other items (index searched columns,
    fast RLS, pooler, kill N+1, paginate, cache shared reads, retry
    with backoff, queue slow jobs, load test) are already owned by
    `database-indexing-and-query-performance`, `backend-auth-rbac`
    rule 17, rules 11-12 above, `rest-api-design`, and Verify 6 —
    not duplicated here.

15. **Bounded queues, backpressure, load shedding (Ananta Sahu
    reel).** When producers outrun consumers, an unbounded queue
    only delays failure: backlog grows until memory, connections, or
    latency collapse everything. Cap every queue/concurrency pool;
    when full, apply backpressure upstream (slow, defer, or refuse
    with retry guidance) and shed low-priority work first instead of
    letting all requests fail together. Scaling app instances does
    not fix a downstream bottleneck (database, payment, provider) —
    protect the slowest component. [Enhancement] Monitor queue
    depth, consumer lag, latency, and error rate with alerts;
    rejected work gets an honest fast error (429/503 + retry hint),
    never a silent hang; priority classes are named before the
    spike, not invented during it.

16. **Replication mechanics: lag and failover are the price (Ananta
    Sahu reel).** Writes go to the primary; replicas serve reads and
    take over on failover. Synchronous replication waits for replica
    acknowledgement before confirming a write — stronger consistency,
    higher write latency, availability risk when the network splits.
    Asynchronous confirms first and copies after — faster, but
    replication lag means a replica can return stale data (profile
    updated, replica still shows the old value). Choose per data
    class, not globally. [Enhancement] Read-your-writes: after a
    user writes, route their next reads to the primary (or wait for a
    lag/LSN token) until replicas catch up; stale-tolerant reads
    (catalogue, feeds) go to replicas. Failover must fence the old
    primary so two databases never accept writes at once
    (split-brain), and async failover can lose the last unreplicated
    writes — name that loss window before launch, monitor lag with
    alerts, and rehearse promotion in staging.

17. **Single-writer per contended partition (KodeKloud reel).** Many
    actors competing for one ordered resource (order book, seats,
    stock): parallel read-then-write threads double-sell it. Sequence
    arrivals, apply on one writer per partition in order (no locks,
    state in memory), scale by partitioning the resource, and persist
    each command to a write-ahead log before applying so a crash
    rebuilds by replay. [Enhancement] Specialised rung, not a default:
    only when measured contention/fairness demands it; ordinary
    products use the atomic conditional update first. Reserve before
    queueing, acknowledge asynchronously, publish outcome events;
    replay idempotent, recovery rehearsed.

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
