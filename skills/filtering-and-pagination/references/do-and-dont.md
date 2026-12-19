# Reference: Filtering and pagination — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, and production UI practice (2026-12-20), not from a reel.

## 1. URL is the state.

**Do:** Active filters, sort field/direction, and page sync to query params (`?status=paid&sort=date_desc&page=2`); Back/Forward, reload, and shared links restore exact state.

**Don't:** Filter state only in component memory; refresh loses everything.

**Why:** State in the URL, chips above results, pagination where findability matters: list state users can share, reload, and return to. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Chips + count + clear all.

**Do:** Active filters as individually removable chips above results, explicit count ("Showing 1–20 of 148"), one "Clear all" whenever ≥2 filters active.

**Don't:** Infinite scroll on invoices; footer unreachable, items unfindable.

**Why:** State in the URL, chips above results, pagination where findability matters: list state users can share, reload, and return to. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Pagination for findability.

**Do:** Numbered pagination for admin tables/orders/invoices/catalogs where users revisit items or compare totals; load-more/infinite only for chronological/discovery feeds, with scroll restoration on Back.

**Don't:** Zero results showing bare table header.

**Why:** State in the URL, chips above results, pagination where findability matters: list state users can share, reload, and return to. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Sort state exposed.

**Do:** `aria-sort` (ascending/descending/none) on column headers, clear directional indicator, sort buttons keyboard-focusable.

**Don't:** Sort arrows with no aria-sort.

**Why:** State in the URL, chips above results, pagination where findability matters: list state users can share, reload, and return to. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Apply mode chosen intentionally.

**Do:** Fast single-select filters apply immediately with non-jumping loading over current rows (see `perceived-performance`); slow multi-select facets, especially in mobile filter drawers (see `modals-and-drawers`), batch behind "Apply filters (N)". Filter dropdowns follow `menus-and-popovers`.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** State in the URL, chips above results, pagination where findability matters: list state users can share, reload, and return to. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 6. Zero matches handled explicitly.

**Do:** Never an empty skeleton or bare header: state no results match active filters, offer direct "Reset filters".

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** State in the URL, chips above results, pagination where findability matters: list state users can share, reload, and return to. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 7. Pagination semantics.

**Do:** `<nav aria-label="Pagination">`, current page `aria-current="page"`, targets ≥44px on coarse pointers, Previous/Next disabled cleanly at boundaries (see `mobile-layout`).

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** State in the URL, chips above results, pagination where findability matters: list state users can share, reload, and return to. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 8. Rule 8

**Do:** [Enhancement] Result-count changes announced via `aria-live="polite"` without moving focus.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** State in the URL, chips above results, pagination where findability matters: list state users can share, reload, and return to. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Bad vs Good

**Bad:**

```html
<div class="filters">…state in useState only…</div>
```

**Good:**

```html
<a href="?status=paid&sort=date_desc&page=2">Paid ×</a> Showing 1–20 of 148 <button>Clear all</button>
```

**Why the bad pattern fails:** State trapped in memory breaks sharing, reload, and the Back button users trust.

## Quick test

1. Apply filters, copy URL, open fresh tab: identical state; Back restores previous state
2. Zero-match filter: explicit message + Reset filters works
3. Keyboard: sort headers focusable, aria-sort updates; pagination nav labelled with aria-current
4. 375px: filters in drawer with Apply (N), pagination targets ≥44px, no overflow
