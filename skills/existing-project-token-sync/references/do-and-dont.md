# Existing project token sync — do and don't

In an old project, the design system already exists — written in token
files or scattered across pages. Your first job is to read it, not
replace it.

## Extract first

**Do:** scan token/theme files, global CSS, component library, then
rendered pages; record values with file paths in `docs/DESIGN-SYNC.md`
before the first visual edit.

**Don't:** eyeball the homepage, remember "blue-ish, rounded", and
build a section from SADS defaults.

**Why:** memory invents near-miss values. Near-miss blue next to brand
blue is exactly what makes a section look foreign.

## Drift: report, don't copy, don't stealth-fix

**Do:** list variants (three greys, two radii) with locations; build
with the canonical (token-file / most-used) value; propose unification
as its own chunk.

**Don't:** copy whichever variant was closest, or quietly restyle the
whole site inside a section task.

**Why:** copying drift spreads it; stealth restyle breaks the owner's
approval boundary and every already-approved page.

## Judge at the seam

**Do:** screenshot the new section between its real neighbours,
desktop and 375px, and compare rhythm against an existing section.

**Don't:** approve the section rendered alone on a blank page.

**Why:** alone, everything matches. At the seam, heading rhythm,
button style, and spacing drift become obvious.

## Bad vs Good

```css
/* Bad: new section, invented values on a branded site */
.promo { background:#2563eb; border-radius:14px; font-family:Inter;
         padding:37px; box-shadow:0 10px 30px rgba(0,0,0,.25); }

/* Good: extracted project system, extended only where missing */
.promo { background:var(--brand-600); border-radius:var(--radius-lg);
         font-family:var(--font-sans); padding:var(--space-8);
         box-shadow:var(--shadow-card); }
```

## Quick test

Cover the section headings. If a visitor cannot tell which section is
new from colour, type, spacing, and button alone, sync worked. If they
can, extraction was skipped or drift was copied.
