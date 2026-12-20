# Reference: Rtl bidi layout — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`.
Adopted 2026-12-20 from the external-skills gap audit; inspiration
credited in `../SKILL.md` Source and `SOURCES.md`, rewritten, not copied.

## 1. Logical properties only.

**Do:** Use margin/padding/inset-inline and text-align:start/end; physical left/right utilities fail the audit.

**Don't:** Flipping text alignment but leaving nav and actions unmirrored.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 2. Mirror the whole frame.

**Do:** Navigation, action order, back affordance, and progress direction flip; media playback and clocks do not.

**Don't:** Letter-spaced Arabic headings breaking letter joins.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 3. Icons: flip directional, never symbolic.

**Do:** Arrows, chevrons, and send icons mirror; play, check, search, and brand marks stay.

**Don't:** Flipping text alignment but leaving nav and actions unmirrored.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 4. Isolate embedded runs.

**Do:** Wrap Latin names, emails, and numbers in bidi isolation so signs, percents, and units keep logical order.

**Don't:** Letter-spaced Arabic headings breaking letter joins.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 5. One digit system per surface.

**Do:** Pick Western or locale digits deliberately and apply everywhere, including tables and inputs.

**Don't:** Flipping text alignment but leaving nav and actions unmirrored.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 6. Script type rules.

**Do:** No letter-spacing or synthetic italic on Arabic/Hebrew; increase size and leading versus Latin equivalents; use native punctuation.

**Don't:** Letter-spaced Arabic headings breaking letter joins.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## Bad vs Good

**Bad:** Shipping the anti-pattern above and calling it done.

**Good:** Applying rule 1, then proving it with the first Verify step
in `../SKILL.md` before handoff.

```text
check: rule 1 measured -> pass/fail with value
```

## Quick test

RTL screenshot fully mirrors nav, actions, and progress. If that cannot be shown, the rule is not applied yet.
