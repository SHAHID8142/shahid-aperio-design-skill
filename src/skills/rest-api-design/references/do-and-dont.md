# REST API design — do and don't

The source presents eight "laws"; treat them as conventions. Consistency
inside your API beats any single choice, and the test is guessability: a
developer who has seen one endpoint can predict the rest without docs.

**Do:** Name resources in URLs and let methods carry the verb, with one
pattern everywhere.

```text
GET    /orders          list (paginated)
POST   /orders          create        → 201
GET    /orders/{id}     read one      → 200, or 404 if it never existed
PATCH  /orders/{id}     update
DELETE /orders/{id}     remove
GET    /orders?status=paid&sort=-created_at&page=2
```

**Don't:** Encode actions in route names or return 200 for everything.

```text
POST /createOrder        GET /deleteOrder?id=7   (mutates on GET)
POST /fetchOrders        → 200 {"ok": false, "error": "..."}  for every failure
```

**Why:** Resource URLs plus intended methods make behaviour predictable:
`GET` one order reads it, `DELETE` removes it, a never-existing order is a
404. Verb routes and universal 200s force clients to memorise every route
and parse bodies to learn whether anything worked. (Examples here are
[Enhancement] illustrations; the source returned chapter headings only.)

## Errors and formats

**Do:** One error shape on every endpoint — machine-readable code,
human-readable message, field detail where relevant — and consistent field
names, date/ID formats, and envelope across all responses.

**Don't:** Invent a new error structure or naming style per endpoint.

**Why:** Clients write one error handler and one parser; inconsistency is a
tax on every consumer, forever.

## Where things belong

**Do:** Path identifies the resource; query parameters filter, sort, and
paginate; the body carries data being created or updated.

**Don't:** Cram filter options into path segments
(`/orders/paid/last-week/by-date`).

**Why:** Path segments are identity. Options in the path explode the route
table and break the predictable pattern clients guess from.

## Change carefully [Enhancement detail]

**Do:** Prefer additive changes; version breaking changes; publish how long
old versions live and how deprecation is announced. Authenticate and
authorise every endpoint server-side, paginate lists with a capped size,
accept idempotency keys for unsafe retries, and communicate rate limits in
headers with a clear too-many-requests response.

**Don't:** Rename fields, change status codes, or drop routes under live
clients without versioning or notice.

**Why:** Clients are compiled against your current behaviour. Silent
breakage is discovered by users; a stated policy turns change into a
migration instead of an outage.

## Live-update transport

**Do:** Match transport to direction and frequency — polling for
slow-changing data, long polling as a simple/fallback path, SSE for
server-to-client push (scores, notifications, progress), WebSockets only
when both sides send frequently (chat, multiplayer). Authenticate the
connection, authorise each channel, reconnect with backoff and resume
from a cursor, dedupe by event ID. [Enhancement contract]

**Don't:** Open a WebSocket for one-way data, poll every second and call
it realtime, or let a guessed channel name subscribe to another user's
events.

**Why:** Each step up (poll → long-poll → SSE → socket) buys latency with
connection state, scaling, and failure modes. Pay only for the direction
and frequency the feature actually has; an unauthenticated live channel
is a data leak with good latency.

## Rate limiting

**Do:** Token bucket per client — continuous refill at the sustained
rate, bucket size as the named burst allowance, state (count +
last-refill) in shared storage so all backend instances enforce one
allowance. Answer excess with 429 + retry guidance and limit headers.

**Don't:** Fixed-window clock counters (full spend at window end + full
spend at window start = double burst), per-instance in-memory counters
(allowance multiplies by node count), or IP-only keys that punish shared
networks. [Enhancement keying/failure choices]

**Why:** Limits exist to bound burst and sustained load. Clock windows
bound neither at the boundary, and local memory bounds nothing once the
service scales past one instance.

## Bad vs Good

Bad: `/getUserOrders`, deletes via GET, 200-with-error-body, three error
shapes, unbounded lists, fields renamed in place.
Good: predictable resource routes, methods used as intended, meaningful
status codes, one error shape, filters in query, paginated lists,
versioned breaking changes — guessable without docs.

## Quick test

1. Unfamiliar developer guesses another resource's routes, including the
   404 case, without docs; guesses match.
2. Create/read/update/delete/not-found/validation/unauthenticated each
   return their distinct status code.
3. Errors from several endpoints share identical shape.
4. GET mutates nothing; page size is capped; retried create with the same
   idempotency key makes one record; rate-limit response is clear.
5. Burst past the allowance: 429 with retry guidance; after refill,
   requests pass; two instances share one allowance.
6. Live transport disconnect/reconnect resumes with no lost/duplicated
   events; another tenant's channel is refused.

## Observable contract + idempotency depth (Addy Osmani audit, MIT)

**Do:** expose deliberately, add rather than modify, derive keys
from intent, claim atomically, guard payload, record before calling.
**Don't:** leak internals clients will depend on, check-then-act,
or treat a timeout as proof nothing happened.
**Why:** retries and undocumented dependencies are where APIs
double-charge and break consumers without a version bump.

```text
Bad:  key = random per attempt; retry creates a second order
Good: key = intent id; same key+body replays, different body refused
```
