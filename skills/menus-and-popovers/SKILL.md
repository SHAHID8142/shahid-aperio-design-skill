---
name: menus-and-popovers
description: Design dropdown/overflow/context menus, interactive popovers, and tooltips — strict pattern separation, collision-aware positioning, APG keyboard model, grouping, destructive placement, WCAG hover/focus rules. Use when building or reviewing action menus, overflow menus, popovers, or tooltips.
---

# Menus and popovers

Tooltip, popover, menu: three patterns, three keyboard models. Mixing them is where generated UI breaks.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Dropdown action menus, overflow (…) menus, context menus.
- Interactive popovers: mini-forms, pickers, profile cards.
- Hover/focus tooltips on controls.

**Do NOT use when:** full searchable launchers (use `command-palette`) or modal tasks (use `modals-and-drawers`). This is the canonical overflow-menu rulebook for `table-row-actions`, `toolbar-choices`, and `dashboard-overview`.

## Rules

1. **Separate the patterns.** Tooltip = short non-interactive label only, never buttons/links/critical instructions. Popover = rich interactive container, Tab navigation, Escape/outside-click dismiss. Menu = discrete actions, `role="menu"`/`menuitem`, Arrow-key navigation.
2. **Collision-aware positioning.** Auto-flip vertical/horizontal, shift within viewport with ≥8px edge padding; never clipped by `overflow: hidden` ancestors (portal where needed).
3. **Trigger contract.** `aria-expanded` + `aria-controls` on the trigger; ArrowDown/Up, Home/End, Enter/Space, Escape closes and returns focus to trigger.
4. **Grouping and danger.** Related actions grouped with subtle dividers; destructive actions at the bottom, separated; unavailable items disabled with clear context, never silent failure.
5. **Comfortable items.** 32–40px height on desktop pointers, ≥44px on coarse touch; left-aligned labels, optional right-aligned shortcut hints.
6. **Tooltips per WCAG 1.4.13.** Appear on hover AND keyboard `:focus-visible`, remain hoverable without vanishing, dismiss on Escape without moving the pointer.
7. [Enhancement] Type-ahead in menus (first-letter jump) per APG; submenu, if any, opens on ArrowRight and closes on ArrowLeft.

**External audit additions (2026-12-20):**

- **Tooltip rules.** Open after 400–600ms hover (supersedes the earlier 800–1000ms audit value), close 100ms after pointer leaves, skip the delay moving between adjacent triggers, instant on keyboard focus; label + shortcut only (full sentence = popover); 6–8px offset, small arrow, flips to never cover trigger; max 240px wide, 13px text, strong contrast; never hide essential info in a tooltip — touch has no hover and the control must make sense without it (merged from Design Motion reel, 2026-12-22, transcript-extracted).

## Checklist

- [ ] Pattern chosen correctly: tooltip vs popover vs menu
- [ ] Positioning flips/shifts, ≥8px viewport padding, no clipping
- [ ] aria-expanded/controls; full APG key model; Escape restores focus
- [ ] Destructive last + separated; disabled items explained
- [ ] Item heights 32–40px desktop, ≥44px touch; tooltip WCAG 1.4.13

## Anti-patterns

- Interactive content inside a tooltip.
- Menu navigable only by mouse; Escape does nothing.
- Menu clipped by card overflow or viewport edge.
- Delete at top of menu beside Edit.

## Verify

1. Keyboard only: open menu, arrows/Home/End move, Enter activates, Escape closes with focus on trigger
2. Open menu near each viewport edge: flips/shifts, ≥8px padding, fully visible
3. Tab to tooltip trigger: tooltip shows on focus, Escape dismisses, pointer can hover tooltip without it vanishing
4. 375px touch: items ≥44px, menu fits width, destructive separated at bottom

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Rules grounded in the WAI-ARIA Authoring Practices Guide patterns, WCAG 2.2 AA criteria, and production frontend practice; additions beyond those standards are marked `[Enhancement]`.
