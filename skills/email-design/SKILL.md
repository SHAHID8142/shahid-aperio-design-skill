---
name: email-design
description: Design HTML email that survives mail clients — narrow single column, inline styles, table layout, large tap targets, no hover dependence, deep links out to the web. Use when building transactional or marketing email templates.
---

# Email design

Design HTML email that survives mail clients — narrow single column, inline styles, table layout, large tap targets, no hover dependence, deep links out to the web..

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- HTML email templates, transactional mail.

**Do NOT use when:** Web pages (`landing-hero-and-conversion`) or print documents (`print-and-invoice-views`).

## Rules

1. **One column, 600px maximum.** Single-column layout that stacks cleanly on narrow clients.
2. **Inline everything.** Critical styles inline; table-based structure where clients require it; no reliance on style blocks.
3. **No hover, no scripts.** Every action works by tap/click alone; interactive depth lives behind a deep link.
4. **Large single CTA.** One primary action, generous tap area, repeated as a plain text link fallback.
5. **Images optional.** Message reads completely with images blocked; alt text carries meaning, never the whole message.

6. [Enhancement] State the check result in handoff with the measured value, not an adjective.

## Checklist

- [ ] One column, 600px maximum
- [ ] Inline everything
- [ ] No hover, no scripts
- [ ] Large single CTA
- [ ] Images optional

## Anti-patterns

- Multi-column web layout pasted into email.
- CTA only visible inside a hero image.

## Verify

1. Renders unbroken in major desktop and mobile clients.
2. Images-off version still states the offer and action.
3. Handoff names the measured result for each check above.

## Source

Gap-audit adoption 2026-12-20, inspired by Impeccable (Apache-2.0) — gap-audit inspiration, rewritten; no endorsement. Rules rewritten in
SADS measurable format; no external text copied.
