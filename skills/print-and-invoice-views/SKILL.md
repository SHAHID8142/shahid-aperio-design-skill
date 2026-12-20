---
name: print-and-invoice-views
description: Design printable invoices, receipts, quotes, and reports — @media print and @page rules, chrome stripping, ink-friendly contrast, break control, repeating headers, paper-working links. Use when building or reviewing printable documents.
---

# Print and invoice views

Only the document prints: clean margins, dark text on white, headers repeat, totals never split.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Invoices, receipts, quotes, packing slips.
- Printable reports and order summaries.
- @media print stylesheet work.

**Do NOT use when:** subscription dashboards (use `billing-page`), wallet apps (use `money-screens`), or on-screen density (use `table-density`).

## Rules

1. **Dedicated print CSS.** `@media print` + `@page` margins 12–18mm, A4 and Letter both supported; clear on-screen Print/Save PDF action (`window.print()`).
2. **Strip app chrome.** Sidebars, navbars, breadcrumbs, search, buttons, toasts, chat widgets `display:none !important` in print; only the document prints.
3. **Ink-friendly always.** White background, `#111`/`#000` text, 1px neutral borders, no shadows/heavy ink blocks regardless of theme; `print-color-adjust: exact` only for logos, light header tints, status stamps (PAID/OVERDUE/VOID).
4. **Break control.** `break-inside: avoid` on rows, totals, notes, signatures; `break-after: avoid` on headings; `thead` as `table-header-group` repeating on multi-page documents.
5. **Unmistakable hierarchy.** Issuer logo/name/contact/tax ID; document type, reference, issue/due dates, status stamp; Bill To/Ship To; line items (Description, Qty, Unit Price, Tax/Discount, Line Total); right-aligned tabular currency (see `alignment-edges`, `font-choice`); Subtotal/Tax/Discount/Grand Total; payment terms (see `whitespace-proximity`).
6. **Paper-working links.** No bare "Click here"; print URLs, emails, phone, bank references, or scannable QR when offline action required.
7. **Verify both paper sizes.** Print Preview 100% A4 and Letter: no clipped currency columns, no wrapped figures, clean page-2 on 20+ line items.
8. [Enhancement] Filename for Save PDF defaults to document reference (invoice-1042.pdf) via document title.

**External audit additions (2026-12-20):**
- [U46] Print expands sections that are hidden on screen but relevant on paper; page numbers and document metadata present in multi-page output.

## Checklist

- [ ] @page 12–18mm, A4+Letter, Print action present
- [ ] Chrome stripped in print
- [ ] White/dark ink-friendly; exact colour only logo/tint/stamp
- [ ] Breaks controlled; thead repeats
- [ ] Full invoice hierarchy; tabular right-aligned currency
- [ ] URLs/QR printed; verified A4+Letter 100%

## Anti-patterns

- Dark-mode invoice printing black pages.
- Sidebar and chat widget on the invoice.
- Totals split across pages.
- Currency column clipped at right edge.

## Verify

1. Print Preview A4 and Letter at 100%: margins clean, nothing clipped
2. 20+ line items: header repeats page 2, totals unsplit
3. Dark theme on screen still prints white/dark
4. Links readable on paper; QR scans

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, CSS Paged Media, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Additions beyond those standards are marked `[Enhancement]`.
