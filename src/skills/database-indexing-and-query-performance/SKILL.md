---
name: database-indexing-and-query-performance
description: Keep queries fast as data grows: indexes, slow-query logging, query-plan checks. Use when an app slows with row count.
---

# Database indexing and query performance

Apps built quickly often ship with no indexes, so every query scans the whole
table. Nothing looks wrong on demo data; the cost only shows up as rows
accumulate — usually when the host starts throttling. Index deliberately,
log slow queries early, and verify with real query plans.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- An app gets slower as tables grow, or the database host throttles or warns
  about query load.
- Reviewing a schema or query set before launch, especially AI-generated
  apps that shipped without indexes.
- Adding slow-query logging, or checking whether a query uses an index.

**Do NOT use when:** the bottleneck is front-end payload or rendering (use
`web-performance-budget`), or deciding which state lives on client vs
server (use `state-management`).

## Rules

1. **Assume unindexed until proven otherwise.** AI-built apps commonly ship
   without indexes, so queries full-table-scan: the database reads every row
   to find the few it needs. It goes unnoticed on small data and surfaces
   only when the host throttles. Audit the schema for indexes explicitly;
   do not assume the generator added them.
2. **Add indexes for the queries you actually run.** A query that filters,
   joins, or sorts on a column needs an index that covers that access path,
   or it scans. Adding the index is the fix the source names; which columns
   is decided by your real queries (see rule 5).
3. **Restrict the fields a query touches — flagged interpretation.** The
   source says to restrict query fields without defining it. Interpreted
   cautiously here: select only the columns the caller needs instead of
   `SELECT *`, and limit which fields an endpoint exposes. This reading is
   an interpretation, not a verified quote of intent; if the original meant
   something else, this rule still stands on its own merits but should not
   be attributed further.
4. **Turn on slow-query logging before the host throttles.** Enable it early,
   while the app is healthy, so the first expensive queries are visible in
   your own logs with their text and duration — not discovered via a host
   throttle notice. Review the log on a schedule, not only during incidents.
5. **[Enhancement] Index WHERE, JOIN, and ORDER BY columns.** Columns used
   to filter, join tables, and sort results are the index candidates;
   foreign-key columns almost always qualify. Start from the slow-query log
   and the hottest endpoints, not from guessing.
6. **[Enhancement] Order composite index columns deliberately.** For a
   multi-column index, equality-filtered columns come before range or sort
   columns, and the column order must match how queries actually filter —
   an index on columns (a, b) does not serve a query filtering only on b.
7. **[Enhancement] Verify with the query plan, not hope.** Run `EXPLAIN`
   (and `EXPLAIN ANALYZE` where safe) on important queries and confirm an
   index scan over a sequential/full scan, with sane estimated vs actual
   row counts. Re-check after adding an index; an unused index is pure cost.
8. **[Enhancement] Enforce invariants with unique constraints.** Where the
   data must be unique (email, slug, one-row-per-pair), a unique index both
   enforces it in the database and speeds the lookup — application-level
   checks alone race under concurrency.
9. **[Enhancement] Count the cost of over-indexing.** Every index slows
   writes and consumes storage. Index for measured query patterns, drop
   indexes the logs show are unused, and do not index every column
   "just in case".
10. **[Enhancement] Paginate instead of returning unbounded lists.** Any
    list endpoint caps page size and pages through results; an unbounded
    query is a full scan plus a huge payload waiting for row count to grow
    (see also `filtering-and-pagination`).
11. **[Enhancement] Hunt N+1 queries.** One query for a list plus one per
    row for its relations multiplies round trips as data grows; batch with
    a join or a single `IN` query, and check ORM query counts per request
    in development.
12. **[Enhancement] Monitor p95 query time, test at production-like scale.**
    Track the 95th-percentile query duration, not just the average, and
    test key queries against row counts resembling production — a query
    that is instant on 100 demo rows can scan for seconds on real data.

13. **Postgres index shapes beyond plain B-tree (Supabase audit).**
    Partial index when queries always carry the same filter
    (`WHERE deleted_at IS NULL`, `WHERE status='pending'` — smaller,
    cheaper writes); covering index `INCLUDE (cols)` for columns only
    selected, enabling index-only scans; GIN for JSONB containment
    (`@>`, `?` — `jsonb_path_ops` if only `@>`, expression index for one
    hot key `((attrs->>'brand'))`), arrays and full-text; GiST for
    ranges/geometry/nearest-neighbour; BRIN for huge append-only
    time-series. Full-text: generated `tsvector` column + GIN +
    `@@`/`ts_rank`, never `LIKE '%term%'` (no index can serve it).
    Foreign keys are not auto-indexed in Postgres — a missing FK index
    also makes parent `DELETE`/`CASCADE` scan the child table; audit
    `pg_constraint` for FKs with no covering index.
14. **Keyset (cursor) pagination for deep lists (Supabase audit).**
    `OFFSET n` scans and discards n rows, so deep pages degrade
    linearly and rows shift under inserts. Page by last-seen sort key
    instead: `WHERE (created_at, id) > ($1, $2) ORDER BY created_at, id
    LIMIT 20` — cursor carries every sort column plus a unique
    tiebreaker, served by the matching composite index at any depth.
    OFFSET stays acceptable only for small, shallow, jump-to-page-N
    admin lists.
15. **Atomic write patterns, not check-then-act (Supabase audit).**
    Insert-or-update is one `INSERT ... ON CONFLICT (key) DO UPDATE
    SET col = EXCLUDED.col` (or `DO NOTHING` for insert-or-ignore) —
    SELECT-then-INSERT races and one writer gets a duplicate-key error.
    Bulk loads are multi-row `INSERT` batches (~hundreds–1000 rows) or
    `COPY` for imports, never one round trip per row.
16. **Measure by total time; keep planner statistics honest (Supabase
    audit).** Rank queries by total time (`pg_stat_statements`:
    calls × mean), not slowest single run — a 5ms query called 100k
    times outranks a rare 500ms one. Read `EXPLAIN (ANALYZE, BUFFERS)`:
    rows removed by filter = poor selectivity, buffers read ≫ hit =
    not cached, external-merge sort = `work_mem` too low. Stale
    statistics make the planner choose scans: `ANALYZE` after bulk
    loads, and tune autovacuum scale factors down on high-churn tables
    instead of disabling it.

17. **Finite counters decrement conditionally, in one atomic update.**
    Stock, seats, quota, credits: never read-then-decide in app code
    (`if stock > 0` then write) — concurrent requests all read the same
    value, all pass, and the counter goes negative (oversell). One
    statement carries both test and decrement:
    `UPDATE inventory SET stock = stock - $qty WHERE id = $id AND stock >= $qty`;
    affected rows = 1 means claimed, 0 means sold out — return that
    plainly, never confirm the order. [Enhancement] Backstop with a
    `CHECK (stock >= 0)` constraint; decrement/reserve and order insert
    in one transaction; a failed payment or expired hold releases the
    reservation exactly once (idempotent release, see
    `payment-idempotency-and-ledger`); a hot single row serialises
    writers, so at flash-sale scale queue or shard the counter instead
    of widening locks. Adding another app-level check or a delay does
    not fix a race.

## Checklist

1. Schema audited: indexes exist for filtered, joined, and sorted columns
   on hot paths.
2. Slow-query logging enabled and reviewed on a schedule.
3. Queries select only needed columns; exposed fields are limited.
4. Composite index column order matches real filter patterns.
5. `EXPLAIN` / `EXPLAIN ANALYZE` confirms index scans on key queries.
6. Unique constraints enforce data invariants in the database.
7. Unused indexes dropped; write cost of indexes is accounted for.
8. List endpoints paginate with a capped page size; no N+1 patterns.
9. p95 query time monitored; key queries tested at production-like row
   counts.
10. Partial/covering/GIN/GiST/BRIN shapes considered; FKs indexed;
    deep lists keyset-paginated; upserts atomic; bulk writes batched.
11. Top queries ranked by total time; statistics fresh after bulk loads.
12. Finite counters (stock/seats/quota) claimed by conditional atomic
    decrement with affected-row check; never read-then-decide.

## Anti-patterns

- **Shipping the generated schema unchecked.** No indexes, full scans,
  discovered via host throttling.
- **`SELECT *` everywhere.** Drags unneeded columns (including large text or
  blob fields) through every query and response.
- **Indexing every column.** Write throughput and storage pay for indexes no
  query uses.
- **Adding an index and never verifying.** Wrong column order or a query
  shape the index cannot serve leaves the scan in place.
- **Unbounded list endpoints.** Fine at 50 rows, a self-inflicted denial of
  service at 50,000.
- **Testing performance on demo data only.** Small tables hide scans;
  production row counts expose them.
- **Repeating scare numbers as fact.** The source's "100k rows and the
  server is on fire" line is unverified hyperbole — impact depends on row
  size, query shape, indexes, and hardware. Measure your own queries
  instead of quoting a threshold.

## Verify

1. List indexes per table and map each hot query's filter/join/sort columns
   to a covering index; note any unmapped path.
2. Run `EXPLAIN ANALYZE` on the top queries from the slow-query log and
   confirm index scans and acceptable actual times at production-like row
   counts.
3. Confirm slow-query logging captures a deliberately slow test query with
   its text and duration.
4. Confirm list endpoints enforce a maximum page size, and request logs show
   no per-row query fan-out on list screens.
5. Check p95 query time is dashboarded or alertable, and unused-index
   reporting has been reviewed.
6. Fire N concurrent claims at stock=1: exactly one succeeds, the
   rest get sold-out, counter ends at 0, never negative.
7. Page to a deep cursor (e.g. page 1000 equivalent) and time it
   against page 1 — keyset cost stays flat; run two concurrent upserts
   of the same key — both succeed, one row results.

## Source

The Faction Group LLC reel, posted 2026-08-30:
https://www.facebook.com/reel/4384241861893228/ — caption only was
returned; no transcript was available, so rules 1, 2, and 4 restate the
caption in own words and nothing beyond it is attributed to the source.
Rule 3 flags an ambiguous caption phrase and marks its interpretation.
The caption's row-count scare line is flagged as unverified hyperbole in
Anti-patterns and is not repeated as fact. Rules marked [Enhancement] are
standards-based additions beyond the source.
Starred-repo audit merge 2026-12-25, own words: rules 13–16 from
supabase/agent-skills `supabase-postgres-best-practices` (MIT, Copyright
2026 Supabase; attributed, nothing copied verbatim). Its multiplier
claims (100–1000x etc.) are not repeated as fact — measure per rule 7.
PyRuntime reel, posted 2026-12-21:
https://www.facebook.com/reel/1854158669006578/ — caption + full
transcript read via connector; on-screen text not separately read.
Rule 17 restates its flash-sale race-condition lesson in own words;
CHECK backstop, transaction/reservation release, hot-row queueing
marked [Enhancement].
