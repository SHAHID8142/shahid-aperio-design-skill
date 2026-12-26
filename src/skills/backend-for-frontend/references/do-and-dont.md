# Backend for frontend — do and don't

**Do:**

- Give each unlike frontend (mobile app, web dashboard) its own backend-for-frontend over the same shared services.
- Let each BFF aggregate and shape: small, screen-ready responses for the phone; rich, wide responses for the dashboard.
- Keep pricing, permissions, and validation in the shared services; BFFs compose and format only.
- Let each frontend team evolve its BFF's responses without coordinating a release with the other client.
- Decide auth, versioning, caching, and rate limits per BFF, matched to how that client ships and signs in. [Enhancement]

**Don't:**

- Force one response shape on clients with unlike needs, then patch it with client flags and conditional fields.
- Duplicate business rules into each BFF "for convenience" until the clients disagree.
- Build a BFF that only proxies calls through unchanged — that is latency and upkeep with no shaping benefit.
- Split for one client or simple CRUD, or before trying field selection when payload size is the only problem. [Enhancement]

**Why:**

A shared API for unlike clients always compromises: either the phone over-fetches fields it never renders (slow, costly on mobile data), or the dashboard under-fetches and fires many calls per screen. Worse, every change couples the clients — a field added for the dashboard bloats every phone response, and both teams must test and ship together. A BFF per frontend removes the shape coupling while the shared services below keep one source of truth for the business. The price is real: more backends to deploy, secure, and monitor, and shared-service contract changes still reach both BFFs. [Enhancement]

## Bad vs Good

Bad: one endpoint for everyone, growing flags.

```http
GET /api/orders?client=mobile&include=analytics,exports,auditTrail
-> phone receives 40 fields, renders 6; dashboard still needs 5 more calls
```

Good: one BFF per client, same services underneath.

```http
GET mobile-bff /home        -> { balance, nextOrder }            (one small call)
GET dashboard-bff /overview -> { orders, analytics, auditTrail } (one rich call)
both -> shared order/pricing services (rules live once)
```

## Quick test

Add a dashboard-only field and diff the mobile response: it must be unchanged. Then change a pricing rule in the shared service and confirm both clients pick it up with no BFF edit. If either check fails, the split is in the wrong place.

## When not to split [Enhancement]

One client, similar clients, or plain CRUD: keep one API. If over-fetching is the only pain, GraphQL or sparse fieldsets may solve it without new services. Split when aggregation, auth/session differences, versioning cadence, or team coupling — not fashion — demand it.

## API gateway vs BFF vs load balancer

**Do:** clients call one gateway address; it routes by path to services and centralises token validation, rate limiting, TLS termination, and logging/metrics; aggregate fan-out into one response where a screen needs several services; run multiple gateway instances behind a load balancer. Compose with BFFs (gateway = edge door, BFF = per-client shaping behind it).

**Don't:** let the mobile app hard-code every service address with per-service auth/limits/logging; run one gateway instance as a single point of failure; put pricing/permission logic in the gateway; add a gateway in front of a monolith or single service [Enhancement].

**Why:** direct-to-every-service couples clients to backend topology — every service re-implements edge concerns and any backend change can break shipped apps. A load balancer only spreads traffic across copies of one service; a gateway routes to different services and adds edge logic.

Bad: `app -> users:443, orders:443, payments:443 ...` (50 addresses, 50 auth checks).
Good: `app -> gateway /users /orders /payments -> services` (one address, edge rules once, gateway replicated).

Quick test: grep client config for service hostnames — only the gateway remains; invalid token refused at gateway; kill one gateway instance, requests still succeed.
