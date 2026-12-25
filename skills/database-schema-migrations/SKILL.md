---
name: database-schema-migrations
description: Design schemas and safe migrations: constraints, expand-contract, batched backfills, rollback. Use when migrating live data.
---

# Database schema and migrations

Tier 4 Whole-Builds/Backend skill. The failure this prevents: a
schema change that locks the live table, a rename that breaks the
still-running old code, a backfill that corrupts or loses rows,
and an owner told "migration done" with no way back. Data is the
one part of a product that cannot be redeployed from git — treat
every schema change as surgery on something already alive.

For the explained do / don't version — how to design it and how not
to, with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- Designing tables for a new build: keys, relationships,
  constraints, types, tenancy/ownership columns.
- Adding, renaming, splitting, or removing columns/tables on a
  database that already holds real data.
- Backfilling, transforming, or cleaning existing rows; adding
  indexes or constraints to large tables.
- Planning a deploy where old and new code run at the same time.

**Do NOT use when:** queries are slow on an unchanged schema
(`database-indexing-and-query-performance` — this skill covers
adding the index safely, that one covers finding the slow query);
API shape around the data (`rest-api-design`,
`backend-for-frontend`); payment ledger/idempotency design
(`payment-idempotency-and-ledger`); launch/hosting/backup setup
itself (`ship-safely` — this skill consumes its backups); chunk
evidence gates (`verification-gates`).

## Rules

1. **Constraints in the database, not just in code.** Primary keys
   on every table; foreign keys for real relationships; `NOT NULL`
   where a value must exist; unique constraints where duplicates
   are a bug (one account per email, one booking per slot);
   check constraints for ranges/enums the data must never break.
   [Enhancement] App-level validation is for friendly errors;
   the database constraint is the last line when two requests
   race or a second writer appears.
2. **Types that cannot lie.** Money as integer minor units or
   exact decimal, never float. Timestamps stored in UTC with
   timezone awareness; date-only values (a birthday, a booking
   day) stored as dates, not midnight timestamps that shift by
   timezone. [Enhancement] Identifiers: pick one strategy
   (auto-increment or UUID) per project and state why; never
   expose guessable sequential ids where enumeration leaks other
   customers' records.
3. **Ownership is a column, enforced everywhere.** Every
   tenant/user-owned row carries its owner/tenant id, indexed,
   and every query is scoped by it. [Enhancement] Where the
   database supports row-level security, enable it as a second
   lock — a forgotten `WHERE` in code then returns nothing
   instead of someone else's data.
4. **Migrations are versioned, ordered, and immutable once
   shared.** Every schema change is a numbered migration file in
   the repo, applied by the migration tool in order, recorded in
   the database. Never edit a migration that has run anywhere
   shared (staging, production, a teammate's machine) — write a
   new one. Never hand-edit the live schema; drift between repo
   and reality is how the next deploy explodes.
5. **Expand, migrate, contract — never break the running code.**
   During a deploy, old and new code coexist, so changes ship in
   compatible steps: (a) expand — add new column/table as
   nullable/additive; (b) deploy code that writes both / reads
   new with fallback; (c) backfill; (d) contract — add
   constraints, drop the old column in a later release. A rename
   is add-new + backfill + drop-old, never an in-place rename on
   a live system.
6. **Additive first; destructive last and separately.** Adding a
   nullable column or a new table is safe. Dropping, renaming,
   narrowing a type, or adding `NOT NULL` is a separate, later,
   explicitly approved step after the new shape is proven and a
   backup exists. [Enhancement] `NOT NULL` on an existing column
   is three steps: add nullable → backfill every row → set
   `NOT NULL` (with a default only if the default is truly
   correct for new rows, not a placeholder).
7. **Backfills are batched, idempotent, and resumable.** Update in
   small batches by id range with pauses if needed; make the job
   safe to re-run (only touches rows still needing it); log
   progress (rows done / total) so an interrupted backfill resumes
   instead of restarting blind. One giant `UPDATE` over a live
   table is banned: it locks, bloats, and cannot be stopped
   cleanly.
8. **Indexes and constraints on big tables use the online path.**
   Check the database's current official docs for its concurrent/
   online index build and constraint-validation options, and use
   them so writes are not blocked for minutes. [Enhancement] Set
   a lock timeout on migration sessions so a blocked migration
   fails fast and visibly instead of queueing behind — and
   blocking — live traffic.
9. **Read the SQL the ORM generates.** Auto-generated migrations
   are a draft, not truth: review every statement for drops,
   table rewrites, missing indexes on new foreign keys, and
   defaults that rewrite every row. If a statement's effect on a
   large table is unclear, it does not run until it is clear.
10. **Rehearse on production-shaped data.** Before production:
    restore a recent backup (or an anonymised copy) to staging,
    run the migration there, time it, and run the app's checks
    against the migrated shape. A migration only ever tried on an
    empty dev database is untested where it matters — row count
    is the difference between instant and outage.
11. **Name the way back before going forward.** Every migration
    states its rollback or roll-forward plan in plain words:
    restore from which backup, reverse which steps, or "forward-
    fix only because data was transformed — here is the guard".
    [Enhancement] A `down` migration that drops a column full of
    new data is not a rollback; say so honestly instead of
    pretending reversibility. Confirm the backup exists and has
    been restore-tested (see `ship-safely`) before destructive
    steps.
12. **Seeds are not migrations.** Reference/seed data (roles,
    categories, plans) is loaded idempotently and separately from
    schema migrations, so re-running setup never duplicates or
    overwrites owner-edited data. Test fixtures never enter a
    production migration.
13. **Watch it land.** During/after a production migration:
    check row counts before vs after, constraint violations,
    error rates, slow-query log, and the one or two user journeys
    that touch the changed tables. Report in plain language:
    what changed, how many rows were touched, how long it took,
    what was verified, and what the way back still is.

14. **Postgres naming, keys, and types (Supabase audit).** Lowercase
    `snake_case` identifiers only: Postgres folds unquoted names to
    lowercase, so a quoted `"userId"` column needs quotes in every
    query forever and breaks ORMs/tools/agents that guess the fold —
    configure the ORM to emit snake_case, never accept quoted
    camelCase from a generator. Keys: `bigint GENERATED ALWAYS AS
    IDENTITY` over legacy `serial`; where ids must be distributed or
    unguessable, time-ordered UUIDv7/ULID over random UUIDv4, whose
    scattered inserts fragment the primary-key index on large tables
    (check current platform support before adopting an extension).
    Types: `bigint` not `int` for ids, `text` not arbitrary
    `varchar(255)`, `timestamptz` not bare `timestamp`, real `boolean`
    not string flags, exact `numeric` for money (rule 2).
15. **Idempotent constraint DDL (Supabase audit).** Postgres has no
    `ADD CONSTRAINT IF NOT EXISTS` — that syntax errors. Guard with a
    `DO` block checking `pg_constraint` (name + table) before adding,
    so a re-run migration is a no-op instead of a failure; verify
    afterwards by querying `pg_constraint`, not by trusting the script.
16. **Know which schema workflow the project uses (Supabase audit).**
    Declarative project (desired-state schema files): edit the state
    files, generate the migration, review the generated SQL (rule 9) —
    never hand-write the migration first. Imperative project: iterate
    with direct SQL on the local/dev database, then generate one clean
    migration from the diff; recording a migration-history entry on
    every experiment makes the eventual diff empty or conflicting.
    Either way, run the platform's schema/security advisors (or the
    equivalent lint) and fix findings before committing the migration,
    and discover CLI commands via `--help` at the installed version
    instead of guessing flags from memory.

## Anti-patterns

- Editing an already-applied migration; hand-editing live schema.
- In-place rename/drop/`NOT NULL` on a live table in one deploy.
- One giant unbatched `UPDATE` backfill with no progress or resume.
- Float for money; local-time timestamps; date-only as timestamp.
- Foreign key with no index; unique rule enforced only in app code.
- ORM migration merged unread; index built with a long write lock.
- Migration tested only on an empty database; no backup confirmed.
- `down` migration claimed as rollback while it destroys new data.
- Seed data inside migrations; fixtures shipped to production.

## Checklist

- [ ] Keys, foreign keys, unique/check/`NOT NULL` constraints in DB
- [ ] Money exact, timestamps UTC, date-only stored as date
- [ ] Owner/tenant column present, indexed, queries scoped
- [ ] Migration versioned, ordered, immutable once shared
- [ ] Expand → backfill → contract; old code keeps working
- [ ] Destructive step separate, approved, backup confirmed
- [ ] Backfill batched, idempotent, resumable, progress logged
- [ ] Online/concurrent index + constraint path; lock timeout set
- [ ] Generated SQL read line by line before running
- [ ] Rehearsed on restored/anonymised production-shaped data
- [ ] Rollback or honest roll-forward plan named in plain words
- [ ] Row counts, errors, and key journeys checked after landing
- [ ] Lowercase snake_case identifiers; identity/time-ordered keys; `bigint`/`text`/`timestamptz`/`boolean` types
- [ ] Constraint DDL idempotent (guarded, no `IF NOT EXISTS` fiction); advisors clean before commit
- [ ] Workflow matched: declarative state edited + migration generated, or imperative diff generated once

## Verify

1. Compatibility test: with the expand step applied, the previous
   release of the code still reads and writes correctly.
2. Rehearsal test: migration ran on a restored backup copy;
   duration and row counts recorded, not guessed.
3. Backfill test: kill the backfill mid-run, re-run it — it
   resumes, touches only remaining rows, ends with zero rows
   left unconverted (count query shown).
4. Constraint test: inserting a duplicate/orphan/invalid row
   directly in SQL is rejected by the database itself.
5. Rollback test: the named way back was actually exercised on
   staging (restore or reverse), or the report states plainly
   that it is forward-fix only and why.
6. Re-run test: applying the migration twice succeeds (second run a
   no-op); schema advisors report no new findings; no quoted
   mixed-case identifier exists in the new DDL.

## Source

Owner request 2026-12-25 big-fixes: add the missing process and
backend skills SADS lacked, with standards-based rules.
Expand-contract sequencing, online DDL, lock-timeout, and
row-level-security specifics marked [Enhancement] follow standard
database migration practice; check the chosen database's current
official docs for its exact online-DDL syntax before use. No
source creator is quoted.
Starred-repo audit merge 2026-12-25, own words: rules 14–16 from
supabase/agent-skills (`supabase` + `supabase-postgres-best-practices`,
MIT, Copyright 2026 Supabase; attributed, nothing copied verbatim).
