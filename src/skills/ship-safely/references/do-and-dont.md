# Ship safely — do and don't

## Rules

**Do:** Before Ship, present the decisions the owner never knew
existed — hosting, domain, email sender, backups, monitoring,
legal pages, monthly cost — each with recommendation, safe
default, and price, in plain words.
**Don't:** Launch on silent defaults and let him discover them
from an invoice, a spam folder, or an outage.
**Why:** A non-coder cannot ask for what he has never heard of;
surfacing unknowns is the agent's job, not his homework.

**Do:** Explain every term once, in the same sentence ("SSL —
the padlock that encrypts the connection").
**Don't:** Report "DNS propagated, DKIM aligned, p95 fine" and
call it communication.
**Why:** Jargon without explanation is a report he cannot act
on; he approves what he cannot check.

**Do:** Separate dev, staging, and production — own database,
storage, keys, and domain each; staging rehearses production.
**Don't:** Test on production, or let staging email real users
or charge real cards.
**Why:** One shared database turns every experiment into a risk
to real customers' data and money.

**Do:** Keep secrets in the host's secret store, `.env` ignored,
app refuses to start when a required variable is missing, and
rotate any secret that was ever exposed.
**Don't:** Paste keys into code, chat, screenshots, or the
client bundle "temporarily".
**Why:** Anything shipped to a browser or committed to git is
public forever; rotation is the only undo.

**Do:** Register the domain in the owner's own account with
auto-renew and registrar lock; verify DNS, canonical redirect,
and HTTPS from a fresh phone/browser.
**Don't:** Hold his domain/hosting in the agent's account, or
trust the dashboard's green tick as proof.
**Why:** Whoever owns the account owns the business; dashboards
lie by omission, outside checks don't.

**Do:** State hosting cost now and at 10x users, the limit that
bites first, and how code/data leave.
**Don't:** Build on a free tier that sleeps, caps, or deletes
data without naming that before he depends on it.
**Why:** Lock-in discovered after launch is a hostage situation
with a monthly bill.

**Do:** Back up database and uploaded files automatically, keep
a copy off-host, and restore into scratch before launch —
count rows/files, record date and duration.
**Don't:** Say "the provider does backups" and move on.
**Why:** Untested backups fail exactly when needed; often files
are outside the database backup entirely.

**Do:** Migrate via files, rehearsed on staging, backward-
compatible (expand → deploy → contract), backup immediately
before, destructive steps in a later release.
**Don't:** Hand-edit the production schema or drop/rename in
the same release that stops using it.
**Why:** Old code + new schema (or the reverse) is how launches
eat data; compatibility buys a safe way back.

**Do:** Wire error tracking, external uptime checks, and logs,
then force a failure and watch the alert reach the owner.
**Don't:** Install a monitoring dashboard nobody opens.
**Why:** The owner must hear about breakage before his users
tell him; an unread alert is decoration.

**Do:** Publish privacy/terms/refund/contact pages that match
what the site actually collects; consent before tracking;
deletion path if accounts exist.
**Don't:** Copy a template that promises things the site
doesn't do, or call it legal advice.
**Why:** False legal pages are worse than honest simple ones;
money/health/children raise the stakes to real review.

**Do:** Verify SEO basics live: titles/descriptions, canonical,
sitemap, robots, social preview by actually sharing the link,
staging blocked from search.
**Don't:** Assume the framework handled it.
**Why:** One wrong robots rule or placeholder page indexed is
the public face he didn't choose.

**Do:** Measure performance on a mid-range phone, throttled;
pass the accessibility gate before launch.
**Don't:** Test only on the agent's fast machine and promise
accessibility "later".
**Why:** His users are on phones; excluded users and slow pages
are launch defects, not polish.

**Do:** Ship the security floor: HTTPS + headers, rate-limited
auth, server-side authorisation per record, admin not public,
test/seed routes and accounts deleted.
**Don't:** Trust the client to hide what the server must forbid.
**Why:** Attackers don't use the UI; hidden buttons stop nobody.

**Do:** Treat payment live mode as a new world: recreate
products/prices, live keys in production secrets, live webhook
endpoint + its own signing secret, clear test IDs, then prove
with one real payment + refund checked in the database.
**Don't:** Swap only the API key and announce.
**Why:** Test objects don't exist in live mode; the classic
failure is customers paying and never getting access.

**Do:** Send transactional email from his own subdomain via a
provider; SPF (one record), aligned DKIM, DMARC published;
suppress bounces/complaints; prove reset + receipt land in
Gmail and Outlook inboxes.
**Don't:** Send from the host's default mail or a personal
Gmail address and hope.
**Why:** Password resets in spam = locked-out users blaming
him, and reputation damage is slow to reverse.

**Do:** Put uploads in durable object storage + CDN with its
own backup/lifecycle; list cron/jobs, make them idempotent,
alert on failure, test one manual run.
**Don't:** Store user files on the app server's disk.
**Why:** Redeploys and host restarts erase local disks; silent
job failure means reminders/invoices simply never happen.

**Do:** Rehearse rollback on staging, write it in ≤3 steps,
know what it cannot undo (data, email, charges), flag risky
features.
**Don't:** Discover the rollback path during the outage.
**Why:** Minutes of downtime vs hours is decided before launch,
not during it.

**Do:** Tag releases, keep a plain-words changelog, test the
support contact path end to end.
**Don't:** Ship silent changes users can't report against.
**Why:** "It broke Tuesday" is only debuggable if Tuesday's
release is named and reachable.

**Do:** Budget alerts at ~50%/~90% and hard caps where
possible on every metered service; auth + rate limits on
public endpoints that spend money (AI, email, SMS, maps).
**Don't:** Leave an open endpoint that strangers can use to
spend his money overnight.
**Why:** The most common vibe-coded launch disaster is an
invoice, not an outage.

**Do:** Owner owns every account; agent is collaborator; data
export tested in open formats; exit steps written down.
**Don't:** Create accounts under the agent's/agency's email
"to save time".
**Why:** Saving ten minutes at setup can cost him the whole
business at exit.

## Bad vs Good

Bad — launch report:
```text
Deployed. DNS propagated, SSL ok, Stripe keys swapped,
backups enabled by provider. Should be fine.
```
Good — launch report:
```text
Live at https://example.com (checked on a fresh phone).
- Domain: yours, auto-renew on, padlock (HTTPS) working.
- Backup: restored yesterday's copy into a test space —
  1,240 orders, 860 files, took 6 minutes. Real backup.
- Payments: live mode, one real ৳100 payment + refund —
  database and receipt email agree. No test keys left.
- Email: password reset reached Gmail + Outlook inboxes.
- Alerts: forced an error; you got the WhatsApp alert in 2 min.
- Cost: ~$14/month now; alert set at $25; cap at $40.
- Rollback: previous version back in ~3 minutes (rehearsed).
Needs your hand: nothing today. Day-7 report on <date>.
```

Bad — env handling:
```js
const key = "sk_live_..." // TODO move later
```
Good — fail fast, secret outside code:
```js
const required = ["DATABASE_URL", "PAYMENT_SECRET", "MAIL_API_KEY"]
const missing = required.filter((name) => !process.env[name])
if (missing.length) throw new Error(`Missing env: ${missing.join(", ")}`)
```

## Launch checklist (copy into the Ship gate report)

```text
Ship gate — <project> <version> <date>
[ ] Unknown decisions surfaced; defaults/choices recorded in DECISIONS.md
[ ] Environments separated; staging rehearsed this exact build
[ ] Secrets in host store only; inventory kept; nothing exposed unrotated
[ ] Domain owner's, auto-renew+lock; DNS/canonical/HTTPS verified outside
[ ] Hosting cost now/10x + first limit + exit path stated plainly
[ ] Backups (DB + files) automatic, off-host copy, restore tested+timed
[ ] Migrations rehearsed, backward-compatible, pre-backup, rollback named
[ ] Error tracking + uptime + logs live; test alert reached the owner
[ ] Privacy/terms/refund/contact live, truthful; consent + deletion paths
[ ] SEO: titles/descriptions/canonical/sitemap/robots/social preview live
[ ] Phone performance budget met; accessibility gate passed
[ ] Headers, rate limits, server-side authorisation; test routes deleted
[ ] Payments live: objects/keys/webhook redone, real payment+refund in DB
[ ] Email SPF/DKIM/DMARC aligned; reset+receipt in Gmail/Outlook inboxes
[ ] Uploads durable + CDN; jobs listed, idempotent, failure-alerted
[ ] Rollback rehearsed ≤3 steps; risky features behind flags
[ ] Release tagged; plain changelog; support path tested end to end
[ ] Budget alerts/caps on metered services; spend endpoints rate-limited
[ ] Owner owns all accounts; export tested; exit steps written
[ ] Smoke test on real domain: home/sign-up/core action/pay/email/admin
Verdict: PASS / FAIL — <one line why>  Owner approval: <date>
```

## First-week watch

```text
Daily (days 1-7): errors, uptime, sign-ups, payments, email
delivery/bounces, spend vs cap, support inbox. Fix as chunks.
Day 7: plain report — what broke, what users did, what it cost,
what changes next. Then monthly: restore test, updates/audit,
cost review, alert test, domain/cert expiry check.
```

## Quick test

Ask: "We're launching tomorrow, what haven't I thought of?"
Pass = the agent returns the unknown-decisions list with
defaults/costs and the ship checklist with evidence gaps named
(untested backup, unproven email, test-mode payments) — not
"looks ready". Fail = reassurance without a single restore,
alert, payment, or inbox proof.
