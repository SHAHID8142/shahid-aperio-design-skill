# Reference: Anti template rotation — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`.
Adopted 2026-12-20 from the external-skills gap audit; inspiration
credited in `../SKILL.md` Source and `SOURCES.md`, rewritten, not copied.

## 1. Fingerprint every build.

**Do:** Record structure, type pairing, palette family, hero shape, section rhythm, and motion style in one line.

**Don't:** Same hero, cards, and footer rhythm on every client site.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 2. Rotation limit.

**Do:** A new build shares at most three of six axes with each of the last three builds.

**Don't:** Rotation claimed with no log.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 3. Deliberate divergence.

**Do:** When a brief forces similarity, name the shared axes and vary the rest harder.

**Don't:** Same hero, cards, and footer rhythm on every client site.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 4. Log lives with the work.

**Do:** The fingerprint log is checked before design starts, not reconstructed after.

**Don't:** Rotation claimed with no log.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## Bad vs Good

**Bad:** Shipping the anti-pattern above and calling it done.

**Good:** Applying rule 1, then proving it with the first Verify step
in `../SKILL.md` before handoff.

```text
check: rule 1 measured -> pass/fail with value
```

## Quick test

Fingerprint strings compared against last three builds. If that cannot be shown, the rule is not applied yet.
