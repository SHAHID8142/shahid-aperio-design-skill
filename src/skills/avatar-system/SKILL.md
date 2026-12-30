---
name: avatar-system
description: Design recognisable avatars — hashed initials, shape by entity, overlap stacks, status. Use for member lists and assignee pickers.
---

# Avatar system

Every user should be recognisable at a glance, photo or not. Identity,
shape, stack, status, size — in that order.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- User, team, or workspace avatars anywhere: header, lists, comments,
  assignees, presence, sharing dialogs.
- Avatar stacks, status/presence dots, member rows.
- Reviewing screens where everyone is the same grey silhouette.

**Do NOT use when:** uploading/cropping the photo itself (use
`media-and-file-upload`) or presence behaviour beyond the avatar (use
`collaboration-multiplayer`).

## Rules

1. **No photo means initials, never a grey ghost.** Two initials on a
   colour picked from a hash of the stable user id/name, so the same
   person keeps the same colour everywhere in the product.
2. **Shape says what it is.** Circles for people, rounded squares for
   teams/workspaces/organisations. Never mix shapes for the same type.
3. **Stacks overlap about 30%** with a 2px ring in the page background
   colour. After four faces, show `+N` instead of more faces.
4. **Status dot is a quarter of the avatar width,** bottom-right, same
   2px ring. It never covers more than that corner.
5. **Fixed size scale: 24, 32, 40, 64px.** No in-between sizes invented
   per screen. Initials at about 40% of the diameter.
6. [Enhancement] **Hash into a curated palette, not raw colour.** Pick
   from a small set of muted, pre-tested background/foreground pairs
   that pass contrast for the initials; this keeps identity colour
   inside the colour signal budget (`color-system`) instead of
   shouting on every row. Colour is never the only identifier — the
   name is always adjacent or in the accessible label.
7. [Enhancement] **Initials survive real names.** One-word name = one
   initial; CJK/RTL names use the first grapheme(s) that read
   naturally; deleted/unknown users get a neutral mark labelled
   "Deleted user", never a fake person.
8. [Enhancement] **Status is not colour alone.** Dot carries an
   accessible label ("online", "away", "busy") and, where status
   matters, a text label nearby (`status-badges`).
9. [Enhancement] **`+N` is reachable.** Hover/tap/focus on the stack or
   `+N` lists the hidden people by name; a stack is never a dead end.
10. [Enhancement] **Photo failures fall back to initials** (rule 1),
    not a broken-image icon or silhouette; the slot never changes size
    when the photo loads (`media-and-file-upload`, zero CLS).
11. **Grid-aligned avatar + 2-line metadata lockup (`#55` C5).** Align
    avatar + 2-line metadata lockups on the 4px grid so total 2-line
    text block height matches the avatar height cleanly (e.g., a
    40–44px avatar paired symmetrically with balanced 2-line title +
    subtitle line-heights).

## Checklist

- [ ] No grey silhouette anywhere; initials fallback with stable colour
- [ ] Circles = people, rounded squares = teams, consistently
- [ ] Stacks ~30% overlap, 2px background ring, `+N` after four
- [ ] Status dot = 1/4 avatar, bottom-right, 2px ring, labelled
- [ ] Only 24/32/40/64px sizes; initials ~40% of diameter
- [ ] Initials contrast passes on every palette pair
- [ ] Avatar + 2-line metadata lockups match text height to avatar height on the 4px grid

## Anti-patterns

- Same grey ghost for every user without a photo.
- Random colour per render, so a person changes colour between screens.
- Circles and squares mixed for the same entity type.
- Stack of twelve faces with no `+N`, or `+N` that opens nothing.
- Status dot half the avatar, or colour-only status with no label.
- A new avatar size invented for one screen.

## Verify

1. Remove photos: every user shows initials, same colour on two screens
2. Stack of 9: four faces + `+5`, ring visible, names reachable
3. Measure: sizes only from the scale, dot = 25% width, initials ~40%
4. Screen reader: avatar announces the person's name and status
5. Metadata lockup check: 2-line title+subtitle block height aligns cleanly on the 4px grid beside the avatar with zero vertical wobble.

## Source

Design Motion reel, posted 2026-12-25, extracted 2026-12-25 (caption +
transcript) and rewritten in our own words; see `SOURCES.md` in the
repo root. Contrast palette, real-name initials, labelled status,
reachable `+N`, and photo-failure fallback added as enhancements under
the owner's standing enhanced-version rule.
Zander avatar + 2-line metadata grid lockup (`#55` C5, 2026-12-30).
