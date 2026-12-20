---
name: footer-and-site-chrome
description: Design public website headers and footers — uncluttered marketing nav, link columns, newsletter signup, legal bar, mobile collapse. Use when building or reviewing site chrome for public pages.
---

# Footer and site chrome

Slim header, organised footer, legal bar: chrome that frames content without competing with it.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Marketing headers/navbars and site footers.
- Link columns, newsletter signup, legal/contact bars.
- Mobile header/footer collapse.

**Do NOT use when:** authenticated app shells/sidebars/breadcrumbs (use `app-shell-navigation`) or editor tool strips (use `toolbar-choices`).

## Rules

1. **Uncluttered header.** Logo `<a>` home with accessible name, 4–6 top links, at most 2 right actions (Log in + primary CTA). Height 64–72px, sticky stays slim; under 768px collapse to accessible drawer (`aria-expanded`, focus management, Escape closes; see `modals-and-drawers`).
2. **Semantic footer.** `<footer>` landmark, `aria-label` on `<nav>` groups inside, separated by subtle border or surface tone (see `layout-grid-system` containers).
3. **3–5 link columns,** clear headings (Product, Company, Resources, Legal), 4–7 links each. No 60-link SEO farms.
4. **Readable, tappable links.** ≥14px text, ≥4.5:1 contrast light and dark, ≥32px hit area desktop, ≥44px touch (see `mobile-layout`).
5. **Mobile collapse.** Under 640px link groups become `<details>/<summary>` accordions (see `tabs-and-disclosure`) or compact 2-column grid; never three screens of footer.
6. **Newsletter done properly.** One email field, visible label, submit button (see `form-inputs`, `button-rules`); inline confirmation/error, no reload, no popup traps.
7. **Clean utility bar.** Copyright, Privacy/Terms, optional language/theme switcher, alignment intact at 375px.
8. [Enhancement] Footer repeats the primary CTA once for long pages, styled secondary so it never competes with in-page primaries.

**External audit additions (2026-12-20):**
- [U35/U51] Button and nav labels never wrap 320–1920px; footer labels shorten, then nowrap, then collapse, in that order; logo is a flat monochrome wordmark, no gradient tile.

## Checklist

- [ ] Header 4–6 links, ≤2 actions, 64–72px, drawer <768px with Escape
- [ ] Footer landmark + labelled nav groups
- [ ] 3–5 columns, 4–7 links each
- [ ] Links ≥14px, 4.5:1, 32px/44px hit areas
- [ ] Mobile accordions or 2-col grid <640px
- [ ] Newsletter inline feedback; utility bar clean at 375px

## Anti-patterns

- 60-link SEO footer farm.
- 12px grey links at 2.5:1 contrast.
- Header with 11 links and 4 buttons.
- Mobile footer three screens tall.

## Verify

1. Keyboard: header links, drawer opens/Escape closes, focus returns to toggle
2. 375px: footer accordions work, utility bar aligned, no overflow
3. Contrast-check footer links light and dark themes
4. Newsletter submit: inline success/error without reload

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Core Web Vitals, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Additions beyond those standards are marked `[Enhancement]`.
