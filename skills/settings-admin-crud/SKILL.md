---
name: settings-admin-crud
description: Settings screens and admin CRUD that cannot silently destroy data: grouped findable settings, explicit save models, list-detail-create-edit-archive flows, role permissions checked server-side, audit history, soft delete with restore, and a separated danger zone. Use for account, workspace, and back-office management screens.
---

# Settings and admin CRUD

Tier 3 skill (Screens/Flows). The failure this prevents: a
settings page that is a dumping ground of toggles nobody can
find, an admin table where Delete sits one misclick from Edit,
permissions enforced only by hiding buttons, and no record of
who changed what — discovered after a customer, a price, or a
whole workspace is gone. Admin screens are where a product's
real power lives; design them like it.

For the explained do / don't version — how to design it and how
not to, with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- Account, profile, workspace, organisation, or notification
  settings; preference centres inside a signed-in product.
- Admin/back-office CRUD: users, products, orders, content,
  plans, roles — list, detail, create, edit, archive, delete.
- Any screen where one person can change data other people
  depend on, or change who is allowed to do what.

**Do NOT use when:** building the whole client-editable CMS
(`cms-build`); sharing/access dialogs for one resource
(`share-dialog-safety`); sign-in, password, and OTP screens
(`auth-and-login-screens`); subscription billing pages
(`billing-page`); device permission prompts such as camera or
location (`permission-prompts`); consent and cookie choices
(`privacy-consent`).

## Rules

1. **Group by the user's mental model, label the scope.**
   Settings grouped under plain headings (Profile, Workspace,
   Notifications, Security, Billing) with a short description
   per group. Every setting states whose it is — "Only you",
   "Everyone in this workspace" — because personal and shared
   settings on one page without scope labels cause real damage.
2. **Settings are findable.** [Enhancement] Once settings pass
   roughly three groups, add settings search that matches
   synonyms ("invoice" finds Billing) and deep-links to the
   exact control, highlighted. A setting nobody can find does
   not exist; support tickets are the symptom.
3. **One save model per screen, stated.** Low-risk preferences
   (theme, density) may autosave with a visible "Saved"
   confirmation. Anything affecting other people, money, or
   access uses explicit Save with a dirty-state bar: what
   changed, Save, Discard. Never mix silent autosave and
   explicit save on the same screen.
4. **Unsaved work cannot evaporate.** Navigating away with
   unsaved changes warns and offers Save / Discard / Stay.
   Failed saves keep the user's input in place with the error
   beside the field — never reset the form to server values.
5. **CRUD is a flow, not a table with buttons.** List (search,
   filter, sort, pagination per `filtering-and-pagination`)
   → detail (read view first) → edit → archive/delete. Create
   and edit share one form; detail shows status, owner,
   created/updated, and history before it shows Edit.
6. **Permissions are server truth.** Roles (owner / admin /
   editor / viewer, or the project's real set) are checked on
   the server for every read and write; the UI only mirrors
   that. Hidden buttons stop nobody. A user who lacks a
   permission sees why, and who can grant it — not a dead end
   or a silent 403 page.
7. **Destructive actions are graduated.** Archive/deactivate
   before delete; soft delete with a restore window before
   hard delete. Confirmations name the object and the
   consequence ("Delete 'Spring Menu'? 42 items go with it.
   This cannot be undone.") — never "Are you sure?". The
   strongest actions (delete workspace, transfer ownership)
   require typing the name and re-entering the password or a
   passkey check. [Enhancement]
8. **Danger zone is physically separated.** Irreversible and
   ownership actions live in their own clearly labelled
   section at the bottom, visually distinct, never interleaved
   with everyday settings or in row-action menus beside Edit.
9. **Every admin change leaves a trail.** Audit history per
   object and per workspace: who, what, before → after, when.
   Role changes, deletions, exports, and setting changes are
   logged. If it cannot be audited, it cannot be trusted —
   and "who did this?" must never be unanswerable.
10. **Concurrent edits do not silently overwrite.** Editing
    shows last-updated-by; saving over a newer version warns
    with a diff or a reload choice (version check server-side).
    Last-write-wins without a word is data loss with good
    manners. [Enhancement]
11. **Bulk actions show their blast radius.** Selection count,
    cross-page scope stated, preview of affected records,
    per-item failure report (not all-or-nothing silence), and
    Undo where the action is reversible — per
    `bulk-actions-and-selection`.
12. **Validation is kind and server-backed.** Inline errors on
    blur/submit, error summary on submit, rules mirrored on
    the server, uniqueness and permission errors in plain
    words. Required vs optional marked; defaults shown, with
    "Reset to default" where a wrong value can strand the user.
13. **States are designed, not improvised.** Loading skeletons
    matched to the table/form, empty states that teach the
    first action, zero-search-results with a clear-filters
    path, partial/stale/offline handling per
    `state-management`, and errors with recovery per
    `error-and-recovery-states`.
14. **Import/export is a first-class admin job.** Export in
    open formats (CSV/JSON) with scope stated; import with a
    dry-run preview (rows valid/invalid, duplicates, what will
    change) before anything is written, plus an import report
    afterwards. [Enhancement] Exports of personal data are
    permission-gated and audit-logged.
15. **Security settings get step-up care.** Password, email,
    2FA/passkey, session list with revoke, API keys shown once
    with scope and expiry, connected apps with disconnect.
    Changing email/password notifies the old address; sessions
    can be revoked individually. Design of the sign-in itself
    stays with `auth-and-login-screens`.
16. **Notification settings are granular and honest.** Per
    channel (email/push/in-app) per event type, with a master
    off that is actually off. Marketing and transactional mail
    are separate switches; unsubscribing from marketing never
    kills password resets, and the UI says so.
17. **Admin UI stays boring on purpose.** Density, tables, and
    row actions follow `table-density` and
    `table-row-actions`; keyboard and focus follow
    `keyboard-and-focus-system`. Novelty in admin screens is
    a cost every operator pays daily.

## Checklist

- [ ] Settings grouped, scope labelled (you vs workspace)
- [ ] Settings search + deep link past ~3 groups
- [ ] One save model per screen; dirty bar for shared/money/access
- [ ] Unsaved-changes guard; failed save keeps input
- [ ] List → detail → edit → archive/delete flow complete
- [ ] Roles checked server-side; UI explains missing permission
- [ ] Archive/soft-delete/restore before hard delete
- [ ] Confirmations name object + consequence; type-to-confirm worst
- [ ] Danger zone separated at the bottom
- [ ] Audit history: who, what, before → after, when
- [ ] Concurrent-edit conflict warned, not overwritten
- [ ] Bulk scope + per-item results + Undo where reversible
- [ ] Validation inline + summary, mirrored server-side
- [ ] Loading/empty/zero-results/error states designed
- [ ] Export open format; import dry-run preview + report
- [ ] Security settings: sessions, keys scoped/expiring, step-up
- [ ] Notification switches granular; marketing ≠ transactional

## Anti-patterns

- One endless settings page, no groups, no search, toggles
  that save silently next to fields that need Save.
- Delete in the row menu beside Edit, confirmed by
  "Are you sure?" with no object name or consequence.
- Permissions enforced by hiding buttons; the API accepts
  the request from anyone signed in.
- Hard delete as the only option; no archive, no restore,
  no audit trail, no answer to "who did this?".
- Two admins editing one record; second save silently
  erases the first.
- Import that writes first and reports errors after, or
  export of all customer data with no permission or log.

## Verify

1. Permission test: as a viewer, call the edit/delete API
   directly (not via UI) — server refuses; UI explains who
   can grant access.
2. Destruction test: delete a record, restore it from
   archive/trash, and read the audit entry (who, before →
   after, when) without asking a developer.
3. Dirty test: change a shared setting, navigate away —
   warned; force a save failure — input survives, error is
   beside the field.
4. Conflict test: two sessions edit one record; second save
   warns instead of overwriting.
5. Find test: a new operator finds "change workspace name"
   and "revoke a session" via settings search in under a
   minute each.

## Source

Owner request (Shahidul, 2026-12-25): new skill in the
owner-requested gap set, Tier 3 Screens/Flows. Rules grounded
in standard admin/settings practice (server-side authorisation,
soft delete, audit trails, graduated destructive actions) and
marked [Enhancement] where thresholds or mechanisms are
judgement calls. No source creator is quoted or paraphrased.
