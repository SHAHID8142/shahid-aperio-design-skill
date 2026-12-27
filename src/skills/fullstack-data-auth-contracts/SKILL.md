---
name: fullstack-data-auth-contracts
description: Lock schema, RBAC matrix, state transitions and API/IPC contracts before UI. Use for CRM, SaaS, dashboards and full-stack apps.
---

# Full-stack data and auth contracts

Tier 4 whole-build/backend skill. The failure this prevents: a CRM or
SaaS dashboard gets pretty screens first, then chunk four discovers the
invoice states, roles, or tenant rules do not fit — and every earlier
form, API, and table breaks. In a full-stack app the contract is the
product's skeleton: entities, who may do what to which record, which
state changes are legal, and what the client may ask the server for.
Lock that skeleton in writing before UI or endpoint code, then build
screens against it. Changing a locked contract later is a Pivot
(re-baseline), never a quiet edit.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- Starting a CRM, ERP, SaaS app, admin system, or multi-user dashboard
  (archetype `full-stack-app`), or the data/auth half of
  `api-backend`, `desktop-webview`, or `mobile-app`.
- The Contract Lock phase runs: after Roadmap, before Preview/Chunk.
- Adding a role, a record type, a status workflow, or an integration
  to a system whose screens already assume answers.
- Reviewing whether UI, API, and database agree on the same rules.

**Do NOT use when:** enforcing auth in code (use `backend-auth-rbac`);
writing migrations for an agreed schema (use
`database-schema-migrations`); endpoint naming/response shape alone
(use `rest-api-design`); sign-in screen design (use
`auth-and-login-screens`); a single-user site with no records or roles
(no contract to lock — say so and skip the phase).

## Rules

1. **Contract Lock is a phase, not a vibe.** For `full-stack-app`,
   `api-backend`, `desktop-webview`, and `mobile-app` (this skill's
   contract shape; `desktop-native-plugin` and `print-docs` lock their
   host/print contracts under the same phase), no UI or
   endpoint code before the contract document exists and the owner
   approved it. The contract lives in the repo (e.g.
   `docs/CONTRACT.md`) and names: entities, fields, relations,
   invariants, roles, state machines, and the API/IPC surface.
   [Enhancement] Record the lock date and version in
   `docs/BUILD-STATE.md`; a later change bumps the version and goes
   through Pivot/Re-baseline with an impact list.
2. **Model entities from the owner's nouns, then challenge them.**
   List the things the owner talks about (customer, invoice, job,
   payment), each with: purpose in one line, key fields with types,
   required vs optional, uniqueness, and relations with cardinality
   (one customer → many invoices). Draw the ERD as text or diagram.
   Devil's-advocate pass: what happens on duplicate names, deleted
   customers with live invoices, merged records, two staff editing
   the same record? Answers become invariants, not surprises.
3. **Every record has an owner and a tenant boundary.** Name who owns
   each record (user, team, tenant, system) and who may see it.
   Cross-tenant reads are forbidden by default; support/admin access
   across tenants is an explicit, logged exception, never the default
   query. [Enhancement] The contract states the isolation key on
   every table/collection, so enforcement (`backend-auth-rbac`) is
   mechanical, not remembered.
4. **RBAC matrix before roles in code.** Write the matrix: roles ×
   actions × resources, including the ugly cells — who may delete,
   refund, export, invite, change roles, see money, see other
   people's records. Deny by default: a cell not in the matrix is
   forbidden. Nobody grants a role higher than their own; the daily
   admin is not god-mode. Owner approves the matrix in plain words
   ("staff can create invoices but cannot delete or see profit")
   before any of it is code.
5. **State machines are explicit, with illegal moves named.** Every
   status field gets its full transition table: states, allowed
   moves, who may move, side effects (email, stock, ledger), and
   terminal states. Example shape: invoice Draft → Sent → Paid,
   Sent → Void, Paid is terminal except a recorded refund path.
   "Status is just a string the UI sets" is how paid invoices get
   edited. [Enhancement] Each transition names its guard (payment
   recorded, stock reserved) and its audit entry.
6. **API/IPC contract: requests, responses, errors, idempotency.**
   For each operation the client may perform: input shape, output
   shape, error codes with plain meanings, pagination/filter rules,
   and which calls are safe to retry (idempotency key where money or
   creation is involved). Desktop IPC and mobile sync use the same
   discipline: the renderer/app is untrusted input, every command
   validated server/host-side. Contract examples (one success, one
   failure per operation) are the preview the owner approves.
7. **Money, time, and deletion rules are contract, not detail.**
   Currency, rounding, tax, and who may adjust a total; timezones
   stored vs displayed; soft-delete vs hard-delete per entity, who
   may restore, retention period; audit trail: which actions are
   logged, who can read the log, how long it is kept. These four
   cause the expensive rewrites; lock them while they are cheap.
8. **Exports and reports are designed, not bolted on.** If the owner
   will ever need CSV/PDF/reporting, the contract names the fields,
   filters, and permission for each export now. An export is a data
   leak with a download button: same RBAC as the screen, logged.
9. **Seed and demo data follow the contract.** Fixtures, demo
   accounts per role, and sample records exercise every state and
   every matrix row that matters, so Gate checks can prove the
   contract instead of asserting it. [Enhancement] One demo login
   per role, kept working, doubles as the review/test account.
10. **Contract tests pin the lock.** Automated checks prove: illegal
    transition rejected, cross-tenant read returns not-found, role
    without permission gets forbidden, retried create does not
    duplicate. A contract with no failing test when violated is a
    comment. Tests land with the first chunk that implements each
    rule, not at Ship.
11. **Architecture shape is a contract decision: monolith first.**
    Default to one deployable application (a modular monolith:
    clear internal module boundaries, one database) until a named,
    measured problem forces a split. Split into separate services
    only when at least one is proven, not predicted: a part must
    scale or deploy independently, teams genuinely block each
    other's releases, or a part needs a different runtime/compliance
    boundary. Growth alone is not that proof. [Enhancement] Record
    the decision and its trigger in the contract ("monolith until
    X"); extracting a service later is a Pivot with its own
    communication, deployment, monitoring, and data-consistency
    costs named up front — see `saga-distributed-workflows` for
    what distributed transactions then demand.
12. **Changing the contract is a Pivot.** New role, new state,
    schema change after lock: stop, update `docs/CONTRACT.md` +
    `docs/PROJECT.md` + `docs/BUILD-STATE.md`, list impacted chunks,
    migrations, and screens, owner approves, then code. Silent
    contract drift is how chunk four breaks chunk one.

## Checklist

- [ ] Contract document written and owner-approved before UI/endpoint code
- [ ] Entities, fields, relations, invariants, tenant key per record
- [ ] RBAC matrix complete, deny-by-default, destructive cells named
- [ ] Every status has a transition table with guards and audit entries
- [ ] API/IPC operations: input/output/errors/pagination/idempotency + examples
- [ ] Money, timezone, deletion, retention, audit rules locked
- [ ] Exports/reports named with fields and permissions
- [ ] Demo account per role; contract tests planned per rule
- [ ] Lock version recorded; changes route through Pivot

## Anti-patterns

- Screens first, schema improvised per form; status as a free string.
- Roles as a single `is_admin` boolean; permissions checked only in UI.
- Tenant isolation "added later"; queries without an owner scope.
- Contract living in chat; chunk four quietly redefines chunk one.
- Export endpoint with weaker permissions than the screen it exports.
- Microservices chosen for fashion or predicted scale, paying
  distributed-system costs before any measured need exists.
- Paid/terminal records editable because no transition table exists.

## Verify

1. Pick any screen action; point at the matrix cell and transition
   row that allow it. No cell, no action.
2. As the lowest role, attempt a forbidden action and a cross-tenant
   read against the real API: both rejected, both logged.
3. Attempt an illegal state move (edit a paid invoice): rejected
   with a plain error, record unchanged.
4. Retry a create/payment call with the same idempotency key: one
   record, one charge.
5. Contract version in BUILD-STATE matches `docs/CONTRACT.md`; last
   change shows a Pivot entry with impact list.
6. Architecture decision names its split trigger; if services exist,
   each one points at the measured problem it solved, not a forecast.

## Source

Owner request (Shahidul, 2026-12-25) after external audit simulation:
CRM/full-stack builds lacked a schema-and-auth lock phase, so UI chunks
broke when data rules arrived late. Standards-based specifics
(deny-by-default matrix, tenant scoping, idempotency, contract tests)
marked [Enhancement]; enforcement mechanics live in
`backend-auth-rbac` and `database-schema-migrations`.
Architecture-shape rule merged 2026-12-26 from JavaScript Mastery
reel (monolith vs microservices, posted 2026-12-21): start with one
codebase, split only for proven independent scale/deploy/team needs;
split-trigger recording marked [Enhancement].
