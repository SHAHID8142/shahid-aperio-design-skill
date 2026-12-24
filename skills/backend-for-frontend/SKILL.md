---
name: backend-for-frontend
description: Split one shared API into a backend-for-frontend per client when unlike frontends (mobile app vs web dashboard) over-fetch, under-fetch, or break each other on every change. Use when designing APIs for multiple clients, fixing bloated mobile payloads or chatty dashboard calls, or decoupling frontend teams that keep colliding on one endpoint.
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
9. **[Enhancement] Cache at the BFF, keyed to the client shape.** Screen-shaped responses cache well (per user, per version). Invalidate from shared-service events, and never serve one client's cached shape to another.
10. **[Enhancement] Consider field selection before splitting.** If the only problem is payload size, GraphQL or sparse fieldsets (`?fields=`) on one API may fix over-fetching without new services. Reach for BFFs when aggregation, auth, versioning, or team coupling — not just field count — is the pain.
11. **[Enhancement] Shared-service contracts still couple the teams.** BFFs decouple response shapes, not the domain. A breaking change in a shared service still hits both BFFs, so shared contracts get versioning and consumer tests too; do not promise total independence.

## Checklist

- [ ] Per-client data needs written down; the shape mismatch is real, not assumed
- [ ] One BFF per unlike frontend, both over the same shared services
- [ ] Mobile responses trimmed to what screens show; dashboard responses rich and pre-joined
- [ ] No pricing, permission, or validation logic duplicated inside a BFF
- [ ] Auth, rate limits, caching, and versioning decided per BFF [Enhancement]
- [ ] Field-selection alternative considered and rejected for a stated reason [Enhancement]

## Anti-patterns

- One shared endpoint growing a `?client=mobile` flag and conditional fields until nobody dares change it.
- Two BFFs each reimplementing checkout pricing "just for display", then disagreeing in production.
- A BFF that is a pure pass-through proxy adding latency and a deploy pipeline but no shaping.
- Splitting into BFFs for a single client or plain CRUD because the pattern is trendy [Enhancement].
- Letting the mobile BFF return dashboard-sized payloads "in case the app needs them later".

## Verify

1. Capture the mobile home-screen response: only fields the screen renders, one call (or a stated small number), payload size recorded.
2. Add a dashboard-only field end to end: mobile response diff is empty, mobile release not required.
3. Change a price rule in the shared service: both clients show the new price with no BFF code change.
4. Call each BFF without its client's credentials: refused; the other client's token does not work either [Enhancement].
5. Count running services and owners: every BFF has a team that deploys and monitors it.

## Source

Distilled from CodeCupps Facebook reel (posted 2026-12-15, https://www.facebook.com/reel/1854646239016338/), transcript read via connector 2026-12-24; one clause of the transcript was garbled and nothing was built on it. Rewritten in own words. Gaps in the source (auth, versioning, caching, field-selection alternatives, residual coupling, when not to split) filled as standards additions marked [Enhancement].
