# Settings and admin CRUD — do and don't

## Rules

**Do:** Group settings under plain headings and label scope —
"Only you" vs "Everyone in this workspace" — on every control.
**Don't:** Mix personal and shared settings in one unlabelled
list of toggles.
**Why:** An admin changing "notifications" for themselves can
silently change them for the whole company; scope is safety.

**Do:** Add settings search with synonyms and deep links once
groups multiply.
**Don't:** Expect operators to memorise which of nine pages
holds "invoice email".
**Why:** Unfindable settings generate support tickets and
workarounds; search turns settings into a tool, not a maze.

**Do:** Pick one save model per screen: autosave with visible
"Saved" for low-risk preferences, explicit Save + dirty bar
for anything affecting others, money, or access.
**Don't:** Autosave some fields silently while neighbours need
a Save button nobody notices.
**Why:** Mixed models teach users that changes either always
or never stick — both lessons cause lost or accidental edits.

**Do:** Guard unsaved work: warn on navigate-away, keep input
on save failure, put the error beside the field.
**Don't:** Reset the form to server values when a save fails.
**Why:** Re-typing a long admin form after an error is where
operators start keeping shadow spreadsheets instead.

**Do:** Build CRUD as list → detail (read first, with status,
owner, history) → edit → archive/delete.
**Don't:** Make the table row itself the only view, with Edit
and Delete as equal neighbours.
**Why:** Detail-first prevents editing the wrong record and
shows consequences before power is exercised.

**Do:** Check roles on the server for every read and write;
mirror in the UI and explain missing permissions.
**Don't:** Enforce permissions by hiding buttons.
**Why:** Attackers and curious users call APIs directly;
hidden buttons stop nobody, and silent 403s stop honest work.

**Do:** Graduate destruction: archive, soft delete with
restore window, then hard delete; confirmations name the
object and consequence; worst actions need type-to-confirm
plus re-authentication.
**Don't:** Offer one-click hard delete confirmed by
"Are you sure?".
**Why:** Most deletions are mistakes discovered minutes
later; restore windows turn disasters into undo clicks.

**Do:** Put irreversible actions in a separated, labelled
danger zone at the bottom.
**Don't:** Interleave "Delete workspace" among everyday
preferences or row menus.
**Why:** Physical separation is the cheapest misclick
insurance there is.

**Do:** Audit-log admin changes: who, what, before → after,
when — including role changes, deletions, and exports.
**Don't:** Ship admin power with no trail.
**Why:** "Who changed this price?" must be answerable in the
product, not by interrogating the team.

**Do:** Version-check concurrent edits and warn with a diff
or reload choice.
**Don't:** Last-write-wins silently.
**Why:** Two admins, one record, zero warnings equals data
loss with good manners.

**Do:** Show bulk-action scope and per-item results, with
Undo where reversible; dry-run imports before writing.
**Don't:** Apply bulk/import operations all-or-nothing with
one vague success toast.
**Why:** Partial failure is normal at scale; operators need
to know exactly which records changed and which did not.

**Do:** Treat security settings with step-up care: session
list with revoke, API keys shown once with scope/expiry,
email/password change notified to the old address.
**Don't:** Show full API keys forever or let sessions live
unrevocably.
**Why:** Settings screens are where accounts are taken over
quietly; visibility and revocation are the defence.

## Bad vs Good

Bad — row actions and confirmation:
```text
| Spring Menu | Edit | Delete |
"Are you sure?"  [Cancel] [OK]
```
Good — graduated, named, reversible:
```text
Spring Menu — 42 items, updated by Ayesha, 2h ago
[Edit] [Archive] [History]
Archive "Spring Menu"? It disappears from the shop now and
can be restored for 30 days. Orders keep their records.
[Cancel] [Archive menu]
```

Bad — permission by hiding:
```js
if (user.role === "admin") show(deleteButton)
// API: DELETE /api/products/:id — any signed-in user
```
Good — server decides, UI explains:
```js
// API: requireRole("admin") on every write, per record
// UI: "Only workspace admins can delete products.
//      Ask Rahim (owner) to change your role."
```

Bad — mixed save models:
```text
Theme [Dark v]        (saves silently)
Workspace name [___]  (needs Save, far below, unnoticed)
```
Good — explicit where it matters:
```text
Workspace name [Acme Studio___]  ● Unsaved changes
[Discard] [Save changes]   — affects everyone in workspace
```

## Quick test

Ask: "Build the admin page for managing products and
workspace settings." Pass = grouped, scope-labelled settings
with search, one stated save model, list → detail → edit →
archive flow, server-checked roles, audit history, separated
danger zone, and restore after delete — demonstrated, not
promised. Fail = a table with Edit/Delete buttons, hidden-
button permissions, and "Are you sure?" as the safety system.
