# Reference: Layout grid system — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, and production UI practice (2026-12-20), not from a reel.

## 1. Explicit container max-widths.

**Do:** 1280–1440px for app workspaces; 65–75ch for reading prose and single-column forms. Never stretch edge-to-edge on ultrawide.

**Don't:** Full-bleed text lines on a 2560px monitor.

**Why:** Content constrained, grids that never crush: layout changes are decisions at named breakpoints, not accidents of window width. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. One breakpoint scale.

**Do:** 640 / 768 / 1024 / 1280px, layout changes defined intentionally at each step, values from tokens (see `design-tokens`).

**Don't:** Cards crushed to 140px or stretched to distorted strips.

**Why:** Content constrained, grids that never crush: layout changes are decisions at named breakpoints, not accidents of window width. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Grid tracks that cannot crush.

**Do:** `repeat(auto-fit, minmax(260px, 1fr))` or explicit columns per breakpoint; gutters from the spacing scale (16/24px).

**Don't:** Images loading without reserved space, page jumping (CLS).

**Why:** Content constrained, grids that never crush: layout changes are decisions at named breakpoints, not accidents of window width. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Shared vertical rhythm + reserved media space.

**Do:** Explicit `aspect-ratio` on media containers; cards align to row rhythm; CLS target < 0.1.

**Don't:** Page-level horizontal scrollbar from one wide child.

**Why:** Content constrained, grids that never crush: layout changes are decisions at named breakpoints, not accidents of window width. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Horizontal scroll only by design.

**Do:** Wide tables/tab strips may scroll inside their container; the page body never does.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Content constrained, grids that never crush: layout changes are decisions at named breakpoints, not accidents of window width. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 6. Rule 6

**Do:** [Enhancement] Prefer container queries for component-level adaptation so cards respond to their slot, not only the viewport.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Content constrained, grids that never crush: layout changes are decisions at named breakpoints, not accidents of window width. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Bad vs Good

**Bad:**

```html
<main style="width:100%">…cards stretch full ultrawide…</main>
```

**Good:**

```html
<main style="max-width:1440px;margin-inline:auto;padding-inline:24px">…</main>
```

**Why the bad pattern fails:** Unconstrained width destroys line length, card proportion, and scanning on large screens.

## Quick test

1. Resize through 375/768/1024/1440/1920px: no body horizontal scroll at any width
2. DevTools CLS check on load: < 0.1, media boxes reserved
3. Ultrawide: workspace caps at container width, prose ≤75ch
4. Cards at narrowest grid step remain ≥ readable min width

## Merged: container queries + :has() (Html Css Js Developers, 2026-12-13)

**Do:** Components adapt to container width; `:has()` styles parents by content.

**Don't:** Viewport breakpoints for reusable cards, or JS class toggles for parent state.

**Why:** The same card in sidebar and main column needs two layouts at one viewport width.

## Merged: CSS one-liners (Html Css Js Developers, 2026-12-13)

**Do:** place-items centring, aspect-ratio boxes, inset:0 overlays.

**Don't:** Padding hacks, four-property overlays, flex centring chains.

**Why:** One declarative line states intent and removes layout-shift hacks.

## External audit additions (2026-12-20)

**Do:** Apply the [U4/U24/U28/U29] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
