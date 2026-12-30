---
name: tabs-and-disclosure
description: Design tabs, accordions, disclosures with APG keys and URL state. Use when building in-page panel switching or collapsible sections.
---

# Tabs and disclosure

Links navigate, tabs switch panels: choosing the right pattern is most of the accessibility work.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- In-page tabs and segmented controls.
- Accordions and collapsible sections.
- Reviewing panel-switching keyboard behaviour.

**Do NOT use when:** primary app/site navigation (use `app-shell-navigation`), nested file trees (use `tree-navigation`), or action dropdowns (use `menus-and-popovers`).

## Rules

1. **Links navigate, tabs switch.** Real `<a href>` for routes/full pages; ARIA tabs (`tablist/tab/tabpanel`, `aria-selected`, `aria-controls`) only for panels within the same screen context.
2. **Active tab in URL** (`?tab=security`) whenever reload/bookmark/share of a specific tab is plausible.
3. **APG keyboard mechanics.** Tab moves from active tab into its panel; ArrowLeft/Right (Up/Down if vertical) + Home/End move between tabs.
4. **Focused tab bars.** 2–6 short labels (1–2 words), never nested tabs, never wrapped rows; under 640px horizontal scroll with fade/scroll cue or adapt to select/accordion (see `mobile-layout`).
5. **Segmented controls for modes only.** 2–4 mutually exclusive view/mode switches (Monthly/Yearly, List/Grid), equal prominence, never unrelated commands (see `button-rules`).
6. **Accordion semantics.** Native `<details>/<summary>` or `<button aria-expanded aria-controls>` inside a heading, full header row ≥44px, clear state chevron.
7. **Multiple panels may stay open.** No auto-collapse on opening another; sudden height collapse causes disorienting scroll jumps.
8. [Enhancement] Tab activation mode (automatic vs manual) chosen deliberately: automatic only when panels render instantly.
9. **Zero hover/pointer dead zones (`#31` C1).** Pad interactive tab hit-boxes so moving the pointer smoothly between adjacent tabs causes no dead flicker gap.
10. **Reserve active bold label width (`#32` C9).** When active tabs shift to bold weight, reserve bold width (e.g., hidden bold `attr(data-label)` pseudo-element or fixed label metrics) so toggling tabs never shifts neighbouring tabs horizontally.
11. **Direction-matched tab indicator motion (`#40` C5).** Animate sliding active tab indicators in the same spatial direction as the switched tab content (see `motion-and-microinteractions`) to reinforce orientation.
12. **Accessible carousel controls (`#64` C15).** Where carousels appear (never unrequested hero auto-sliders), provide explicit accessible prev/next chevron buttons, indicator dots capped at `<= 5` items, and a visible pause/stop control whenever auto-advancing — no auto-advance without pause (see `accessibility-audit`).

**External audit additions (2026-12-20):**
- [U30] CSS-only radio tabs never position panels absolute at top:0; switching tabs must not jump page scroll.

## Checklist

- [ ] Links for routes, ARIA tabs only in-page
- [ ] Active tab reflected in URL where shareable
- [ ] APG keys: Tab to panel, arrows/Home/End between tabs
- [ ] 2–6 short labels, no nesting/wrapping; mobile scroll cue
- [ ] Segmented = 2–4 modes; accordion semantics + 44px headers
- [ ] Multiple accordion panels can stay open
- [ ] Adjacent tabs share zero hover dead zones; bold active tab causes zero horizontal layout shift; sliding indicator matches content switch direction
- [ ] Carousels carry prev/next chevrons, `<=5` indicator dots, and pause control if auto-advancing

## Anti-patterns

- Clickable divs as tabs; keyboard users locked out.
- Tabs that are really page navigation with no URLs.
- Accordion auto-collapsing, page jumping under the reader.
- Eight wrapped tab rows on mobile.
- Dead hover gaps between tabs or horizontal jitter when active label turns bold.

## Verify

1. Keyboard only: Tab into tablist, arrows move, Tab enters panel, Home/End jump
2. Reload with ?tab=security: correct tab active; share link lands on it
3. Accordion: headers are buttons/details, aria-expanded correct, two panels open together
4. 375px: tab bar scrolls with cue or adapts; headers ≥44px
5. Pointer sweep & bold-toggle test: zero hover dead zones between tabs, and switching active tab produces 0px horizontal shift across siblings with directional indicator tracking content travel.
6. Carousel control test: keyboard/screen reader activates prev/next chevrons, `<=5` indicator dots, and pauses auto-advance immediately.

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Rules grounded in the WAI-ARIA Authoring Practices Guide patterns, WCAG 2.2 AA criteria, and production frontend practice; additions beyond those standards are marked `[Enhancement]`.
Charles Liu zero dead zones (`#31` C1) and bold active width reservation (`#32` C9); Memorisely direction-matched indicator (`#40` C5); Zander accessible carousel controls (`#64` C15), 2026-12-30.
