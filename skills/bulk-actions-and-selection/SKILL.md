---
name: bulk-actions-and-selection
description: Design multi-row selection, tri-state select-all, cross-page selection banners, sticky bulk action bars, and batch safety with partial-failure handling. Use when building or reviewing bulk-editable tables and lists.
---

# Bulk actions and selection

Selection explicit across pages, destructive batches named by count, partial failures never hidden.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Checkbox selection on tables/cards.
- Cross-page select-all and bulk action bars.
- Batch delete/archive/export flows.

**Do NOT use when:** per-row actions (use `table-row-actions`), density (use `table-density`), cell focus (use `data-grid-focus`), or filter/pagination state (use `filtering-and-pagination`).

## Rules

1. **Real checkboxes, named per item.** `<input type="checkbox">` with `aria-label="Select invoice INV-1042"`, ≥44px coarse-pointer tap area, click propagation stopped so checking never navigates.
2. **Tri-state header.** Unchecked/checked/`indeterminate` (`aria-checked="mixed"`) for subset selection, always accurate.
3. **Range + clear keys.** Shift+Click range selection from last toggled; Escape clears selection when no modal/drawer/popover open.
4. **Cross-page explicit.** Header selects current page only; banner above list offers "Select all 148 matching items" / "All 148 selected. Clear selection" — never mutate off-screen pages accidentally (see `filtering-and-pagination`).
5. **Dedicated action bar.** Sticky toolbar or floating bottom bar (`role="region"`, live-region count), exact count, 2–4 common actions + overflow, Clear selection; no horizontal column shift on appear.
6. **Destructive guard + partial failure.** Confirm modal naming count/entity ("Delete 12 invoices?", Cancel focused, see `modals-and-drawers`) or Undo toast when reversible (see `toast-feedback`). Partial failure keeps failed items selected: "10 archived, 2 failed — Retry failed."
7. **Reconcile on filter change.** Selection cleared or explicitly reconciled when filters/search change; hidden items never silently edited.
8. [Enhancement] Selection count and scope (page vs all matching) repeated inside the confirm modal.

## Checklist

- [ ] Named checkboxes, 44px, no row-navigation on check
- [ ] Tri-state header accurate incl. mixed
- [ ] Shift+Click range; Escape clears
- [ ] Cross-page banner explicit; no accidental off-screen mutation
- [ ] Action bar with count, 2–4 actions, Clear; no column shift
- [ ] Confirm/Undo guard; partial failures kept + summarised

## Anti-patterns

- Header checkbox silently selecting all pages.
- Delete 148 items thinking it was 20.
- Partial failure reported as full success.
- Selection surviving filter change invisibly.

## Verify

1. Select subset: header shows mixed; Shift+Click ranges; Escape clears
2. Select page, banner offers all matching; confirm names exact count
3. Force partial failure: failed stay selected with Retry failed
4. Change filter with selection active: reconciled explicitly, count announced

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Additions beyond those standards are marked `[Enhancement]`.
