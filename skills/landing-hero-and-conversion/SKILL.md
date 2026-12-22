---
name: landing-hero-and-conversion
description: Design public marketing heroes and conversion sections — above-the-fold message, concrete visual proof, single primary CTA, contrast-safe text over imagery, fast LCP. Use when building or reviewing landing pages and hero sections.
---

# Landing hero and conversion

One headline, one subhead, one primary action, real proof: the whole message above the fold on desktop and phone.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Marketing heroes and above-the-fold value propositions.
- Conversion sections, social proof strips, CTA blocks.
- Reviewing heroes that bury the message.

**Do NOT use when:** signed-in dashboards (use `dashboard-overview`) or empty editor states (use `blank-page`).

## Rules

1. **Full message above the fold** at 1440×900 and 375×812: one specific `<h1>` (6–12 words), plain subhead max 2 lines at 60–65ch (see `typography-scale`), one primary CTA, at most one secondary action (see `button-rules`).
2. **Concrete visual proof.** Real product UI, tangible deliverable, or crisp photography — not vague stock or abstract blobs. Under 640px stack headline + CTA above the visual (see `rule-of-thirds-layout`, `mobile-layout`).
3. **No auto-advancing carousels.** Rotating hero sliders hurt comprehension and keyboard reading; use user-controlled tabs (see `tabs-and-disclosure`) or a static bento showcase.
4. **Contrast over imagery guaranteed.** Scrim/gradient overlay so body text ≥4.5:1 and large headlines ≥3:1 across every pixel behind text, tested at mobile crops (see `color-system`).
5. **Risk-reducers beside the CTA.** "No credit card required", muted monochrome client logos, or one specific verifiable metric — no fake urgency (see `honest-promotions`).
6. **Fast LCP.** Headline and hero image eager (`fetchpriority="high"`, explicit dimensions/`aspect-ratio`, see `media-and-file-upload`); no slow JS entrance gating text (see `motion-and-microinteractions`).
7. [Enhancement] Hero CTA label states the outcome ("Start free trial"), never bare "Submit"/"Learn more" as the primary.

**External audit additions (2026-12-20):**
- [U1/U16/U20/U21/U24/U55/U56/U58] No inert eyebrow/ordinal label above a heading unless it carries a fact (delete it; if no fact is lost it fails); missing fact/asset = exact-size blank slot, max 2/page, unknown links never invented; capture the real product before mocking, inspect captures for private data; no drawn illustration past icon size, no hand-drawn browser chrome, at most 1 device frame with real content; budgets ~80 words per screen window, page ≤450 words, 6–9 sections, vary section mass/composition; marketing pills removed or quiet text, feature cards concrete with no emoji+bold+vague pattern, first screen no dead band; hero image one subject, calm headline zone, no baked text/logos/fake UI, edges blended, mock names consistent; no numbered markers without sequence, no big-number hero block.

- **Hero lead by business type.** Core structure: value heading + reinforcing subtext in simple language, one product visual, one CTA. SaaS may add metrics/trust indicators, e-commerce leads with the main product, studio leads with branding/visual identity (merged from Zakaria Ourhou reel, 2026-11-18, transcript-extracted).

## Checklist

- [ ] Message complete above fold 1440×900 + 375×812
- [ ] Real proof visual; mobile stacks copy+CTA first
- [ ] No auto-carousel; tabs/bento instead
- [ ] Contrast ≥4.5:1 body / ≥3:1 headline over imagery, mobile crop tested
- [ ] Risk-reducer by CTA; no fake urgency
- [ ] LCP eager, space reserved, no animation gating

## Anti-patterns

- Auto-rotating hero slider nobody reads.
- Stock-photo smile, zero product proof.
- White text over bright photo, unreadable.
- Mobile: full-screen image before headline.

## Verify

1. 1440×900 and 375×812: headline, subhead, primary CTA visible without scrolling
2. Contrast-sample text over hero image at desktop and mobile crops
3. Keyboard: CTA reachable in order, no carousel stealing focus
4. LCP image fetchpriority high with reserved aspect-ratio; CLS < 0.1

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Core Web Vitals, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Additions beyond those standards are marked `[Enhancement]`.
