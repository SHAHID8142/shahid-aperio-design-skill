---
name: table-row-actions
description: Fit row actions into data tables without crowding — three familiar icons visible, the rest in an overflow menu, tooltips and accessible names on every icon, pinned action column. Use when building or reviewing table row actions, data grids, or admin lists.
---

# Table row actions

Eight labelled buttons in every row push the data out of view. Three icons and one menu fit everything.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Data tables and admin lists with per-row actions.
- Reviewing rows crowded with text buttons.
- Deciding which actions stay visible.

**Do NOT use when:** toolbar composition (use `toolbar-choices`) or density presets (use `table-density`).

## Rules

1. **Icons for familiar actions.** View, edit, delete are spotted at a glance as icons and take far less width than labels. Unfamiliar or destructive-but-rare actions keep words.
2. **Three main actions visible, rest in overflow.** Keep the three most-used actions in the row; move the remainder into a "..." menu. Nothing is lost, and actions gain a clear order.
3. **Tooltip on every icon,** showing its name on hover, plus an accessible name for keyboard and screen-reader users (see `icon-system`).
4. **Pin the action column** when the table scrolls horizontally, so actions never scroll out of reach.
5. **Verify by hovering.** Screenshot or inspect every tooltip; an icon whose tooltip is missing or wrong is a guessing game.
6. **Destructive action separated** inside the overflow menu, styled as destructive, with confirmation (see `button-rules`).

- [Enhancement] Overflow menu follows menu keyboard pattern (arrows, Escape returns focus to the … button).

- [Enhancement] Overflow menu behaviour follows `menus-and-popovers`.

- [Enhancement] Multi-row selection and batch actions follow `bulk-actions-and-selection`.

**External audit additions (2026-12-20):**
- [U38] Drag-reorder ships arrow-key alternative plus live-region announcement of the new position.

## Checklist

- [ ] At most three icon actions visible per row
- [ ] Remaining actions in a labelled overflow menu
- [ ] Every icon has tooltip and accessible name
- [ ] Action column pinned under horizontal scroll
- [ ] Tooltips verified by hover inspection

## Anti-patterns

- Eight text buttons per row squeezing data columns out.
- Eight icons per row with no hierarchy.
- Icon actions with no tooltip or accessible name.
- Delete beside Edit with equal weight and no confirmation.

## Verify

1. ≤3 icon actions visible per row; rest in labelled overflow; data columns fit at target width
2. Hover AND keyboard-focus every icon: tooltip + accessible name present
3. 375px / horizontal scroll: action column pinned and reachable; delete separated in overflow with confirmation

## Source

ReUI reel, posted 2026-12-19, extracted 2026-12-19 and rewritten in our own words; see `SOURCES.md` in the repo root. Accessible names, pinning, and destructive separation added as enhancements under the owner's standing enhanced-version rule.
