# Database indexing and query performance — do and don't

**Do:** Audit the schema for indexes, index the columns your queries filter,
join, and sort on, enable slow-query logging while the app is healthy, and
verify with query plans at production-like row counts.

```sql
CREATE INDEX idx_orders_customer_created ON orders (customer_id, created_at);
SELECT id, total, created_at FROM orders
WHERE customer_id = ? ORDER BY created_at DESC LIMIT 50;
-- then confirm: EXPLAIN ANALYZE shows an index scan, not a full scan
```

**Don't:** Ship the generated schema unchecked and discover full-table scans
when the host throttles.

```sql
SELECT * FROM orders WHERE customer_id = ?;  -- no index: reads every row
```

**Why:** Quickly built (especially AI-built) apps often ship without
indexes, so each query reads the whole table to find a few rows. On demo
data that is invisible; as rows accumulate the same query gets slower until
the host throttles the database. An index turns "read everything" into
"look up the matching rows", and slow-query logging shows you the expensive
queries in your own logs before the host has to tell you.

## Restrict query fields — with a flag

**Do:** Select only the columns the caller needs and limit which fields an
endpoint exposes.

**Don't:** `SELECT *` by default, dragging large or sensitive columns through
every response.

**Why:** The source caption says to restrict query fields but does not
define it; the reading above is a cautious interpretation, marked as such
in the skill, not a verified statement of the creator's intent. It is good
practice either way — less data moved, less accidentally exposed.

## Index with intent [Enhancement]

**Do:** Derive indexes from the slow-query log and hot endpoints: WHERE,
JOIN, and ORDER BY columns first; composite indexes ordered equality-before-
range/sort to match real filters; unique constraints where data must be
unique; pagination with capped page size; batched queries instead of N+1.

**Don't:** Index every column just in case, add an index without checking
`EXPLAIN`, or return unbounded lists.

**Why:** Every index taxes writes and storage, an index whose column order
does not match the query is never used, and unbounded lists turn row growth
into payload growth. Verification and measurement separate a fix from a
superstition.

## Scare numbers

**Do:** Measure your own p95 query times at realistic row counts.

**Don't:** Repeat thresholds like "100k rows and the server is on fire" as
fact. That line from the source is unverified hyperbole; real impact depends
on row size, query shape, indexes, and hardware.

## Bad vs Good

Bad: no indexes, `SELECT *`, unbounded lists, no slow-query log — fast in
the demo, throttled in production, no visibility into which query hurts.
Good: indexes mapped to real query patterns and verified by `EXPLAIN
ANALYZE`, narrow column selection, paginated lists, slow-query log reviewed
on a schedule, p95 monitored.

## Quick test

1. Top queries from the slow-query log show index scans under `EXPLAIN
   ANALYZE` at production-like row counts.
2. A deliberately slow query appears in the slow-query log with text and
   duration.
3. List endpoints cap page size; no per-row query fan-out on list screens.
4. Unused indexes identified and dropped; unique invariants enforced by
   constraints, not only app code.

## Postgres shapes, keyset, upsert (Supabase audit, MIT)

**Do:** partial index for the always-on filter, `INCLUDE` for
select-only columns, GIN for JSONB/full-text, keyset cursor carrying
all sort columns + tiebreaker, `ON CONFLICT` upsert, batched inserts.
**Don't:** `LIKE '%term%'` search, deep `OFFSET`, SELECT-then-INSERT,
one insert per row, B-tree on a JSONB containment query.
**Why:** each wrong shape silently falls back to scanning or racing;
the right shape makes the database do the work once, atomically.

```text
Bad:  ... ORDER BY created_at LIMIT 20 OFFSET 199980  -- scans 200k rows
Good: WHERE (created_at, id) > ($1, $2) ORDER BY created_at, id LIMIT 20
```

## Finite counters: conditional decrement

**Do:** Claim stock/seats/quota with one conditional atomic update and
branch on affected rows; `CHECK (stock >= 0)` backstop; release failed
reservations idempotently.
**Don't:** Read stock in app code, check `> 0`, then write; add a second
check or a delay and call the race fixed.
**Why:** Concurrent requests read the same value before any writes, so
every check passes and the counter oversells below zero. The database
serialises the single statement; exactly the available quantity wins.

```sql
-- Bad:  SELECT stock; if stock > 0 then UPDATE stock = stock - 1
-- Good:
UPDATE inventory SET stock = stock - $qty
WHERE id = $id AND stock >= $qty;  -- 1 row = claimed, 0 = sold out
```
