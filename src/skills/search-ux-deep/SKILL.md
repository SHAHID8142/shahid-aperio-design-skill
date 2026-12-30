---
name: search-ux-deep
description: Design search beyond the box, autocomplete, ranking, zero-results recovery. Use when search is a primary path or feels untrustworthy.
---

# Search UX deep

The search box is the smallest part of search. Ranking, suggestions, recovery from zero results, and learning from queries decide whether people find anything.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Search is a primary navigation path in the product.
- Users get zero results, wrong results, or abandon search.
- Designing autocomplete, facets, or ranking behaviour.

**Do NOT use when:** the search field component alone (use `search-bar-obvious`) or global launcher (use `command-palette`).

## Rules

1. **Autocomplete suggests completions and destinations.** Queries, categories, and top items appear distinctly labelled; keyboard and touch both work (see `menus-and-popovers`).
2. **Ranking is explainable.** Relevance signals are known, recent or popular boosts are deliberate, and sponsored results are labelled as such (see `trust-and-ethics`).
3. **Zero results is a designed state.** Spell-check, broaden, remove filters one by one, and popular alternatives offered; never a dead end (see `blank-page`, `state-management`).
4. **Synonyms and typos are handled.** The vocabulary users type maps to the vocabulary the catalogue uses; misspellings still find results.
5. **Facets behave predictably.** Counts update honestly, selected filters stay visible and removable, applied state lives in the URL (see `filtering-and-pagination`).
6. **Results show why they matched.** Highlighted terms, matched attributes, and key facts on each result card (see `product-cards-and-pdp`).
7. **Recent and saved searches help returning users.** History is private, clearable, and never leaks across accounts on shared devices.
8. **Search analytics close the loop.** Top queries, zero-result queries, and click position reviewed on a schedule; content gaps become work items (see `research-and-testing`).
9. **Speed is part of relevance.** Suggestions under 100ms feel instant; slower needs a pending state, never frozen input (see `perceived-performance`).
10. **Scope is always visible.** Searching everything versus this section is stated and switchable without losing the query (see `search-bar-obvious`).
11. **Map search results pair with a synced list view (`#73` C11).** Map-based search views displaying location/price pins must provide a synced keyboard- and screen-reader-accessible list/card alternative, cluster or de-overlap dense pins, and sync active selection/hover states cleanly between pin and card (see `booking-calendar`).

- [Enhancement] Publish a zero-result query report weekly to content and product owners.
- [Enhancement] Test search with real user vocabulary from support tickets, not internal names.

## Anti-patterns

- Zero results as a dead end — "No results found." with no spell-check, broadening, or filter removal.
- Sponsored results unlabelled and ranking boosts kept secret from users.
- Facet counts that lie, selected filters invisible, search state lost on refresh or share.
- Synonyms and typos unhandled: the words users type never match the catalogue's words.
- Scope unstated — this section or everything — and the query lost when switching; recent searches leaking across accounts.

## Verify

1. Autocomplete offers labelled queries, categories, and items, fully keyboard usable.
2. Zero-result state recovers via spelling, broadening, and filter removal.
3. Synonyms and common typos return correct results.
4. Facet counts honest, filters visible, state in URL.
5. Search analytics reviewed with named owner and cadence.
6. Map search includes synced accessible list/card view, clustered dense pins, and unified selection state.

## Source

Owner-curated gap research, 2026-12-24 (SADS gap analysis): no existing skill covered this ground. Rules written from web standards and production UI practice, cross-linked to existing SADS skills.
Zander Batch 10 (`#73` C11, 2026-12-30): synced non-map list view & pin clustering for map search.

## Checklist

1. Suggestions, ranking, and recovery designed as one system.
2. Zero results never dead-ends.
3. User vocabulary mapped to catalogue vocabulary.
4. Analytics reviewed and acted on.
