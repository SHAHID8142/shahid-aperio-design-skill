---
name: share-dialog-safety
description: Design share dialogs as security screens — invited people and link access separated, a role per person, owner locked, Copy link primary, pending invites distinct, public access visibly warned. Use when building or reviewing sharing, permissions, invite, or access-control UI.
---

# Share dialog safety

A share dialog is a security screen dressed as a form. One careless
toggle can make a private document public, and nobody notices until the
wrong person opens it.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

- Share dialogs, invite flows, permission editors, access settings.
- Link sharing, public/private toggles, role management.
- Reviewing any UI where a click changes who can see or edit something.

## Rules

1. **Two separate sections.** Invited people on top, link access below.
   Never mix named people and "anyone with the link" in one list — they
   are different kinds of access with different risks.
2. **A role for every person.** Each row carries its role (viewer,
   commenter, editor) as an editable control where permitted. Default
   new invites to the least privilege that fits, usually viewer.
3. **Owner row locked.** The owner cannot be removed or demoted from the
   dialog, so nobody can orphan the document by removing the last owner.
   Ownership transfer is its own explicit flow.
4. **Copy link is the primary button.** Most shares are a pasted link,
   not an email invite. Confirm the copy visibly (see `toast-feedback`).
5. **Pending invites have their own state.** Dashed avatar, a "Pending"
   label, and a resend action. Never render a pending invite as a fake
   member row.
6. **Public access warns in place.** When link access flips to "anyone
   with the link", the row turns amber and says plainly who can open it.
   That toggle is a security decision; style it like one, and confirm
   before widening access from restricted to public.
7. **Revoke must be as easy as grant.** Removing a person, restricting
   the link, and regenerating a leaked link are one clear action each,
   with the current state always visible. Where the product supports
   them, offer link expiry, password, or domain restriction beside the
   toggle, not buried in settings.
8. **Warn on external invites.** Inviting an address outside the
   organisation or domain gets an inline warning before sending, naming
   the external domain.

## Checklist

- [ ] Invited people and link access in separate sections
- [ ] Every person row shows an editable role; default is least privilege
- [ ] Owner row locked; transfer is a separate explicit flow
- [ ] Copy link is the primary action, with visible copy confirmation
- [ ] Pending invites distinct: dashed avatar, label, resend
- [ ] Public link state amber, plainly worded, confirmed before widening
- [ ] Remove / restrict / regenerate link each one clear action
- [ ] External-domain invites warned inline before sending

## Anti-patterns

- One mixed list of people and link access.
- A public toggle styled like a harmless preference switch.
- Pending invites shown as if they already joined.
- No way to see who currently has access, or to revoke it.
- Defaulting new invites to editor.
- Copy link hidden in a menu while "Send invite" dominates.

## Verify

Walk the dialog as a security review: widen access to public and confirm
the warning and confirmation appear; try to remove the owner and confirm
it is impossible; invite an external address and confirm the warning;
copy the link and confirm feedback; check pending, member, and owner
rows are visually distinct; revoke access and confirm the state updates
immediately. Test keyboard-only and with a screen reader that roles and
the public warning are announced.

## Source

Design Motion reel, posted 2026-12-08, extracted 2026-12-19 and rewritten
in our own words; see `SOURCES.md` in the repo root. Least-privilege
defaults, confirm-before-widening, revoke/regenerate, expiry options,
and external-domain warnings were added as enhancements under the
owner's standing enhanced-version rule.
