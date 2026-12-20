# Reference: Font choice — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Pick from the product's world.

**Do:** A bank, a fintech, and a workshop should not share a voice; the font is the fastest identity signal on screen.

**Don't:** Default stack shipped because nobody chose.

**Why:** Swap one font and the whole dashboard changes. The default stack makes an app feel generated before a word is read. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Actually load the chosen font.

**Do:** If the font file/link is missing, visitors get the system fallback while your machine shows the intended face — test on a clean profile.

**Don't:** Font specified in CSS but never loaded.

**Why:** Swap one font and the whole dashboard changes. The default stack makes an app feel generated before a word is read. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. One family, two weights.

**Do:** Regular and bold (or the product's chosen pair) with a small scale beats three mixed families. See `typography-scale`.

**Don't:** Three families competing on one screen.

**Why:** Swap one font and the whole dashboard changes. The default stack makes an app feel generated before a word is read. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Tabular numbers for data.

**Do:** Figures keep a fixed edge instead of proportional digits wobbling in tables and balances — same font, one setting (`font-variant-numeric: tabular-nums`).

**Don't:** Proportional numbers wobbling in a table column.

**Why:** Swap one font and the whole dashboard changes. The default stack makes an app feel generated before a word is read. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Know the candidates' character.

**Do:** A ubiquitous default reads as already-seen; tighter tracking suits UI text with mono for IDs; larger x-height holds up dense; rounder faces pair with larger corner radius; geometric faces feel premium. Verify current licence terms (OFL, Fontshare, commercial) before shipping, including redistribution limits.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Swap one font and the whole dashboard changes. The default stack makes an app feel generated before a word is read. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 6. Mono for copyable values.

**Do:** Domains, hashes, IDs in monospace; prose in sans. Neither everywhere.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Swap one font and the whole dashboard changes. The default stack makes an app feel generated before a word is read. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Quick test

Load the product in a clean browser profile and confirm the intended font renders. Check a numeric column for a fixed digit edge. Confirm the licence file/terms are recorded.

## Bad vs Good

**Bad:**

```html
font-family: "Brand Sans", system-ui; /* never loaded */
```

**Good:**

```html
<link rel="preload" as="font" href="brand-sans.woff2" crossorigin> /* + @font-face */
```

**Why the bad pattern fails:** Specifying an unloaded font shows the designer one face and visitors another.

## External audit additions (2026-12-20)

**Do:** Apply the [U39/U59] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
