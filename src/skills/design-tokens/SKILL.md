---
name: design-tokens
description: Build design tokens: colour roles, spacing multiples, type sizes, radius and shadow scales. Use when starting a design system.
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
10. **Alpha hairline borders (`#32` C10).** Use subtle alpha hairline borders (`rgb(0 0 0 / 0.12)` light, `rgb(255 255 255 / 0.12)` dark) so dividers and card strokes adapt naturally across tinted grounds (keeping WCAG 3:1 contrast on interactive input boundaries per `color-system`).
11. **Optional continuous / squircle corner tokens (`#53` C14).** Treat continuous corner smoothing (`corner-shape: squircle` progressive enhancement on web; native continuous corners on iOS/Compose) as an optional token refinement layered cleanly over standard `border-radius` tokens.

- [Enhancement] Tokens ship as CSS custom properties (or platform equivalents) with semantic role names; primitives stay private.

- [Enhancement] **One source, generated docs, drift check.** Token values live in exactly one source file; design-system docs, previews, and platform outputs are generated from it (Style Dictionary or equivalent), never hand-copied. Changing a value (e.g. accent blue → red) updates source + generated docs/preview + decision record in the same chunk, proven by grepping the old value to zero in current code/docs (dated history exempt). See `agent-handoff-and-logs` rule 12. A hex typed into documentation by hand is a stale doc waiting for its date.

- [Enhancement] Motion duration/easing tokens follow `motion-and-microinteractions`.

- [Enhancement] Dark elevation tokens and zero-flash theming follow `dark-mode-craft`; focus-ring token follows `keyboard-and-focus-system`.

- **Nested radius is one sum.** Outer corner radius = inner radius + padding between them. Equal radii on nested rounded corners look misaligned; compute, don't eyeball (merged from Memorisely reel, 2026-12-15, caption-extracted).

**External audit additions (2026-12-20):**
- [U8/U26/U27/U57/U58] Theme selection, caret, scrollbar, and link underline from the palette, not browser defaults; no colour/font literal outside the token block; token export traps checked (Tailwind v4 `@theme static`, `--spacing-*` naming, shadcn collisions, DTCG `$type`), a locked-system file is never silently overwritten; radius scales by element size, not all-pill; no hard offset shadow as default elevation.


**Token naming grammar (merged from Memorisely reel, posted 2026-11-26, transcript truncated mid-sentence — formula read, worked examples not returned).** Name semantic tokens by formula: UI element first, then priority, then state as modifier, across categories such as interface background, layout surface, component background, border, text, and icon — so humans and AI agents both know where each token belongs. This composes with naming roles by job: element + priority + state IS the semantic layer's grammar, while primitive values stay private behind it. [Enhancement] Fix the priority vocabulary (primary/secondary/tertiary) and state vocabulary (hover/active/disabled/focus) in one list, and decide which tokens are global vs component-specific, before naming — the source does not define either list, so any examples are ours, not the creator's.


**Identity rules before templates (merged from Design Motion reel, posted 2026-11-04, caption + browser watch 2026-12-24; narration was music only, headline/DESIGN.md cards read, mockup body text unreadable and not used).** Derive the identity from the product's world — its trade, materials, and signage pick the typeface and colour — then write the decisions as rules in one design document (a DESIGN.md) that every screen is held to: same rules in light and dark, colour spent only where the user must act. Rules, not templates: a template gives every product the same face, a rule set gives this product its own. If the owner brings an existing design system, preserve its tokens instead of overriding them (see `redesign-preservation`). Flagged: the source promotes a plugin and claims its screens were generated by it; that claim is unverified and not repeated, and "a font that loads / colour that means something" still owes the licensing, fallback, and contrast checks in `font-choice` and `color-system`.
- **Export operations.** `@import` goes after the last `@import`
  and above Tailwind directives or it is silently dropped; base
  styles live in `layer(base)` or they outrank utilities; framework-
  owned token names are scoped to the page root when other pages
  must not move; semantic name collisions (accent/muted) are renamed
  rather than fought; fluid-size export emits the maximum and
  OKLCH-to-hex loss is stated. Locked-system file: written only on
  ask or multi-page redesign, from the token source, existing file
  refreshes exports only and says so, pre-flight reads it first,
  variety inverts (pages share), deviations amend via variants,
  never local override. Machine-readable frontmatter is normative;
  prose never redefines values; primitives never reference each
  other; never invent unused tokens.

## Checklist

- [ ] Colour tokens named by role, not hue
- [ ] Spacing, type, radius, shadow all tokenised
- [ ] Nested corners concentric: outer = inner + padding
- [ ] Elevation scale with one token per level
- [ ] Two-layer tinted shadows, single light direction
- [ ] Dark mode elevation via lighter surface + top border
- [ ] Structural hairlines use light/dark alpha borders (`rgb(0 0 0 / 0.12)` / `rgb(255 255 255 / 0.12)`) where adaptive blending helps
- [ ] Optional squircle/continuous corner smoothing layers progressively over standard `border-radius` tokens without breaking unsupported browsers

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
4. [Enhancement] Last token change: old value greps to zero in current code/docs/preview; docs generated from token source, not hand-edited; squircle tokens leave intact standard `border-radius` fallback.

## Source

Two Design Motion reels merged as one skill under the owner's standing merge rule, extracted 2026-12-19 and rewritten in our own words; see `SOURCES.md` in the repo root. Five tokens (posted 2026-11-11) and shadow system (posted 2026-11-16).
Charles Liu alpha hairline borders (`#32` C10) and Zander continuous/squircle corner tokens (`#53` C14), 2026-12-30.
