---
name: cjk-typography
description: Set Chinese, Japanese, and Korean text correctly — real script families loaded, weight and leading ranges, script-aware line breaking, full-width punctuation discipline. Use when shipping CJK locales or auditing CJK rendering.
---

# Cjk typography

Set Chinese, Japanese, and Korean text correctly — real script families loaded, weight and leading ranges, script-aware line breaking, full-width punctuation discipline..

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- CJK locale typography and font loading.

**Do NOT use when:** RTL mirroring (`rtl-bidi-layout`) or Latin scale work (`typography-scale`).

## Rules

1. **Load a real script family.** The named CJK family must actually download; silent fallback to a default serif fails.
2. **Weight and leading ranges.** Body weight regular/medium, leading looser than Latin (about 1.7–1.9), tracking near zero.
3. **Script line-breaking.** Closing punctuation and small kana never start a line; use locale line-break rules, not word-break hacks.
4. **Full-width punctuation unmixed.** Full-width marks with CJK text, half-width only inside Latin runs; never both in one sentence.
5. **No synthetic emphasis.** Avoid fake italic/oblique on CJK; use weight or colour for emphasis.
6. **Mixed-script spacing.** Consistent, deliberate spacing between CJK and Latin/number runs across the surface.

7. [Enhancement] State the check result in handoff with the measured value, not an adjective.

## Checklist

- [ ] Load a real script family
- [ ] Weight and leading ranges
- [ ] Script line-breaking
- [ ] Full-width punctuation unmixed
- [ ] No synthetic emphasis
- [ ] Mixed-script spacing

## Anti-patterns

- Declaring a CJK family that never loads.
- Closing punctuation stranded at line start.

## Verify

1. Clean-profile load shows the script font downloading.
2. Long paragraph breaks with no punctuation at line starts.
3. Mixed sentence punctuation is one width system.

## Source

Gap-audit adoption 2026-12-20, inspired by Unslop by Damir Sokolovsky (CC BY 4.0) — gap-audit inspiration, rewritten; no endorsement. Rules rewritten in
SADS measurable format; no external text copied.
