---
name: rest-api-design
description: Design a REST API around resources with predictable URLs, correct HTTP methods and status codes, and one consistent error shape. Use when creating or reviewing API endpoints, URL structure, response formats, versioning, pagination, or error handling.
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

**Do NOT use when:** the interface is not HTTP/REST (GraphQL, RPC, queues),
or the work is only consuming someone else's API client-side. For securing
endpoints, pair with `app-security-hardening`.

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
    response, so well-behaved clients can back off instead of hammering.
13. **[Enhancement] Publish a versioning and deprecation policy.** State how
    versions are named, how long old versions live, and how deprecation is
    announced, before the first breaking change forces the question.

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
   keys; rate limits are enforced and communicated.
10. Versioning/deprecation policy written down before a breaking change.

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

## Source

Cloud X Berry reel, posted 2026-10-14:
https://www.facebook.com/reel/960174057144522/ — caption and chapter list
only were returned; no transcript was available, so the eight chapter
headings are restated as rules 1–8 in own words, softened from "laws" to
conventions, and no per-law detail beyond the headings is attributed to the
source. The guessability examples in Verify come from the caption. All
concrete examples and rules marked [Enhancement] are additions beyond the
source.
