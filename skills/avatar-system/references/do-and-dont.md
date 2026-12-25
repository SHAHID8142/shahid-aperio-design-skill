# Reference: Avatar system — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. No photo means initials, never a grey ghost

**Do:** Two initials on a colour hashed from the stable user id, same person same colour on every screen.

**Don't:** The same grey silhouette for everyone without a photo.

**Why:** Recognition is the avatar's whole job; identical ghosts force reading every name.

## 2. Shape says what it is

**Do:** Circles for people, rounded squares for teams/workspaces.

**Don't:** Mix shapes for the same entity type, or square people and circle teams.

**Why:** Shape is read before the image; it tells who is who at a glance.

## 3. Stacks overlap about 30%, +N after four

**Do:** ~30% overlap, 2px ring in page background colour, `+N` after four faces, names reachable from the stack.

**Don't:** Twelve faces in a row, or a `+N` that opens nothing.

**Why:** A stack answers "who, roughly how many" — beyond four it becomes noise.

## 4. Status dot a quarter of the avatar

**Do:** Dot = 25% of avatar width, bottom-right, 2px ring, accessible label ("online").

**Don't:** Dot half the avatar, or colour-only status with no label.

**Why:** Presence is secondary information; it must not eat the identity, and colour alone excludes colour-blind users.

## 5. Fixed size scale 24/32/40/64

**Do:** Pick from the scale; initials ~40% of diameter.

**Don't:** Invent 28px or 36px for one screen.

**Why:** A scale keeps rows aligned and initials legible at every size.

## 6. Curated palette, contrast-tested [Enhancement]

**Do:** Hash into a small muted palette of background/foreground pairs that pass contrast.

**Don't:** Raw random hues, or neon identity colours competing with the primary action.

**Why:** Identity colour must stay inside the colour signal budget (`color-system`).

## Quick test

Remove all photos: can you still tell users apart, and does each keep their colour across two screens? Stack nine people: four faces, `+5`, names reachable.

## Bad vs Good

**Bad:**

```html
<img src="grey-ghost.png" alt="">
```

**Good:**

```html
<span class="avatar avatar--32" role="img" aria-label="Shahidul Islam, online"
      style="--avatar-bg: var(--avatar-palette-3)">SI</span>
```

**Why the bad pattern fails:** Every user looks identical, so the avatar carries zero identity.
