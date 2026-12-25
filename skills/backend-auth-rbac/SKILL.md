---
name: backend-auth-rbac
description: Backend auth and RBAC — sessions, deny-by-default permissions, tenant isolation, audit logs. Use for login, roles or admin APIs.
---

# Backend auth and RBAC

Tier 4 Whole-Builds/Backend skill. The failure this prevents: a
beautiful login screen in front of an API that trusts whoever
asks — any signed-in user reading another customer's records by
changing an id, a "hidden" admin button as the only protection,
roles checked in the browser and nowhere else. Authentication
answers *who are you*; authorisation answers *what may you do
to this specific thing*. Both are decided on the server, on
every request, or they do not exist.

For the explained do / don't version — how to design it and how not
to, with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- Building login/session/token handling behind any app or API.
- Defining roles and permissions (owner, admin, staff, customer,
  viewer) and who may grant them.
- Multi-tenant or per-user data where one account must never see
  another's records.
- Adding admin areas, impersonation/support access, API keys, or
  service-to-service credentials.

**Do NOT use when:** designing the sign-in screens themselves
(`auth-and-login-screens`); bot/credential-stuffing defence at
the login door (`login-bot-defence` — pair it with this skill);
pre-launch exposure audit (`app-security-hardening`); the sharing
dialog UI (`share-dialog-safety` — this skill enforces what that
dialog promises); endpoint naming/response shape
(`rest-api-design`).

## Rules

1. **Deny by default, allow by explicit permission.** Every
   endpoint/action starts forbidden; access exists only where a
   named permission grants it. A new endpoint with no permission
   decision is unreachable, not public. [Enhancement] Keep a
   permission matrix (role × action × resource) as a reviewed
   document/table — if it is not in the matrix, it is not allowed.
2. **Authorise on the server, on every request, for the specific
   resource.** Hiding a button, disabling a route in the client,
   or checking once at login is decoration. Each request re-checks:
   who is this, may they do this action, on this record, in this
   tenant. [Enhancement] Scope data queries by owner/tenant id in
   the query itself, so another customer's record returns
   "not found" rather than leaking that it exists (IDOR guard).
3. **Roles are bundles of permissions, least privilege first.**
   Grant the smallest role that does the job; separate everyday
   roles from destructive ones (delete, refund, manage roles,
   view all tenants). Nobody — including the first admin account
   used daily — runs with standing god-mode. [Enhancement] Role
   changes are themselves a permission, and nobody can grant a
   role higher than their own or edit their own role.
4. **Never roll your own password or token cryptography.** Use the
   framework/platform's vetted auth library or an identity
   provider; passwords hashed with a modern password hash
   (Argon2id/bcrypt class) via that library, never stored or
   logged in plain text, never emailed. The stored value is a
   one-way, deliberately slow password hash with a unique random
   salt per account (the library generates and stores it), so two
   users with the same password store different values and a leaked
   database cannot be cracked against precomputed tables; login
   re-hashes the attempt through the library's verify function —
   never decrypts, never compares plain text. Fast general hashes
   (SHA/MD5 class) are not password storage, however strong they
   sound. [Enhancement] Check the library/provider's current
   official docs at build time — auth APIs, parameters, and
   defaults change, and memory is not a source (see
   `verification-gates`); when parameters or algorithm are
   upgraded, re-hash transparently on next successful login, and
   tune the work factor against measured login latency (pair with
   `login-bot-defence`, which owns the cost-under-attack side).
5. **Sessions: boring, revocable, cookie-safe.** Prefer
   server-side sessions or equivalent revocable tokens for web
   apps. Cookies: `HttpOnly`, `Secure`, `SameSite` set
   deliberately; session id regenerated on login and on privilege
   change; idle + absolute expiry both set. Logout actually
   invalidates server-side — clearing a cookie alone is not
   logout if the token still works.
6. **Tokens (JWT/API) with eyes open.** Short-lived access tokens
   (minutes, e.g. ~15, not days); refresh tokens rotated on use
   with reuse detection (a replayed old refresh token revokes the
   family and ends the session — treat reuse as theft). Validate
   signature, issuer, audience, and expiry on every request; pin
   the algorithm — never accept `none` or let the token choose.
   [Enhancement] A JWT cannot be un-issued before expiry, so
   anything needing instant revocation (ban, role removal,
   password change) needs a server-side check or very short
   lifetimes — state which, in the design, before building.
   [Enhancement] Session-vs-JWT is a measured decision, not a
   fashion: server-side sessions cost a lookup per request but
   revoke instantly and stay simple — right default for one app;
   signed JWTs let each service verify locally with the public
   key and no central lookup — worth it when many services or
   measured lookup load demand it, at the price of revocation
   lag, key rotation, and clock-skew handling. Never adopt JWT
   (or split services) for scale the app does not have; record
   the choice and its revocation story in the design.
7. **API keys and service accounts are identities too.** Keys are
   shown once, stored hashed, scoped to named permissions and
   tenant, expirable and revocable, and labelled with owner +
   purpose. One shared all-powerful key pasted into every service
   is banned; a leaked key must be killable without breaking
   everything else.
8. **OAuth/OIDC: use the provider flow, verify the claims.**
   Authorization-code flow with PKCE for public clients; validate
   state/nonce, issuer, audience, expiry; map the provider
   identity to a local account explicitly — never trust an email
   claim alone to merge accounts. [Enhancement] Account linking
   (same person, second provider) is an explicit signed-in action,
   not a silent merge.
9. **Sensitive actions re-prove identity.** Changing email/
   password, managing roles, payouts, deleting the account, or
   disabling MFA requires recent re-authentication (password,
   passkey, or MFA) even inside a live session. [Enhancement]
   Offer/require MFA or passkeys for admin/owner roles at
   minimum; recovery codes are single-use and stored hashed.
10. **Errors reveal nothing useful to an attacker.** Login failure
    is one generic message whether the account exists or not;
    password-reset responses are identical for known/unknown
    emails; forbidden vs not-found does not confirm another
    tenant's record exists. Rate-limit and lock out sensibly
    (pair with `login-bot-defence`), without locking the real
    owner out permanently — recovery path stated.
11. **CSRF and CORS are not authorisation.** State-changing
    cookie-authenticated requests carry CSRF protection
    (SameSite plus token where needed); CORS allowlists name
    exact origins, never `*` with credentials. Neither replaces
    the per-request permission check in rule 2.
12. **Audit log for every auth-relevant event.** Login success/
    failure, role grant/removal, permission-denied on sensitive
    actions, API-key creation/revocation, impersonation start/end,
    password/email change — recorded with actor, target, time,
    and result, append-only, secrets never logged. [Enhancement]
    Support impersonation, if it exists, is time-boxed, visibly
    bannered, read-only by default, and impossible to hide from
    the audit log.
13. **Protect the owner from lockout and from silent takeover.**
    At least one recovery path that does not depend on the broken
    thing (second admin, recovery codes, provider recovery);
    email/password/role changes notify the account holder through
    the old channel where possible; the last owner/admin cannot
    be removed or demoted by accident — the system refuses and
    explains in plain words.
14. **Prove it with an allow/deny test matrix.** Automated tests
    cover, per role: allowed action succeeds, forbidden action is
    denied, other-tenant record is invisible, expired/revoked
    credential fails, privilege-escalation attempts (self-promote,
    grant-above-own-role) fail. Report to the owner in plain
    language: who can do what, what was tested, what remains
    unproven.

15. **Password-reset tokens are single-use secrets.** Cryptographically
    random, short expiry, bound to one account, stored hashed,
    invalidated on use and on password change; requesting a new one
    kills the old. Reset responses stay enumeration-safe (rule 10).

16. **Scoped keys, default-deny, non-REST fence (OpenWA merge).** API keys carry explicit scopes (resource + action, e.g. `orders:read`) and deny everything outside them by default — a key is never "full access unless restricted". Scope is fenced per transport: a key granted for REST does not silently work over websocket, GraphQL, CLI, webhook-admin, or any non-REST surface; each surface re-checks the same scope server-side before acting.
- **Credential lifecycle.** MFA enroll/replace/disable requires prior
  assurance; step-up binds principal+session+operation; WebAuthn
  challenge/RP-ID/origin binding; account linking needs verified
  ownership plus step-up; attempt counters must not become a lockout
  denial-of-service; rotation invalidates verifier caches; sessions
  die on password change, disable, and role downgrade everywhere.
  Weakest parallel path is the policy: issue, store, transmit,
  consume, refresh, revoke.
- **Derived copies and deletion.** Tenant field is not isolation:
  name the enforcing query/policy per path including raw clients,
  joins, aggregates. Search/cache/index/thumbnail/export/backup
  copies carry ACLs and invalidation; signed URLs bind operation,
  object, expiry and die on ACL change; deletion propagates to
  queued work, retries, exports; restore re-authorizes and reapplies
  post-snapshot revocations; cursors bind principal and filter.

17. **Postgres/Supabase RLS traps (Supabase audit).** `GRANT` (reachability via data API) and RLS (which rows) are separate locks — a table can be unreachable or wide open; RLS on every exposed-schema table, `FORCE` where owners must not bypass, index policy columns. `TO authenticated` alone is authentication without authorisation — pair with ownership predicate; UPDATE needs SELECT policy + `USING` + `WITH CHECK`, else 0 rows silently or `user_id` reassigned to another user; deprecated `auth.role()` also passes anonymous sign-ins — use `TO`. `(select auth.uid())` evaluates once per query, not per row. Views bypass RLS: `security_invoker=true` (PG15+) or revoke/unexpose. `SECURITY DEFINER` bypasses RLS and defaults to `PUBLIC` execute — never to silence a permission error; if needed: private schema, identity check inside, `EXECUTE` revoked, `search_path` pinned. Authorisation data never in user-editable `user_metadata` (can reach JWT) — app metadata, stale until refresh; deleting a user does not kill live tokens (revoke sessions, short expiry). DB role least-privilege (per-table grants, no superuser/`GRANT ALL`); storage upsert needs INSERT+SELECT+UPDATE; vendor/CI tokens scoped, never classic full-account.

## Anti-patterns

- Permission checks only in the frontend; hidden button = security.
- Any signed-in user can fetch any record by changing the id.
- One all-powerful admin/API key shared everywhere, never rotated.
- Home-grown password hashing, plain-text passwords, secrets in logs.
- Fast hash (SHA/MD5) or one shared/no salt for password storage;
  identical passwords storing identical values.
- JWT accepted without issuer/audience/expiry/algorithm checks.
- Logout that only clears the cookie; sessions that never expire.
- Role grant that lets users promote themselves or exceed the granter.
- Login/reset errors that reveal whether an account exists.
- No audit log; impersonation with no trace; last owner removable.

## Checklist

- [ ] Deny by default; permission matrix reviewed and complete
- [ ] Server checks identity + permission + tenant on every request
- [ ] Least-privilege roles; no self-promotion or grant-above-own
- [ ] Vetted auth library/provider; slow salted password hashing
      (Argon2id/bcrypt class), no plain text anywhere
- [ ] Cookies HttpOnly/Secure/SameSite; session regenerated, expirable
- [ ] Tokens short-lived, validated fully; revocation story stated
- [ ] API keys hashed, scoped, expirable, revocable, owned
- [ ] OAuth/OIDC claims validated; no silent account merge
- [ ] Sensitive actions re-authenticate; MFA/passkey for admins
- [ ] Generic auth errors; rate limits with a real recovery path
- [ ] CSRF protection and exact-origin CORS where cookies are used
- [ ] Append-only audit log; impersonation time-boxed and visible
- [ ] Owner lockout/takeover guards; last owner cannot be removed
- [ ] Allow/deny/tenant/escalation tests pass; plain-language report
- [ ] Keys scoped (resource+action), default-deny outside scope, scope re-checked on every non-REST surface
- [ ] RLS on every exposed table (+grants reviewed separately); UPDATE has SELECT+USING+WITH CHECK; views security-invoker; no public SECURITY DEFINER; authz data not in user metadata

## Verify

1. Tenant test: as customer A, request customer B's record by id
   directly via API — denied/not-found, and the attempt is logged.
2. Role test: each role attempts one action above its permission
   (including self-promotion) — all denied server-side, UI or not.
3. Session test: logout, then replay the old cookie/token — the
   server rejects it; expired and tampered tokens also rejected.
4. Error test: login/reset with unknown vs known email — responses
   indistinguishable in wording and timing class.
5. Audit test: perform a role grant and a denied sensitive action;
   both appear in the audit log with actor, target, time, result.
6. Scope-fence test: a read-only REST key attempts a write and the same action over websocket/GraphQL/CLI — all denied server-side, attempts logged.
7. RLS test: as anon and as user A, read/update/reassign user B's row and call any definer function/view directly via the data API — all denied or empty; own-row update succeeds (proves SELECT+WITH CHECK present).
8. Password-storage test: create two accounts with the same
   password — stored values differ, neither contains the password,
   and logs/backups hold no plain text; wrong password fails,
   right password passes through the library verify path.

## Source

Owner request 2026-12-25 big-fixes: add the missing process and
backend skills SADS lacked, with standards-based rules.
Permission-matrix, IDOR-scoping, token-revocation, account-linking,
and impersonation specifics marked [Enhancement] follow standard
auth guidance (OWASP/NIST class); verify exact library/provider
behaviour in current official docs before building. No source
creator is quoted. Password-storage specifics (one-way slow hash,
unique per-account salt, identical passwords storing different
values, fast hashes banned) merged from a KodeKloud reel,
2026-12-25; caption read, no transcript returned; rehash-on-login
and work-factor tuning marked [Enhancement] in rule 4.
Starred-repo audit merge 2026-12-25, own words: OpenWA scoped keys, default-deny, non-REST fence as rule 16. Licence not stated in audit brief; no text/code copied. Rule 17: supabase/agent-skills (MIT, © 2026 Supabase), attributed, own words.
