# Reference: Tabs and disclosure — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, and production UI practice (2026-12-20), not from a reel.

## 1. Links navigate, tabs switch.

**Do:** Real `<a href>` for routes/full pages; ARIA tabs (`tablist/tab/tabpanel`, `aria-selected`, `aria-controls`) only for panels within the same screen context.

**Don't:** Clickable divs as tabs; keyboard users locked out.

**Why:** Links navigate, tabs switch panels: choosing the right pattern is most of the accessibility work. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Active tab in URL

**Do:** (`?tab=security`) whenever reload/bookmark/share of a specific tab is plausible.

**Don't:** Tabs that are really page navigation with no URLs.

**Why:** Links navigate, tabs switch panels: choosing the right pattern is most of the accessibility work. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. APG keyboard mechanics.

**Do:** Tab moves from active tab into its panel; ArrowLeft/Right (Up/Down if vertical) + Home/End move between tabs.

**Don't:** Accordion auto-collapsing, page jumping under the reader.

**Why:** Links navigate, tabs switch panels: choosing the right pattern is most of the accessibility work. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Focused tab bars.

**Do:** 2–6 short labels (1–2 words), never nested tabs, never wrapped rows; under 640px horizontal scroll with fade/scroll cue or adapt to select/accordion (see `mobile-layout`).

**Don't:** Eight wrapped tab rows on mobile.

**Why:** Links navigate, tabs switch panels: choosing the right pattern is most of the accessibility work. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Segmented controls for modes only.

**Do:** 2–4 mutually exclusive view/mode switches (Monthly/Yearly, List/Grid), equal prominence, never unrelated commands (see `button-rules`).

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Links navigate, tabs switch panels: choosing the right pattern is most of the accessibility work. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 6. Accordion semantics.

**Do:** Native `<details>/<summary>` or `<button aria-expanded aria-controls>` inside a heading, full header row ≥44px, clear state chevron.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Links navigate, tabs switch panels: choosing the right pattern is most of the accessibility work. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 7. Multiple panels may stay open.

**Do:** No auto-collapse on opening another; sudden height collapse causes disorienting scroll jumps.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Links navigate, tabs switch panels: choosing the right pattern is most of the accessibility work. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 8. Rule 8

**Do:** [Enhancement] Tab activation mode (automatic vs manual) chosen deliberately: automatic only when panels render instantly.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Links navigate, tabs switch panels: choosing the right pattern is most of the accessibility work. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Bad vs Good

**Bad:**

```html
<div class="tabs"><div onclick="show(1)">Security</div></div>
```

**Good:**

```html
<div role="tablist"><button role="tab" aria-selected="true" aria-controls="p1">Security</button></div><section role="tabpanel" id="p1">…</section>
```

**Why the bad pattern fails:** Div-tabs give mouse users panels and keyboard/screen-reader users nothing.

## Quick test

1. Keyboard only: Tab into tablist, arrows move, Tab enters panel, Home/End jump
2. Reload with ?tab=security: correct tab active; share link lands on it
3. Accordion: headers are buttons/details, aria-expanded correct, two panels open together
4. 375px: tab bar scrolls with cue or adapts; headers ≥44px

## External audit additions (2026-12-20)

**Do:** Apply the [U30] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
