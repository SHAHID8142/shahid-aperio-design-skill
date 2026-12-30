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

1. **Deny by default, allow by explicit permission.** Every endpoint/action starts forbidden; access exists only where a named permission grants it. Keep a reviewed permission matrix (`role x action x resource`) `[Enhancement]`.
2. **Authorise on the server, on every request, for the specific resource.** UI hiding is decoration. Re-check identity, action, record, and tenant on each call; scope data queries by owner/tenant id in the query itself so foreign records return not-found (IDOR guard) `[Enhancement]`.
3. **Roles are least-privilege permission bundles.** Grant minimum permissions; separate everyday roles from destructive/admin actions (no daily standing god-mode); role grants require permission and nobody can grant above or edit their own role `[Enhancement]`.
4. **Never roll your own password/token crypto.** Use the framework's vetted auth library/IdP with Argon2id/bcrypt class slow per-user salted hashing (two accounts with the same password store distinct values; fast SHA/MD5 banned); login verifies via the library (never decrypts/compares plain text). Re-verify current official docs at build time (`verification-gates`); rehash transparently on algorithm/param upgrades and tune work factor against measured login latency (`login-bot-defence`) `[Enhancement]`.
5. **Stateless workers; boring revocable cookie sessions (`#18` 1, `#27` C1).** Keep app workers stateless — store sessions in a shared external store (or signed revocable tokens), never in-process memory (`#27` C1). Never store auth/session/refresh tokens in `localStorage`. Cookies: `HttpOnly`, `Secure`, `SameSite` deliberate; regenerate session ID on login and privilege change (anti-session-fixation); set idle + absolute expiry; logout invalidates server-side (`#18` 1).
6. **Tokens (JWT/API) with eyes open.** Short-lived access tokens (~15 min); rotate refresh tokens with reuse-as-theft family revocation. Validate signature, issuer, audience, expiry; pin algorithm (never `none`). Server sessions suit single apps (instant revocation); local-verify JWTs suit multi-service/measured lookup load (explicit revocation lag/rotation/skew design) — never split/JWT prematurely `[Enhancement]`.
7. **API keys and service accounts are identities too.** Shown once, stored hashed, scoped to named permissions/tenant, expirable/revocable, labelled with owner + purpose; no shared god-key.
8. **OAuth/OIDC & connected-app grant hygiene (`#15` 19, `#18` 1).** Require Authorization Code flow with PKCE + `state` validation (plus `nonce`/issuer/audience/expiry); bind local accounts explicitly (never auto-merge by email alone; linking requires signed-in ownership + step-up `[Enhancement]`). Audit third-party OAuth connected-app grants: enforce least-privilege scopes, support instant revocation, and periodically clean stale grants (`#15` 19).
9. **Sensitive actions re-prove identity.** Email/password/role/payout/delete/MFA changes require recent step-up auth inside live sessions; enforce MFA/passkeys for admins/owners with hashed single-use recovery codes `[Enhancement]`.
10. **Errors reveal nothing useful to an attacker.** Generic identical login/reset/403-vs-404 responses; pair rate-limiting (`login-bot-defence`) with safe owner recovery.
11. **CSRF and CORS are not authorisation.** Cookie-auth mutations carry CSRF tokens + `SameSite`; CORS allowlists explicit origins only (never `*` with credentials) — neither replaces rule 2.
12. **Audit log for auth events.** Append-only log (actor, target, time, result; zero secrets) for logins, failures, role changes, denied actions, key ops, impersonation (time-boxed, visibly bannered, read-only default `[Enhancement]`).
13. **Owner lockout/takeover guards.** Non-dependent recovery path (second admin/recovery codes), notify old channel on credential/role changes, block accidental removal/demotion of last owner.
14. **Prove with an allow/deny test matrix.** Automated tests per role verify allowed, forbidden, cross-tenant invisible, expired/revoked fails, and escalation fails; plain-language summary.
15. **Single-use short-TTL reset & magic-link tokens (`#18` 1).** Cryptographically random, short expiry, single-use, bound to one account, stored hashed, killed on use/password change/re-request; responses stay enumeration-safe (rule 10).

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
- [ ] Cookies HttpOnly/Secure/SameSite; stateless workers via shared session store; no `localStorage` tokens; session regenerated on auth/privilege change; single-use short-TTL reset/magic links
- [ ] Tokens short-lived, validated fully; revocation story stated
- [ ] API keys hashed, scoped, expirable, revocable, owned
- [ ] OAuth PKCE + `state`/claims validated; connected-app grants least-privilege + periodically revoked; no silent account merge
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
Batch 2 merges (2026-12-30): `#15` item 19 (OAuth connected-app grant audits), `#18` item 1 (single-use magic/reset links, PKCE+`state`, session regeneration, no `localStorage`), `#27` C1 (stateless workers / shared session store).
