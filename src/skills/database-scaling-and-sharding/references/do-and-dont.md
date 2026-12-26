# Database scaling and sharding — do and don't

**Do:**

- Climb the ladder first: indexes, caching, bigger instance, read
  replicas, partitioning — shard only on a measured ceiling. [Enhancement]
- Name the problem: replication copies the same data (read scale,
  failover); sharding splits different data (write/storage scale).
- Pick a shard key that spreads load evenly and matches real queries, so
  most requests touch exactly one shard.
- Check the hot-shard risk with the largest tenant/account before
  committing, and list every query that must stay cross-shard.
- Leave growth room (more logical shards than servers) and budget
  per-shard backup, migration, and alerting. [Enhancement]

**Don't:**

- Shard a new product "for scale" before one database is saturated.
  [Enhancement]
- Split by alphabet or signup date and route every new write to one hot
  shard.
- Expect replicas to add write capacity, or shards to provide failover
  copies.
- Design global joins, search, and uniqueness as if one database still
  existed.
- Hand-roll routing with no resharding path. [Enhancement]

**Why:**

Sharding trades one database's simplicity for capacity: data splits
across servers, a router sends each request by shard key, and adding
shards adds storage and throughput. The costs are permanent — cross-shard
queries scatter and merge, no transaction spans shards, a bad key
concentrates traffic on a hot shard while others idle, and moving data
between shards later means copying live rows under write load.
Replication is a different tool: copies of the same data for reads and
failover, no extra write capacity. Because the tax is paid forever, the
decision needs a measured ceiling and the cheaper rungs exhausted first
[Enhancement]; most products live their whole life happily on one
well-indexed database with replicas.

## Bad vs Good

Bad: shard by signup month on day one, "for scale".

```text
new product, 200 users, data split across 4 shards by signup month
every new write lands on the current month's shard (hot shard)
global search scatters to all shards; no transaction spans them
result: sharding's costs, one server's capacity, nothing saturated
```

Good: ladder first, shard on evidence with a load-spreading key.

```text
indexes + cache + read replica tried; write throughput still saturates
shard by tenant ID (hash), most queries single-shard, each shard replicated
largest tenant simulated: no shard over its share; resharding path planned
result: capacity grows by adding shards, costs known and accepted
```

## Quick test

Ask for the measurement: what exactly saturates one server, and which
cheaper rungs were tried? Then replay the top queries against the shard
key — the core query must touch one shard — and simulate the largest
tenant to prove no hot shard. No measurement, no sharding. [Enhancement]

## Companions

Query speed first: `database-indexing-and-query-performance`. Schema and
migrations: `database-schema-migrations`. Multi-shard writes:
`saga-distributed-workflows`. Tenancy isolation: `backend-auth-rbac`.
Backup/restore proof: `ship-safely`.

## Pooling and locks (Supabase audit, MIT)

**Do:** pooler in transaction mode, short transactions with external
calls outside, one lock order, `SKIP LOCKED` job claims, advisory
lock for singletons.
**Don't:** connection per request, payment HTTP call inside `BEGIN`,
named prepared statements behind transaction pooling, workers
queueing on one row lock.
**Why:** connection and lock exhaustion look like "the database is
slow" but no index or shard fixes them.

```text
Bad:  BEGIN; SELECT ... FOR UPDATE; call payment API (3s); UPDATE; COMMIT;
Good: call payment API; UPDATE ... WHERE status='pending' RETURNING *;
```

## Provider quotas (Vibecodingiseasy reel)

**Do:** before launch, list every managed-platform quota (auth email
sender, realtime connections, API rate, storage/egress, AI tokens),
its current limit, and the plan/alert that raises it; configure a real
email service for auth mail.
**Don't:** launch on the demo email sender and discover the rate limit
when password resets stop arriving.
**Why:** quota ceilings fail silently and look like app bugs; no index
or shard raises a provider limit.

```text
Bad:  default auth email sender in production, resets vanish at volume
Good: custom SMTP/provider configured, delivery tested, quota alert set
```

## Backpressure (Ananta Sahu reel)

**Do:** bound every queue and concurrency pool; when full, slow or
refuse producers with retry guidance and shed low-priority work first.
**Don't:** unbounded queue absorbing a spike until memory/connections
collapse and every request fails together.
**Why:** a queue absorbs temporary bursts; sustained overload needs
refusal, not storage.

```text
Bad:  queue.push(job) forever; backlog grows 30k/s until OOM
Good: queue cap 10k; full -> 429/503 + Retry-After, shed low priority
```

## Replication (Ananta Sahu reel)

**Do:** writes to primary, stale-tolerant reads to replicas, sync vs
async chosen per data class; read-your-writes via primary routing or
lag wait; failover fences the old primary.
**Don't:** send every read to replicas and show users their own
update missing; promote a replica while the old primary still
accepts writes.
**Why:** replication buys read scale and availability; lag and
split-brain are its standing costs.

```text
Bad:  update profile -> read replica -> old name shown, user retries
Good: update -> own reads hit primary until lag token passes
```

## Single-writer partition (KodeKloud reel)

**Do:** sequence arrivals for one contended resource, apply them on a
single writer per partition, write each command to a durable log
before applying, shard the resource to scale, publish outcomes as
events.
**Don't:** let parallel threads read shared state, decide, then write
— both see the last unit and both sell it; or keep the only copy of
state in RAM with no log to replay after a crash.
**Why:** ordering plus one writer removes lock contention and
double-sell races; the log makes in-memory speed recoverable. It is
overkill where one atomic conditional update already serialises.

```text
Bad:  two threads read stock=10, both sell 10, stock=-10
Good: sequencer orders claims, one writer applies, WAL replay rebuilds
```
