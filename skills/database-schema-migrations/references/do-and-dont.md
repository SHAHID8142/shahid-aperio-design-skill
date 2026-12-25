# Database schema and migrations — do and don't

## Rules

**Do:** Put the rules in the database — primary keys, foreign
keys, unique, check, and `NOT NULL` constraints — with app
validation only for friendly error messages.
**Don't:** Enforce "one account per email" only in code.
**Why:** Two requests racing past the same code check both
insert; the database constraint is the only referee that sees
every writer, including scripts and future services.

**Do:** Store money as integer minor units or exact decimal,
timestamps in UTC, and date-only values as dates.
**Don't:** Use float for money or midnight timestamps for a
booking day.
**Why:** Floats round 0.1 + 0.2 wrong in a customer's invoice;
a midnight timestamp becomes yesterday in another timezone.

**Do:** Ship change as expand → backfill → contract across
releases, so old and new code both work during every deploy.
**Don't:** Rename or drop a column in place on a live system.
**Why:** Mid-deploy, old code is still serving users; a rename
breaks it instantly, and rolling back code no longer helps
because the schema already moved.

**Do:** Backfill in small idempotent batches by id range, logging
rows done / total, safe to kill and re-run.
**Don't:** Run one giant `UPDATE` over the whole live table.
**Why:** The giant update locks and bloats the table, cannot be
paused, and if it dies at 90% nobody knows which rows changed.

**Do:** Build indexes and validate constraints with the
database's online/concurrent option, with a lock timeout set.
**Don't:** Accept a migration that blocks writes for minutes —
or queues behind live traffic blocking everything after it.
**Why:** To users that is an outage with a progress bar nobody
can see; failing fast keeps the site up and the problem visible.

**Do:** Read every statement an ORM generates before it runs.
**Don't:** Merge an auto-generated migration unread.
**Why:** Generators happily emit table rewrites, silent drops,
and defaults that rewrite every row; the SQL is the truth, the
model diff is a summary.

**Do:** Rehearse on a restored backup or anonymised
production-shaped copy, and time it.
**Don't:** Trust a migration that only ran on an empty dev
database.
**Why:** Row count is the difference between instant and outage;
empty-database success proves syntax, not safety.

**Do:** Name the way back in plain words before starting, and
admit "forward-fix only" when data transformation makes true
rollback impossible.
**Don't:** Claim the auto-generated `down` migration is a
rollback when it drops a column full of new data.
**Why:** A fake rollback is discovered during the incident,
which is the worst possible time to learn it.

**Do:** Keep seed/reference data idempotent and separate from
schema migrations.
**Don't:** Put fixtures or owner-editable data inside migrations.
**Why:** Re-running setup must never duplicate roles or overwrite
data the owner changed by hand.

**Do:** After landing, compare row counts, watch errors and slow
queries, and walk the journeys touching the changed tables.
**Don't:** Report "migration done" from a zero exit code alone.
**Why:** Exit code says statements ran; counts and journeys say
the data survived — the only thing the owner actually cares
about.

## Bad vs Good

Bad — one deploy, in-place, irreversible:

```sql
-- runs while old code is live; breaks it; no way back
ALTER TABLE orders RENAME COLUMN total TO total_cents;
ALTER TABLE orders ALTER COLUMN total_cents SET NOT NULL;
UPDATE orders SET total_cents = total_cents * 100;  -- whole table
```

Good — expand, backfill in batches, contract later:

```sql
-- release 1 (expand): old code unaffected
ALTER TABLE orders ADD COLUMN total_cents bigint;  -- nullable

-- backfill job: batched, idempotent, resumable
UPDATE orders SET total_cents = round(total * 100)
WHERE id BETWEEN $1 AND $2 AND total_cents IS NULL;

-- release 2 (contract, after verification + backup):
-- SET NOT NULL, then DROP COLUMN total in a later release
```

Bad — report:

```text
Migration ran successfully.
```

Good — plain-language report:

```text
Added total_cents beside the old total; backfilled 48,210
orders in 6 minutes, zero rows left unconverted (count shown).
Old column still present; dropping it is next release, after
you approve. Way back until then: previous code + old column.
```

## Quick test

1. Apply only the expand step: previous release still works.
2. Insert a duplicate/orphan row by raw SQL: database rejects it.
3. Kill a backfill halfway, re-run: resumes, finishes, leftover
   count is zero.
4. Time the migration on a restored backup copy, not empty dev.
5. State the way back in one plain sentence — or admit
   forward-fix only, with the guard named.

## Naming and idempotent DDL (Supabase audit, MIT)

**Do:** lowercase `snake_case`, `bigint ... identity` or time-ordered
UUID, guarded `DO`-block constraint adds, generate migrations from
declared state/diff and review them.
**Don't:** quoted `"userId"`, random UUIDv4 primary keys on hot
tables, `ADD CONSTRAINT IF NOT EXISTS` (syntax error in Postgres),
a migration-history entry per experiment.
**Why:** each is a small naming/syntax choice that taxes every later
query, insert, and migration run.

```text
Bad:  CREATE TABLE "Users" ("userId" bigint PRIMARY KEY);
Good: CREATE TABLE users (user_id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY);
```
