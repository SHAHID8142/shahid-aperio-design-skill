# Reference: Brand truth verification — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`.
Adopted 2026-12-20 from the external-skills gap audit; inspiration
credited in `../SKILL.md` Source and `SOURCES.md`, rewritten, not copied.

## 1. Never theme from memory.

**Do:** Brand colours, type, and logo come from the live site or owner files, not recall.

**Don't:** Approximate brand hex invented from memory.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 2. Fetch safely.

**Do:** Homepage plus same-origin CSS only, with SSRF guards on redirects and private addresses.

**Don't:** Logo redrawn instead of sourced.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 3. Extract mechanically.

**Do:** Values are parsed from fetched CSS, not eyeballed from screenshots.

**Don't:** Approximate brand hex invented from memory.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 4. Date the cache.

**Do:** Brand spec records fetch date; values older than 90 days are refetched before reuse.

**Don't:** Logo redrawn instead of sourced.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## Bad vs Good

**Bad:** Shipping the anti-pattern above and calling it done.

**Good:** Applying rule 1, then proving it with the first Verify step
in `../SKILL.md` before handoff.

```text
check: rule 1 measured -> pass/fail with value
```

## Quick test

Brand spec shows fetched values with a date. If that cannot be shown, the rule is not applied yet.
