# Login bot defence — do and don't

**Do:** Decide who earns a password-hash check before running one. Cheap
signals first — client fingerprint, device trust from past logins, attempt
limits — then tier: trusted verifies immediately, borderline gets a
challenge, obvious bot is rejected without touching bcrypt.

```text
request → fingerprint + device-trust + limit checks (cheap)
        → trusted:    verify password now
        → borderline: CAPTCHA / accessible alternative, then verify
        → obvious bot: reject, no hash check at all
```

**Don't:** Verify every submitted password first and filter afterwards, or
rely on per-IP rate limiting as the whole defence.

```text
request → bcrypt verify (expensive, every time) → then decide
per-IP limit only → distributed bots never trip it
```

**Why:** Bcrypt is deliberately slow and CPU-heavy so stolen hashes resist
offline cracking. Online, that means each bot wrong-password attempt burns
real CPU. Credential stuffing spreads across tens of thousands of IPs, each
under per-account lockout and per-IP limits, so single-source limits never
trigger while aggregate CPU saturates. Filtering after verification spends
the expensive resource before deciding — the defence becomes the bottleneck
and the outage.

## Fingerprinting, honestly

**Do:** Use TLS-handshake / connection characteristics as one early signal
that a request looks like a script rather than a real app, combined with
device trust and attempt history.

**Don't:** Treat a fingerprint as proof of identity or bot-hood, or
hard-block on it alone.

**Why:** Fingerprints are spoofable by determined attackers, shared by many
legitimate users on the same software or network, and collecting them has a
privacy cost. As a risk signal inside a tiered decision they are useful; as
certainty they lock out real users and mislead defenders.

## Challenge and trust, priced honestly

**Do:** [Enhancement] Reserve CAPTCHA for the borderline tier with an
accessible alternative; expire, rotate, and allow revoking device trust
tokens; screen breached passwords; offer MFA/passkeys; tune bcrypt cost
against measured latency; isolate login capacity from the rest of the app.

**Don't:** CAPTCHA every login, let a trust token authenticate by itself, or
lower hash cost to absorb bot load.

**Why:** CAPTCHAs tax and can exclude real users; a stolen trust token that
authenticates is just a second password with worse handling; weakening the
hash trades away the offline protection the cost exists for. Filter the
traffic instead.

## Bad vs Good

Bad: per-IP limit only, bcrypt on every attempt, CAPTCHA for everyone once
CPU spikes — distributed bots sail under the limit, hash checks saturate
the server, real users pay the challenge cost.
Good: cheap tiering before verification, limits per account/subnet/globally
with bounded verification concurrency, challenge only when borderline,
rejection without bcrypt for obvious bots, recovery path for the
misclassified.

## Quick test

1. Distributed low-rate attempts from many addresses: aggregate limits and
   backpressure engage before CPU saturates.
2. Obvious-bot traffic: rejected with zero hash verifications run.
3. Trusted device: no challenge. Borderline: challenged before verify.
   Misclassified real user: recovery path works.
4. Expired/revoked trust token: no reduced friction. Breached password:
   rejected or forced reset.
