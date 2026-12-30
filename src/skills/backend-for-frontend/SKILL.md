---
name: backend-for-frontend
description: Split shared APIs into a backend-for-frontend per client to stop over-fetching. Use for mobile vs web APIs or colliding teams.
---

# Backend for frontend

One API serving unlike clients serves neither well: the phone downloads fields it never shows, or the dashboard fires a dozen calls to assemble one screen. Give each frontend its own thin backend that shapes data for that client, over the same shared services underneath.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Two or more unlike clients (mobile app, web dashboard, TV, partner integration) share one API and their data needs clearly differ.
- Mobile payloads carry fields only the dashboard uses, or the dashboard makes many calls per screen to fill gaps the shared API leaves.
- A change for one client keeps bloating, slowing, or breaking the other client's responses.
- Separate frontend teams queue behind each other waiting on shared-endpoint changes.

**Do NOT use when:** there is one client, or simple CRUD where every client wants roughly the same shape — a single API is cheaper [Enhancement]. Screen layout and data-state design stay with `dashboard-overview` and `state-management`; what must never ship to the browser stays with `app-security-hardening`.

## Rules

1. **Name the mismatch before splitting.** Write down, per client, what each screen actually needs. If the phone uses 6 fields and the dashboard uses 40, one response shape cannot be right for both — that gap is the justification, not fashion.
2. **One BFF per frontend, shared services below.** Each client gets its own backend-for-frontend; both call the same underlying domain services, database, and business rules. The split is at the edge, not a fork of the product.
3. **Each BFF aggregates and shapes for its client.** The mobile BFF returns one small response per screen, pre-joined and trimmed. The dashboard BFF returns the rich, wide response its tables and charts need. Neither client assembles or discards much.
4. **Frontend teams change their own BFF freely.** Adding a field for the dashboard touches only the dashboard BFF; the mobile response is byte-for-byte unchanged, so no cross-client regression test or release coordination is needed for shape changes.
5. **Business logic stays in the shared services.** Pricing, permissions, validation, and state transitions live once, below both BFFs. A BFF composes, formats, and filters; the moment it decides what something costs or who may do it, the two clients will drift apart.
6. **Count the cost honestly.** Every BFF is another service to deploy, monitor, secure, and keep patched. Two BFFs over shared services is a fair trade for real client divergence; a BFF per screen or per minor variant is maintenance debt.
7. **[Enhancement] Auth and session are per-BFF concerns.** Each BFF authenticates its own client type (mobile token flow vs dashboard cookie session), enforces its own rate limits, and never trusts the other BFF's session. Authorization decisions still come from the shared services (see `app-security-hardening`).
8. **[Enhancement] Version each BFF with its client.** Mobile apps in the wild lag behind, so the mobile BFF keeps old response versions alive until forced upgrade; the dashboard BFF can move with each web deploy. Versioning policy differs per client — that is a feature of the split, not an oversight.
9. **[Enhancement] Cache at the BFF with explicit TTL & staleness contracts (`#25` C12).** Screen-shaped responses cache per client, per user, per version. Document explicit cache TTL, max acceptable staleness, invalidation trigger, and stale-while-revalidate boundaries per cached endpoint, and never serve one client's cached shape to another (`#25` C12).
10. **[Enhancement] Consider field selection before splitting.** If the only problem is payload size, GraphQL or sparse fieldsets (`?fields=`) on one API may fix over-fetching without new services. Reach for BFFs when aggregation, auth, versioning, or team coupling — not just field count — is the pain.
11. **[Enhancement] Shared-service contracts still couple the teams.** BFFs decouple response shapes, not the domain. A breaking change in a shared service still hits both BFFs, so shared contracts get versioning and consumer tests too; do not promise total independence.
12. **Many services behind clients: one API gateway entry point, not 50 addresses.** When clients would otherwise call many backend services directly — each with its own address, auth check, rate limit, and logging, and any backend change able to break clients — put an API gateway in front: one entry point routing by path to the right service, centralising token validation, rate limiting, TLS termination, and logging/metrics, and aggregating fan-out calls into one client response where a screen needs several services. A gateway is not a load balancer (which spreads traffic across copies of one service; a gateway routes to different services and adds edge logic) and not a BFF (which shapes data per client; the two compose — gateway at the edge, BFF per client behind it). Run multiple gateway instances behind a load balancer so it is not a single point of failure. [Enhancement: do not add a gateway in front of a monolith or one service — it is then pure latency and upkeep; keep business logic out of the gateway, same drift rule as BFFs; internal service-to-service calls do not route through the public gateway.]

## Checklist

- [ ] Per-client data needs written down; the shape mismatch is real, not assumed
- [ ] One BFF per unlike frontend, both over the same shared services
- [ ] Mobile responses trimmed to what screens show; dashboard responses rich and pre-joined
- [ ] No pricing, permission, or validation logic duplicated inside a BFF
- [ ] Auth, rate limits, per-endpoint cache TTL/staleness contracts, and versioning decided per BFF [Enhancement]
- [ ] Field-selection alternative considered and rejected for a stated reason [Enhancement]
- [ ] Many-service backends: clients call one gateway entry point (routing/auth/rate-limit/TLS/logging centralised), gateway replicated behind a load balancer, no business logic in it

## Anti-patterns

- One shared endpoint growing a `?client=mobile` flag and conditional fields until nobody dares change it.
- Two BFFs each reimplementing checkout pricing "just for display", then disagreeing in production.
- A BFF that is a pure pass-through proxy adding latency and a deploy pipeline but no shaping.
- Splitting into BFFs for a single client or plain CRUD because the pattern is trendy [Enhancement].
- Letting the mobile BFF return dashboard-sized payloads "in case the app needs them later".
- Mobile app hard-coding dozens of service addresses, each service re-implementing auth/rate-limit/logging.
- A single gateway instance as the only door to every service — one failure, whole product down.

## Verify

1. Capture the mobile home-screen response: only fields the screen renders, one call (or a stated small number), payload size recorded.
2. Add a dashboard-only field end to end: mobile response diff is empty, mobile release not required.
3. Change a price rule in the shared service: both clients show the new price with no BFF code change.
4. Call each BFF without its client's credentials: refused; the other client's token does not work either [Enhancement].
5. Count running services and owners: every BFF has a team that deploys and monitors it.
6. With a gateway: client config holds one base address; an invalid token and an over-limit burst are refused at the gateway before any service is hit; killing one gateway instance leaves traffic flowing.

## Source

Merged 2026-12-26 from Java & AI Learning Hub Facebook reel (posted 2026-11-24, https://www.facebook.com/reel/4747013725621681/), full transcript read via connector; no caption returned, on-screen text not separately read. Rule 12 keeps the API-gateway lesson (single entry point, routing, central auth/rate-limit/TLS/logging, aggregation, gateway vs load balancer vs BFF, replicated instances); named products (Kong, AWS API Gateway, Nginx, Spring Cloud Gateway) not prescribed. Monolith exclusion, no-business-logic, and internal-traffic boundaries [Enhancement].

Distilled from CodeCupps Facebook reel (posted 2026-12-15, https://www.facebook.com/reel/1854646239016338/), transcript read via connector 2026-12-24; one clause of the transcript was garbled and nothing was built on it. Rewritten in own words. Gaps in the source (auth, versioning, caching, field-selection alternatives, residual coupling, when not to split) filled as standards additions marked [Enhancement].
Harun R. Rayhan Batch 1 explicit cache TTL & staleness contracts (`#25` C12, 2026-12-30).
