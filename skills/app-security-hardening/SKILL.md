---
name: app-security-hardening
description: Harden a shipped web app so cloning or scraping its frontend yields only the front — server-side logic and entitlement checks, no secrets or source maps in the bundle, authenticated rate-limited APIs. Use when preparing a vibe-coded app for public launch or auditing what the browser bundle exposes.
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

## Checklist

- [ ] Paid/entitlement checks verified server-side with a tampered client
- [ ] Bundle searched: no keys, prompts, source maps, debug logs, admin code
- [ ] Every API route authenticated or on the public allowlist
- [ ] Rate limits and response caps enforced server-side
- [ ] Terms, copyright notice, dated commit history in place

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

## Source

Distilled from Spillin AI reel (2026-12-20, transcript-extracted, ends mid-sentence; its clone-test claim unverified and not repeated as fact), rewritten in own words. Standards additions marked [Enhancement].
