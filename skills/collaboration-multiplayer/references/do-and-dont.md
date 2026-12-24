# Collaboration and multiplayer — do and don't

**Do:** Show who is here, attribute every change, and surface conflicts with both versions.

**Don't:** Last-write-wins in silence and let users discover the loss later.

**Why:** Shared work runs on trust that nobody work disappears; one silent overwrite ends adoption.

## Bad vs Good

Bad: two editors save, second overwrites first, no history, no names anywhere.
Good: live cursors named, edits merge, true conflict shows both, history restores either.

```text
presence -> edit -> merge or conflict-choice -> history -> restore
```

## Quick test

1. Edit the same paragraph from two accounts: nothing silently lost.
2. Go offline, edit, reconnect: sync state visible, merge clean.
3. Restore yesterday version: recorded, reversible.
