# Reference: Page shape vocabulary — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`.
Adopted 2026-12-20 from the external-skills gap audit; inspiration
credited in `../SKILL.md` Source and `SOURCES.md`, rewritten, not copied.

## 1. Name the shape.

**Do:** The chosen macrostructure is named before styling begins, from a shared vocabulary.

**Don't:** Hero, three features, footer by reflex.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 2. Deck delta rule.

**Do:** A card deck drops at least one base card and promotes one card to a different treatment.

**Don't:** Identical cards with invented content.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 3. Provenance for material cards.

**Do:** Cards showing product material trace to real captures or owner assets.

**Don't:** Hero, three features, footer by reflex.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 4. Shape serves content.

**Do:** If content fights the shape, change the shape; never pad content to fill it.

**Don't:** Identical cards with invented content.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## Bad vs Good

**Bad:** Shipping the anti-pattern above and calling it done.

**Good:** Applying rule 1, then proving it with the first Verify step
in `../SKILL.md` before handoff.

```text
check: rule 1 measured -> pass/fail with value
```

## Quick test

Chosen shape and deck delta stated before build. If that cannot be shown, the rule is not applied yet.
