---
name: rtl-bidi-layout
description: Mirror interfaces for RTL locales with logical properties and bidi rules. Use when adding Arabic, Hebrew, Persian, or Urdu support.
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
- **Quoted-text residue.** No gradient, glow, or animation on
  Quranic or quoted text; exact text from a verified source only.
  Cairo/Tajawal-by-default is a tell, fake bold is banned, Arabic
  body leading 1.6-1.8 and headings 1.3-1.4, hype/greeting copy
  cut like any filler.

- **Grade RTL compatibility before recommending a style
  (ui-ux-pro-max merge).** Classify each candidate style/product
  pattern full (mirrors cleanly), partial (mirrors but icons,
  carousels, motion paths, and charts need per-component checks),
  or caveats (the pattern encodes reading direction). State the
  grade before recommending; for a strict RTL build propose a
  mirrorable alternative instead of discovering breakage late.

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
nextlevelbuilder `ui-ux-pro-max-skill` audit 2026-12-25 @ec6f956 (MIT, attributed; own words, nothing copied): merged rule above.
