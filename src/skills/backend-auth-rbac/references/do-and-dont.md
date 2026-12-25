# Backend auth and RBAC — do and don't

## Rules

**Do:** Start every endpoint forbidden and allow only named
permissions from a reviewed role × action × resource matrix.
**Don't:** Ship a new endpoint public because nobody decided
otherwise.
**Why:** Forgotten endpoints are the classic breach; deny-by-
default makes forgetting safe instead of fatal.

**Do:** Check identity, permission, and tenant on the server for
every request, scoping queries by owner/tenant id.
**Don't:** Hide the button in the UI and trust the API caller.
**Why:** Anyone can call the API directly; changing an id in the
URL must return "not found", not another customer's invoice.

**Do:** Give the smallest role that does the job, keep
destructive powers (delete, refund, manage roles) separate, and
ban self-promotion and granting above your own role.
**Don't:** Make everyone admin "for now", or let a manager grant
themselves owner.
**Why:** "For now" admins are permanent; privilege escalation
through the role editor is an inside job the audit log then
calls legitimate.

**Do:** Use a vetted auth library or identity provider and its
modern password hashing; check its current official docs.
**Don't:** Invent password hashing, token signing, or reset
flows from memory.
**Why:** Auth crypto fails silently and completely; the owner
cannot review it, so it must come from people who do this daily.

**Do:** Store passwords only as the auth library's slow salted
hash (Argon2id/bcrypt class): unique random salt per account,
verify by re-hashing the attempt, upgrade parameters by
re-hashing on next successful login.
**Don't:** Store plain text, a fast SHA/MD5 hash, or one shared
salt — and never invent your own salting scheme around a fast
hash to make it "look" safe.
**Why:** A leaked database is a when, not an if. Identical
passwords must store different values or one cracked hash opens
every account sharing it, and the hash must be slow enough that
guessing billions of candidates costs real time and money.

**Do:** Sessions with `HttpOnly`/`Secure`/`SameSite` cookies,
regenerated on login and privilege change, with idle + absolute
expiry; logout invalidates server-side.
**Don't:** Treat clearing the cookie as logout while the token
still works when replayed.
**Why:** A stolen or shared-computer session that survives
"logout" is a broken promise users discover the hard way.

**Do:** Short-lived access tokens, rotated refresh tokens with
reuse detection, full validation (signature, issuer, audience,
expiry, pinned algorithm).
**Don't:** Accept a token because it parses, or let the token
choose its own algorithm.
**Why:** Unvalidated tokens are just JSON anyone can write;
`alg: none` and wrong-audience tokens are textbook takeovers.

**Do:** State the revocation story before building: how a ban,
role removal, or password change takes effect, and how fast.
**Don't:** Discover after launch that a removed admin's token
works until expiry.
**Why:** Firing someone must end their access now, not at token
expiry — the design decides whether that is possible.

**Do:** API keys shown once, stored hashed, scoped, expirable,
revocable, labelled with owner and purpose.
**Don't:** One all-powerful key shared by every service forever.
**Why:** A leaked scoped key is an incident; a leaked master key
is the whole business, and rotating it breaks everything at once.

**Do:** Generic login/reset errors, rate limits with a real
recovery path, re-authentication for sensitive actions, MFA or
passkeys for admin/owner roles.
**Don't:** Say "no account with that email", or let a hijacked
session change the email and password without re-proving
identity.
**Why:** Specific errors are a free account-enumeration oracle;
sensitive actions are exactly what a hijacked session is for.

**Do:** Append-only audit log for logins, role changes, denied
sensitive actions, key events, and impersonation — actor,
target, time, result, never secrets.
**Don't:** Allow silent support impersonation or unlogged role
grants.
**Why:** After an incident the first question is "who did what,
when"; without the log the honest answer is "unknown", which
destroys trust.

**Do:** Choose session vs JWT from measured need: one app →
server-side session (instant revoke, simple); many services or
proven lookup load → short-lived signed access token verified
locally per service, refresh token rotated every use, reuse of
an old refresh token revokes the whole family.
**Don't:** Adopt JWT because big apps use it, give access tokens
day-long lifetimes, or store refresh tokens where page scripts
can read them.
**Why:** JWT removes the central lookup but also removes instant
revocation until expiry; that trade is only worth paying when
the lookup is a measured problem. [Enhancement]

## Bad vs Good

Bad — UI-only check, unscoped query, leak by id:

```js
// client hides the button for non-admins; API checks nothing
app.get('/api/invoices/:id', async (req, res) => {
  res.json(await db.invoice.findById(req.params.id)); // anyone's!
});
```

Good — server authorises identity + permission + tenant:

```js
app.get('/api/invoices/:id', requireAuth, async (req, res) => {
  const invoice = await db.invoice.findFirst({
    where: { id: req.params.id, tenantId: req.user.tenantId },
  });
  if (!invoice) return res.status(404).json({ error: 'Not found' });
  if (!can(req.user, 'invoice:read', invoice))
    return res.status(403).json({ error: 'Not allowed' });
  res.json(invoice);
});
```

Bad — report:

```text
Login and roles implemented.
```

Good — plain-language report:

```text
Owner can do everything; staff can view/edit orders but not
refunds or roles; customers see only their own records —
tested by trying to open another customer's invoice directly
(denied and logged). Not yet proven: password-reset email
delivery. Removing a staff member ends their access immediately.
```

## Quick test

1. As customer A, fetch customer B's record by id via API:
   denied/not-found, attempt logged.
2. As staff, call an owner-only action directly (no UI): denied.
3. Try to promote your own role: refused.
4. Logout, replay the old cookie/token: rejected.
5. Unknown-email vs wrong-password login: same generic message.
6. Grant a role, then find it in the audit log with actor/time.
7. Two accounts, same password: stored values differ, no plain
   text in database, logs, or backups.

## Scoped keys and the non-REST fence (OpenWA merge)

**Do:** scope every key to resource+action, deny outside scope by default, and re-check scope on each transport (REST, websocket, GraphQL, CLI, webhook-admin).

**Don't:** issue full-access keys, or assume a REST-checked key is safe on a socket/CLI surface that skips the check.

**Why:** attackers use the surface you forgot to fence; scope that only exists on one transport is decoration.

```text
Bad:  key "integration" = full access; websocket handler trusts it.
Good: key scopes [orders:read]; write via REST denied, same attempt
      over websocket denied and logged.
```

## RLS traps (Supabase audit, MIT)

**Do:** grant + RLS as two locks, `TO authenticated` plus ownership
predicate, UPDATE with SELECT+`USING`+`WITH CHECK`,
`security_invoker` views, definer functions private and revoked.
**Don't:** `auth.role()` checks, authz data in `user_metadata`,
`SECURITY DEFINER` to silence a permission error.
**Why:** each trap fails silently — empty results, or another
tenant's rows — with no error to alert anyone.

```text
Bad:  create policy p on orders for select using (auth.role() = 'authenticated');
Good: create policy p on orders for select to authenticated
      using ((select auth.uid()) = user_id);
```
