# Reference: Print and invoice views — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, CSS Paged Media, and production UI practice (2026-12-20), not from a reel.

## 1. Dedicated print CSS.

**Do:** `@media print` + `@page` margins 12–18mm, A4 and Letter both supported; clear on-screen Print/Save PDF action (`window.print()`).

**Don't:** Dark-mode invoice printing black pages.

**Why:** Only the document prints: clean margins, dark text on white, headers repeat, totals never split.

## 2. Strip app chrome.

**Do:** Sidebars, navbars, breadcrumbs, search, buttons, toasts, chat widgets `display:none !important` in print; only the document prints.

**Don't:** Sidebar and chat widget on the invoice.

**Why:** Only the document prints: clean margins, dark text on white, headers repeat, totals never split.

## 3. Ink-friendly always.

**Do:** White background, `#111`/`#000` text, 1px neutral borders, no shadows/heavy ink blocks regardless of theme; `print-color-adjust: exact` only for logos, light header tints, status stamps (PAID/OVERDUE/VOID).

**Don't:** Totals split across pages.

**Why:** Only the document prints: clean margins, dark text on white, headers repeat, totals never split.

## 4. Break control.

**Do:** `break-inside: avoid` on rows, totals, notes, signatures; `break-after: avoid` on headings; `thead` as `table-header-group` repeating on multi-page documents.

**Don't:** Currency column clipped at right edge.

**Why:** Only the document prints: clean margins, dark text on white, headers repeat, totals never split.

## 5. Unmistakable hierarchy.

**Do:** Issuer logo/name/contact/tax ID; document type, reference, issue/due dates, status stamp; Bill To/Ship To; line items (Description, Qty, Unit Price, Tax/Discount, Line Total); right-aligned tabular currency (see `alignment-edges`, `font-choice`); Subtotal/Tax/Discount/Grand Total; payment terms (see `whitespace-proximity`).

**Don't:** Skip this rule when inconvenient.

**Why:** Only the document prints: clean margins, dark text on white, headers repeat, totals never split.

## 6. Paper-working links.

**Do:** No bare "Click here"; print URLs, emails, phone, bank references, or scannable QR when offline action required.

**Don't:** Skip this rule when inconvenient.

**Why:** Only the document prints: clean margins, dark text on white, headers repeat, totals never split.

## 7. Verify both paper sizes.

**Do:** Print Preview 100% A4 and Letter: no clipped currency columns, no wrapped figures, clean page-2 on 20+ line items.

**Don't:** Skip this rule when inconvenient.

**Why:** Only the document prints: clean margins, dark text on white, headers repeat, totals never split.

## 8. Rule 8

**Do:** [Enhancement] Filename for Save PDF defaults to document reference (invoice-1042.pdf) via document title.

**Don't:** Skip this rule when inconvenient.

**Why:** Only the document prints: clean margins, dark text on white, headers repeat, totals never split.

## Bad vs Good

**Bad:**

```html
<body class="dark">…app chrome + invoice…</body>
```

**Good:**

```html
@media print { nav,aside,.toast{display:none!important} body{background:#fff;color:#111} } @page{margin:15mm}
```

**Why the bad pattern fails:** Printing app chrome and dark themes wastes ink and makes formal documents look broken.

## Quick test

1. Print Preview A4 and Letter at 100%: margins clean, nothing clipped
2. 20+ line items: header repeats page 2, totals unsplit
3. Dark theme on screen still prints white/dark
4. Links readable on paper; QR scans

## External audit additions (2026-12-20)

**Do:** Apply the [U46] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
