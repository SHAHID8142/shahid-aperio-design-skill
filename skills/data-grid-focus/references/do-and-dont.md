# Reference: Data grid focus — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Closing a popup restores the same cell.

**Do:** However it closes — Escape, Cancel, completion — selection and focus return to the cell that launched it.

**Don't:** Selection gone after Escape; arrow keys dead.

**Why:** In a spreadsheet, Escape closes the popup and you stay on the same cell. In a badly built table, selection vanishes and the keyboard dies. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Arrow keys keep working immediately.

**Do:** After the popup, Down moves one row from the restored cell; no mouse rescue, no finding the row again.

**Don't:** Focus dumped at page top after a dialog.

**Why:** In a spreadsheet, Escape closes the popup and you stay on the same cell. In a badly built table, selection vanishes and the keyboard dies. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Destructive dialogs default to Cancel.

**Do:** If the user hits Enter too fast, nothing is deleted. The safe choice is the preselected choice.

**Don't:** Delete preselected in a confirmation dialog.

**Why:** In a spreadsheet, Escape closes the popup and you stay on the same cell. In a badly built table, selection vanishes and the keyboard dies. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Focus is visible.

**Do:** The selected cell shows a clear outline so keyboard users always know where they are (see `button-rules` focus rules).

**Don't:** Invisible selection; keyboard user lost in the grid.

**Why:** In a spreadsheet, Escape closes the popup and you stay on the same cell. In a badly built table, selection vanishes and the keyboard dies. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Test with the keyboard only.

**Do:** Open a popup from a cell, press Escape, press Down, verify selection moved exactly one row. Automate or script this check; it regresses silently.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** In a spreadsheet, Escape closes the popup and you stay on the same cell. In a badly built table, selection vanishes and the keyboard dies. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Quick test

Keyboard-only walkthrough from mid-list: open delete popup, Escape, Down — selection one row lower, nothing deleted. Repeat confirming with Enter on the default: Cancel wins.

## Bad vs Good

**Bad:**

```html
popup.onclose = () => document.body.focus();
```

**Good:**

```html
popup.onclose = () => launchingCell.focus();
```

**Why the bad pattern fails:** Losing selection after Escape kills keyboard flow and forces mouse rescue.
