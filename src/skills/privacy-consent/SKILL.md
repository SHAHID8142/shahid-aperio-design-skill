---
name: privacy-consent
description: Privacy consent UX, granular opt-in, reject as easy as accept, withdrawal. Use for cookie banners and personal-data handling.
---

# Privacy and consent

Tier 3 skill (Screens/Flows). The failure this prevents: a
cookie banner where Accept is a big bright button and Reject
hides three screens deep, trackers firing before any choice,
consent that can never be withdrawn, and a privacy policy
promising deletion that no button actually performs. Consent
obtained by exhaustion is not consent — it is a dark pattern
with legal and trust consequences.

For the explained do / don't version — how to design it and how
not to, with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- Cookie banners, consent walls, tracking/analytics choices,
  marketing opt-ins, preference centres.
- Deciding what personal data a feature collects, why, how
  long it is kept, and who it is shared with.
- Account data rights: access, export, correction, deletion,
  and the screens that perform them.
- Adding any third-party script, SDK, pixel, or processor
  that touches user data.

**Do NOT use when:** device permissions such as camera,
microphone, or location (`permission-prompts` — the operating
system prompt; this skill covers the data purpose behind it);
sharing/access control for a resource (`share-dialog-safety`);
general dark-pattern audit beyond consent (`trust-and-ethics`);
launch legal pages as a checklist item (`ship-safely` — this
skill designs the consent system those pages describe);
notification switches inside settings (`settings-admin-crud`).

## Rules

1. **Know your data before you ask.** Maintain a plain data
   inventory: what is collected, purpose, lawful basis,
   retention, processors, region. If a field or tracker has
   no stated purpose, it is not collected. Consent UI built
   before the inventory is decoration over ignorance.
2. **Minimise by default.** Collect the least data that makes
   the feature work; optional fields marked optional and
   truly optional; analytics aggregated/anonymised where
   individual identity adds nothing. The safest data is the
   data never held.
3. **Consent is specific, informed, unambiguous, free.**
   Separate choice per purpose (essential, analytics,
   marketing, personalisation) — never one bundled "accept
   everything" as the only path. No pre-ticked boxes, no
   consent by scrolling or by using the site, no tying
   unrelated purposes to account creation.
4. **Reject is as easy as accept.** Same layer, same visual
   weight, same number of taps. "Accept all" beside
   "Reject all" beside "Customise". A reject path buried in
   settings, greyed, or worded as self-insult ("No, I hate
   saving money") is a dark pattern — banned.
5. **Nothing non-essential fires before consent.** Analytics,
   advertising pixels, session replay, and third-party embeds
   that track stay off until the relevant purpose is granted;
   essential-only means the site fully works. Verify in the
   network panel, not in intentions. [Enhancement] Honour
   browser privacy signals (for example Global Privacy
   Control) where the audience's law requires it.
6. **Consent is recorded and versioned.** Store who/when/
   what purposes/policy version, so a choice can be proven
   and re-asked when purposes materially change. Re-consent
   is a fresh choice, not a silent extension of the old one;
   banner fatigue is solved by remembering choices, not by
   re-asking every visit.
7. **Withdrawal is as easy as giving.** A persistent,
   findable path (footer link / settings) to change or
   withdraw any purpose, effective immediately, without
   deleting the account or contacting support. Withdrawing
   marketing never breaks transactional mail (resets,
   receipts) and the UI separates the two.
8. **Privacy notice in plain, layered words.** Short summary
   at the point of collection (what, why, how long, who
   sees it), full policy one tap away, written for the
   reader's language and reading level per `content-design`.
   The notice matches reality — every tracker and processor
   named; a template that promises what the site does not
   do is worse than an honest simple notice.
9. **Rights are working buttons, not email addresses.**
   Access/export (open formats), correction, and deletion
   paths inside the product where accounts exist, with
   identity verification proportionate to the risk, stated
   timelines, and confirmation when done. Deletion states
   what is erased, what must be retained (for example tax
   records) and for how long, in plain words.
10. **Defaults protect the person.** Privacy-friendly
    defaults: profiles private, location off, marketing off,
    data sharing off — opt-in to exposure, never opt-out of
    it. Children and sensitive data (health, precise
    location, biometrics) raise the bar: stricter consent,
    guardian flows where required, and specialist legal
    review before building. [Enhancement]
11. **Third parties are named and bounded.** Every processor/
    SDK/pixel listed with purpose and data shared; contracts/
    DPAs in place where required; data-processing region
    stated. Adding a tracker is a privacy change requiring
    inventory + notice + consent update — never a silent
    script tag in a marketing deploy.
12. **Retention is enforced, not aspirational.** Each data
    type has a retention period and an automatic deletion/
    anonymisation job; backups age out on a stated cycle.
    "Keep forever, just in case" is a breach waiting for a
    date.
13. **Security is part of privacy.** Encryption in transit
    and at rest, least-privilege access to personal data,
    audit-logged admin access and exports (see
    `settings-admin-crud`), breach response plan with who
    notifies whom and when. Consent screens over leaky
    storage protect nobody.
14. **Law is regional — check, don't assume.** Requirements
    differ by audience region (for example EU/UK consent
    standards, US state opt-outs, Bangladesh and other local
    law); design to the strictest audience actually served,
    and re-check current rules live per `verification-gates`.
    This skill is design guidance, not legal advice — say so,
    and recommend qualified local review when money, health,
    children, or large-scale tracking are involved.

15. **Logs and third-party payloads are minimised, not just
    secret-free.** Emails, phones, tokens, and PII never enter logs
    or error handlers; analytics/error-tracking/AI SDK payloads are
    field-stripped to what the processor needs. No PII or tokens in
    `localStorage` (any script on the page can read it); session
    material lives in `HttpOnly` cookies or memory per
    `backend-auth-rbac`.

## Checklist

- [ ] Data inventory: what, purpose, basis, retention, processors
- [ ] Minimised collection; optional truly optional
- [ ] Granular per-purpose consent; no pre-ticked, no bundling
- [ ] Reject all = Accept all in layer, weight, and taps
- [ ] No non-essential tracker fires before consent (verified)
- [ ] Consent recorded: who, when, purposes, policy version
- [ ] Withdraw/change path persistent, immediate, account-safe
- [ ] Plain layered notice matching actual trackers/processors
- [ ] Export/correction/deletion work in-product, timelines stated
- [ ] Privacy-protective defaults; sensitive/children bar raised
- [ ] Processors named, bounded, region stated; additions gated
- [ ] Retention enforced by deletion jobs, backups age out
- [ ] Encryption, least privilege, audited access, breach plan
- [ ] Regional law checked live; not-legal-advice stated

## Anti-patterns

- Accept bright and huge; Reject grey, tiny, or three
  screens deep behind "Manage options".
- Trackers and pixels firing on page load, consent banner
  as pure theatre over data already taken.
- Pre-ticked marketing box; consent bundled into "Create
  account"; confirm-shaming copy on the decline path.
- Consent that cannot be withdrawn without deleting the
  account or emailing support.
- Privacy policy copied from a template naming data the
  site never collects — and omitting the pixel it does.
- "Delete my data" that only deactivates login while
  everything is retained forever, unstated.

## Verify

1. Network test: fresh visit, no choice made — zero
   non-essential trackers/cookies in the network panel;
   reject all, reload — still zero, site fully works.
2. Symmetry test: count taps and compare visual weight for
   Accept all vs Reject all; withdrawal from footer/settings
   takes no more effort than giving consent did.
3. Record test: grant analytics only; the stored record
   shows purposes, timestamp, and policy version; withdraw
   and confirm tracking stops immediately.
4. Rights test: export account data (open format, complete),
   then delete the account; confirmation states what was
   erased and what is retained, why, and until when.
5. Truth test: every tracker/processor observed in the
   network panel appears in the inventory and the privacy
   notice; nothing in the notice is absent from reality.

## Source

Owner request (Shahidul, 2026-12-25): new skill in the
owner-requested gap set, Tier 3 Screens/Flows. Rules grounded
in widely adopted consent standards (specific/informed/
unambiguous consent, reject-as-easy-as-accept, no tracking
before consent, withdrawal parity) and marked [Enhancement]
where mechanisms are judgement calls. Regional legal
requirements change and must be re-checked live; this skill
is not legal advice. No source creator is quoted.
