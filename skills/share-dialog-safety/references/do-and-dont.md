# Reference: Share dialog safety — what to do, what not to do

How to design a share dialog people can trust, and how not to. Read this
with `../SKILL.md`: the skill says when and what, this reference explains
how and why.

## 1. Separate people from link access

**Do:** Put invited people in one section and link access in another,
each with its own heading.

**Don't:** Mix named people and "anyone with the link" in one list.

**Why:** A named invite is a decision about a person; a public link is a
decision about the whole internet. One list makes them look like the
same kind of thing, and the dangerous one hides among the safe ones.

**Example:** Good — "People with access" above, "General access: anyone
with the link can view" below, amber. Bad — a single list where "Anyone
with the link" sits between two colleagues as if it were a third person.

## 2. Every person carries a role

**Do:** Show viewer / commenter / editor on every row, editable where
permitted, and default new invites to the least privilege that fits.

**Don't:** Hide roles in a detail screen, or default invites to editor.

**Why:** Access without a visible role cannot be audited at a glance.
Least-privilege defaults mean a careless invite grants reading, not
rewriting.

## 3. Lock the owner row

**Do:** Make the owner row non-removable in the dialog; ownership
transfer is its own explicit flow with confirmation.

**Don't:** Let any editor remove or demote the last owner.

**Why:** An orphaned document has nobody who can fix its sharing. The
lock prevents an irreversible accident from a routine click.

## 4. Copy link is the primary action

**Do:** Make Copy link the primary button and confirm the copy visibly.

**Don't:** Bury copy in a menu while "Send invite" dominates.

**Why:** Most sharing happens by pasting a link into a chat that already
exists. The primary button should match the primary behaviour.

## 5. Pending is not member

**Do:** Give pending invites a dashed avatar, a "Pending" label, and a
resend action.

**Don't:** Render a pending invite as a normal member row.

**Why:** A fake member row lies about who can see the document right
now. In a security screen, the difference between "invited" and "has
access" is the whole point.

## 6. Public warns in place

**Do:** When link access becomes "anyone with the link", turn the row
amber, state plainly who can open it, and confirm before widening from
restricted to public. Offer expiry, password, or domain restriction
beside the toggle where supported.

**Don't:** Style the public toggle like a harmless preference.

**Why:** That toggle is a security decision with irreversible exposure:
once a link spreads, restricting it later does not unshare copies. The
interface must slow the user down exactly there.

## 7. Revoke as easily as grant

**Do:** Make removing a person, restricting the link, and regenerating a
leaked link each one clear action, with current state always visible.
Warn inline before inviting an external domain.

**Don't:** Make granting one click and revoking a settings expedition.

**Why:** Safety depends on correction speed. If fixing a mistake is
harder than making it, mistakes stay live longer than they should.

## Quick test

Open the dialog and answer in five seconds: Who can see this? Who can
edit it? Is the link public? If any answer takes longer, the dialog is
hiding its own security state.
