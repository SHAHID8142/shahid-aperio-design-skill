---
name: login-bot-defence
description: Defend a login endpoint against credential stuffing and bot floods without letting password hashing become the bottleneck. Use when building or reviewing sign-in, password verification, rate limiting, CAPTCHA, device trust, or login CPU saturation under attack.
---

# Login bot defence

Password hashing is deliberately expensive — that is what protects stolen
hashes. It also means every bot that submits a wrong password makes your
server burn real CPU. Defend the login endpoint by deciding who deserves a
hash check *before* you run one, so the defence itself never becomes the
outage.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Building or reviewing a password login endpoint, credential-stuffing
  defence, or login rate limiting.
- Login latency or CPU spikes under bot traffic, or per-IP limits never
  trigger while the server saturates.
- Adding CAPTCHA, device trust, client fingerprinting, or bot filtering in
  front of password verification.

**Do NOT use when:** designing the sign-in screen itself (use
`auth-and-login-screens`), or general pre-launch hardening beyond the login
path (use `app-security-hardening`).

## Rules

1. **Treat the hash check as the expensive resource.** Bcrypt is deliberately
   slow and CPU-heavy so a stolen hash database stays hard to crack offline.
   The same cost applies online: every wrong-password attempt a bot submits
   burns real server CPU, so an unfiltered login endpoint lets attackers
   turn your own defence into the bottleneck.
2. **Assume attacks are distributed, not single-source.** Credential stuffing
   spreads attempts across tens of thousands of IP addresses, each staying
   under per-account lockout limits. Per-IP rate limiting alone never
   triggers, because no single address looks abusive — while aggregate CPU
   still saturates. Test defences against the distributed shape, not one
   noisy attacker.
3. **Filter traffic before bcrypt, never after.** Cheap signals decide first;
   the expensive hash comparison runs only for traffic that has earned it.
   Any check placed after password verification saves no CPU.
4. **Use client fingerprinting as an early script signal.** Characteristics
   of the TLS handshake and connection can suggest whether a request comes
   from a real browser/app or from a script, before any password work runs.
   Feed that signal into the tiering decision in rule 5.
5. **Tier the response by combined trust.** Combine the fingerprint signal
   with device trust tokens issued from past successful logins: a trusted
   device verifies immediately; a borderline request gets a CAPTCHA (or
   equivalent challenge) before any hash check; an obvious bot is rejected
   outright without running bcrypt at all.
6. **Fingerprinting is a risk signal, not proof — flag the overstatement.**
   Fingerprints can be spoofed by a determined attacker, shared by many
   legitimate users behind the same software or network, and carry privacy
   cost. Never present a fingerprint match or mismatch as certain identity,
   and never hard-block a real user on fingerprint alone; combine it with
   other signals and keep a recovery path.
7. **[Enhancement] Limit at every level, with backpressure.** Per-account,
   per-subnet, and global login-attempt limits together — not per-IP alone —
   plus a bounded queue or concurrency cap on hash verification so excess
   attempts get a fast, cheap refusal instead of unbounded CPU work.
8. **[Enhancement] Price the CAPTCHA honestly.** CAPTCHAs tax real users and
   can exclude people using assistive technology. Reserve them for the
   borderline tier, and always offer an accessible alternative path (for
   example an emailed sign-in link or support-assisted recovery).
9. **[Enhancement] Protect device trust tokens like credentials.** A stolen
   or replayed trust token skips the challenge tier. Bind tokens to the
   account and device, expire and rotate them, make them revocable, and
   never let a token alone authenticate — it only lowers friction before
   the real credential check.
10. **[Enhancement] Screen against breached passwords.** Reject or force a
    reset for passwords known from breach corpora, at signup, reset, and
    login; credential stuffing works because reused passwords are valid.
11. **[Enhancement] Prefer structural fixes where possible.** MFA and
    passkeys remove most of the value of a stuffed password and reduce
    reliance on hash-cost defence; offer them, and require MFA for
    sensitive accounts (see `auth-and-login-screens`).
12. **[Enhancement] Tune hash cost and isolate login capacity.** Set the
    bcrypt cost factor deliberately against measured login latency and
    hardware (revisit as hardware changes), and isolate login verification
    capacity so a login flood cannot starve the rest of the application.

## Checklist

1. No hash verification runs before cheap bot/trust filtering.
2. Trusted / borderline / obvious-bot tiers exist, with CAPTCHA only on the
   borderline tier and rejection without bcrypt for obvious bots.
3. Limits exist per account, per subnet, and globally — not per IP only —
   with bounded verification concurrency.
4. Fingerprint is one combined signal, never sole proof or sole block
   reason, with a recovery path for misclassified users.
5. Device trust tokens expire, rotate, are revocable, and never authenticate
   alone.
6. Breached-password screening and MFA/passkey options are in place.
7. Bcrypt cost is measured and deliberate; login capacity is isolated from
   the rest of the app.

## Anti-patterns

- **Per-IP rate limiting as the whole defence.** Distributed stuffing stays
  under every per-IP threshold while CPU saturates.
- **Running bcrypt first, filtering second.** The expensive work is already
  spent; the filter saves nothing.
- **CAPTCHA on every login.** Punishes every real user, excludes some
  entirely, and bots solve CAPTCHAs at scale anyway.
- **Fingerprint as identity.** Hard-blocking on a spoofable, shared signal
  locks out legitimate users and gives false confidence.
- **Trust token as a login.** A replayed token must never be sufficient to
  authenticate.
- **Weakening the hash to survive load.** Lowering bcrypt cost to absorb bot
  traffic trades away offline-cracking protection; filter instead.

## Verify

1. Simulate distributed attempts (many source addresses, each under
   per-account and per-IP limits) and confirm aggregate limits and
   backpressure engage before CPU saturates.
2. Confirm obvious-bot traffic is rejected with no hash verification run
   (check verification counts/metrics, not just response codes).
3. Confirm a trusted device logs in without a challenge, a borderline
   request is challenged before verification, and a misclassified real user
   has a working recovery path.
4. Replay an expired or revoked device trust token and confirm it grants no
   reduced friction.
5. Confirm a known breached password is rejected or forced to reset, and
   that login flood load does not degrade non-login endpoints.

## Source

KodeKloud reel, posted 2026-10-15:
https://www.facebook.com/reel/1686391829719301/ — caption only was
returned; no transcript was available, so rules 1–5 restate the caption's
argument in own words and nothing beyond it is attributed to the source.
The caption's fingerprinting claim is softened in rule 6 because it
overstates certainty. Rules marked [Enhancement] are standards-based
additions beyond the source.
