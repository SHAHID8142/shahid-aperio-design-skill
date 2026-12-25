# Reference: Design tokens — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Colour roles named by job, not hue.

**Do:** Background, surface, text, muted, primary. Swap the roles and dark mode comes almost free.

**Don't:** Blue-500 used directly in components; theming by find-and-replace.

**Why:** Five tokens turn a grey wireframe into a real screen. Every value from a token, never typed by hand. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 2. Spacing in multiples of four.

**Do:** 4, 8, 16, 24, 32, 48 as tokens (see `whitespace-proximity`); no hand-typed gaps.

**Don't:** Hand-typed 13px gaps and 17px font sizes.

**Why:** Five tokens turn a grey wireframe into a real screen. Every value from a token, never typed by hand. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 3. Type from one scale.

**Do:** Four or five sizes from one ratio, nothing in between (see `typography-scale`).

**Don't:** Nested cards with identical radius, corners pinching.

**Why:** Five tokens turn a grey wireframe into a real screen. Every value from a token, never typed by hand. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 4. Nested radius rule.

**Do:** Outer radius equals inner radius plus padding, so nested corners stay concentric instead of pinching.

**Don't:** One black 25% shadow on every card.

**Why:** Five tokens turn a grey wireframe into a real screen. Every value from a token, never typed by hand. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 5. Elevation is a scale, not a guess.

**Do:** Card, dropdown, modal each get one shadow token; no component invents a custom value.

**Don't:** Custom shadow values per component.

**Why:** Five tokens turn a grey wireframe into a real screen. Every value from a token, never typed by hand. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 6. Two shadow layers.

**Do:** A tight contact layer (about 1px down, 2px blur) plus a wide lift layer (about 8px down, 24px blur). One layer of pure black at 25% is what makes cards look dirty.

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** Five tokens turn a grey wireframe into a real screen. Every value from a token, never typed by hand. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 7. Tint shadows with the background hue

**Do:** at low opacity (around 8%) instead of pure black; mud disappears.

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** Five tokens turn a grey wireframe into a real screen. Every value from a token, never typed by hand. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 8. One light source.

**Do:** Positive Y offset, zero X offset on every shadow in the app, so nothing looks lit by two suns.

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** Five tokens turn a grey wireframe into a real screen. Every value from a token, never typed by hand. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 9. Dark mode raises with surface, not shadow.

**Do:** Shadows vanish on dark; elevation comes from a lighter surface and a 1px top border.

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** Five tokens turn a grey wireframe into a real screen. Every value from a token, never typed by hand. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## Quick test

Search the codebase for raw colour, spacing, and shadow values outside the token file: near zero is the pass. Toggle dark mode and confirm elevation still reads. Zoom into a nested card corner and check concentric radii.

## Bad vs Good

**Bad:**

```html
.card { background:#fff; padding:13px; box-shadow:0 2px 8px rgba(0,0,0,.25); }
```

**Good:**

```html
.card { background:var(--surface); padding:var(--space-4); box-shadow:var(--shadow-card); }
```

**Why the bad pattern fails:** Hand-typed values make theming a find-and-replace across the codebase.

## Merged: nested radius sum (Memorisely, 2026-12-15)

**Do:** Outer radius = inner radius + padding (e.g. inner 8px + 12px padding = outer 20px).

**Don't:** Same radius on parent and child corners.

**Why:** Concentric corners share a centre; equal radii pinch the gap unevenly and read as misalignment.

## External audit additions (2026-12-20)

**Do:** Apply the [U8/U26/U27/U57/U58] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.


## Merged: token naming grammar (Memorisely, 2026-11-26)

**Do:** Element → priority → state names for semantic tokens; one fixed priority/state vocabulary; primitives private.

**Don't:** Hue names (`blue-500`) as component-facing tokens; invented per-component state words.

**Why:** A predictable grammar lets a person or an agent guess the right token without opening the file.


## Merged: identity rules before templates (Design Motion, 2026-11-04)

**Do:** Let the product's world choose type and colour; write the rules in one design document; hold light and dark to the same rules; preserve an existing system's tokens.

**Don't:** Start from a generic template and recolour it; override a supplied design system; spend accent colour where no action is needed.

**Why:** Rules carry identity across every screen; templates carry sameness.
