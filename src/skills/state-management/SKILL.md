---
name: state-management
description: Design every app state, loading, empty, error, offline, stale, success. Use when building screens, dashboards, or data-driven UI.
---

# State management

State is not a library choice. State is every condition the user can meet: first load, empty, loading, partial, stale, offline, error, success, and the truth about where each piece of data lives and who can change it. Most "bugs" users report are un-designed states.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Building any screen that loads, saves, filters, edits, or syncs data.
- Reviewing an app that flashes wrong content, loses work, shows stale numbers, or dead-ends on error.
- Deciding where state lives: URL, server, client store, component, or storage.

**Do NOT use when:** purely static marketing pages with no data or interaction (use `landing-hero-and-conversion`), or error-page copy alone (use `error-and-recovery-states`).

## Rules

### The state map (design all of these, every screen)

1. **Initial / first-run:** nothing yet — onboarding or a starting point, never a blank void (see `blank-page`, `first-run-onboarding`).
2. **Loading:** skeleton matching real layout, never a bare spinner for content (see `perceived-performance`); keep previous content visible on refetch instead of flashing empty.
3. **Empty:** zero results, zero items, cleared filters — each says why it is empty and offers the next action (create, clear filters, invite).
4. **Partial:** some data loaded, some failed — show what works, mark what failed, retry only the failed part; never fail the whole screen for one widget.
5. **Stale:** data may be old — show freshness ("Updated 2 min ago"), refresh quietly, never present stale numbers as live truth.
6. **Offline / reconnecting:** banner or inline mark, queued actions visible, automatic retry on reconnect, no silent loss (see `error-and-recovery-states`).
7. **Error:** what happened, what it means, what to do next; retry in place, work preserved.
8. **Success / done:** confirmation that states what changed, where it went, and how to undo when reversible (see `toast-feedback`).
9. **Conflict:** someone else changed it, version moved, slot taken — show both truths and a resolution path, never overwrite silently.
10. **Permission / locked:** visible but not editable, with the reason and who can unlock; never hide what users need to request.

### Where state lives

11. **URL owns shareable state.** Filters, search, tab, page, selected item, sort: in the URL, so back, refresh, and shared links restore the exact view (see `filtering-and-pagination`).
12. **Server owns shared truth.** Anything other people or devices must agree on lives server-side with constraints enforced there (double-booking impossible in the database, not just hidden in UI); client copies are caches with a freshness rule.
13. **Client owns ephemeral state.** Open menus, hover, draft keystrokes, scroll position: local, disposable, never synced by accident.
14. **Storage owns survival state.** Drafts, form progress, preferences, last screen: persisted locally so refresh, crash, or app restart loses nothing; versioned and expirable, never a junk drawer.
15. **One source of truth per fact.** Derive, don't duplicate: totals computed from items, counts from lists, status from events. Two stored copies will disagree in front of the user.
16. **State has an owner and a lifetime.** Every piece names who writes it, who reads it, when it expires, and what resets it; orphan state is tomorrow's ghost bug.

### Behaviour rules

17. **Optimistic only when safe.** Instant UI for reversible, low-stakes actions with visible rollback on failure; pessimistic (wait for server) for money, permissions, and irreversible actions (see `perceived-performance`, `money-screens`).
18. **Never lose user work.** Autosave drafts, warn on unsaved exit, restore after crash; a refresh must never be a punishment (see `form-flows-and-validation`).
19. **Transitions are designed, not jumped.** Loading→content, empty→filled, error→recovered each have a deliberate visual path; no layout jump, no flash of wrong state (see `motion-and-microinteractions`).
20. **Pending is visible per item.** Saving, uploading, syncing marks sit on the item itself with progress where measurable; global spinners hide which thing is stuck.
21. **Undo beats confirm.** Reversible actions execute with Undo; confirmation dialogs reserved for irreversible or destructive ones (see `modals-and-drawers`).
22. **Back and refresh are features.** Browser back returns to the previous state, refresh restores the current one, deep links land in context; test all three on every screen.
23. **Race conditions are states too.** Double-tap submit, slow response overwriting newer data, out-of-order replies: disable or dedupe in-flight actions, ignore stale responses, last-write-wins only where harmless.
24. **Announce state changes.** Screen readers hear loading finished, error appeared, item saved (`aria-live` politeness matched to urgency); visual-only state excludes people.
25. **Explicit autosave state machine (`#22` C12).** Drive autosaving through explicit states (`Idle/Typing -> Saving -> Saved | Offline | Error`) showing visible status and last-saved timestamp, queuing offline edits safely, and handling multi-tab or stale-write version conflicts without silent overwrites (rule 9).

- **React render discipline (Vercel `vercel-react-best-practices`
  audit, 2026-12-25; React projects only).** Derive state
  during render, never mirror props/state into state via an
  effect; interaction logic lives in event handlers, not
  effects watching a flag. Effect dependencies are primitives
  where possible; expensive initial state uses lazy init;
  updates from previous value use functional setState;
  components are never defined inside components (remount
  destroys state/focus). Subscribe to the derived boolean the
  UI needs, not the raw changing value, and do not subscribe
  to state only read inside callbacks. Client data fetching
  dedupes identical in-flight requests; global listeners are
  registered once (passive for scroll/touch); persisted
  client storage is versioned, minimised, and migratable
  (rule 14).
- [Enhancement] Keep a written state inventory per screen (state × trigger × UI × recovery) in the project docs; unlisted states are untested states.
- [Enhancement] Seed demo/test data for every state (empty, partial, stale, conflict, permission) so reviewers can see them without engineering tricks.

## Anti-patterns

- Spinner-only loading, and refetch flashing empty instead of keeping previous content visible.
- One failed widget failing the whole screen; stale numbers presented as live truth.
- Filters, tab, and page kept only in memory: refresh, share, and back all lose the view.
- Two stored copies of a total or count disagreeing in front of the user instead of deriving it.
- Optimistic money or permission actions with no rollback; a refresh destroying the draft.
- Double-tap submitting twice; a slow earlier response overwriting newer data.

## Verify

1. Walk each screen through initial, loading, empty, partial, stale, offline, error, success, conflict, and permission states; each has designed UI and a next action.
2. Refresh, back, and shared-link restore the exact view including filters, tab, and scroll.
3. Kill the network mid-action: work is preserved, queued or rolled back visibly, and recovers on reconnect.
4. Double-tap and slow-response tests produce one result, never duplicates or stale overwrites.
5. Every fact has one source of truth; derived values match their inputs after edits.
6. Autosave transitions visibly through `Idle/Typing -> Saving -> Saved | Offline | Error` with last-saved time and conflict notice on stale two-tab saves.

## Source

Owner request from Shahidul, 2026-12-24: a comprehensive, powerful state-management skill for app UI/UX and websites, no further hints given. Rules written from production UI practice and cross-linked to existing SADS skills.

## Checklist

1. State map complete per screen, including partial, stale, conflict, permission.
2. URL/server/client/storage ownership decided per fact, one source of truth.
3. Optimistic only where safe; pending visible per item; undo over confirm.
4. Work survives refresh, crash, offline, and back navigation.
5. Races handled; state changes announced to assistive technology.
6. Autosave state machine tracks `Idle/Typing -> Saving -> Saved | Offline | Error` with multi-tab conflict protection.
Audit merge 2026-12-25: Vercel `vercel-react-best-practices` (MIT), attributed in `SOURCES.md`; own words, nothing copied.
Design Motion Batch 2 autosave state machine (`#22` C12, 2026-12-30).
