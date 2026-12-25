# Internationalization — do and don't

**Do:** Format through locale APIs, give translators whole sentences, and design layouts that breathe.

**Don't:** Hard-code MM/DD/YYYY, glue sentence fragments, or size buttons to the English word.

**Why:** Every hard-coded assumption becomes a visible error in another country, and format mistakes read as carelessness with money and dates.

## Bad vs Good

Bad: "You have " + n + " item(s)", date shown as 03/04, button clipped at "Einstellungen speiche".
Good: plural-aware sentence, 3 Apr 2026 in local format, button grows and wraps cleanly.

```text
format(date, locale)  format(number, locale)  plural(n, locale)
```

## Quick test

1. Switch to a long-word language: no clipped actions anywhere.
2. Check one date, one price, one plural in three locales.
3. Enter a single-name, no-postcode address: form accepts it.
