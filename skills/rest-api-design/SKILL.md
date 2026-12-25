---
name: rest-api-design
description: Design REST APIs with predictable URLs, status codes, one error shape. Use when creating endpoints, pagination, or versioning.
---

# REST API design

A good REST API is guessable: once a developer has seen one endpoint, the
rest follow the same pattern, and behaviour can be predicted without opening
the docs. The eight points below are conventions, not laws — consistency
within your API matters more than any single choice.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Creating a new API or adding endpoints to an existing one.
- Reviewing URL structure, HTTP method usage, status codes, or error
  response shapes.
- Planning API changes, versioning, pagination, or rate limiting.

**Do NOT use when:** the interface is GraphQL/RPC/queues, or the work is
only consuming someone else's API client-side. Live-update transport
choice (polling/SSE/WebSocket) is rule 14 here; chat/presence UX is
`collaboration-multiplayer`, notification inbox is
`notifications-and-activity-feeds`. For securing endpoints, pair with
`app-security-hardening`.

## Rules

1. **Design around resources, not actions.** URLs name things (orders,
   users, invoices); the HTTP method supplies the verb. An endpoint list
   that reads as a set of nouns is predictable; one full of action names
   (`/getOrder`, `/deleteUserNow`) forces clients to memorise every route.
2. **Make URLs predictable.** Consistent plural nouns, consistent nesting
   for ownership (`/customers/{id}/orders`), and the same pattern for every
   resource, so a developer who knows one route can guess the next.
3. **Use HTTP methods for their intended purpose.** `GET` reads and changes
   nothing, `POST` creates, `PUT`/`PATCH` updates, `DELETE` removes. Never
   mutate state on a `GET`, and never hide a delete inside a `POST` when
   `DELETE` says it plainly.
4. **Return meaningful status codes.** Success, client error, and server
   error are distinguishable from the code alone: created is not the same
   as OK, not-found is not a generic failure, and a validation problem is
   not a 500. Clients branch on codes; make the codes worth branching on.
5. **Keep one consistent error response shape.** Every error, from every
   endpoint, carries the same fields (for example a machine-readable code,
   a human-readable message, and field-level detail where relevant), so
   clients write one error handler instead of one per endpoint.
6. **Not everything belongs in the URL path.** The path identifies the
   resource; filtering, sorting, and pagination belong in query parameters,
   and data being created or updated belongs in the request body. Cramming
   options into path segments makes routes brittle and unguessable.
7. **Treat API changes carefully.** Existing clients depend on current
   routes, fields, and codes. Prefer additive changes; when a breaking
   change is unavoidable, version it and give clients a migration path
   instead of silently changing behaviour under them.
8. **Keep formats consistent across endpoints.** Same naming style, same
   date/number/ID representations, same envelope (or none) everywhere. A
   field called one thing on one endpoint and another elsewhere is a bug
   clients have to code around.
9. **[Enhancement] Authenticate and authorise every endpoint.** No endpoint
   is safe by obscurity: check identity and permission server-side on each
   request, including reads (see `app-security-hardening`).
10. **[Enhancement] Paginate every list.** List endpoints accept page/cursor
    parameters, cap the page size, and return enough metadata to fetch the
    next page; never return an unbounded collection.
11. **[Enhancement] Make unsafe retries idempotent.** Where a client may
    retry a create or a payment after a timeout, accept an idempotency key
    so the retry returns the original result instead of duplicating it
    (see `payment-idempotency-and-ledger`).
12. **[Enhancement] Rate-limit and say so.** Enforce per-client limits and
    return the limit state in headers plus a clear too-many-requests
    response (429 with retry guidance), so well-behaved clients can back
    off instead of hammering. Algorithm choice is rule 16.
13. **[Enhancement] Publish a versioning and deprecation policy.** State how
    versions are named, how long old versions live, and how deprecation is
    announced, before the first breaking change forces the question.
14. **Pick the simplest live-update transport that fits.** Polling (client
    re-checks on a timer) wastes requests and delays updates — only for
    slow-changing data or a fallback. Long polling (server holds the
    request until an update, client immediately re-asks) cuts empty checks
    but still costs a request per update. Server-Sent Events (one
    connection, server pushes one-way) fit live scores, notifications, and
    progress. WebSockets (one connection, both sides send anytime) fit
    chat, multiplayer, and frequent two-way traffic. Direction and
    frequency decide, not fashion: one-way never needs a socket.
15. **[Enhancement] A live connection is a contract, not a demo.**
    Authenticate the connection and authorise every channel/topic
    server-side (a socket must not leak another tenant's events);
    heartbeat/ping and proxy timeouts named; client reconnects with
    backoff + jitter and resumes from a last-event cursor/sequence so
    missed updates replay or trigger a refetch, never silently vanish;
    events carry IDs so duplicates dedupe and ordering is checkable;
    slow consumers get backpressure or disconnect, not unbounded buffers;
    multiple server instances fan out via pub/sub, not memory. Test:
    kill the connection mid-stream, reconnect, and prove no lost or
    duplicated update and no cross-tenant event.

16. **Limit by behaviour, not by the clock.** A fixed-window counter
    (N requests per clock minute) lets a client spend the full allowance
    at the end of one window and again at the start of the next — double
    the intended burst in seconds. Prefer a token bucket per client:
    tokens refill continuously at the sustained rate, each request spends
    one, an empty bucket is throttled, and bucket size is the deliberate
    burst allowance. Store bucket state (token count + last-refill time)
    in shared storage (for example Redis), never per-instance memory, or
    every backend node grants its own allowance. [Enhancement] Key the
    bucket by the right identity (account/API key first, IP as a coarse
    outer layer — shared NATs punish IP-only limits), make refill/consume
    atomic so concurrent requests cannot double-spend, decide fail-open vs
    fail-closed when the store is down (fail closed for expensive/abusable
    endpoints, named in the contract), and never rate-limit health checks
    or your own internal traffic into an outage. Login throttling is
    `login-bot-defence`; abuse caps are `app-security-hardening`.

17. **[Enhancement] Responses are allowlisted; errors leak nothing.**
    Serializers return only fields the client needs — never password
    hashes, internal IDs/flags, or other users' data. Client errors
    carry a generic message plus correlation ID; stack traces, SQL,
    and file paths stay server-side (itself redacted).

18. **Observable behaviour is the contract; idempotency depth
   (Addy Osmani audit).** Clients depend on what they can observe —
   field order, error text, timing, undocumented fields — so expose
   deliberately, prefer addition over modification, and treat
   "internal" leaks as commitments. Type the boundary where the stack
   allows [Enhancement]: discriminated unions for variants, distinct
   ID types so a user-id cannot pass as an order-id, separate input
   and output shapes. Idempotency (rule 11) done fully: key derived
   from the intent, stable across retries, different per intent;
   claim atomically (check-then-act is a race); same key + different
   body fails loudly, never serves the first response; decide what
   an in-flight duplicate receives; record intent before calling
   out, because timeout = unknown outcome, not failure; retain keys
   longer than the longest retry/replay/dispute path.

## Checklist

1. URLs name resources; methods supply the verbs; no action-named routes.
2. URL patterns are predictable and identical in shape across resources.
3. `GET` never mutates; create/update/delete use their intended methods.
4. Status codes distinguish created / OK / not-found / validation /
   server error.
5. One error shape across all endpoints, with machine-readable code.
6. Path = identity, query = filter/sort/page, body = data.
7. Formats (names, dates, IDs, envelope) consistent everywhere.
8. Every endpoint authenticates and authorises server-side.
9. Lists paginate with a capped size; unsafe retries accept idempotency
   keys; rate limits use a token bucket (not fixed-window counters) in
   shared storage and are communicated with 429 + retry guidance.
10. Versioning/deprecation policy written down before a breaking change.
11. Live transport matches direction/frequency (poll/long-poll/SSE/
    WebSocket); connection auth, reconnect+resume, dedupe proven.

12. Observable surface deliberate; idempotency key intent-derived, atomic claim, payload-guarded, retention > longest replay.

## Anti-patterns

- **Verb URLs** (`/createOrder`, `/fetchUsers`): every route must be
  memorised; nothing is guessable.
- **Everything returns 200** with success buried in the body: clients cannot
  branch, monitors cannot alert, caches cannot help.
- **A different error shape per endpoint:** error handling multiplies across
  every client.
- **Mutating on GET:** prefetchers, crawlers, and retries trigger changes
  nobody asked for.
- **Options crammed into the path:** filter values as path segments make
  routes explode and break predictability.
- **Silent breaking changes:** renaming a field or changing a code under
  live clients; the breakage is discovered by users, not by you.
- **Unbounded list responses:** one request returns the whole table as data
  grows.
- **WebSocket for one-way updates:** socket state, scaling, and reconnect
  complexity bought for data SSE or polling already serves.
- **Fixed-window rate counters:** full allowance at window end plus full
  allowance at window start doubles the burst the limit was meant to stop.
- **Per-instance limiter memory:** N backend nodes silently multiply every
  client's allowance by N.
- **Polling every second for live data:** empty requests at scale, updates
  still late; the timer is not a transport design.
- **Unauthenticated channels:** anyone who guesses a topic name receives
  another user's live events.

## Verify

1. Guessability test: given one resource's routes, a developer unfamiliar
   with the API predicts the routes for another resource — fetching one
   order, deleting it, and the response for an order that never existed
   (404) — without reading docs. Predictions match the implementation.
2. Exercise each method and confirm status codes: create, read, update,
   delete, not-found, validation failure, and unauthenticated request each
   return their distinct, meaningful code.
3. Trigger errors on several endpoints and diff the shapes: identical fields,
   only values differ.
4. Confirm a `GET` changes no state, list endpoints enforce a page-size cap,
   and a retried create with the same idempotency key creates one record.
5. Confirm rate-limit headers/response appear when limits are exceeded, and
   the versioning/deprecation policy is documented where clients look.
   Burst test: spend the full allowance, confirm the next request is 429
   with retry guidance, wait for refill, confirm requests pass again; run
   the same client against two backend instances and confirm one shared
   allowance, not one per instance.
6. Live transport: state direction/frequency and why this transport;
   disconnect mid-stream, reconnect, and confirm resume with no lost or
   duplicated events; attempt another tenant's channel and confirm refusal.

7. Idempotency depth test: same key + different body is refused;
   concurrent duplicates produce one effect; a timed-out call is
   reconciled from recorded intent, not retried blind.

## Source

Cloud X Berry reel, posted 2026-10-14:
https://www.facebook.com/reel/960174057144522/ — caption and chapter list
only were returned; no transcript was available, so the eight chapter
headings are restated as rules 1–8 in own words, softened from "laws" to
conventions, and no per-law detail beyond the headings is attributed to the
source. The guessability examples in Verify come from the caption. All
concrete examples and rules marked [Enhancement] are additions beyond the
source. Rule 14 merged 2026-12-25 from CodeCupps reel, posted 2026-12-19:
https://www.facebook.com/reel/1610796600814132/ — caption and transcript
both read; polling/long-polling/SSE/WebSocket selection restated in own
words. Flagged simplification: the reel recommends long polling for
"simple updates" without its per-update request cost at scale, and does
not cover reconnect, auth, or fan-out — rule 15 [Enhancement] adds those;
long polling is scoped here to fallback/simple cases, not a default.
Rule 16 merged 2026-12-25 from KodeKloud reel, posted 2026-08-05:
https://www.facebook.com/reel/2103763950521967/ — caption and media
summary read, no transcript returned; fixed-window boundary spike and
token-bucket refill restated in own words. Flagged: the caption's claim
that named large providers use this exact algorithm was not verified and
is not repeated as fact; bucket keying, atomicity, and fail-open/closed
choices are [Enhancement].
Addy Osmani `agent-skills` re-audit 2026-12-25 @702dac3 (MIT,
attributed; own words, nothing copied): merged rule above.
