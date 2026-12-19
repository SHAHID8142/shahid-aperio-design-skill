---
name: filtering-and-pagination
description: Design faceted filters, sorting, active-filter chips, pagination and load-more with URL state sync for tables, catalogs, and searchable lists. Use when building or reviewing list filtering, sorting, or paging behaviour.
---

# Filtering and pagination

State in the URL, chips above results, pagination where findability matters: list state users can share, reload, and return to.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Faceted filters and sorting on tables, catalogs, searchable lists.
- Pagination vs load-more/infinite decisions.
- Reviewing lost filter state or zero-result screens.

**Do NOT use when:** search input anatomy (use `search-bar-obvious`), row density (use `table-density`), row actions (use `table-row-actions`), or grid cell focus (use `data-grid-focus`).

## Rules

1. **URL is the state.** Active filters, sort field/direction, and page sync to query params (`?status=paid&sort=date_desc&page=2`); Back/Forward, reload, and shared links restore exact state.
2. **Chips + count + clear all.** Active filters as individually removable chips above results, explicit count ("Showing 1–20 of 148"), one "Clear all" whenever ≥2 filters active.
3. **Pagination for findability.** Numbered pagination for admin tables/orders/invoices/catalogs where users revisit items or compare totals; load-more/infinite only for chronological/discovery feeds, with scroll restoration on Back.
4. **Sort state exposed.** `aria-sort` (ascending/descending/none) on column headers, clear directional indicator, sort buttons keyboard-focusable.
5. **Apply mode chosen intentionally.** Fast single-select filters apply immediately with non-jumping loading over current rows (see `perceived-performance`); slow multi-select facets, especially in mobile filter drawers (see `modals-and-drawers`), batch behind "Apply filters (N)". Filter dropdowns follow `menus-and-popovers`.
6. **Zero matches handled explicitly.** Never an empty skeleton or bare header: state no results match active filters, offer direct "Reset filters".
7. **Pagination semantics.** `<nav aria-label="Pagination">`, current page `aria-current="page"`, targets ≥44px on coarse pointers, Previous/Next disabled cleanly at boundaries (see `mobile-layout`).
8. [Enhancement] Result-count changes announced via `aria-live="polite"` without moving focus.

## Checklist

- [ ] Filters/sort/page in URL; Back/reload/share restore state
- [ ] Chips removable, count shown, Clear all at ≥2 filters
- [ ] Pagination vs load-more chosen by findability
- [ ] aria-sort + indicator; sort keyboard-focusable
- [ ] Apply mode intentional; zero-match state with Reset
- [ ] Pagination nav labelled, aria-current, 44px touch

## Anti-patterns

- Filter state only in component memory; refresh loses everything.
- Infinite scroll on invoices; footer unreachable, items unfindable.
- Zero results showing bare table header.
- Sort arrows with no aria-sort.

## Verify

1. Apply filters, copy URL, open fresh tab: identical state; Back restores previous state
2. Zero-match filter: explicit message + Reset filters works
3. Keyboard: sort headers focusable, aria-sort updates; pagination nav labelled with aria-current
4. 375px: filters in drawer with Apply (N), pagination targets ≥44px, no overflow

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Rules grounded in the WAI-ARIA Authoring Practices Guide patterns, WCAG 2.2 AA criteria, and production frontend practice; additions beyond those standards are marked `[Enhancement]`.
