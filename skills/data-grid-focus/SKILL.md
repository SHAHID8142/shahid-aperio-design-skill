---
name: data-grid-focus
description: Keep keyboard focus and selection alive in data grids — Escape closes popups and returns to the same cell, arrow keys keep working, destructive dialogs default to Cancel. Use when building or reviewing editable tables, grids, or any popup launched from a list.
---

# Data grid focus

In a spreadsheet, Escape closes the popup and you stay on the same cell. In a badly built table, selection vanishes and the keyboard dies.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Editable data grids and keyboard-navigable tables.
- Row popups: delete, edit, context menus.
- Reviewing focus loss after dialogs close.

**Do NOT use when:** general dialog focus (share dialogs: `share-dialog-safety`) or palette focus (use `command-palette`).

## Rules

1. **Closing a popup restores the same cell.** However it closes — Escape, Cancel, completion — selection and focus return to the cell that launched it.
2. **Arrow keys keep working immediately.** After the popup, Down moves one row from the restored cell; no mouse rescue, no finding the row again.
3. **Destructive dialogs default to Cancel.** If the user hits Enter too fast, nothing is deleted. The safe choice is the preselected choice.
4. **Focus is visible.** The selected cell shows a clear outline so keyboard users always know where they are (see `button-rules` focus rules).
5. **Test with the keyboard only.** Open a popup from a cell, press Escape, press Down, verify selection moved exactly one row. Automate or script this check; it regresses silently.

- [Enhancement] Grid uses roving tabindex (one tab stop) with `aria-activedescendant` or cell focus per ARIA grid pattern.

## Checklist

- [ ] Popup close restores focus/selection to launching cell
- [ ] Arrow navigation works immediately after close
- [ ] Destructive dialog preselects Cancel
- [ ] Selected cell outline clearly visible
- [ ] Keyboard-only test passes: Escape then Down moves one row

## Anti-patterns

- Selection gone after Escape; arrow keys dead.
- Focus dumped at page top after a dialog.
- Delete preselected in a confirmation dialog.
- Invisible selection; keyboard user lost in the grid.

## Verify

1. Keyboard only from mid-list: open delete popup, Escape, Down — selection exactly one row lower
2. Enter on destructive dialog default: Cancel wins, nothing deleted
3. Selected cell outline visible at all times; focus never dumped to page top

## Source

ReUI reel, posted 2026-12-14, extracted 2026-12-19 and rewritten in our own words; see `SOURCES.md` in the repo root. Visible-focus guidance added as an enhancement under the owner's standing enhanced-version rule.
