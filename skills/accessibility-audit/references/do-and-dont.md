# Accessibility audit — do and don't

**Do:** Audit the complete task with keyboard, zoom, and screen reader; name the WCAG criterion for every finding.

**Don't:** Run an automated checker, see green, and declare the product accessible.

**Why:** Automation catches roughly a third of issues; traps, order, names, and announcements only appear when a person tries to finish the task.

## Bad vs Good

Bad: focus disappears behind the sticky header, drag-only kanban, checkout asks the address twice, login blocks paste.
Good: focus ring visible with scroll margin, move buttons beside drag, address prefilled, password manager and paste welcome.

```text
audit: keyboard walk -> contrast numbers -> names/roles -> extremes -> report by impact
```

## Quick test

1. Finish the main task with Tab, Shift+Tab, Enter, Escape only.
2. Zoom to 200% at 320px: nothing lost or overlapped.
3. Screen reader announces each control name, role, state, and result.
