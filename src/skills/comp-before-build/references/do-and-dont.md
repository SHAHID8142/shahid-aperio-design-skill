# Reference: Comp before build — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`.
Adopted 2026-12-20 from the external-skills gap audit; inspiration
credited in `../SKILL.md` Source and `SOURCES.md`, rewritten, not copied.

## 1. Two comps, one axis.

**Do:** Variants differ on a single named axis so the choice teaches something.

**Don't:** Five variants differing in everything at once.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 2. Approval gate.

**Do:** No production build starts until one comp is explicitly approved.

**Don't:** Build drifting from the approved comp unchecked.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 3. Exact-size reproduction.

**Do:** The build is compared side by side with the comp at identical dimensions.

**Don't:** Five variants differing in everything at once.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 4. Name the divergence.

**Do:** The largest remaining difference between comp and build is stated in handoff.

**Don't:** Build drifting from the approved comp unchecked.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 5. Screenshot loop before the owner sees it.

**Do:** Render at real viewport, screenshot, judge against comp +
negative references, name defects, fix, re-screenshot to confirm.
Max 3 passes, then show owner with evidence either way.

**Don't:** Ship from compiling code and let owner corrections be
the first visual QA.

**Why:** The agent can see its own card-boxing/hairline-spray/
spacing defects in a screenshot; without the loop those defects
cost the owner a correction round every time.

## Bad vs Good

**Bad:** Shipping the anti-pattern above and calling it done.

**Good:** Applying rule 1, then proving it with the first Verify step
in `../SKILL.md` before handoff.

```text
check: rule 1 measured -> pass/fail with value
```

## Quick test

Side-by-side at same dimensions exists. If that cannot be shown, the rule is not applied yet.
