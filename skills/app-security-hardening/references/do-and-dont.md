# App security hardening — do and don't

**Do:**

- Enforce entitlement on the server; render only the verdict in the browser.
- Proxy provider calls through your authenticated backend; keys and prompts never ship.
- Strip source maps, comments, debug logs; exclude admin/unreleased code from the build.
- Authenticate APIs, rate-limit, cap response size, keep internal docs unreachable.
- Add terms banning scraping, copyright notice, dated commits.

**Don't:**

- Hide paid features client-side while shipping their code and data.
- Put provider keys in public frontend env vars.
- Ship production source maps.
- Claim legal text technically prevents cloning.

**Why:**

Anyone can read everything the browser receives. Moving value server-side means a clone gets the paint, not the business; bundle hygiene and API limits raise the cost of copying what remains.

## Bad vs Good

Bad:

```js
if (user.isPro) showExport(); // logic + data shipped to everyone
```

Good:

```http
POST /api/export  -> 403 for free accounts (server-side entitlement check)
```

## Quick test

Search the production bundle for a known secret string and call one paid API as a free user. Both must fail.

## Merged: account-attack limits (Mindset Affiliates, 2026-12-21)

**Do:** Attempt limits, admin 2FA, session expiry, Argon2id/bcrypt hashing via maintained library.

**Don't:** Unlimited password guesses, permanent sessions, plaintext or fast-hash storage.

**Why:** Login is the cheapest attack surface; limits and hashing cap the damage of guessing and leaks.


## Merged: API access control (Cloud X Berry, 2026-11-25, transcript partial)

**Do:** Authorize who + action + resource on the server every time; validate whole flows; verify external providers' responses; allowlist server-side fetches.

**Don't:** Hide the admin button and call it security; trust a payment/auth provider's word unchecked; fetch arbitrary user-supplied URLs server-side.

**Why:** Attackers skip your UI and talk to the API; the API is the real perimeter.

## Merged: five-hole pre-launch test (hayder.developer, 2026-10-31, caption only)

**Do:** As an unauthenticated outsider, probe the database, storage bucket,
protected routes, bundle, and AI endpoint; each must refuse or cap you.

**Don't:** Ship because the UI looks locked, storage defaults stayed public,
or a checklist prompt said it was fine.

**Why:** Vibe-coded defaults fail open; the five holes are exactly where
generated apps leak data or money before anyone notices.

## Key classification and injection

**Do:** public prefixes hold only publishable keys with tested policies; parameterise every query; rotate burned secrets.

**Don't:** move a leaked secret to env vars and call it fixed, or print secret values in a report.

**Why:** env vars are not a vault and history/bundles keep the old value alive.

```text
Bad:  NEXT_PUBLIC_STRIPE_SECRET=... moved to .env, done
Good: secret rotated, server-only, bundle searched clean, report names only
```

## Attack taxonomy checklist (Cloudflare, MIT, 2026-12-25)

**Do:** walk field-level authz, files/parsers, SSRF, client-side,
cache/host, crypto binding, and input-to-cost per surface.
**Don't:** stop at route-level auth and parameterised queries.
**Why:** parallel paths and derived copies are where controls differ.

```text
surface -> principal -> input -> control -> boundary -> cost -> verdict
```
