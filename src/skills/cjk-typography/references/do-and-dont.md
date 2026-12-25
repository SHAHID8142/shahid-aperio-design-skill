# Reference: Cjk typography — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`.
Adopted 2026-12-20 from the external-skills gap audit; inspiration
credited in `../SKILL.md` Source and `SOURCES.md`, rewritten, not copied.

## 1. Load a real script family.

**Do:** The named CJK family must actually download; silent fallback to a default serif fails.

**Don't:** Declaring a CJK family that never loads.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 2. Weight and leading ranges.

**Do:** Body weight regular/medium, leading looser than Latin (about 1.7–1.9), tracking near zero.

**Don't:** Closing punctuation stranded at line start.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 3. Script line-breaking.

**Do:** Closing punctuation and small kana never start a line; use locale line-break rules, not word-break hacks.

**Don't:** Declaring a CJK family that never loads.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 4. Full-width punctuation unmixed.

**Do:** Full-width marks with CJK text, half-width only inside Latin runs; never both in one sentence.

**Don't:** Closing punctuation stranded at line start.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 5. No synthetic emphasis.

**Do:** Avoid fake italic/oblique on CJK; use weight or colour for emphasis.

**Don't:** Declaring a CJK family that never loads.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 6. Mixed-script spacing.

**Do:** Consistent, deliberate spacing between CJK and Latin/number runs across the surface.

**Don't:** Closing punctuation stranded at line start.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## Bad vs Good

**Bad:** Shipping the anti-pattern above and calling it done.

**Good:** Applying rule 1, then proving it with the first Verify step
in `../SKILL.md` before handoff.

```text
check: rule 1 measured -> pass/fail with value
```

## Quick test

Clean-profile load shows the script font downloading. If that cannot be shown, the rule is not applied yet.
