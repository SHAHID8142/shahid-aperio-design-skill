---
name: status-badges
description: Design status badges people read, four meanings, tinted fills, icons. Use when building status columns, tags, or dashboard tables.
---

# Status badges

A status column nobody reads is decoration. Four meanings, an icon each, and a label that states — not commands.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Status columns in tables and lists.
- Order, payment, job, or account states.
- Reviewing badges that shout louder than the row name.

**Do NOT use when:** dashboard card status at a glance (dot+word, use `dashboard-overview`) or transient feedback (use `toast-feedback`).

## Rules

1. **Four meanings, four colours.** Success green, warning amber, danger red, neutral grey. A fifth meaning and nobody remembers the code; map new states onto the four.
2. **Tint, do not fill solid.** About 12% of the hue as background with a darker shade of the same hue as text, so a full table stays calm. Verify text contrast on the tint.
3. **One icon per status.** Check, clock, cross, dash. Roughly 1 in 12 men cannot tell red from green, so shape carries the meaning colour cannot.
4. **Label the state, not the action.** Paid, Failed, Active — never Pay or Retry. A verb on a pill looks like a button and people click it.
5. **Keep it small.** About 20–22px tall with 12px text. The badge supports the row; it never shouts louder than the name.
6. **Consistent mapping everywhere.** The same state gets the same colour, icon, and word on every screen; a legend where states are first introduced.

- [Enhancement] Status is text, not colour alone; where status changes live, updates use `aria-live="polite"` sparingly.

- **Live counts and chip overflow (ui-ux-pro-max merge).** A
  changed badge count announces as one complete contextual phrase
  ("3 unread messages") in a single polite live region, without
  moving focus; atomic updates only when the phrase needs it.
  Choose badge vs chip vs tag by semantics (state vs removable
  value vs category); wrap a chip collection before shrinking
  labels, and a `+n` overflow is an operable disclosure naming
  what it hides, reachable by pointer and keyboard — essential
  labels are never silently truncated away.

## Checklist

- [ ] Exactly four status meanings mapped to four colours
- [ ] Tinted background (~12%) with contrast-checked text
- [ ] Distinct icon per status; meaning survives greyscale
- [ ] Labels are states, not verbs
- [ ] Badge smaller and quieter than the row name
- [ ] Same mapping on every screen

## Anti-patterns

- A rainbow of status colours, one per workflow step.
- Solid saturated fills turning the table into confetti.
- Colour as the only signal; red/green indistinguishable.
- Verb labels that look clickable but are not.
- Badges larger or bolder than the names they describe.

## Verify

1. Greyscale screenshot: statuses distinguishable by icon + label without colour
2. Badge text contrast ≥4.5:1 on its tint, light and dark themes
3. ≤4 meanings; labels are states not verbs; badge smaller than row name

## Source

Design Motion reel, posted 2026-11-23, extracted 2026-12-19 and rewritten in our own words; see `SOURCES.md` in the repo root. Contrast verification and consistent-mapping guidance added as enhancements under the owner's standing enhanced-version rule.
nextlevelbuilder `ui-ux-pro-max-skill` audit 2026-12-25 @ec6f956 (MIT, attributed; own words, nothing copied): merged rule above.
