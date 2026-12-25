# State management — do and don't

**Do:** Design the full state map before the happy path; every screen answers "what if it's empty, loading, stale, offline, conflicting, or not allowed?"

**Don't:** Build the loaded-with-data screen and improvise the rest when users hit them.

**Why:** Users judge quality in the bad moments; an un-designed state reads as a broken product, not a missing feature.

## Where state lives

**Do:** URL for shareable view state, server for shared truth, client for ephemeral, storage for survival; derive totals instead of storing copies.

**Don't:** Keep filters only in memory (refresh loses them), enforce rules only in UI (another client breaks them), or store the same fact in two places.

**Why:** Refresh, back, shared links, second devices, and second users are normal use, not edge cases.

## Bad vs Good

Bad: spinner replaces the whole dashboard on every refetch; offline submit silently fails; refresh wipes a half-filled form; two tabs overwrite each other.
Good: previous content stays with a freshness mark; queued action shows pending and syncs on reconnect; draft autosaves and restores; conflict shows both versions with a resolution choice.

## Quick test

1. For one screen, force each state (empty, error, offline, stale, conflict) and confirm designed UI + next action.
2. Refresh and press back mid-flow: view and work restored exactly.
3. Submit twice fast and go offline mid-save: one result, visible pending, clean recovery.

```text
state: loading | empty | partial | stale | offline | error | success | conflict | permission
owner: url | server | client | storage
```
