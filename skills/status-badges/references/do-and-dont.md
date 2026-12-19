# Reference: Status badges — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Four meanings, four colours.

**Do:** Success green, warning amber, danger red, neutral grey. A fifth meaning and nobody remembers the code; map new states onto the four.

**Don't:** A rainbow of status colours, one per workflow step.

**Why:** A status column nobody reads is decoration. Four meanings, an icon each, and a label that states — not commands. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 2. Tint, do not fill solid.

**Do:** About 12% of the hue as background with a darker shade of the same hue as text, so a full table stays calm. Verify text contrast on the tint.

**Don't:** Solid saturated fills turning the table into confetti.

**Why:** A status column nobody reads is decoration. Four meanings, an icon each, and a label that states — not commands. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 3. One icon per status.

**Do:** Check, clock, cross, dash. Roughly 1 in 12 men cannot tell red from green, so shape carries the meaning colour cannot.

**Don't:** Colour as the only signal; red/green indistinguishable.

**Why:** A status column nobody reads is decoration. Four meanings, an icon each, and a label that states — not commands. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 4. Label the state, not the action.

**Do:** Paid, Failed, Active — never Pay or Retry. A verb on a pill looks like a button and people click it.

**Don't:** Verb labels that look clickable but are not.

**Why:** A status column nobody reads is decoration. Four meanings, an icon each, and a label that states — not commands. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 5. Keep it small.

**Do:** About 20–22px tall with 12px text. The badge supports the row; it never shouts louder than the name.

**Don't:** Badges larger or bolder than the names they describe.

**Why:** A status column nobody reads is decoration. Four meanings, an icon each, and a label that states — not commands. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 6. Consistent mapping everywhere.

**Do:** The same state gets the same colour, icon, and word on every screen; a legend where states are first introduced.

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** A status column nobody reads is decoration. Four meanings, an icon each, and a label that states — not commands. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## Quick test

Screenshot the table in greyscale: statuses must still be distinguishable by icon and label. Check badge text contrast on its tint, and confirm the same state looks identical on another screen.

## Bad vs Good

**Bad:**

```html
<span style="background:#dc2626;color:#fff">Retry</span>
```

**Good:**

```html
<span class="badge badge-danger">✕ Failed</span>
```

**Why the bad pattern fails:** A verb on a solid pill looks like a button and invites clicks that do nothing.
