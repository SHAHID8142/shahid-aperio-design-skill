---
name: design-tokens
description: Build a design system from tokens — colour roles named by job, spacing multiples, four type sizes, nested radius rule, and a two-layer shadow elevation scale with dark-mode surfaces. Use when starting a design system, restyling a product, or reviewing hard-coded values.
---

# Design tokens

Five tokens turn a grey wireframe into a real screen. Every value from a token, never typed by hand.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Starting or auditing a design system.
- Restyling, theming, or adding dark mode.
- Reviewing components with one-off colours, gaps, and shadows.

**Do NOT use when:** individual colour/type decisions (use `color-system`/`typography-scale`) — this skill is the token architecture.

## Rules

1. **Colour roles named by job, not hue.** Background, surface, text, muted, primary. Swap the roles and dark mode comes almost free.
2. **Spacing in multiples of four.** 4, 8, 16, 24, 32, 48 as tokens (see `whitespace-proximity`); no hand-typed gaps.
3. **Type from one scale.** Four or five sizes from one ratio, nothing in between (see `typography-scale`).
4. **Nested radius rule.** Outer radius equals inner radius plus padding, so nested corners stay concentric instead of pinching.
5. **Elevation is a scale, not a guess.** Card, dropdown, modal each get one shadow token; no component invents a custom value.
6. **Two shadow layers.** A tight contact layer (about 1px down, 2px blur) plus a wide lift layer (about 8px down, 24px blur). One layer of pure black at 25% is what makes cards look dirty.
7. **Tint shadows with the background hue** at low opacity (around 8%) instead of pure black; mud disappears.
8. **One light source.** Positive Y offset, zero X offset on every shadow in the app, so nothing looks lit by two suns.
9. **Dark mode raises with surface, not shadow.** Shadows vanish on dark; elevation comes from a lighter surface and a 1px top border.

- [Enhancement] Tokens ship as CSS custom properties (or platform equivalents) with semantic role names; primitives stay private.

- [Enhancement] Motion duration/easing tokens follow `motion-and-microinteractions`.

- [Enhancement] Dark elevation tokens and zero-flash theming follow `dark-mode-craft`; focus-ring token follows `keyboard-and-focus-system`.

- **Nested radius is one sum.** Outer corner radius = inner radius + padding between them. Equal radii on nested rounded corners look misaligned; compute, don't eyeball (merged from Memorisely reel, 2026-12-15, caption-extracted).

**External audit additions (2026-12-20):**
- [U8/U26/U27/U57/U58] Theme selection, caret, scrollbar, and link underline from the palette, not browser defaults; no colour/font literal outside the token block; token export traps checked (Tailwind v4 `@theme static`, `--spacing-*` naming, shadcn collisions, DTCG `$type`), a locked-system file is never silently overwritten; radius scales by element size, not all-pill; no hard offset shadow as default elevation.

## Checklist

- [ ] Colour tokens named by role, not hue
- [ ] Spacing, type, radius, shadow all tokenised
- [ ] Nested corners concentric: outer = inner + padding
- [ ] Elevation scale with one token per level
- [ ] Two-layer tinted shadows, single light direction
- [ ] Dark mode elevation via lighter surface + top border

## Anti-patterns

- Blue-500 used directly in components; theming by find-and-replace.
- Hand-typed 13px gaps and 17px font sizes.
- Nested cards with identical radius, corners pinching.
- One black 25% shadow on every card.
- Custom shadow values per component.

## Verify

1. Grep components for raw hex/px/shadow values outside token files: near zero
2. Toggle dark mode: roles swap, elevation reads via lighter surface + 1px top border
3. Nested card corner: outer radius = inner radius + padding (concentric)

## Source

Two Design Motion reels merged as one skill under the owner's standing merge rule, extracted 2026-12-19 and rewritten in our own words; see `SOURCES.md` in the repo root. Five tokens (posted 2026-11-11) and shadow system (posted 2026-11-16).
