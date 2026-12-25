---
name: paywall-and-upgrade-flows
description: Design paywalls and upgrades that convert without trapping: value before ask, honest pricing, trial terms, upgrade and downgrade paths, and graceful limits. Use when adding plans, trials, feature gates, or usage limits.
---

# Paywall and upgrade flows

A paywall is a sales conversation at the exact moment of need. Show the value, state the terms plainly, and let people leave with dignity; pressure converts worse than clarity over time.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Adding plans, trials, feature gates, or usage limits.
- Upgrade prompts interrupt work or convert poorly.
- Downgrade, pause, or cancel paths need design.

**Do NOT use when:** static pricing page layout (use `pricing-tables`) or subscription management screens (use `billing-page`).

## Rules

1. **Value before ask.** The gate appears after the user has felt the feature value, or shows a real preview, never a blind wall at first click (see `first-run-onboarding`).
2. **Terms on the button surface.** Price, period, trial length, conversion date, and renewal shown where the decision happens (see `trust-and-ethics`).
3. **One recommended plan, honestly.** Recommendation reflects typical fit, comparison table stays complete, monthly/annual maths shown both ways (see `pricing-tables`).
4. **Limits warn before they bite.** Usage meters visible, 80 and 100 percent warnings, overage behaviour stated before it happens (see `state-management`).
5. **Upgrade is instant and prorated clearly.** What changes now, what charges now, what credits apply, stated before confirming (see `billing-page`).
6. **Downgrade is a first-class path.** What is lost, what data is kept, when it takes effect; no hostage data, export always available.
7. **Trial needs no card unless stated.** If a card is required, say so before signup and remind before charging; reminder timing is part of the design.
8. **Gate copy names the benefit, not the punishment.** Unlock X to do Y beats You cannot do Y; locked features remain discoverable (see `content-design`).
9. **Dismissal is respected.** Closing a paywall returns to work intact; re-prompt frequency is capped and contextual, never nagging.
10. **Team and seat maths are explicit.** Per-seat price, seat count, and who pays are unambiguous before inviting anyone (see `share-dialog-safety`).

- [Enhancement] Instrument gate views, dismissals, conversions, and refunds per placement; kill placements that convert by confusion.
- [Enhancement] Offer pause as a real alternative to cancel, with resume date and data retention stated.

## Anti-patterns

- Blind wall at first click, before the user has felt the value or seen a real preview.
- "Free trial" that requires a card undisclosed, then charges with no reminder; renewal price buried.
- Usage limit biting with no meter or warning; overage charges arriving as a surprise.
- Downgrade holding data hostage with export blocked; cancel hidden behind guilt copy.
- Dismissed paywall re-prompting on every screen; per-seat maths hidden until after invites are sent.

## Verify

1. Gate shows value or preview before asking for payment.
2. Price, period, trial conversion, and renewal visible at decision point.
3. Usage warnings appear before limits block work.
4. Downgrade path states losses, data retention, and effective date.
5. Dismissing the paywall restores work exactly, re-prompts capped.

## Source

Owner-curated gap research, 2026-12-24 (SADS gap analysis): no existing skill covered this ground. Rules written from web standards and production UI practice, cross-linked to existing SADS skills.

## Checklist

1. Value first, terms plain, recommendation honest.
2. Limits warned, upgrade prorated, downgrade dignified.
3. Trial and card terms stated before commitment.
4. Dismissal respected, placements measured.
