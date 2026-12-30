---
name: ship-safely
description: Launch protection for non-coder owners, secrets, backups, rollback, DNS. Use at Ship phase and before any deploy.
---

# Ship safely — unknown-unknowns protection

Tier 3 skill. The failure this prevents: the site "works on my
screen", so it launches — then the domain points nowhere, password
emails land in spam, payments still run in test mode, the backup
was never restored, an API key leaks a bill, and the first user
finds the outage. The owner is a non-coder; he cannot know to ask
for DNS records, restore tests, or webhook secrets. So the agent
must surface every decision he did not know existed, each with a
recommendation and a safe default, and carry the project from
build to deployed-and-watched without a silent gap.

For the explained do / don't version — how to design it and how not
to, with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill. The full launch + first-week checklist lives there too.

## When to use

**Use when:**

- Ship phase of the orchestrator; any first deploy, domain
  connection, or "make it live" request.
- Choosing hosting, database, storage, email, payment, analytics,
  or any paid service — before the owner is locked in.
- Any production change: migration, env/secret change, payment
  switch, DNS change, major upgrade.
- First week after launch, and monthly health checks after that.

**Do NOT use when:** chunk-level code verification
(`verification-gates` closes every chunk; this skill closes the
launch); adversarial attack (`red-team` attacks, this skill
prepares); mobile store release rules (`mobile-app-build`);
building the CMS itself (`cms-build`); sign-in screen design
(`auth-and-login-screens`).

## Rules

1. **Surface unknown decisions.** Before Ship, list hosting, domain, email, backups, monitoring, legal pages, costs, and alerts in plain words (what/why/recommendation/default/cost) in `docs/DECISIONS.md`.
2. **Plain-language reports.** Explain jargon inline once; answer live status, safety, failure risk, cost, and owner actions using numbers.
3. **Three environments, separated.** Separate dev, staging/preview, and production DBs, keys, storage, and domains (staging never hits real users/cards/prod DB).
4. **Secrets outside code.** Host secret store/env only; `.env` gitignored; `.env.example` keys only; fail-fast on missing var; rotate exposed secrets; keep names-only inventory.
5. **Domain, DNS, SSL & decommission audit (`#19` 8).** Owner holds registrar account (auto-renew + lock on). Verify DNS propagation, canonical redirect, and HTTPS/SSL externally; audit DNS records when decommissioning services/buckets/hosts to prevent dangling DNS / subdomain takeover (`app-security-hardening`).
6. **Hosting chosen with exit in mind.** State current vs 10x cost, first limits (bandwidth/builds/DB/sleep), and migration exit path; prefer well-documented hosting.
7. **Backups proven by restore.** Auto-backup DB AND uploads off-host; restore into scratch, verify counts, record duration/owner (untested = no backup).
8. **Backward-compatible migrations.** Migration files rehearsed on staging; expand → deploy → contract (drops next release); backup immediately before; explicit owner approval for destructive changes.
9. **Monitoring that reaches a person.** Front+back error tracking with release tag, external uptime checks, searchable logs, and alerts tested to a channel the owner reads.
10. **Privacy, consent, legal pages.** Live policy/terms/refund/contact matching actual collection, consent before non-essential tracking, account deletion path; flag legal review where regulated.
11. **SEO basics verified live.** Unique titles/descriptions, canonicals, sitemap/robots, verified OG preview, staging noindexed.
12. **Performance & accessibility gates.** Tested on mid-range phone/throttled link (`web-performance-budget`) + keyboard/contrast/target/focus gate (`accessibility-audit`).
13. **Security floor.** HTTPS + headers, rate-limited/bot-defended auth (`login-bot-defence`), server-side authz, test routes removed, upload validation (`cms-build`), audited deps (`verification-gates`).
14. **Payments live separation.** Activated account, recreated live prices/IDs, live keys/webhooks (`payment-idempotency-and-ledger`), test IDs cleared, proven via real payment + refund in DB.
15. **Email inbox delivery.** Owner domain, dedicated transactional subdomain, aligned SPF/DKIM/DMARC, bounce handling, proven in real Gmail/Outlook inboxes.
16. **Durable files & idempotent jobs.** Object storage + CDN (no local-disk uploads), versioned assets, idempotent/alerted crons and queues with explicit timezone.
17. **Practised rollback.** Immutable builds, <=3-step staging-rehearsed rollback, named non-reversible side effects (data/emails/charges), risky features behind flags.
18. **Versioning, plain changelog & support.** Tagged releases, readable `CHANGELOG.md`, client compatibility, tested support channel.
19. **Cost ceilings, RDS itemisation & abuse caps (`#60` C2).** Set 50%/90% alerts + caps on metered services and rate-limit spendy public routes. Itemise managed-DB/RDS total pre-launch cost before rollout: backups, multi-AZ standby, failover overhead, storage growth, and maintenance/patching (verify live vendor pricing) (`#60` C2).
20. **Owner-held accounts & exit.** Domain, host, repo, DB, storage, payments, email, analytics under owner billing; open-format export tested; host exit recorded in `docs/DECISIONS.md`.
21. **Launch checklist & first-week watch.** Evidence-backed PASS/FAIL/N/A checklist, smoke test on live domain, daily week-1 review, monthly restore/dep/cost/alert check.
22. **Scoped headers & DB network floor.** `nosniff`, route-scoped CSP `frame-ancestors` (avoid blanket `X-Frame-Options: DENY`), report-only CSP with nonces/hashes before enforce, HSTS only when all subdomains ready, Referrer/Permissions-Policy; DB TLS on, no default/fallback secrets, private/authenticated DB ports.

## Checklist

- [ ] Unknown decisions surfaced with recommendation + default + cost
- [ ] Dev/staging/production separated (data, keys, domains)
- [ ] Secrets outside code; inventory kept; exposed = rotated
- [ ] Domain in owner's account; DNS + SSL + canonical verified outside; decommissioned DNS records audited for takeover
- [ ] Hosting cost now/10x, first limits, exit path stated
- [ ] DB + files backed up; restore tested, timed, recorded
- [ ] Migrations rehearsed, backward-compatible, pre-backup taken
- [ ] Errors/uptime/logs monitored; alert reached a person in a test
- [ ] Privacy/terms/refund/contact live and truthful; consent honoured
- [ ] SEO basics + social preview verified on the real domain
- [ ] Phone performance budget + accessibility gate passed
- [ ] Headers, rate limits, server-side authorisation, no test routes
- [ ] Payments live switch proven by real payment + refund in DB
- [ ] SPF/DKIM/DMARC aligned; reset/receipt in real inboxes
- [ ] Uploads in durable storage + CDN; jobs idempotent + alerted
- [ ] Rollback rehearsed; flags for risky features
- [ ] Release tagged; plain changelog; support path tested
- [ ] Budget alerts/caps on every metered service; managed-DB/RDS backup/standby/failover/storage/patching costs itemised; abuse limits on
- [ ] Owner owns all accounts; data export tested; exit written
- [ ] Launch checklist PASS-evidence; first-week watch scheduled

## Anti-patterns

- Launch treated as a deploy button: rollback never practised, backup restore never tested.
- Secrets committed in code; domain, DNS, and SSL assumed rather than proven, accounts not owned by the owner.
- Dev, staging, and production sharing one database and env; test-mode payments declared live-ready.
- Monitoring that alerts nobody, errors found by customers first; no cost ceiling on metered or AI services.
- Copy-pasted privacy policy and a consent banner that consents to nothing; no exit plan, host holding code and data.

## Verify

1. Stranger test: fresh browser/phone, real domain — home, sign-up,
   core action, payment, password-reset email all work; no test
   data, placeholder, or staging leak visible.
2. Disaster test: restore last backup into scratch, count rows/
   files; roll staging back one version; both timed and logged.
3. Alert test: force an error/down check; owner receives the alert
   on the agreed channel within minutes.
4. Money test: one real payment + refund; database, receipt email,
   and payment dashboard agree; no test keys/IDs anywhere live.
5. Ownership test: every account (domain/host/DB/storage/payments/
   email/analytics) is in the owner's name; export downloaded and
   opened; monthly cost + caps shown in plain words.

## Source

Owner request (Shahidul, 2026-12-25): he is a non-coder and does
not know what to ask; the system must add what he doesn't know
and carry him to deploy without problems. Launch-readiness
specifics grounded in production-readiness research checked
2026-12-25 (environment separation, restore-tested backups,
alerts reaching a person, practised rollback, SPF/DKIM/DMARC
alignment, payment test→live separation) and marked
[Enhancement] where thresholds/defaults are judgement calls.
Provider rules/prices must be re-checked live per
`verification-gates` — never from memory.
Batch 2 merges (2026-12-30): `#19` item 8 (decommissioned DNS takeover audit) and `#60` C2 (managed-DB/RDS backup/standby/failover/storage/patching cost itemisation).
