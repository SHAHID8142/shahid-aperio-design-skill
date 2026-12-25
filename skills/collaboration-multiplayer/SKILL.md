---
name: collaboration-multiplayer
description: Design shared workspaces: presence, live cursors, comments and mentions, conflict resolution, locking, version history, and permission-aware editing. Use when multiple people view or edit the same thing.
---

# Collaboration and multiplayer

Multiplayer turns every state into a shared state. Presence, conflict, and history are not extras; they are how people avoid destroying each other work.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Multiple users view or edit the same document, board, or record.
- Comments, mentions, assignments, or approvals in a product.
- Users overwrite each other or cannot tell who changed what.

**Do NOT use when:** single-user state design (use `state-management`) or share permissions alone (use `share-dialog-safety`).

## Rules

1. **Presence is visible but quiet.** Who is here, where they are working, shown by avatar and location; never blocking the work itself.
2. **Live cursors carry names and colour.** Identity is readable at a glance, colour is never the only identifier (see `accessibility-audit`).
3. **Conflicts resolve in the open.** Simultaneous edits merge automatically where safe; true conflicts show both versions with a choice, never silent overwrite (see `state-management`).
4. **Locking is explicit and temporary.** Locked regions say who holds them and since when; locks expire and can be requested, not hoarded.
5. **Version history is a feature, not a backup.** Named versions, diff view, restore as copy or overwrite with warning; history survives permission changes.
6. **Comments anchor to content.** Threads attach to the exact text or element, resolve visibly, and survive edits around them; mentions notify once, clearly (see `notifications-and-activity-feeds`).
7. **Permissions shape the UI honestly.** Viewers see why editing is disabled and who can grant access; editors never see controls that will fail (see `share-dialog-safety`).
8. **Offline edits queue and reconcile.** Work continues offline, sync state is visible per item, reconnection merges with conflict surfacing.
9. **Attribution is everywhere it matters.** Changes, approvals, and deletions carry who and when; audit trail is readable by non-engineers.
10. **Undo is per person.** My undo never reverts your work; global history restore is a separate, guarded action.

- [Enhancement] Show a change feed per document: who, what, when, with jump-to-change.
- [Enhancement] Test with two accounts on two networks, including one going offline mid-edit.

## Anti-patterns

- Last-write-wins: simultaneous edits silently overwrite each other.
- Colour-only cursors and unnamed presence; identity unreadable without colour vision.
- A lock held forever with no owner, expiry, or way to request it.
- Comments detached from their content after an edit; mentions notifying repeatedly.
- Viewers shown enabled edit controls that fail on use; my undo reverting your work.
- Offline edits vanishing on reconnect, with sync state nowhere visible.

## Verify

1. Two users edit simultaneously without silent data loss.
2. Presence and cursor identity readable, including without colour.
3. Conflict shows both versions and resolution choice.
4. Version restore works and is itself recorded.
5. Offline edits sync with visible state on reconnect.

## Source

Owner-curated gap research, 2026-12-24 (SADS gap analysis): no existing skill covered this ground. Rules written from web standards and production UI practice, cross-linked to existing SADS skills.

## Checklist

1. Presence, identity, and attribution visible.
2. Conflicts surfaced, never silently overwritten.
3. History, comments, and permissions designed together.
4. Offline work queues and reconciles safely.
