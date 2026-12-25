---
name: app-security-hardening
description: Harden web apps so cloning the frontend yields only the front — no secrets in bundle. Use before public launch or bundle audits.
---

# App security hardening

The frontend is public by definition; anything valuable lives server-side.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Preparing a vibe-coded or AI-built app for public launch.
- Auditing what a shipped bundle, API, or page source exposes.
- Deciding what must move server-side before charging money.

**Do NOT use when:** sign-in screen design (use `auth-and-login-screens`), permission prompt timing (use `permission-prompts`), or share-link exposure (use `share-dialog-safety`).

## Rules

1. **Business logic server-side.** Pricing, entitlement, and paid-feature checks run on the server; the browser only renders the verdict. A client-side `isPro` flag is decoration, not enforcement.
2. **Secrets never ship.** API keys, AI prompts, and admin credentials stay server-side; the frontend calls your own authenticated proxy, never the provider directly with a key.
3. **Bundle hygiene.** No public source maps in production, comments and debug logs stripped from the build, admin and unreleased features excluded from shipped code (not merely hidden).
4. **APIs behind sign-in.** Every non-public route requires authentication; public routes are an explicit allowlist, reviewed per release.
5. **Rate-limit and cap.** Per-account/IP rate limits on APIs so scraping is slow and visible; cap how much data one request returns (pagination maximums enforced server-side).
6. **Internal docs stay internal.** API documentation, debug endpoints, and staging URLs are not publicly reachable or linked from the shipped app.
7. **Legal layer.** Terms ban copying/scraping, copyright notice on site and code, dated commits kept as proof of prior creation. [Enhancement] This deters and documents; it does not technically prevent cloning — never present it as protection.
8. **Honest threat model.** [Enhancement] Hardening slows copying and protects revenue logic; the visible UI can always be rebuilt. Spend effort on server value (data, logic, service), not on obfuscating markup.

- **Account-attack limits.** Failed-attempt limits/lockout, admin two-factor mandatory, sessions expire after inactivity, passwords hashed with a modern KDF never stored as text (merged from Mindset Affiliates reel, 2026-12-21). [Enhancement] Hashing means Argon2id/bcrypt/scrypt with per-user salt via a maintained auth library, never hand-rolled.


- **Never trust the client; server truth confirms (merged from Design Motion reel, posted 2026-07-31, on-screen text read 2026-12-24).** Client-side validation is fast feedback only; the server re-checks everything, including who is logged in, and the database write is atomic — all of it or none. Confirmation shown to the user comes from the server's response, not local assumption. Conflict resolved: the source shows optimistic UI inside an order flow; in SADS optimism stays scoped to safe/reversible actions (`perceived-performance` rule 2) and order/payment success is only ever server-confirmed.


- **API access control in depth (merged from Cloud X Berry reel, posted 2026-11-25, transcript partial — cut off at mistake 5 of 10, remainder not attributed).** Hiding a feature in the UI is not security; attackers call the backend directly, so the backend verifies identity and permission on every request: who is requesting, what action, on which resource. Users must not reach data, actions, or fields (roles, pricing) beyond their permission. Validate the whole journey, not just single endpoints, so steps cannot be skipped to claim rewards (cart → pay → reward). Do not blindly trust external APIs (payments, auth, data): validate their responses and tokens on your side so a compromised provider does not compromise you. SSRF guard: never let user input choose URLs your server fetches without an allowlist and private-address blocking. [Enhancement] The caption also names rate limiting, input validation, sensitive-data exposure, and misconfiguration; those are covered by rules above and `auth-and-login-screens`, and are not credited as extracted detail.


- **Protect the origin behind the CDN (merged from The Faction Group LLC reel, posted 2026-08-17, caption only — diagnosis read, no remediation returned).** A CDN/WAF only protects traffic that goes through it; an attacker who finds the real origin IP bypasses WAF, DDoS, and bot filtering entirely. Origin IPs leak through DNS history, email headers, and misconfigured subdomains — audit those. A CDN is an architecture to configure, not a switch to flip. [Enhancement] Remediation (ours, not the source's): restrict origin ingress to the CDN's published IP ranges or use authenticated origin pull / a tunnel, rotate an origin IP that has already leaked, and send mail from separate infrastructure so headers never name the origin.


- **Signup abuse defence (merged from Harun R. Rayhan reel, posted 2026-09-02, Bengali caption only).** Rate-limit signup and auth endpoints — in the source case it contained a fake-signup attack's damage — and audit your own app for the controls before an attack, not after. Flagged gap: the source's IP banning is incomplete as stated; shared NAT/carrier IPs, dynamic addresses, and IPv6 rotation make permanent bans cause collateral lockouts while remaining easy to evade. [Enhancement] Frame bans as temporary and escalating, layered with CAPTCHA (with an accessible alternative), email verification, and device/behaviour signals; see `login-bot-defence` and `auth-and-login-screens`.

- **Five-hole pre-launch test (merged from hayder.developer reel, posted
  2026-10-31, caption only — no transcript returned).** Before shipping a
  vibe-coded app, prove each hole closed, not assumed: (1) database not
  open — anonymous/anon-key access reads nothing private, row-level rules
  deny by default (`database-schema-migrations`, `backend-auth-rbac`);
  (2) file storage not public — private buckets, signed/expiring URLs,
  listing disabled; (3) login cannot be skipped — protected routes and
  APIs refuse unauthenticated calls server-side, not just hidden UI
  (rule 4); (4) no secret keys in the frontend (rule 2); (5) AI/spend
  endpoints rate-limited and capped per account, so one abuser cannot
  burn the provider bill (rule 5). [Enhancement] Run it as an
  unauthenticated outsider with only the public URL and bundle; any hole
  reachable that way blocks launch. The reel's gated checklist/prompt
  offer was not taken; a prompt is not a substitute for these checks.

- **Key classification and public prefixes (owner security file,
  2026-12-25, corrected).** Anything under `NEXT_PUBLIC_`/
  `REACT_APP_`/`VITE_`/`EXPO_PUBLIC_` is public by design. Supabase
  service-role, Stripe secret, DB URL, OAuth/JWT secrets: server
  only. Anon/publishable keys client-side only with tested row-level
  policies (enabled ≠ correct; test as anon). A committed or bundled
  secret is burned: rotate it, moving to env vars alone fixes
  nothing; report secret names/locations only, never values.
- **Injection is a launch blocker.** Parameterised queries only
  (including search/filter/login and ORM raw fragments; identifiers
  allowlisted, never interpolated). Context output-encoding
  everywhere; sanitiser allowlist only for rich HTML. Test injection
  in usernames, bios, comments, filenames, search.
- **Business-logic abuse cases.** Tampered price/quantity/discount
  in the request body, negative amounts, discount stacking,
  promo/referral reuse, self-referral, trial restart — server
  recomputes and refuses. Cap feature abuse beyond auth: messaging
  spam, upload storage-fill quota, promo/referral limits.
- **Internal-exposure probes + re-review.** Probe `/.env`, `/.git`,
  DB admin panels, internal Swagger/OpenAPI; health endpoints return
  minimal payload (no versions/system info) without breaking
  monitoring. Re-run the attacker review after any major feature;
  report vulnerability / location / exploit path / fix, data-theft
  first.
- **Field-level and bulk authorization.** Read allowlists per role
  (serializer/expand/GraphQL fields), write allowlists against mass
  assignment including aliases, per-item checks on bulk/batch/export,
  aggregate bulk-read caps per actor across equivalent routes, and
  search/sort/filter oracles treated as data access.
- **Files, parsers, interpreters.** Traversal including symlink,
  encoded, and rooted components; zip-slip; XXE; unsafe
  deserialization; caller-selected targets as opaque IDs; one
  file-type decision from decoded content with nosniff and
  attachment; uploads outside script-handler roots; CSV/formula
  injection; argv option injection (`--` marker), NoSQL operator
  objects, template/expression source from input, output-context
  encoding (HTML escape is not script/URL/CSS encoding).
- **SSRF and client-side depth.** Classify the parsed binary
  address (loopback/private/link-local/mapped IPv6/non-decimal),
  connected address must equal approved address (DNS rebinding),
  strip credentials on redirect host/scheme change, derived fetches
  (PDF/preview renderers) under the same policy, stored webhook
  destinations rechecked per delivery. Client: DOM XSS sources,
  prototype pollution, postMessage exact origin+source, cross-site
  WebSocket origin, service-worker/cache identity across account
  switch, sanitizer as last transform, user bytes on an untrusted
  origin, analytics/replay masked before capture.
- **Cache, host, crypto binding.** Unkeyed input must not poison
  cache; private responses never shared-cached; host/forwarded
  headers trusted only from the edge that sets them; public-path
  allowlists match exact canonical segments; routes outside the
  auth layer are findings. Crypto binds context (tenant/purpose/key
  version), verified object is the consumed object, algorithm
  allowlist only, failure never falls back to no-crypto.
- **Input-to-cost table.** For each expensive path record earliest
  size/cardinality limit, work before auth, fan-out, persistence,
  shared pool, cleanup owner, recovery. Check superlinear parsing,
  decompression amplification after every expansion, unbounded
  buffering/cardinality, detached work after cancellation, quota
  escape via attacker-chosen dimension, retry storms. Validate by
  analysis and small fixtures, never stress tests. [Enhancement]

## Checklist

- [ ] Paid/entitlement checks verified server-side with a tampered client
- [ ] Bundle searched: no keys, prompts, source maps, debug logs, admin code
- [ ] Every API route authenticated or on the public allowlist
- [ ] Rate limits and response caps enforced server-side
- [ ] Terms, copyright notice, dated commit history in place
- [ ] Public-prefix/key classification checked; injection tested; abuse cases refused; internal probes 404/minimal

## Anti-patterns

- Hiding a paid feature with CSS while its code and data ship to everyone.
- Provider API key in frontend env vars with a "public" prefix.
- Source maps enabled in production "for debugging".
- Claiming the app is clone-proof because terms forbid copying.

## Verify

1. Open the production bundle and search for keys, prompts, and admin strings: zero hits.
2. Call a paid-feature API as a free account: server refuses.
3. Hammer an API endpoint: rate limit engages; oversized page request is capped.
4. Fetch the source-map URL directly: 404.
5. Probe `/.env`, `/.git`, admin/OpenAPI paths unauthenticated: refused; tampered price/discount and injection payloads refused server-side.

## Source

Distilled from Spillin AI reel (2026-12-20, transcript-extracted, ends mid-sentence; its clone-test claim unverified and not repeated as fact), rewritten in own words. Standards additions marked [Enhancement].
