---
name: rtl-bidi-layout
description: Mirror interfaces correctly for right-to-left locales — logical properties, full layout mirroring, directional icon rules, bidi isolation, digit and punctuation discipline. Use when adding Arabic, Hebrew, Persian, or Urdu support or auditing RTL rendering.
---

# Rtl bidi layout

Mirror interfaces correctly for right-to-left locales — logical properties, full layout mirroring, directional icon rules, bidi isolation, digit and punctuation discipline..

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- RTL locale support, dir=rtl layouts, mixed-direction content.

**Do NOT use when:** Latin-only pages (`layout-grid-system`) or CJK script rules (`cjk-typography`).

## Rules

1. **Logical properties only.** Use margin/padding/inset-inline and text-align:start/end; physical left/right utilities fail the audit.
2. **Mirror the whole frame.** Navigation, action order, back affordance, and progress direction flip; media playback and clocks do not.
3. **Icons: flip directional, never symbolic.** Arrows, chevrons, and send icons mirror; play, check, search, and brand marks stay.
4. **Isolate embedded runs.** Wrap Latin names, emails, and numbers in bidi isolation so signs, percents, and units keep logical order.
5. **One digit system per surface.** Pick Western or locale digits deliberately and apply everywhere, including tables and inputs.
6. **Script type rules.** No letter-spacing or synthetic italic on Arabic/Hebrew; increase size and leading versus Latin equivalents; use native punctuation.

7. [Enhancement] State the check result in handoff with the measured value, not an adjective.

## Checklist

- [ ] Logical properties only
- [ ] Mirror the whole frame
- [ ] Icons: flip directional, never symbolic
- [ ] Isolate embedded runs
- [ ] One digit system per surface
- [ ] Script type rules

## Anti-patterns

- Flipping text alignment but leaving nav and actions unmirrored.
- Letter-spaced Arabic headings breaking letter joins.

## Verify

1. RTL screenshot fully mirrors nav, actions, and progress.
2. Grep finds no physical left/right layout utilities.
3. Signed percent and phone number render in correct order.

## Source

Gap-audit adoption 2026-12-20, inspired by Unslop by Damir Sokolovsky (CC BY 4.0), Impeccable (Apache-2.0), Hallmark (MIT) — gap-audit inspiration, rewritten; no endorsement. Rules rewritten in
SADS measurable format; no external text copied.
