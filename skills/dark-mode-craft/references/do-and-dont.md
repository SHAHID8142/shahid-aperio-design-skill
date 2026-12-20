# Reference: Dark mode craft — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, and production UI practice (2026-12-20), not from a reel.

## 1. No pure black/white pairing.

**Do:** Base canvas deep tinted neutral (`#0d1117`–`#14171d`), primary text soft off-white (`#e6e9ef`–`#f3f4f6`); pure #000/#FFF halates and fatigues.

**Don't:** Inverted light theme with pure black background.

**Why:** Elevation by lightness, accents desaturated, theme applied before first paint: dark mode designed, not inverted.

## 2. Elevation by lightness.

**Do:** Canvas → card → popover steps lighter, plus 1px hairlines `rgba(255,255,255,0.08–0.14)`; heavy black shadows vanish on dark.

**Don't:** Black drop shadows on black surfaces.

**Why:** Elevation by lightness, accents desaturated, theme applied before first paint: dark mode designed, not inverted.

## 3. Desaturate accents.

**Do:** Brand/semantic colours lightened and desaturated so text ≥4.5:1, UI/icons ≥3:1, no neon vibration (see `color-system`, `status-badges`).

**Don't:** Neon accents vibrating on dark.

**Why:** Elevation by lightness, accents desaturated, theme applied before first paint: dark mode designed, not inverted.

## 4. `color-scheme` set.

**Do:** `light dark` or `dark` on theme root so scrollbars, checkboxes, date pickers, autofill match instead of flashing white.

**Don't:** White flash before dark theme applies.

**Why:** Elevation by lightness, accents desaturated, theme applied before first paint: dark mode designed, not inverted.

## 5. Zero-flash theme.

**Do:** Respect `prefers-color-scheme`, Light/Dark/System persisted, theme attribute applied synchronously before first paint (SSR or tiny inline head script).

**Don't:** Skip this rule when inconvenient.

**Why:** Elevation by lightness, accents desaturated, theme applied before first paint: dark mode designed, not inverted.

## 6. Adapt media deliberately.

**Do:** `currentColor` SVGs or swapped brand marks; borders around dark screenshots; `filter: brightness(0.9)` on harsh white photos where apt (see `media-and-file-upload`).

**Don't:** Skip this rule when inconvenient.

**Why:** Elevation by lightness, accents desaturated, theme applied before first paint: dark mode designed, not inverted.

## 7. Audit dark independently.

**Do:** Disabled controls, placeholders, input borders ≥3:1, row hover, chart gridlines checked in dark, not assumed from light.

**Don't:** Skip this rule when inconvenient.

**Why:** Elevation by lightness, accents desaturated, theme applied before first paint: dark mode designed, not inverted.

## 8. Rule 8

**Do:** [Enhancement] Dark tokens named by elevation role (`--surface-1/2/3`), never by raw colour, so steps stay systematic (see `design-tokens`).

**Don't:** Skip this rule when inconvenient.

**Why:** Elevation by lightness, accents desaturated, theme applied before first paint: dark mode designed, not inverted.

## Bad vs Good

**Bad:**

```html
body{background:#000;color:#fff} .card{box-shadow:0 8px 24px #000}
```

**Good:**

```html
:root{color-scheme:dark;--bg:#101318;--surface:#171b22;--text:#e8ebf0} .card{background:var(--surface);border:1px solid rgba(255,255,255,.1)}
```

**Why the bad pattern fails:** Inverted themes halate, flatten elevation, and flash white — dark mode must be designed on its own terms.

## Quick test

1. Reload with dark persisted: no flash, native controls dark
2. Contrast-sample text/icons/borders in dark
3. Elevation steps distinguishable without shadows
4. Disabled/placeholder/hover/gridline audit in dark only

## External audit additions (2026-12-20)

**Do:** Apply the [U41/U49] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
