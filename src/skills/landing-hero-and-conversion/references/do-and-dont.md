# Reference: Landing hero and conversion — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, Core Web Vitals, and production UI practice (2026-12-20), not from a reel.

## 1. Full message above the fold

**Do:** at 1440×900 and 375×812: one specific `<h1>` (6–12 words), plain subhead max 2 lines at 60–65ch (see `typography-scale`), one primary CTA, at most one secondary action (see `button-rules`).

**Don't:** Auto-rotating hero slider nobody reads.

**Why:** One headline, one subhead, one primary action, real proof: the whole message above the fold on desktop and phone.

## 2. Concrete visual proof.

**Do:** Real product UI, tangible deliverable, or crisp photography — not vague stock or abstract blobs. Under 640px stack headline + CTA above the visual (see `rule-of-thirds-layout`, `mobile-layout`).

**Don't:** Stock-photo smile, zero product proof.

**Why:** One headline, one subhead, one primary action, real proof: the whole message above the fold on desktop and phone.

## 3. No auto-advancing carousels.

**Do:** Rotating hero sliders hurt comprehension and keyboard reading; use user-controlled tabs (see `tabs-and-disclosure`) or a static bento showcase.

**Don't:** White text over bright photo, unreadable.

**Why:** One headline, one subhead, one primary action, real proof: the whole message above the fold on desktop and phone.

## 4. Contrast over imagery guaranteed.

**Do:** Scrim/gradient overlay so body text ≥4.5:1 and large headlines ≥3:1 across every pixel behind text, tested at mobile crops (see `color-system`).

**Don't:** Mobile: full-screen image before headline.

**Why:** One headline, one subhead, one primary action, real proof: the whole message above the fold on desktop and phone.

## 5. Risk-reducers beside the CTA.

**Do:** "No credit card required", muted monochrome client logos, or one specific verifiable metric — no fake urgency (see `honest-promotions`).

**Don't:** Skip this rule when inconvenient.

**Why:** One headline, one subhead, one primary action, real proof: the whole message above the fold on desktop and phone.

## 6. Fast LCP.

**Do:** Headline and hero image eager (`fetchpriority="high"`, explicit dimensions/`aspect-ratio`, see `media-and-file-upload`); no slow JS entrance gating text (see `motion-and-microinteractions`).

**Don't:** Skip this rule when inconvenient.

**Why:** One headline, one subhead, one primary action, real proof: the whole message above the fold on desktop and phone.

## 7. Rule 7

**Do:** [Enhancement] Hero CTA label states the outcome ("Start free trial"), never bare "Submit"/"Learn more" as the primary.

**Don't:** Skip this rule when inconvenient.

**Why:** One headline, one subhead, one primary action, real proof: the whole message above the fold on desktop and phone.

## Bad vs Good

**Bad:**

```html
<section class="hero carousel">…rotating stock photos, white text…</section>
```

**Good:**

```html
<section class="hero"><h1>Press-ready design, zero rework</h1><p>…</p><a class="cta" href="/start">Start free</a><img fetchpriority="high" width="1600" height="1000" alt="Real product UI"></section>
```

**Why the bad pattern fails:** Rotating vague heroes make visitors work to learn what the site does; most leave instead.

## Quick test

1. 1440×900 and 375×812: headline, subhead, primary CTA visible without scrolling
2. Contrast-sample text over hero image at desktop and mobile crops
3. Keyboard: CTA reachable in order, no carousel stealing focus
4. LCP image fetchpriority high with reserved aspect-ratio; CLS < 0.1

## External audit additions (2026-12-20)

**Do:** Apply the [U1/U16/U20/U21/U24/U55/U56/U58] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.

## 8. Subject-as-scene scroll journey — design-guide pattern

Use when the website sells one memorable thing: a building, product,
place, vehicle, artwork, or flagship service. Do not use for dense
apps, catalogues with many equal products, or when no real subject
image exists.

**Do:** Start with the logo-swap test. If swapping the logo makes the
page belong to any competitor, the design has no identity yet. Cut out
or photograph the real subject, centre it in its true environment
(sky, room, street, workshop), and compose one massive headline,
subhead, and CTA around it on a mosaic grid. Then make scroll a
journey through that subject: each stage reveals one verified fact in
real HTML text — floors, units, dimensions, completion date, material,
capacity — so people, search engines, and AI agents can read it. Land
the journey in the subject's ground or context, then show maker/craft,
views or variants, and amenities/features.

**Don't:** Scrub a hero video on scroll while saying nothing, repeat a
generic black-and-gold luxury template, bake facts into images/video,
or invent impressive numbers.

**Why:** The subject becomes the brand memory, and motion earns its
place by teaching the offer instead of decorating it.

**Bad:**

```html
<section class="hero"><video data-scroll-scrub></video><h1>Luxury Living</h1></section>
<!-- No floors, units, date, or readable detail anywhere. -->
```

**Good:**

```html
<section class="hero">
  <h1>One tower above the shore</h1><p>...</p><a href="#enquire">Book a viewing</a>
  <img src="tower-cutout.webp" alt="The tower against the evening sky">
</section>
<section><h2>38 floors, 112 homes</h2><p>Verified project facts in HTML text.</p></section>
```

[Enhancement] Reduced-motion and no-JS users get the same stages in a
static sequence; on mobile, headline, CTA, and first fact come before
the full scene; keep media inside the performance budget.

**Quick test:** Swap the logo — does it still clearly belong to this
subject? Scroll once — can you name three verified facts you learned?
Turn motion off — is the whole story still there?
