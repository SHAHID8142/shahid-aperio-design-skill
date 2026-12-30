---
name: form-inputs
description: Build usable text inputs: visible label, 44px height, 16px text, focus ring, errors after blur. Use when building form inputs.
---

# Form inputs

The component users touch most is often the one that looks cheapest. Six numbers fix it.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Any form: signup, checkout, settings, search.
- Reviewing inputs with placeholder-only labels or faint borders.
- Mobile forms where focus zooms the page.

**Do NOT use when:** AI chat composers (use `ai-composer`) or search fields (use `search-bar-obvious`).

## Rules

1. **Label outside the field, always visible.** A placeholder disappears the moment typing starts, so it is not a label.
2. **44px tall, 16px text.** Below 16px, Safari on iPhone zooms the whole page on focus; 44px is a comfortable tap target.
3. **Real focus ring.** About 2px in the accent colour with an offset. A border that only changes shade is easy to miss, especially by keyboard.
4. **Border at 3:1 at rest.** A field users cannot see will not get clicked (see `color-system`).
5. **Errors after blur, under the field, with an icon.** The border turns red only after the user leaves the field, never while typing. Error text says how to fix it and is linked for assistive technology.
6. **Right type and autocomplete.** `type=email`, `autocomplete=one-time-code`, and friends: the keyboard and autofill do half the work.
7. **Help text before errors.** Format hints (for example date order) sit under the field before anything goes wrong, close to the field they describe (see `whitespace-proximity`).

- [Enhancement] Inputs use `aria-invalid` only after blur/submit, matching the visual error timing.

- [Enhancement] Whole-form layout, wizards, and submit summaries follow `form-flows-and-validation`.

- **Floating labels are acceptable, disappearing ones are not.** A label above the field, or one that floats up on focus and stays visible, both work; a placeholder that vanishes on typing never does (merged from Design Motion form-mistakes reel, 2026-10-14).
- **Scold late, praise early.** Validate on blur, never flag the first keystroke; once an error exists, re-check on every keystroke so it clears the moment it is fixed. Positive confirmation (check mark) appears promptly on valid completion.
- **Style `:autofill` deliberately.** Chrome paints autofilled fields pale blue — a bright block on dark forms. Override with `input:autofill { box-shadow: inset 0 0 0 40px var(--surface); -webkit-text-fill-color: var(--text); }` so autofilled fields match the surface and stay readable.
- **Codes are not numbers.** Verification and postal codes use `inputmode="numeric"` (plus `pattern="[0-9]*"`, `autocomplete="one-time-code"` where apt), never `type="number"`: no spinners, no letter E, no scroll-changing, leading zeros preserved as text.

- **Floating label + centre-grow underline (decorative variant).** Label sits inside, floats up and shrinks on `:focus-within` via transform; bottom accent pseudo-element scales X 0→1 from centre (origin left = wipe) (merged from Ania Kubow reel, 2026-11-17, transcript-extracted). [Enhancement] Keep the floated label readable at filled state, never placeholder-only labelling, and keep a visible border/focus indicator beyond the animated line.

**External audit additions (2026-12-20):**
- [U33/U34] Input geometry stable: constant border width, ring via outline, height equals adjacent button, helper text reserves one line-height and error replaces it with zero layout shift; paste never blocked, explicit button `type`, submit stays enabled until the request starts, failed submit focuses the first invalid field.

- **Dropdown is not the default choice control.** AI defaults to dropdowns because they compress any option count; choose by count and comparison need instead. [Enhancement] 2 options = toggle/segmented, 3–5 visible options = radio/segmented, 6+ or space-constrained = dropdown, long searchable lists = combobox (merged from Memorisely reel, 2026-11-02, caption-extracted).

- **One hit target for choice controls (Vercel
  `web-design-guidelines` audit, 2026-12-25).** Checkbox/radio
  label + control share a single clickable target with no dead
  zone between box and text; every input also carries a
  meaningful `name` (rule 6) so submission, autofill, and
  password managers can identify it.
8. **Toggle switches vs checkboxes (`#35` C12).** Reserve toggle switches strictly for immediate-effect settings changes and checkboxes for save-gated or form-submitted selections (see `settings-admin-crud`).
9. **Native `accent-color` as progressive branding (`#67` C6).** Use CSS `accent-color` as a lightweight progressive branding hint on native `<input type="checkbox">`, `radio`, `range`, and `<progress>` controls (checked Dec 2026: broad modern engine support, NOT MDN Baseline; Safari contrast/appearance quirks vary). Never promise pixel-identical cross-browser styling from `accent-color` or skip checkmark/focus contrast checks.

## Checklist

- [ ] Visible label outside every field
- [ ] Switches used only for immediate-effect changes; checkboxes for save-gated forms
- [ ] Height at least 44px, text at least 16px
- [ ] Focus ring ~2px accent with offset, visible by keyboard
- [ ] Resting border contrast at least 3:1
- [ ] Errors after blur, under field, with icon and fix text
- [ ] Correct type, inputmode, autocomplete attributes, and verified native control contrast when using `accent-color`

## Anti-patterns

- Placeholder doing the label's job.
- 14px input text triggering iOS zoom on every tap.
- Focus shown only by a slightly darker border.
- Red border and error while the user is still typing.
- Email field with a plain text keyboard and no autofill.
- Toggle switch placed inside a save-button form where flipping it does nothing until Save.

## Verify

1. Tab through: 2px focus ring with offset on every field; labels visible outside fields
2. Phone tap: no iOS zoom (text ≥16px), correct keyboard/autocomplete per field
3. Submit invalid: errors after blur, under field, icon + fix text, linked via `aria-describedby`; 375px no overflow; switches vs checkboxes match immediate vs form-saved semantics.

## Source

Design Motion reel, posted 2026-11-18, extracted 2026-12-19 and rewritten in our own words; see `SOURCES.md` in the repo root. Error-text, assistive-linking, and help-text guidance added as enhancements under the owner's standing enhanced-version rule.
Audit merge 2026-12-25: Vercel `web-design-guidelines` (MIT, repo README), attributed in `SOURCES.md`; own words, nothing copied.
ReUI toggle-switch vs checkbox semantics (`#35` C12, 2026-12-30); Html Css Js Developers held follow-up B2 (`#67` C6, live MDN check 2026-12-30: `accent-color` non-Baseline progressive hint).
