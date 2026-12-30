---
name: icon-system
description: Choose one icon set per product: stroke matched to font, grid sizes, accessible labels. Use when building UI icons or navigation.
---

# Icon system

Icons are the fastest tell of a generic app. The default set, used at
default settings, makes a product look like every other product built
the same week.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Choosing an icon library for a new product or redesign.
- Navigation, toolbars, buttons, list rows, empty states.
- Reviewing a UI whose icons feel mixed, generic, or off-brand.

**Do NOT use when:** choosing brand illustration/photography, or status meaning (use `status-badges`).

## Rules

1. **One set per product.** Pick a single icon family and use it
   everywhere. Mixing sets mixes stroke widths, corner radii, and
   drawing logic, and the seams show.
2. **Choose for character, not habit.** Know what each family is good
   at: a large default set (Lucide, ~1,500 icons, 2px stroke) is safe
   but recognisable; a multi-weight set (Phosphor, six weights thin to
   duotone) lets one family serve app and marketing; a small clean set
   (Heroicons, ~300, outline/solid/mini) suits focused products; a huge
   set (Tabler, 5,000+) covers obscure objects; a light editorial line
   (Iconoir) suits calm interfaces. Counts change — verify current size
   and licence before committing.
3. **Match stroke to font weight.** Set icon stroke so icons and labels
   look drawn by the same hand: light text with heavy icons (or the
   reverse) reads as two designers. This one adjustment makes a stock
   set look custom.
4. **One style per context.** Outline for default, solid/filled for
   active or selected states where the set provides them — never random
   mixing within one screen. Duotone and decorative weights belong to
   marketing surfaces, not dense product UI.
5. **Sizes on a grid + optical balance (`#16`, `#44`).** Use a small set
   of icon sizes (16, 20, 24) aligned to the spacing grid, optically
   centred in their targets. On a 24px icon grid, pair an ~18px square
   with an ~20px circle and give triangles larger bounding area than
   squares so silhouettes match visual weight (`alignment-edges`).
   For inline icon+text lockups, size and align icons optically to the
   text `line-height` or cap-height so icons never float off-centre.
   Do not scale icons to arbitrary sizes per instance. `[Enhancement]`
   Verify optical balance in rendered screenshots at 1x/2x sizes.
6. **Icons support labels; they rarely replace them.** Icon-only
   controls need an accessible name and, for anything uncommon, a
   tooltip or visible label. Decorative icons are hidden from assistive
   technology.
7. **Customise deliberately.** Adjusting stroke, corner radius, or a
   few brand-critical glyphs makes a set feel owned. Keep the licence
   terms with the project and credit where the licence requires it.

8. **Animated icons earn their motion.** If the set offers animated
   variants (for example PulsoIcon-style outline/solid pairs), animate
   only where motion carries meaning — state change, confirmation,
   direction — triggered by hover, keyboard focus, or code, never
   looping decoration across a toolbar. Ship a static variant as the
   default/fallback, honour `prefers-reduced-motion`, and import icons
   individually (tree-shaken) so a huge library never lands whole in
   the bundle. Verify current licence, framework support, and counts
   live before committing; promo figures are not facts.
   [Enhancement] Animation must not shift layout or delay the action;
   the icon is feedback, not a gate.

- [Enhancement] Icon stroke token is tied to font-weight token so the match survives theme changes.

**External audit additions (2026-12-20):**
- [U3/U51/U58] No emoji or unicode glyphs as UI icons — one real icon set; sizes 16/20/24/32 on grid, `currentColor`, aligned to first text line; no hate-symbol or geometric-mask ornament.

## Checklist

- [ ] Exactly one icon family across the product
- [ ] Set chosen for character and coverage; size and licence verified
- [ ] Stroke weight matched to UI font weight
- [ ] Outline/solid used by state rule, not by whim
- [ ] Icon sizes from a small grid set, optically centred
- [ ] Icon-only controls have accessible names; decorative icons hidden
- [ ] Licence recorded with the project
- [ ] Animated icons (if any): meaningful trigger, static fallback, reduced-motion honoured, individual imports

## Anti-patterns

- Two or three icon sets mixed on one screen.
- Default set at default stroke beside a distinctive brand font.
- Filled and outline icons alternating without a state meaning.
- Icons scaled to 17px, 19px, 23px wherever they happen to fit.
- Icon-only buttons with no accessible name.
- Shipping a set whose licence was never checked.
- Every icon animating on hover, or looping with no state meaning.

## Verify

1. Audit three screens: one icon family, one stroke logic, sizes only from the grid set (16/20/24)
2. Tab through icon-only controls: every one announces an accessible name; decorative icons are `aria-hidden`
3. Active states use filled variant consistently; licence/credit recorded in repo.
4. Optical check at 1x/2x screenshots: square/circle/triangle icons carry equal visual mass and inline icon+text lockups align cleanly to cap/line-height without floating.
5. With reduced-motion on, animated icons render static; bundle contains only imported icons.

## Source

Design Motion reel, posted 2026-12-04, plus optical overshoot/grid balance (`#16`, Design Motion; plugin skipped) and inline icon+text lockup (`#44` Card 5, Memorisely), rewritten in our own words; see `SOURCES.md` in the repo root. Library counts are
approximate as stated in the source and must be re-verified before use.
Size-grid, accessibility, state-style, and licence-recording guidance
were added as enhancements under the owner's standing enhanced-version
rule. Animated-icon guidance merged 2026-12-26 from a Techinsixty
reel (posted 2026-11-21, PulsoIcon promo; caption read, transcript
fragment only, on-screen text not read) — library size/licence/framework
claims treated as promo and flagged verify-live, not copied as fact.
