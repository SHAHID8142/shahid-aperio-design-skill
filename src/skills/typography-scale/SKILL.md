---
name: typography-scale
description: Set type on one ratio scale, readable line length and height. Use when building typography or design-system type tokens.
---

# Typography scale

Seven font sizes on one screen is not hierarchy; it is noise. One ratio,
few sizes, and lines short enough to read carry the whole system.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Design-system type tokens, landing pages, articles, documentation.
- Reviewing screens with many similar font sizes or unreadable lines.
- Setting body text measure, line height, and weight hierarchy.

**Do NOT use when:** choosing the typeface itself (use `font-choice`) or token architecture (use `design-tokens`).

## Rules

1. **One ratio, multiplied.** Pick a ratio (1.25 is a sound default) and
   generate the scale from body size: 16, 20, 25, 31, 39. Four or five
   sizes per screen are enough; two sizes a pixel apart read as a
   mistake, not hierarchy (see `alignment-edges` contrast rules).
2. **Body starts at 16px on the web.** Smaller sizes are for labels and
   captions, never paragraphs. Respect user text scaling; use relative
   units so zoom and preferences work.
3. **Line height shrinks as size grows.** About 1.5 for body text, about
   1.2 for headings, or big titles fall apart into separate lines.
   Longer lines need more line height: toward 75 characters, move from
   1.4 toward 1.6 so the eye finds the next line.
4. **Two weights carry hierarchy.** Regular for text, semibold for what
   leads. Size and weight together are enough; more weights add noise
   unless the design system deliberately uses them.
5. **Lines of 45–75 characters, about 65 ideal.** Past 75 the eye loses
   the return path to the next line. Set `max-width: 65ch` on the text
   element itself, not the whole page — the layout stays wide, the
   paragraph stays readable.
6. **Align body text left.** Justified text on the web stretches word
   spacing and opens rivers of white down the paragraph. Hyphenation
   does not fully rescue it at narrow measures.
7. **Mobile padding protects the measure.** Keep about 16px padding each
   side so lines never touch the screen edge; the screen width then sets
   a naturally readable line.

- [Enhancement] Sizes in `rem`, measure in `ch`, so user font preferences and zoom compose.

**External audit additions (2026-12-20):**
- [U9/U41/U57/U59] Balanced headings and pretty body wrap; manual breaks only at phrase boundaries, checked 375–1440px; curly quotes and true ellipsis; display cap ~6rem, tracking ≥−0.04em, paragraph rhythm by spacing XOR indent, light-on-dark gets more leading/tracking/weight; never negative tracking below 16px, no italic emphasis in labels; labels ≤15px never uppercase/small-caps/wide-tracked, mono is not a label costume, a heading is one weight/style/colour with no styled word inside.


**Display headline values (`#57` C9, NextGOC merge).** Large display headlines (`>= 48px`, roughly 40px+) tighten to `~1.0–1.1` line-height and slight negative tracking (`-0.02em` to `-0.05em`, NextGOC default `-0.03em`) so multi-line titles read as one cohesive block. [Enhancement] Never apply negative tracking below 16px, verify ascender/descender clearance per typeface (prefer 1.05–1.1 over collisions), and **disable negative tracking and sub-1.2 tight leading for Bangla and connected/ligature scripts** where glyphs clip or overlap.

**Typography as a system (merged from Design Motion reel, posted 2026-09-19, caption + browser watch 2026-12-24; narration complete, specimen panels unreadable and not used).** Same font, seven decisions. Five sizes maximum on one ratio (the source uses 1.25), never hand-picked pixels. Three text colours — primary, secondary, muted — do more than ten sizes: colour ranks inside a line, size ranks between blocks. Two weights, 400 and 600: regular for reading, semibold for scanning; when everything is bold nothing is. Line height moves opposite to size (about 1.1 on headings, 1.5 on body); one value everywhere is an AI tell. Tracking tightens above 24px (about −2%) and small uppercase labels open up (about +5%). Body measure 45–75 characters; cap the measure, not the container. Numbers in tables, prices, and timers use tabular figures so columns do not wobble. Most of this reinforces the rules above; the net-new framing is colour-ranks-within-line vs size-ranks-between-blocks and the explicit tracking values.

- **Non-breaking pairs (Vercel `web-design-guidelines` audit,
  2026-12-25).** Number + unit, shortcut keys, and brand names
  use non-breaking spaces (`10&nbsp;MB`) so they never split
  across lines; loading labels end with a true ellipsis
  ("Saving…").

- **Long tokens, middle-truncation & heading balance (`#30` C11, ui-ux-pro-max merge).**
  URLs, IDs, and user content reflow with
  `overflow-wrap: anywhere` inside a shrinkable flex/grid child
  (`min-width: 0`); never `word-break: break-all` on normal prose.
  For filenames, hashes, and IDs where both prefix and suffix carry
  meaning (`report-2026...final.pdf`, `usr_9f8a...3c21`), use
  **middle-truncation** rather than tail ellipsis that hides extensions
  or trailing checksum digits (keep full value accessible on focus/tooltip).
  Balanced wrapping on short headings is a progressive heuristic:
  keep natural wrapping readable and never force final words
  together with blanket non-breaking spaces.

## Checklist

- [ ] Sizes from one ratio; four or five per screen at most
- [ ] Body at least 16px, relative units, scaling respected
- [ ] Line height ~1.5 body, ~1.2 headings, more for longer lines
- [ ] Two weights doing the hierarchy work
- [ ] Body measure 45–75ch via max-width on the text, ~65ch target
- [ ] Body left-aligned, not justified
- [ ] Mobile side padding keeps text off the edge
- [ ] Display headlines `>=48px` use ~1.0–1.1 leading + `-0.02em`..`-0.05em` tracking (disabled for Bangla/connected scripts); filenames/hashes use middle-truncation

## Anti-patterns

- Font sizes picked per element: 15, 17, 19, 22, 26 on one screen.
- Paragraphs at 13–14px because the layout was tight.
- Headings with body line height, falling apart.
- Full-width paragraphs on a wide monitor, 120+ characters per line.
- Justified body text with rivers of white.

## Verify

1. List font sizes on screen: all from one ratio, ≤5 sizes, body ≥16px
2. Count characters per body line at desktop and 375px: 45–75, target ~65ch
3. 200% zoom: text scales without clipping; heading line-height ≈1.2, body ≈1.5; `>=48px` display leading/tracking checked with Bangla/connected script guard and file/ID strings checked for middle-truncation.

## Source

Two Design Motion reels merged as one typography skill under the owner's
standing merge rule, extracted 2026-12-19 and rewritten in our own words;
see `SOURCES.md` in the repo root. Type scale (posted 2026-11-25) and
line length (posted 2026-11-28). Relative units, zoom, and
weight-hierarchy guidance added as enhancements.
Audit merge 2026-12-25: Vercel `web-design-guidelines` (MIT, repo README), attributed in `SOURCES.md`; own words, nothing copied.
nextlevelbuilder `ui-ux-pro-max-skill` audit 2026-12-25 @ec6f956 (MIT, attributed; own words, nothing copied): merged rule above.
Charles Liu middle-truncation (`#30` C11) and Zander display headline leading/tracking (`#57` C9; `#30` `110/130/160%` leading rejected where conflicting with rules above), 2026-12-30.
