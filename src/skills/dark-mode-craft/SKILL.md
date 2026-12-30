---
name: dark-mode-craft
description: Design dark themes: tinted neutrals, elevation by lightness, desaturated accents, no-flash persistence. Use when building dark mode.
---

# Dark mode craft

Elevation by lightness, accents desaturated, theme applied before first paint: dark mode designed, not inverted.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Dark theme design and audit.
- Theme switching and persistence.
- Media/logo adaptation in dark mode.

**Do NOT use when:** token architecture (use `design-tokens`), 60-30-10 ratios (use `color-system`), gradient interpolation (use `gradient-color`), or print overrides (use `print-and-invoice-views`).

## Rules

1. **No pure black/white pairing.** Base canvas deep tinted neutral (`#0d1117`–`#14171d`), primary text soft off-white (`#e6e9ef`–`#f3f4f6`); pure #000/#FFF halates and fatigues.
2. **Elevation by lightness.** Canvas → card → popover steps lighter, plus 1px hairlines `rgba(255,255,255,0.08–0.14)`; heavy black shadows vanish on dark.
3. **Desaturate accents.** Brand/semantic colours lightened and desaturated so text ≥4.5:1, UI/icons ≥3:1, no neon vibration (see `color-system`, `status-badges`).
4. **`color-scheme` set.** `light dark` or `dark` on theme root so scrollbars, checkboxes, date pickers, autofill match instead of flashing white.
5. **Zero-flash theme.** Respect `prefers-color-scheme`, Light/Dark/System persisted, theme attribute applied synchronously before first paint (SSR or tiny inline head script).
6. **Adapt media deliberately.** `currentColor` SVGs or swapped brand marks; borders around dark screenshots; `filter: brightness(0.9)` on harsh white photos where apt (see `media-and-file-upload`).
7. **Audit dark independently.** Disabled controls, placeholders, input borders ≥3:1, row hover, chart gridlines checked in dark, not assumed from light.
8. [Enhancement] Dark tokens named by elevation role (`--surface-1/2/3`), never by raw colour, so steps stay systematic (see `design-tokens`).
9. **Dark accent opacity calibration (`#43` C14).** As a starting calibration for saturated accent tints/fills on dark surfaces, test ~70% opacity for warm hues and ~60% opacity for cool hues, then verify against WCAG contrast floors (rule 3) before shipping.
10. **Cross-engine contrast-checked scrollbars (`#39` C11).** Style custom scrollbars for contrast in both light and dark modes using standard `scrollbar-width`/`scrollbar-color` alongside `-webkit-scrollbar` fallbacks (see `accessibility-audit`).
11. **Translucent/blurred dark chrome contrast (`#65` C13).** Whenever dark surfaces layer over translucent or blurred backdrops, explicitly test WCAG contrast for both light primary actions and dark input fields across light, busy, and dark underlying content.

**External audit additions (2026-12-20):**
- [U41/U49] Dark derivation by numbers: paper lightness 12–18, +3% lightness per elevation level, accent chroma/lightness shifted not hue, hue fixed across modes, body weight reduced ~50; light-on-dark text gets extra leading/tracking.


- **Grey steps in dark mode (merged from Design Motion grey-scale reel, posted 2026-12-23):** do not flip the light scale — page takes the 900 step, cards 800, text 100 rather than pure white. The full ramp construction lives in `color-system`.

- **Browser chrome matches (Vercel `web-design-guidelines`
  audit, 2026-12-25).** `<meta name="theme-color">` matches
  the page background per theme, and native `<select>` gets
  explicit `background-color` + `color` so Windows dark mode
  does not render unreadable options.

## Checklist

- [ ] Tinted canvas + off-white text, no pure pairing
- [ ] Elevation lightness steps + hairlines
- [ ] Accents desaturated (calibrated ~70% warm / ~60% cool opacity starting point) and contrast verified (including actions/inputs on blurred dark chrome)
- [ ] color-scheme set; native controls and cross-engine custom scrollbars contrast-checked in light and dark
- [ ] Zero-FOUC persistence, System option
- [ ] Media adapted; dark audited independently

## Anti-patterns

- Inverted light theme with pure black background.
- Black drop shadows on black surfaces.
- Neon accents vibrating on dark.
- White flash before dark theme applies.

## Verify

1. Reload with dark persisted: no flash, native controls dark
2. Contrast-sample text/icons/borders, custom scrollbars, light/dark controls over blurred dark chrome, and calibrated dark accent surfaces (~70% warm / ~60% cool starting test) in dark mode.
3. Elevation steps distinguishable without shadows
4. Disabled/placeholder/hover/gridline audit in dark only

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Additions beyond those standards are marked `[Enhancement]`.
Audit merge 2026-12-25: Vercel `web-design-guidelines` (MIT, repo README), attributed in `SOURCES.md`; own words, nothing copied.
Memorisely dark accent opacity calibration (`#43` C14) and Html Css Js cross-engine scrollbar contrast (`#39` C11); Zander translucent dark-chrome contrast (`#65` C13), 2026-12-30.
