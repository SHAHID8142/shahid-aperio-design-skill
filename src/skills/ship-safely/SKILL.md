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

1. **Surface unknown decisions, never bury them.** Before Ship,
   list every decision the owner did not know existed (hosting,
   domain, email sender, backups, monitoring, legal pages, costs,
   who gets alerted) in plain words: what it is, why it matters,
   recommendation, safe default, cost. One decision at a time if
   he must choose; defaults proceed when he says "you decide".
   Record each in `docs/DECISIONS.md`. Silence is not a decision.
2. **Plain-language reports.** No jargon without a one-line
   explanation in the same sentence ("DNS — the address book that
   points your domain at your site"). Every report answers: is it
   live, is it safe, what could break, what will it cost, what
   needs his hand. Numbers over adjectives.
3. **Three environments, separated.** Dev (his/agent's sandbox),
   staging/preview (production-like rehearsal), production (real
   users). Separate databases, storage, keys, and domains per
   environment; staging must never email real users, charge real
   cards, or write to the production database. A test that only
   ran in dev has not been tested.
4. **Secrets live outside code.** Keys/passwords only in the
   host's secret store / env vars, never in the repo, client
   bundle, screenshots, logs, or chat. `.env` gitignored from
   commit one; `.env.example` lists names only. App refuses to
   start when a required var is missing. Any secret ever exposed
   is rotated, not just deleted. Keep a secrets inventory (name,
   where, owner) — never the values.
5. **Domain, DNS, SSL proven, not assumed.** Domain registered in
   the owner's own account (never the agent's/agency's), auto-renew
   on, registrar lock on. DNS records listed and verified after
   propagation; one canonical address (www or bare) redirecting to
   the other; HTTPS everywhere with valid auto-renewing SSL and
   http→https redirect. Check from outside (fresh browser/phone),
   not only the host's dashboard.
6. **Hosting chosen with exit in mind.** Recommend by need, not
   fashion: what it costs now and at 10x users, region/latency for
   his audience, limits that bite first (bandwidth, build minutes,
   DB size, sleep/idle), and how data/code leave if he moves.
   Free tiers that sleep, cap, or delete data are named as such
   before he builds on them. [Enhancement] Default to boring,
   well-documented hosting a future agent can operate.
7. **Backups are real only after a restore.** Automatic backups
   for database AND uploaded files (often separate — check what
   the plan actually covers), retention matched to how late a
   problem might be noticed, at least one copy off the host.
   Before launch: restore into a scratch environment, count rows/
   files, record date + duration + who can trigger it. Untested
   backup = no backup, stated in those words.
8. **Migrations cannot eat data.** Schema changes only via
   migration files, rehearsed on staging with production-like
   data volume, backward-compatible with the running version
   (expand → deploy → contract), destructive steps (drop/rename)
   in a later release after the new code is proven. Backup taken
   immediately before; irreversible migration = owner warned in
   plain words + explicit approval.
9. **Monitoring that reaches a person.** Error tracking (front +
   back, release version attached), external uptime check on home
   + health endpoint + sign-in, logs searchable. Alerts go to a
   channel the owner actually reads, tested with a deliberate
   failure before launch. "Dashboard exists" is not monitoring;
   an alert nobody receives is decoration.
10. **Privacy, consent, legal pages.** Privacy policy, terms, and
    refund/contact pages live before launch, matching what the
    site actually collects (analytics, cookies, forms, payments).
    Analytics/cookies: consent where the audience's law requires
    it, no tracking before consent, data minimised. Account/data
    deletion path exists if accounts exist. Templates are
    starting points, not legal advice — say so, recommend local
    review when money/health/children are involved.
11. **SEO basics, verified live.** Unique title + description per
    key page, canonical URLs, sitemap + robots.txt reachable,
    social preview (Open Graph) image/title tested by sharing the
    link, semantic headings, alt text, no placeholder/lorem/test
    pages indexable, staging blocked from search engines.
12. **Performance and accessibility gates at launch.** Measured
    on a mid-range phone over throttled network, not the agent's
    machine: budget from `web-performance-budget`, images sized/
    compressed, fonts loaded without layout jump. Accessibility
    pass per `accessibility-audit` (keyboard walk, contrast,
    targets, focus) — a launch blocker, not a later promise.
13. **Security floor before strangers arrive.** HTTPS + security
    headers (HSTS, CSP or documented exception, X-Content-Type,
    frame protection), auth rate-limited and bot-defended
    (`login-bot-defence`), authorisation checked server-side on
    every record (signed-in ≠ allowed), admin routes not public,
    debug/test/seed routes and accounts deleted, uploads validated
    (`cms-build`), dependencies audited (`verification-gates`).
14. **Payments: test mode is a different world.** Going live =
    account fully activated (business + bank + identity), products/
    prices/coupons recreated in live mode with live IDs, live keys
    in production secrets only, live webhook endpoint at the final
    URL with its own signing secret, handler survives duplicate/
    delayed/out-of-order events (`payment-idempotency-and-ledger`),
    test customer/subscription IDs cleared, portal/receipt settings
    redone in live. Proof: one real small payment + refund, checked
    in the database, not only the payment dashboard. Tax/invoice
    handling stated plainly.
15. **Email that reaches the inbox.** Send from a domain he owns
    via a real provider, dedicated subdomain for transactional
    mail (resets, receipts) separate from marketing. SPF (one
    record, under lookup limit), DKIM signing aligned with the
    From domain, DMARC published (start monitoring, tighten),
    bounces/complaints suppressed, plain-text part included.
    Proof: reset + receipt emails received in Gmail and Outlook
    inboxes, not spam, before launch.
16. **Files, storage, and background jobs survive deploys.**
    Uploads in durable object storage + CDN, never only on the
    app server's disk (redeploys erase it); lifecycle/backup of
    the bucket checked; image variants generated, originals kept.
    Cron/scheduled jobs and queues: listed, idempotent (safe to
    run twice), failure alerts on, timezone explicit, one manual
    trigger tested.
17. **Rollback practised before it is needed.** Previous version
    redeployable in minutes (immutable build/tag), rollback steps
    written in three lines or fewer and rehearsed once on staging.
    Know what rollback does NOT undo (data, schema, sent email,
    charges) and the forward-fix plan for those. Feature flags
    for risky features so off is a switch, not a deploy.
18. **Versioning and changelog the owner can read.** Every release
    tagged; `CHANGELOG.md` in plain words (what changed, what to
    check); database/app version compatibility stated; old mobile/
    API clients not broken silently. Support path live: contact
    email/form that reaches him, tested end to end, response
    expectation stated on the site.
19. **Cost ceilings and abuse caps.** Every paid/metered service
    (hosting, DB, email/SMS, AI APIs, maps, storage) gets a budget
    alert at ~50% and ~90% of his comfort amount and, where the
    provider allows, a hard cap. Public endpoints that spend money
    require auth/challenge + per-user/day rate limits. Monthly
    cost summary in plain words; surprise invoice = agent failure.
20. **Exit plan from day one.** Owner owns: domain, hosting, code
    repo, database, storage, payment, email, analytics accounts —
    in his name, his email, his payment method, agent invited as
    collaborator, never the reverse. Data export tested (users,
    orders, content, files) in open formats; "how to leave this
    host/provider" written in `docs/DECISIONS.md` before lock-in.
21. **Launch is a checklist, first week is a watch.** Launch day:
    checklist in references, each line PASS with evidence / FAIL /
    N/A-why, owner approval recorded; announce only after smoke
    test on the real domain (home, sign-up, core action, pay,
    email, admin). First week: daily check of errors, uptime,
    sign-ups, payments, email delivery, costs; day-7 plain report
    + fixes as chunks. Then monthly: restore test, dependency/
    update check, cost review, alert test.

22. **Headers and database network floor, scoped not blanket.**
    `X-Content-Type-Options: nosniff`; framing via CSP
    `frame-ancestors` scoped per route (blanket `X-Frame-Options:
    DENY` breaks legitimate embeds/payment/OAuth); CSP rolled out
    report-only first with nonces/hashes as the framework needs,
    never "own domain only" by default; HSTS only when every
    subdomain is HTTPS-ready (long max-age is near-irreversible);
    add Referrer-Policy and Permissions-Policy; verify emitted
    headers, a middleware default is not proof. Database: TLS in
    production, no default credentials, DB port never public or
    unauthenticated. Missing secret/config fails fast — a fallback
    secret is a known default credential, never a convenience.

## Checklist

- [ ] Unknown decisions surfaced with recommendation + default + cost
- [ ] Dev/staging/production separated (data, keys, domains)
- [ ] Secrets outside code; inventory kept; exposed = rotated
- [ ] Domain in owner's account; DNS + SSL + canonical verified outside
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
- [ ] Budget alerts/caps on every metered service; abuse limits on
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
