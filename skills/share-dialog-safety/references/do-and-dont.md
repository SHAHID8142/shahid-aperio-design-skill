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

## 8. The members page is a billing screen too

**Do:** Give pending invites their own section with age and Resend, put
the seat count beside the Invite button, describe each role in one line,
show relative last-active time, keep Remove in the row menu with a
confirmation naming what happens to that person's projects, expire
invites (7 days is common) with the expiry on the row, and disable
demoting the last owner with a tooltip explaining why.

**Don't:** Mix pending invites into the members table, hide seat limits
until they are hit, label roles without defining them, or put a Remove
button on every row.

**Why:** A members page quietly costs money: dead invites hold seats,
unused paid seats bill monthly, and undefined roles grant billing or
deletion rights by accident. Each rule surfaces a cost or a risk at the
moment it can still be acted on.

## Quick test

Open the dialog and answer in five seconds: Who can see this? Who can
edit it? Is the link public? If any answer takes longer, the dialog is
hiding its own security state.

## Bad vs Good

**Bad:**

```html
<select><option>Anyone with link can edit</option></select>
```

**Good:**

```html
<section>People</section><section>Link access: <strong>Restricted</strong> <button>Copy link</button></section>
```

**Why the bad pattern fails:** Mixing people and link access lets one dropdown silently publish a document.
