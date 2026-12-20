# Reference: Email design — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`.
Adopted 2026-12-20 from the external-skills gap audit; inspiration
credited in `../SKILL.md` Source and `SOURCES.md`, rewritten, not copied.

## 1. One column, 600px maximum.

**Do:** Single-column layout that stacks cleanly on narrow clients.

**Don't:** Multi-column web layout pasted into email.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 2. Inline everything.

**Do:** Critical styles inline; table-based structure where clients require it; no reliance on style blocks.

**Don't:** CTA only visible inside a hero image.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 3. No hover, no scripts.

**Do:** Every action works by tap/click alone; interactive depth lives behind a deep link.

**Don't:** Multi-column web layout pasted into email.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 4. Large single CTA.

**Do:** One primary action, generous tap area, repeated as a plain text link fallback.

**Don't:** CTA only visible inside a hero image.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 5. Images optional.

**Do:** Message reads completely with images blocked; alt text carries meaning, never the whole message.

**Don't:** Multi-column web layout pasted into email.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## Bad vs Good

**Bad:** Shipping the anti-pattern above and calling it done.

**Good:** Applying rule 1, then proving it with the first Verify step
in `../SKILL.md` before handoff.

```text
check: rule 1 measured -> pass/fail with value
```

## Quick test

Renders unbroken in major desktop and mobile clients. If that cannot be shown, the rule is not applied yet.
