# Reference: Footer and site chrome — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, Core Web Vitals, and production UI practice (2026-12-20), not from a reel.

## 1. Uncluttered header.

**Do:** Logo `<a>` home with accessible name, 4–6 top links, at most 2 right actions (Log in + primary CTA). Height 64–72px, sticky stays slim; under 768px collapse to accessible drawer (`aria-expanded`, focus management, Escape closes; see `modals-and-drawers`).

**Don't:** 60-link SEO footer farm.

**Why:** Slim header, organised footer, legal bar: chrome that frames content without competing with it.

## 2. Semantic footer.

**Do:** `<footer>` landmark, `aria-label` on `<nav>` groups inside, separated by subtle border or surface tone (see `layout-grid-system` containers).

**Don't:** 12px grey links at 2.5:1 contrast.

**Why:** Slim header, organised footer, legal bar: chrome that frames content without competing with it.

## 3. 3–5 link columns,

**Do:** clear headings (Product, Company, Resources, Legal), 4–7 links each. No 60-link SEO farms.

**Don't:** Header with 11 links and 4 buttons.

**Why:** Slim header, organised footer, legal bar: chrome that frames content without competing with it.

## 4. Readable, tappable links.

**Do:** ≥14px text, ≥4.5:1 contrast light and dark, ≥32px hit area desktop, ≥44px touch (see `mobile-layout`).

**Don't:** Mobile footer three screens tall.

**Why:** Slim header, organised footer, legal bar: chrome that frames content without competing with it.

## 5. Mobile collapse.

**Do:** Under 640px link groups become `<details>/<summary>` accordions (see `tabs-and-disclosure`) or compact 2-column grid; never three screens of footer.

**Don't:** Skip this rule when inconvenient.

**Why:** Slim header, organised footer, legal bar: chrome that frames content without competing with it.

## 6. Newsletter done properly.

**Do:** One email field, visible label, submit button (see `form-inputs`, `button-rules`); inline confirmation/error, no reload, no popup traps.

**Don't:** Skip this rule when inconvenient.

**Why:** Slim header, organised footer, legal bar: chrome that frames content without competing with it.

## 7. Clean utility bar.

**Do:** Copyright, Privacy/Terms, optional language/theme switcher, alignment intact at 375px.

**Don't:** Skip this rule when inconvenient.

**Why:** Slim header, organised footer, legal bar: chrome that frames content without competing with it.

## 8. Rule 8

**Do:** [Enhancement] Footer repeats the primary CTA once for long pages, styled secondary so it never competes with in-page primaries.

**Don't:** Skip this rule when inconvenient.

**Why:** Slim header, organised footer, legal bar: chrome that frames content without competing with it.

## Bad vs Good

**Bad:**

```html
<footer>60 tiny grey links…</footer>
```

**Good:**

```html
<footer><nav aria-label="Product"><h3>Product</h3>…</nav><div class="legal">© 2026 · Privacy · Terms</div></footer>
```

**Why the bad pattern fails:** Bloated chrome buries legal links, fails contrast, and turns mobile footers into a scroll marathon.

## Quick test

1. Keyboard: header links, drawer opens/Escape closes, focus returns to toggle
2. 375px: footer accordions work, utility bar aligned, no overflow
3. Contrast-check footer links light and dark themes
4. Newsletter submit: inline success/error without reload

## External audit additions (2026-12-20)

**Do:** Apply the [U35/U51] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
