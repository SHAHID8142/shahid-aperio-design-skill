---
name: trust-and-ethics
description: Audit and design against dark patterns: consent, cookie banners, cancel flows, pricing honesty, and GDPR, DSA, and accessibility compliance surfaces. Use when reviewing growth tactics, consent, subscriptions, or anything users might call a trap.
---

# Trust and ethics

Trust is a conversion feature with a long memory. Every trick that lifts a metric this week teaches users to distrust the product next month.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Reviewing signup, consent, cookie, pricing, or cancel flows.
- Growth tactics feel manipulative or complaints mention traps.
- Compliance surfaces: privacy, consent, accessibility statements.

**Do NOT use when:** promotion honesty alone (use `honest-promotions`) or billing screens alone (use `billing-page`); this skill audits the pattern behind them.

## Rules

1. **Consent is informed and symmetric.** Accept and decline are equally easy, equally visible, same number of steps; pre-ticked boxes are not consent.
2. **Cancel is as easy as signup.** Same medium, no forced call, no maze; retention offers are honest and skippable once (see `billing-page`).
3. **Prices tell the whole story early.** Total, renewal, trial conversion date, and fees shown before commitment (see `pricing-tables`, `paywall-and-upgrade-flows`).
4. **No fake urgency or scarcity.** Countdowns end, stock counts move, viewer numbers are real or absent (see `honest-promotions`).
5. **Confirm-shaming is banned.** Decline options state the choice plainly, never insult the user for refusing.
6. **Defaults serve the user.** Privacy-protective, notification-light defaults; growth defaults require explicit opt-in (see `permission-prompts`).
7. **Data use is explainable in one screen.** What is collected, why, how long, how to delete; the delete path actually deletes.
8. **Vulnerable users get more protection, not more pressure.** No targeting by distress signals; spending and streak mechanics have brakes.
9. **Accessibility is compliance and ethics.** WCAG 2.2 AA treated as a floor, statement published, feedback route staffed (see `accessibility-audit`).
10. **Dark-pattern audit is scheduled.** Signup, consent, pricing, cancel, and delete flows reviewed against this list every release (see `research-and-testing`).

- [Enhancement] Publish a plain-language trust page: data, pricing, cancel, delete, accessibility, each one click from settings.
- [Enhancement] Track complaint keywords (trap, trick, cancel, charged) as a trust metric beside conversion.

## Anti-patterns

- Accept big and bright, decline grey and maze-like; confirm-shaming — "No, I hate saving money".
- Fake countdowns that reset, invented stock counts and viewer numbers.
- Pre-ticked consent boxes and privacy-invasive defaults with the opt-out buried.
- Signup in one click, cancel only by phone call; a delete button that does not delete.
- Trial conversion, renewal, and fees revealed only after commitment; distress signals used for targeting.

## Verify

1. Decline and accept consent take equal steps and visual weight.
2. Cancel completes in-product without forced contact or maze.
3. Trial end date, renewal price, and total shown before signup.
4. No fake countdown, stock, or viewer numbers anywhere.
5. Delete account path works end-to-end and states what is erased.

## Source

Owner-curated gap research, 2026-12-24 (SADS gap analysis): no existing skill covered this ground. Rules written from web standards and production UI practice, cross-linked to existing SADS skills.

## Checklist

1. Symmetric consent, easy cancel, honest prices.
2. No fake urgency, shaming, or growth defaults.
3. Data use and deletion explainable and real.
4. Audit scheduled, trust metrics watched.
