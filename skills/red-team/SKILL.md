---
name: red-team
description: Attack a design, flow, or system as an adversary before real users and abusers do — attacker, abuser, scammer, and confused-user personas, concrete exploit paths, severity with proof, and mitigations. Use when money, accounts, sharing, uploads, AI features, or public claims are involved and the owner needs holes found honestly, not reassurance that it looks fine.
---

# Red team

Tier 1 foundation. The builder sees the intended path; the attacker
sees every other path. A design that only works when everyone behaves
is unfinished: accounts get farmed, links get forwarded, prices get
manipulated, AI gets prompted into leaking, and ordinary confused
users find the one button that deletes everything. Red team is the
disciplined attempt to break the thing on purpose, with proof, while
breaking it is still cheap — the opposite of the flattering review
that admires the happy path.

For the explained do / don't version — how to do it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Money, accounts, permissions, sharing links, uploads, or personal
  data are involved, before launch or after a major change.
- An AI feature can be prompted, fed documents, or given tools, and
  its failure modes are untested.
- Public claims, pricing, trials, or promotions could be gamed,
  screenshotted, or turned against the brand.
- The owner invokes `/SADS redteam <thing>` or asks "how could this
  be abused / broken / misunderstood?"

**Do NOT use when:** challenging whether to build something at all
(use `devils-advocate`), dissecting a failure that already happened
(use `autopsy`), implementing the security controls themselves (use
`app-security-hardening`, `share-dialog-safety`, `login-bot-defence`),
or auditing accessibility conformance (use `accessibility-audit`).
Red team finds and proves holes; those skills build the fixes.

## Rules

1. **Attack, do not admire.** The job is to break it: skip steps,
   replay requests, edit values the UI pretends are fixed, forward
   private links, upload hostile files, prompt the AI past its
   instructions. If the report reads like a compliment, it failed.
2. **Use named personas.** Run at least: the **attacker** (wants
   data, access, or money), the **abuser/scammer** (wants free
   value: trials, refunds, credits, other people's content), the
   **confused user** (honest, hurried, low literacy, wrong tap), and
   the **malicious insider** where roles exist (staff, moderator,
   partner with legitimate access used wrongly).
3. **Every finding is a path, not a vibe.** State the exact steps:
   entry point, action, what the system wrongly allows, what the
   attacker gains. "Security could be improved" is not a finding;
   "change the price in the request, server accepts it, order total
   becomes 1" is.
4. **Prove it or label it.** Demonstrate where safe (test account,
   staging, harmless payload) and show the result. Where proof
   would harm real users or data, stop at the threshold, describe
   the path, and label it unproven-but-credible with the reason.
   Never test against real users' data or live money.
5. **Severity by impact, not cleverness.** Rank by what is lost:
   money, data, account takeover, legal exposure, trust — times how
   easy and how scalable the path is. A boring one-click hole that
   drains refunds outranks a brilliant chain nobody will run.
6. **Check the trust boundaries.** Anything the client sends can be
   forged: prices, roles, IDs, quantities, timestamps, "already
   paid" flags. Anything a link grants, a forwarder grants. Anything
   the AI reads — documents, web pages, user text — is untrusted
   instruction until proven otherwise.
7. **Attack the UX, not only the code.** Dark-pattern lookalikes,
   confirm dialogs where the destructive button is the easy one,
   share defaults that publish, undo that does not undo, error
   messages that leak whether an account exists. Confused-user
   damage is real damage.
8. **Attack the claims.** Pricing math, "free", discounts, scarcity,
   testimonials, AI output presented as fact: can a screenshot make
   the brand a liar? Can the promotion be stacked, farmed, or
   refunded after consumption? (See `trust-and-ethics` for the
   honest-design side.)
9. **Mitigation with every finding.** Each hole ships with the fix
   direction and the SADS skill that owns it — server-side checks
   (`app-security-hardening`), link and role safety
   (`share-dialog-safety`), bot and credential defence
   (`login-bot-defence`), payment integrity
   (`payment-idempotency-and-ledger`). A hole list with no fixes is
   a scare, not a service.
10. **Report what held.** Paths tried that failed are evidence of
    strength and bound the risk; list them briefly so the owner
    knows the attack surface actually covered, and what was not
    tested. Untested is stated, never implied safe.
11. **Plain words for a non-coder owner.** Translate each finding:
    who can do what to whom, what it costs, how likely. No jargon
    shield, no minimising ("minor issue") for account or money
    holes, no catastrophising preferences into breaches.
12. **Owner decides, risk recorded.** If the owner accepts a risk
    (launch now, fix later), record the finding, severity, and his
    decision. Accepted risk is his right; unrecorded risk is how
    autopsies get written.
    - [Enhancement] Re-run the same attack paths after fixes and
      report pass/fail per path; a fix that was not re-attacked is
      a claim, not a result.

## Checklist

1. Attacker, abuser, confused-user (and insider where relevant)
   personas each given a real attempt.
2. Every finding written as exact steps with attacker gain.
3. Findings proven safely or labelled unproven with reason; no real
   user data or live money touched.
4. Severity ranked by impact × ease × scale.
5. Trust boundaries checked: client-sent values, forwarded links,
   AI-read content.
6. UX and claims attacked, not only code paths.
7. Mitigation and owning skill named per finding.
8. What held and what was not tested stated plainly.
9. Accepted risks recorded with the owner's decision.

## Anti-patterns

- Reviewing the happy path and reporting "looks secure / looks fine."
- Vague findings ("consider improving validation") with no path.
- Severity by how clever the attack feels instead of what it costs.
- Testing exploits on real users, real data, or live payments.
- Hole list with no mitigations, or mitigations with no re-test.
- Minimising money/account holes to please the owner, or inflating
  preferences into emergencies to win an argument.
- [Enhancement] Red-teaming only at launch, when fixes are most
  expensive, instead of at design time when paths are still cheap
  to close.

## Verify

1. Each finding can be replayed from its written steps by someone
   else; gains and severity are explicit.
2. At least the three core personas were attempted; untested areas
   are named, not implied safe.
3. Every finding has a mitigation and an owning skill; accepted
   risks are recorded as the owner's decision.
4. No real user data, accounts, or money were used in testing.
5. [Enhancement] After fixes, the same paths were re-attacked and
   pass/fail reported per path.

## Source

Owner request (Shahidul, 2026-12-25): three modes — Devil's advocate,
Autopsy, Red team — because agents flatter and obey blindly, and he, a
non-coder, needs evidence over pleasing. Red team is the adversarial
mode: attack the design, code, security, and UX before abusers do.
Rules beyond the literal request — personas, proof discipline,
re-attack verification — are the owner's concept developed into
working rules, with added specifics marked [Enhancement].
