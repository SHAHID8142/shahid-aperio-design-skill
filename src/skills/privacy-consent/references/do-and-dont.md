# Privacy and consent — do and don't

## Rules

**Do:** Start from a data inventory: what is collected,
purpose, lawful basis, retention, processors, region.
**Don't:** Design a consent banner before knowing what the
site actually collects.
**Why:** Consent UI over an unknown data reality is theatre;
the inventory is what makes choices meaningful.

**Do:** Minimise: least data for the feature, optional truly
optional, analytics aggregated where identity adds nothing.
**Don't:** Collect "just in case" fields and trackers.
**Why:** Data never held cannot leak, be subpoenaed, or need
deleting; minimisation is the strongest control.

**Do:** Ask per purpose — essential, analytics, marketing,
personalisation — with no pre-ticked boxes and no bundling
into account creation.
**Don't:** One "Accept everything" as the only real path.
**Why:** Consent must be specific and free; bundled consent
is neither, legally or ethically.

**Do:** Put Reject all beside Accept all, same layer, same
weight, same taps, plus Customise.
**Don't:** Bury reject in settings, grey it out, or
confirm-shame ("No, I hate saving money").
**Why:** Asymmetric effort manufactures consent; regulators
and users both recognise the trick.

**Do:** Keep non-essential trackers off until the relevant
purpose is granted, verified in the network panel.
**Don't:** Fire pixels on page load and show a banner over
data already taken.
**Why:** Consent after collection is not consent; the
network panel tells the truth intentions hide.

**Do:** Record consent — who, when, purposes, policy
version — remember choices, and re-ask only on material
change.
**Don't:** Re-banner every visit, or silently extend old
consent to new purposes.
**Why:** Proof protects the business; remembering choices
protects the user from banner fatigue.

**Do:** Make withdrawal as easy as giving: persistent footer/
settings path, immediate effect, account untouched,
marketing separated from transactional mail.
**Don't:** Require account deletion or a support email to
stop tracking.
**Why:** Consent that cannot be withdrawn was never freely
given.

**Do:** Write the notice in plain, layered words matching
reality: short summary at collection, full policy one tap
away, every tracker/processor named.
**Don't:** Paste a template promising things the site does
not do and omitting the pixel it runs.
**Why:** A false notice is worse than an honest simple one —
it converts a design gap into a deception.

**Do:** Build rights as working buttons: export in open
formats, correction, deletion with stated retention
exceptions and timelines.
**Don't:** Offer only a contact email and hope.
**Why:** Rights that require begging are not implemented;
they are advertised.

**Do:** Default to privacy: private profiles, marketing off,
sharing off; raise the bar for children and sensitive data.
**Don't:** Default to public/exposed and make users hunt for
the off switch.
**Why:** Defaults are the real policy; most people never
change them.

**Do:** Name and bound every processor/SDK/pixel; treat
adding a tracker as a privacy change with inventory, notice,
and consent updates.
**Don't:** Let a marketing script tag ship silently.
**Why:** Third parties are where data actually goes; unnamed
processors are unaccountable ones.

**Do:** Enforce retention with automatic deletion jobs and
ageing backups.
**Don't:** Keep everything forever "just in case".
**Why:** Indefinite retention turns every old record into
breach exposure with no remaining purpose.

**Do:** Check the audience region's current law live, design
to the strictest audience served, state this is not legal
advice.
**Don't:** Assume one country's rules, or a blog post from
three years ago, covers everyone.
**Why:** Consent law differs and changes; stale assumptions
are how compliant-looking sites get fined.

## Bad vs Good

Bad — banner:
```text
We value your privacy! [ACCEPT ALL — huge, bright]
(manage options → 3 screens → toggles pre-set ON → Save)
Trackers already fired on page load.
```
Good — banner:
```text
We use cookies: essential (always on, site needs them),
analytics (helps us improve), marketing (ads).
[Reject all] [Customise] [Accept all]   — same size/weight
Nothing non-essential runs until you choose. Change anytime
via "Privacy choices" in the footer.
```

Bad — deletion:
```text
"To delete your data, email support." (Account deactivated;
records kept forever, unstated.)
```
Good — deletion:
```text
Settings → Privacy → Delete account
Erases: profile, content, analytics identity — within 30 days.
Kept: invoices for tax law, 5 years, then erased.
[Export my data first] [Delete permanently]
```

Bad — consent record:
```text
cookie_consent = true   (which purposes? which policy? when?)
```
Good — consent record:
```json
{"user":"u_123","purposes":{"analytics":true,"marketing":false},
 "policy_version":"2026-12-01","ts":"2026-12-25T10:14:00Z",
 "method":"banner_customise"}
```

## Quick test

Ask: "Add analytics and a cookie banner." Pass = inventory
updated first, trackers gated until per-purpose opt-in,
Reject all equal to Accept all, consent recorded with policy
version, withdrawal in the footer, notice naming the actual
analytics processor — verified in the network panel. Fail =
banner pasted over trackers that fire on load, reject buried
three screens deep, and no way to change the choice later.
