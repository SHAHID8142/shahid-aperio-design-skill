---
name: layout-grid-system
description: Design page-level responsive layout from tablet to ultrawide — container max-widths, breakpoint scale, CSS Grid card tracks, shared rhythm, aspect-ratio media, no page-level horizontal scroll. Use when building or reviewing page layouts, dashboards grids, or containers at 768px and above.
---

# Layout grid system

Content constrained, grids that never crush: layout changes are decisions at named breakpoints, not accidents of window width.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Page containers, dashboard/card grids, tablet-to-ultrawide layout.
- Reviewing overflow, crushed cards, or layout shift.
- Setting the breakpoint scale for a product.

**Do NOT use when:** under-640px phone rules (use `mobile-layout`), editorial/hero visual balance (use `rule-of-thirds-layout`), spacing scale values (use `design-tokens`), or local grouping/edges (use `whitespace-proximity`, `alignment-edges`).

## Rules

1. **Explicit container max-widths.** 1280–1440px for app workspaces; 65–75ch for reading prose and single-column forms. Never stretch edge-to-edge on ultrawide.
2. **One breakpoint scale.** 640 / 768 / 1024 / 1280px, layout changes defined intentionally at each step, values from tokens (see `design-tokens`).
3. **Grid tracks that cannot crush.** `repeat(auto-fit, minmax(260px, 1fr))` or explicit columns per breakpoint; gutters from the spacing scale (16/24px).
4. **Shared vertical rhythm + reserved media space.** Explicit `aspect-ratio` on media containers; cards align to row rhythm; CLS target < 0.1.
5. **Horizontal scroll only by design.** Wide tables/tab strips may scroll inside their container; the page body never does.
6. [Enhancement] Prefer container queries for component-level adaptation so cards respond to their slot, not only the viewport.

- **Container queries over viewport queries for components.** A card responds to its parent container, not the screen; pair with `:has()` parent selection (style a card only when it contains an image) and native nesting instead of a preprocessor (merged from Html Css Js Developers CSS-2026 reel, 2026-12-13, transcript-extracted). [Enhancement] Support check: `:has()`, container queries, and nesting are Baseline widely available; verify before relying on newer features.

- **CSS one-liners replace hacks.** `display:grid; place-items:center` centres both axes; `aspect-ratio: 16/9` reserves video boxes without the padding hack; `inset: 0` covers overlays in one declaration (merged from Html Css Js Developers reel, 2026-12-13, transcript-extracted).

**External audit additions (2026-12-20):**
- [U4/U24/U28/U29] No identical icon+heading+text card grid as page scaffold, no card-in-card, icon-in-tile, or thick side stripe (C6: nested cards banned; nested-radius formula in `design-tokens` applies to legitimate panels); `overflow-x:clip` on html+body, never 100vw, dvh/svh not vh, never two `sticky;top:0`, tokenised z-scale; flex/grid children shrink below content size with deliberate truncate/clamp/wrap per element (100-char unbroken word must not overflow).

## Checklist

- [ ] Container max-widths set (workspace + prose)
- [ ] Breakpoint scale tokenised, changes intentional per step
- [ ] Card grids minmax/explicit columns, token gutters
- [ ] Media aspect-ratio reserved, CLS < 0.1
- [ ] No body overflow-x at 375/768/1024/1440px

## Anti-patterns

- Full-bleed text lines on a 2560px monitor.
- Cards crushed to 140px or stretched to distorted strips.
- Images loading without reserved space, page jumping (CLS).
- Page-level horizontal scrollbar from one wide child.

## Verify

1. Resize through 375/768/1024/1440/1920px: no body horizontal scroll at any width
2. DevTools CLS check on load: < 0.1, media boxes reserved
3. Ultrawide: workspace caps at container width, prose ≤75ch
4. Cards at narrowest grid step remain ≥ readable min width

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Rules grounded in the WAI-ARIA Authoring Practices Guide patterns, WCAG 2.2 AA criteria, and production frontend practice; additions beyond those standards are marked `[Enhancement]`.
