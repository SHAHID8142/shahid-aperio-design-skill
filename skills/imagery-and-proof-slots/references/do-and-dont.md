# Reference: Imagery and proof slots — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`.
Adopted 2026-12-20 from the external-skills gap audit; inspiration
credited in `../SKILL.md` Source and `SOURCES.md`, rewritten, not copied.

## 1. Slots always render.

**Do:** Each slot shows a user image, a credited stand-in, or the built product — never a grey void.

**Don't:** Placeholder boxes shipped as design.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 2. Cap empty slots at five.

**Do:** More than five unresolved imagery slots means the page is not ready to build.

**Don't:** Photo wall with no readable argument.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 3. Photo area budget.

**Do:** Photography occupies at most one third of page area; type and proof carry the rest.

**Don't:** Placeholder boxes shipped as design.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 4. No photo-led adjacency.

**Do:** Two consecutive photo-led sections collapse into a gallery; vary section composition.

**Don't:** Photo wall with no readable argument.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 5. Proof near claims.

**Do:** Screenshots, logos, and quotes sit beside the claim they support, not in a distant strip.

**Don't:** Placeholder boxes shipped as design.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## Bad vs Good

**Bad:** Shipping the anti-pattern above and calling it done.

**Good:** Applying rule 1, then proving it with the first Verify step
in `../SKILL.md` before handoff.

```text
check: rule 1 measured -> pass/fail with value
```

## Quick test

Slot count and photo-area share measured at desktop width. If that cannot be shown, the rule is not applied yet.
