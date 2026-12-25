# Search UX deep — do and don't

**Do:** Design suggestions, ranking, and zero-result recovery as carefully as the results page.

**Don't:** Ship a box wired to exact-match and call the empty page a user error.

**Why:** Users type their words, not your taxonomy; every zero result teaches them search does not work here.

## Bad vs Good

Bad: "No results for trainers" while the catalogue says sneakers, no suggestions, filters hidden.
Good: synonym match shows sneakers, spelling corrected visibly, filters removable one by one.

```text
query -> suggestions -> ranked results -> zero? recover, never dead-end
```

## Quick test

1. Search a synonym and a typo: both find the right item.
2. Force zero results: recovery paths are offered and work.
3. Apply facets: counts stay honest, URL restores the search.
