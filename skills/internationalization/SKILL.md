---
name: internationalization
description: Make products work in every locale: formats, pluralisation, text expansion, translation. Use when adding languages or regions.
---

# Internationalization

Internationalization is not translation. It is building so that language, format, and convention can change without breaking layout, meaning, or trust.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Adding a language or region, or preparing for one.
- Dates, numbers, currencies, or names render wrong for some users.
- Layouts break with longer translated strings.

**Do NOT use when:** right-to-left mirroring alone (use `rtl-bidi-layout`) or CJK type alone (use `cjk-typography`); this skill is the system around them.

## Rules

1. **Never hard-code formats.** Dates, times, numbers, currencies, and percentages render through locale formatters; 03/04/2026 means different days in different places.
2. **Design for 30-40 percent text expansion.** Buttons, tabs, and table headers grow or wrap gracefully; truncation never hides the action (see `button-rules`, `table-density`).
3. **Pluralisation is grammar, not an s.** Use proper plural rules per language; some languages have six forms, and zero is its own case (see `content-design`).
4. **Strings are whole sentences.** Never concatenate fragments around variables; word order differs, so translators get full sentences with named placeholders.
5. **Names and addresses are not universal.** No assumed first/last split, no required postcode format, no state field for countries without states (see `form-inputs`).
6. **Sorting and search are locale-aware.** Collation, accents, and case folding follow the language; search ignores diacritics where users expect it (see `search-ux-deep`).
7. **Currency shows code or symbol plus amount, converted honestly.** Rounding, tax inclusion, and exchange timing are stated, never silently changed (see `money-screens`).
8. **Time zones are explicit.** Deadlines and bookings name the zone; relative times stay unambiguous across DST (see `booking-calendar`).
9. **Icons and imagery get reviewed per culture.** Gestures, colours, animals, and flags carry meanings that do not travel (see `icon-system`).
10. **Translation workflow is designed.** Source strings frozen per release, context screenshots for translators, pseudo-localisation in CI to catch expansion and concatenation early.
11. **Language choice is visible and persistent.** A labelled picker in a consistent place, choice remembered, never forced by IP alone (see `footer-and-site-chrome`).

- **Protect untranslatables, detect honestly (Vercel
  `web-design-guidelines` audit, 2026-12-25).** Brand names,
  code tokens, and identifiers carry `translate="no"` so
  browser auto-translation cannot garble them; dates/numbers
  go through `Intl.DateTimeFormat`/`Intl.NumberFormat`
  (rule 1 named); initial language comes from
  `Accept-Language`/`navigator.languages`, never IP geolocation
  (rule 11).
- [Enhancement] Pseudo-localise every build: accented, lengthened strings expose layout and hard-coding before real translation starts.
- [Enhancement] Keep a locale test matrix: one RTL, one CJK, one long-word language, one different date/number format.

## Anti-patterns

- Sentence fragments concatenated around variables, untranslatable in another word order.
- Plural by adding "s" ("1 items"); hard-coded `03/04/2026` dates and `$` number formats.
- Fixed-width buttons truncating longer languages; no pseudo-localisation ever run.
- Forced first/last name split plus required state and postcode for every country.
- Language forced by IP with the picker buried; currency silently converted and rounded.

## Verify

1. Switch locale: dates, numbers, currency, plurals, and sorting all change correctly.
2. Longest translation fits buttons, tabs, and headers without hidden meaning.
3. No concatenated sentence fragments exist in the string catalogue.
4. Name and address forms accept global formats without fake data.
5. Language picker is findable, labelled, and the choice persists.

## Source

Owner-curated gap research, 2026-12-24 (SADS gap analysis): no existing skill covered this ground. Rules written from web standards and production UI practice, cross-linked to existing SADS skills.

## Checklist

1. Locale formatters everywhere, zero hard-coded formats.
2. Expansion, pluralisation, and whole-sentence strings handled.
3. Global names, addresses, currencies, and time zones respected.
4. Pseudo-localisation and locale matrix in the release process.
Audit merge 2026-12-25: Vercel `web-design-guidelines` (MIT, repo README), attributed in `SOURCES.md`; own words, nothing copied.
