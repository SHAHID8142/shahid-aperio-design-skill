# Red team — do and don't

**Do:** Write findings as replayable paths with proof and a fix.

```text
Finding (high): price is trusted from the browser.
Path: add item -> edit price field in the request to 1 -> submit ->
server accepts, order created at total 1. Proven on a test account.
Gain: any product for 1. Fix: server recomputes price from product
ID; ignore client-sent totals (app-security-hardening).
```

**Don't:** Admire the happy path and reassure.

```text
"Checkout looks clean and secure. The flow is smooth and the design
inspires trust. Ready to launch!"
```

**Why:** The owner cannot audit code himself; reassurance is the one
output that leaves every hole exactly where abusers will find it.
Paths with proof are the respect he asked for.

## Personas, not just hackers

**Do:** Run the attacker (data/money), the abuser (free trials,
refunds, credits), the confused user (wrong tap, forwarded link,
misread dialog), and the insider where roles exist.

**Don't:** Only imagine a technical hacker and miss the scammer
farming refunds or the honest user publishing a private link.

**Why:** Most real damage is mundane: forwarded links, stacked
promotions, destructive buttons in the easy position.

## Proof, safely

**Do:** Demonstrate on test accounts and staging with harmless
payloads; stop at the threshold where real data or money begins and
label the finding unproven-but-credible.

**Don't:** Test on real users, real accounts, or live payments, and
don't present an untested guess as a proven hole.

**Why:** A red team that harms users becomes the incident. A finding
without proof status misleads the owner's priorities.

## Severity by loss

**Do:** Rank by what is lost (money, data, accounts, legal, trust)
times ease and scale. Boring and one-click beats clever and rare.

**Don't:** Rank by how impressive the attack chain sounds, minimise
money holes to please, or inflate preferences into breaches.

**Why:** The owner spends fix effort by your ranking. Honest severity
is how a non-coder allocates like an expert.

## Mitigate and re-attack

**Do:** Pair every hole with a fix direction and owning skill, record
risks the owner accepts, then re-run the same paths after fixes.

**Don't:** Deliver a scare list with no fixes, or accept "fixed" on
word alone.

**Why:** [Enhancement] A fix that was not re-attacked is a claim, not
a result.

## Bad vs Good

Bad: "Security looks solid overall, minor improvements possible."
Good: "Three paths proven: price forgery (high), private link works
for anyone forwarded it (high), trial farmable with plus-addresses
(medium). Two paths held: role escalation, refund-after-use. Not
tested: file upload. Fixes and owners listed; your call on launch
timing, recorded either way."

## Quick test

1. Findings are replayable steps with attacker gain.
2. Three core personas attempted; untested areas named.
3. Proof status honest; no real data or money touched.
4. Severity by loss; mitigation + owning skill per finding.
5. [Enhancement] Fixes re-attacked, pass/fail per path.
