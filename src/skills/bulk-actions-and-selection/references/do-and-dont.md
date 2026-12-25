# Reference: Bulk actions and selection — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, and production UI practice (2026-12-20), not from a reel.

## 1. Real checkboxes, named per item.

**Do:** `<input type="checkbox">` with `aria-label="Select invoice INV-1042"`, ≥44px coarse-pointer tap area, click propagation stopped so checking never navigates.

**Don't:** Header checkbox silently selecting all pages.

**Why:** Selection explicit across pages, destructive batches named by count, partial failures never hidden.

## 2. Tri-state header.

**Do:** Unchecked/checked/`indeterminate` (`aria-checked="mixed"`) for subset selection, always accurate.

**Don't:** Delete 148 items thinking it was 20.

**Why:** Selection explicit across pages, destructive batches named by count, partial failures never hidden.

## 3. Range + clear keys.

**Do:** Shift+Click range selection from last toggled; Escape clears selection when no modal/drawer/popover open.

**Don't:** Partial failure reported as full success.

**Why:** Selection explicit across pages, destructive batches named by count, partial failures never hidden.

## 4. Cross-page explicit.

**Do:** Header selects current page only; banner above list offers "Select all 148 matching items" / "All 148 selected. Clear selection" — never mutate off-screen pages accidentally (see `filtering-and-pagination`).

**Don't:** Selection surviving filter change invisibly.

**Why:** Selection explicit across pages, destructive batches named by count, partial failures never hidden.

## 5. Dedicated action bar.

**Do:** Sticky toolbar or floating bottom bar (`role="region"`, live-region count), exact count, 2–4 common actions + overflow, Clear selection; no horizontal column shift on appear.

**Don't:** Skip this rule when inconvenient.

**Why:** Selection explicit across pages, destructive batches named by count, partial failures never hidden.

## 6. Destructive guard + partial failure.

**Do:** Confirm modal naming count/entity ("Delete 12 invoices?", Cancel focused, see `modals-and-drawers`) or Undo toast when reversible (see `toast-feedback`). Partial failure keeps failed items selected: "10 archived, 2 failed — Retry failed."

**Don't:** Skip this rule when inconvenient.

**Why:** Selection explicit across pages, destructive batches named by count, partial failures never hidden.

## 7. Reconcile on filter change.

**Do:** Selection cleared or explicitly reconciled when filters/search change; hidden items never silently edited.

**Don't:** Skip this rule when inconvenient.

**Why:** Selection explicit across pages, destructive batches named by count, partial failures never hidden.

## 8. Rule 8

**Do:** [Enhancement] Selection count and scope (page vs all matching) repeated inside the confirm modal.

**Don't:** Skip this rule when inconvenient.

**Why:** Selection explicit across pages, destructive batches named by count, partial failures never hidden.

## Bad vs Good

**Bad:**

```html
<input type="checkbox" onclick="openRow()"> Delete selected
```

**Good:**

```html
<input type="checkbox" aria-label="Select invoice INV-1042"> <div role="region" aria-live="polite">4 selected</div>
```

**Why the bad pattern fails:** Ambiguous selection scope turns one click into mass accidental deletion.

## Quick test

1. Select subset: header shows mixed; Shift+Click ranges; Escape clears
2. Select page, banner offers all matching; confirm names exact count
3. Force partial failure: failed stay selected with Retry failed
4. Change filter with selection active: reconciled explicitly, count announced
