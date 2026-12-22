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
