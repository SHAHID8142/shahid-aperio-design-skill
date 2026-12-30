---
name: color-system
description: Build calm colour systems — 60-30-10, tinted greys, blur test, WCAG contrast. Use when choosing palettes, greys or contrast.
---

# Color system

Two colours that match turn cheap when a third arrives at the same size. Ratio first, then contrast numbers — the eye test is not the checker.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Choosing palette proportions for a screen or product.
- Grey text, placeholders, icons, and input borders.
- Reviewing screens that feel cheap, confetti-like, or unreadable in sunlight.

**Do NOT use when:** gradient interpolation (use `gradient-color`) or token naming architecture (use `design-tokens`).

## Rules

1. **60-30-10.** About 60% neutral background, 30% secondary for cards and sidebar, 10% accent — and the accent is for the one action on the screen.
2. **Shrink or drop the third colour.** Colours at equal weight compete; the accent earns attention by being rare.
3. **Count your accent.** If the primary colour sits on more than about three elements per screen, nothing stands out anymore.
4. **Tint your greys.** Mix roughly 4% of the accent hue into neutrals so the screen feels warm or cool on purpose, not by accident.
5. **Blur test.** Blur the screen: three flat zones in 60-30-10 proportion, not confetti.
6. **Contrast ratios, checked not eyeballed.** Body text 4.5:1; large text (24px, or 19px bold) 3:1; icons and input borders 3:1; placeholders 4.5:1 because they are still text. Light grey on white near 2:1 fails on a phone in sun.
7. **Solid greys per theme.** Not black at 50% opacity — transparency changes with every background it crosses. One scoped exception (merged 2026-12-24, grey-scale reel): a border sitting on a photo or coloured banner may use transparent black/white so it blends with what is under it; on flat themed surfaces the solid rule stands.
8. **Text on images needs a scrim,** checked at the brightest spot behind the words. Disabled controls and logos are the recognised exemptions; everything else passes.

- [Enhancement] Contrast pairs are tokenised (`--text-on-surface`) and checked in CI/design review for both themes.

- **Two colours work, one breaks rules.** Most UIs fail because every colour plays it safe: pick two colours to do the heavy lifting, then one unexpected accent to break the rules — that decision stops the scroll (merged from Strategy Fox saved reel, extracted 2026-12-20; palette names read, hex values unreadable and not transcribed).

- [Enhancement] Dark-mode accent desaturation follows `dark-mode-craft`.

- **Colour is a signal budget.** Every colour says "look here"; seven colours send seven competing signals and nobody knows which to follow. Neutralise chrome (bars, nav icons, avatar backgrounds), keep one mode consistent top and bottom, slim sections to background + elevated surface, and spend colour only where attention must go (merged from Memorisely reel, 2026-11-19, transcript partial).

**External audit additions (2026-12-20):**
- [U2/U26/U40] No gradient-text/glow decoration (see `gradient-color`); pure #000/#fff and framework default palette values banned outside tokens, no colour literal outside the token block; OKLCH ramps taper chroma near black/white, simulate colour-vision deficiency before shipping, secondary text on coloured surfaces tinted from that hue.

- **Cream-and-orange is the current AI tell.** The default AI palette migrated from purple gradients to cream + orange with one metallic/coloured headline word; supplying real brand colours and fonts is the fastest escape (merged from Will Francis reel, 2026-12-20, transcript partial; other tells already covered by audit upgrades U1/U4/U26/U39).


**Grey scale construction (merged from Design Motion reel, posted 2026-12-23, caption + transcript read 2026-12-24).** Build 9–11 grey steps (50–900); every grey in the UI comes from the scale, no one-off hex values. Space steps by perceived lightness (OKLCH), not equal hex jumps: mid-scale neighbours 6–10 lightness points apart, and any grey within 3 points of an existing step merges into it. Tint greys with 2–4% of the brand/accent hue (rule 4). One job per step: 50/100 surfaces, 200/300 borders, 500 secondary text, 800/900 primary text — but secondary text must still pass 4.5:1 on the darkest surface it sits on; if 500 fails there, use 600. Dark mode does not flip the scale: page 900, cards 800, text 100 (not pure white; see `dark-mode-craft`). Borders over photos/coloured banners use alpha black/white — the scoped exception in rule 7. [Enhancement] Assign disabled and placeholder steps explicitly; the source leaves them unnamed and placeholder text still owes 4.5:1.

- **Colour from the material, weighted by area (taste-skill
  merge).** When palette comes from a photo/product, group sampled
  colours perceptually (Oklab-style) and weight by how much of the
  picture each colour covers: a small stamp in one corner must not
  become the page background. A repeating colour inside the subject
  can supply a solid ground only as a tested fill+ink pair;
  neutral/transparent-only material yields no swatch — say so
  instead of inventing one. Contrast is checked on final sRGB
  values on the solid surface, and rechecked after any crop.
9. **Equalize OKLCH lightness across shared-ink sets (`#32` C6).** When coloured badges, tags, or category cards share white (or uniform dark) ink, equalize perceptual OKLCH lightness (`L`) across hues so contrast and visual weight stay uniform across the set.
10. **Separate red brand colour from danger semantics (`#44` C3).** When primary brand colour is red or crimson, separate semantic error/destructive tokens explicitly (shifted hue/lightness plus mandatory icon+label pairing) so errors never blend into primary CTAs.
11. **Perceptual custom colour pickers (`#23` C6).** Build custom pickers in perceptual OKLCH/HSB space, surface ~5 recent swatches, and preview alpha/transparency over both light and dark checkerboards.
12. **Accessible fallback for `background-clip: text` (`#39` C14).** Any deliberate gradient-text accent must declare a solid accessible `color` fallback before transparent fill / `@supports (background-clip: text)`.
13. **Calibrate ramps in OKLCH/HSB (`#53` C13).** Build tint and shade scales in perceptual OKLCH/HSB space (adjusting hue/chroma across lightness steps) instead of arbitrary hex guessing or naive RGB brightness shifts.
14. **Separate raw brand tokens from interactive action tokens (`#68` C1).** Keep marketing/brand swatch tokens distinct from WCAG-verified interactive fill and text tokens (`>= 4.5:1` label contrast, `>= 3:1` non-text UI boundaries; darken or shift bright hues into accessible action steps rather than shipping raw brand swatches onto buttons/links; see `button-rules`).

## Checklist

- [ ] Screen proportions near 60-30-10; accent on ~3 elements max
- [ ] White-text badge/tag sets equalize OKLCH `L`; red brand palettes separate danger semantics cleanly
- [ ] Custom pickers use OKLCH/HSB + ~5 recent swatches + light/dark alpha checkerboards; gradient text declares solid fallback; ramps calibrated in OKLCH/HSB
- [ ] Greys tinted with the accent hue, solid per theme
- [ ] Blur test shows three zones, not confetti
- [ ] Body 4.5:1, large text/icons/borders 3:1, placeholders 4.5:1; interactive action tokens pass contrast independently of raw brand swatches
- [ ] Text on images scrimmed and checked at brightest spot

## Anti-patterns

- Three colours at equal weight on one screen.
- Accent on every button, link, badge, and icon.
- Light grey body text that passes the eye and fails the checker.
- Black-at-50% text whose contrast depends on what is behind it.
- Placeholder text too faint to read.
- Red primary brand sharing identical hue/lightness with destructive error states, or multi-hue white-text tags with uneven brightness.

## Verify

1. Contrast checker: body/placeholder ≥4.5:1, large text/icons/borders ≥3:1, in light AND dark themes
2. Blur screenshot: three zones ≈60-30-10; accent on ≤3 elements per screen
3. Text on image checked at brightest point with scrim; greys solid, not black-at-opacity
4. Coloured white-text badge sets match in OKLCH lightness; red brand UI clearly distinguishes error states from primary buttons; primary/secondary action tokens meet `>= 4.5:1`/`>= 3:1` independently of raw marketing swatches.
5. Custom pickers preview alpha over light/dark checkerboards; `background-clip: text` stays legible with `@supports` disabled; tint/shade ramps calibrate cleanly in OKLCH/HSB.

## Source

Two Design Motion reels merged as one skill under the owner's standing merge rule, extracted 2026-12-19 and rewritten in our own words; see `SOURCES.md` in the repo root. Colour ratio (posted 2026-11-20) and contrast ratios (posted 2026-11-14); WCAG thresholds checked correct.
Leonxlnx `taste-skill` audit 2026-12-25 @bada7b7 (MIT, attributed; own words, nothing copied): merged rule above.
Charles Liu equal OKLCH lightness (`#32` C6), Memorisely red-brand danger separation (`#44` C3), Design Motion custom picker (`#23` C6), Html Css Js gradient-text fallback (`#39` C14), and Zander perceptual ramp calibration (`#53` C13) + brand-vs-action token separation (`#68` C1), 2026-12-30.
