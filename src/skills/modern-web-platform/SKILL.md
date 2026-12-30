---
name: modern-web-platform
description: Choose current browser platform features over legacy workarounds — Baseline status, feature detection, small fallbacks, origin-trial gates.
---

# Modern web platform

Tier 1 foundation skill. Necessity Test: no existing skill owns
platform-feature selection — `component-reference` studies component
libraries, `web-performance-budget` owns weight. The failure this
prevents: an agent writing a 2018-style JavaScript workaround (custom
dialog, scroll listener, resize observer polyfill stack) when the
browser already ships the capability natively, or the opposite —
shipping an experimental API to production users whose browsers
cannot run it. Both come from deciding from training memory instead
of checking what the platform offers today.

For the explained do / don't version, read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- Implementing a UI/browser capability (dialogs, popovers, scroll
  effects, view transitions, form behaviour, storage, observers)
  and a native feature might replace hand-rolled code or a library.
- Deciding whether a newer CSS/JS/HTML feature is safe for the
  project's browser target, or what fallback it needs.
- Considering an origin trial or any not-yet-Baseline API.

**Do NOT use when:** choosing component-library patterns (use
`component-reference`); bundle/weight budgets (use
`web-performance-budget`); visual values of tokens/colour/type
(use their foundation skills); server/runtime APIs (use the
backend skills).

## Rules

1. **Search current platform guidance before writing the legacy
   pattern.** Before hand-rolling, check whether a native feature
   now covers the job: consult maintained guidance such as
   GoogleChrome's `modern-web-guidance` (pointer only — verify
   live, never vendor-copy its text) plus MDN/Baseline status.
   Record what was checked and the date in the chunk log; "the
   browser can't do that" from memory is not evidence.
2. **Baseline decides the default.** Widely Available Baseline
   features are the default choice over libraries/workarounds.
   Newly Available needs the project's browser target checked
   against real audience data. Limited availability is
   progressive-enhancement only: the page must work fully without
   it. State the Baseline status of every non-obvious platform
   feature you adopt.
3. **Native semantics first.** Prefer the platform element/API
   (`<dialog>`, popover, `<details>`, native form validation,
   `Intl`, CSS scroll-driven animation) over a JS recreation,
   because focus handling, keyboard behaviour, and accessibility
   semantics come built in and tested. Recreate only when a named
   requirement the native feature cannot meet is written down.
   Element map before reaching for div soup: modal →
   `<dialog>` opened with `showModal()` (backdrop, Esc-to-close,
   and focus containment come built in; plain `show()` is
   non-modal and traps nothing); FAQ/disclosure →
   `<details>`/`<summary>` (zero-JS toggle, see
   `tabs-and-disclosure`); search controls → `<search>` wrapping
   the form/controls, never the results, so screen readers get a
   search landmark (it performs no searching itself); format or
   art-direction choice → `<picture>` with modern formats first
   and a plain `<img>` fallback the browser selects between;
   reusable JS-cloned markup → `<template>`, whose content stays
   inert and unrendered until cloned, instead of HTML strings.
   [Enhancement] Caveats the map must carry: content that must
   work without JS or be indexed never lives only inside
   `<template>`; `<details>` animation and find-in-page
   behaviour vary, so verify in the target browsers (rule 8).
4. **Feature-detect, never browser-sniff.** Gate with `@supports`,
   `CSS.supports()`, or `'feature' in object` checks at the point
   of use. User-agent strings, version tables copied into code,
   and "works in Chrome so ship it" are banned.
5. **Fallback budget: under 50 lines or re-decide.** [Enhancement]
   A fallback/polyfill path longer than ~50 lines of project code
   means the feature choice is wrong for this target: pick the
   simpler broadly-supported approach, adopt a maintained library
   with eyes open (see `verification-gates` dependency rules), or
   drop the enhancement. Fallbacks get the same tests as the main
   path and a removal trigger (Baseline date/target change).
6. **Origin trials are gated, never ambient.** A trial/experimental
   API may be used only when the project declares it in a gate
   file (`.mwgrc` or the project's equivalent): feature, trial
   expiry, owner, browsers affected, and the removal/fallback plan
   when the trial ends. No gate entry = no trial code. Core user
   paths never depend on a trial; expiry is a calendar-checked
   deadline, not a surprise.
7. **Cost the polyfill honestly.** Polyfills count against the
   performance budget, load only for browsers that need them
   (feature-detected dynamic load), and are removed when the
   target reaches Baseline. A polyfill shipped to every visitor
   to serve a shrinking minority is a budget decision the owner
   sees, not a default.
8. **Prove it in the target browsers.** Verify the feature and
   its fallback in the oldest browser in the declared target
   (real browser or a faithful emulation named as such), with the
   feature disabled as one test case. Console-clean in the newest
   Chrome proves nothing about the target.
9. **Native CSS `scroll-snap` & `animation-timeline: view()` (`#50` C11, `#67` C8).**
   Prefer CSS `scroll-snap` (`Baseline: Widely Available`) and progressive
   `animation-timeline: view()` (guarded with `@supports` and
   `@media (prefers-reduced-motion: no-preference)`) over heavy JS scroll
   listeners for carousels and scroll reveals (see `motion-and-microinteractions`).
   Prefer `scroll-snap-type: ... proximity` over `mandatory` `[Enhancement]`
   when snapping variable-height sections or `200%+` text-zoom views could
   trap keyboard/scroll users mid-item; preserve native scrollbar access.
10. **`:where()` zero-specificity defaults vs `:is()` scoping (`#61` C7).**
    Use `:where()` (0 specificity) for easily overridable base/component
    defaults and `:is()` (highest argument specificity) only where elevated
    selector specificity is intentional.
11. **Bounded native CSS `&` nesting (`#61` C8).** Use native CSS `&`
    nesting only within verified project browser support targets (rule 2)
    and `[Enhancement]` cap selector nesting depth at `<= 3` levels.
12. **CSS Anchor Positioning, Subgrid, `light-dark()` & scoped `:has()` (`#62` C5/6/8/9).**
    - **Anchor Positioning (`anchor-name` / `position-anchor` / `position-area`):**
      Baseline Newly Available (Dec 2026: Chrome/Edge 125+, Safari 26+, Firefox 147+).
      Gate with `@supports (anchor-name: --a)` and ship a positioning fallback
      when older browsers remain in target (`menus-and-popovers`).
    - **CSS `subgrid`:** Baseline Widely Available (since 2023). Use
      `grid-template-rows: subgrid` / `subgrid` tracks to align nested
      card headers, bodies, and footers across sibling grid items
      (`layout-grid-system`).
    - **`color-scheme` + `light-dark()`:** Baseline Widely Available.
      `color-scheme: light dark` adapts native browser controls and resolves
      `light-dark()` pairs, but never replaces an audited semantic token
      palette (`dark-mode-craft`).
    - **Scoped `:has()`:** Baseline Widely Available (since 2023). Scope
      `:has()` narrowly to local component/parent selectors rather than
      broad `:root:has(...)` queries to avoid layout/style-recalculation spikes.

## Checklist

- [ ] Current platform guidance checked before any legacy workaround; source + date logged
- [ ] Baseline status stated per adopted feature; target browsers named
- [ ] Native element/API used, or the unmet requirement written down
- [ ] Div-soup check: dialog/details/search/picture/template map considered before custom markup
- [ ] Feature detection at point of use; no UA sniffing
- [ ] Fallback under ~50 lines, tested, with a removal trigger
- [ ] Origin trial (if any) declared in `.mwgrc`-style gate with expiry + owner + exit plan
- [ ] Polyfills feature-loaded, budgeted, removal-dated
- [ ] Feature-on and feature-off both verified in oldest target browser
- [ ] Carousels/scroll reveals prefer CSS scroll-snap (`proximity` over `mandatory` where zoom/variable height risks trapping) / `@supports`-gated `animation-timeline: view()` over heavy JS scroll listeners
- [ ] Base selector defaults use `:where()` cleanly; native CSS `&` nesting verified against browser target and capped at `<=3` levels
- [ ] Anchor positioning gated with fallback; `subgrid` aligns nested card rows; `color-scheme`/`light-dark()` paired with semantic tokens; `:has()` narrowly scoped

## Anti-patterns

- Hand-rolled dialog/popover/tooltip JS when the native feature is
  Baseline and the recreation has worse focus/keyboard behaviour.
- Experimental API on a core path with no gate entry, no expiry
  watch, and no fallback when the trial ends.
- A 300-line fallback maintained forever for a feature the target
  browsers gained two years ago.
- Browser sniffing, version tables in code, "Chrome-only is fine"
  without an owner-approved target saying so.
- Copying guidance text into the repo instead of pointing to the
  maintained source and re-checking it live.

## Verify

1. Pick the newest platform feature in the diff: its Baseline
   status and the guidance source/date are recorded; status
   matches a live check today.
2. Disable/remove the feature (flag, older browser, `@supports`
   negated in a test build): the page still completes its core
   task; fallback code measures under the ~50-line budget.
3. Search the diff for user-agent parsing: zero hits; every gate
   is a capability check.
4. If any trial API is present, the gate file names expiry,
   owner, and exit plan, and expiry is in the future.
5. Oldest target browser run: feature path and fallback path both
   console-clean, keyboard/focus behaviour intact.
6. Native-element audit: every modal/disclosure/search/image/
   cloned-card in the diff uses the element map or names the
   unmet requirement; no indexed/no-JS content hides in
   `<template>`.
7. Modern CSS pass: carousels/reveals rely on CSS scroll-snap (`proximity` where trapping is a risk) or gated `animation-timeline: view()`; base overrides use `:where()`; `&` nesting depth `<= 3` within browser target.
8. `#62` baseline pass: `anchor-name` gated with `@supports`/fallback; `subgrid` rows align across sibling cards; `light-dark()` backs native/simple pairs inside semantic palette; `:has()` selectors avoid `:root` scope.

## Source

Starred-repo audit, 2026-12-25: GoogleChrome `modern-web-guidance`
(code Apache-2.0; guidance content CC-BY — credited here, rules
rewritten in SADS's own words, nothing copied). Search-before-legacy,
fallback budget, origin-trial gate (`.mwgrc`), and Baseline-first
selection distilled from that audit; the ~50-line figure and
removal-trigger discipline are [Enhancement] SADS conventions.
Necessity Test: distinct trigger (platform-feature choice), distinct
verification (Baseline + feature-off test), distinct domain
(browser capability lifecycle) — no existing skill covers it.
Element map in rule 3 merged 2026-12-26 from Html Css Js
Developers reel (posted 2026-12-25, caption + transcript read;
dialog/details/search/picture/template), rewritten in own words;
show-vs-showModal, template/SEO, and details-variance caveats are
[Enhancement].
Batch 1B additions (2026-12-30): Ania Kubow CSS `scroll-snap`/`animation-timeline: view()` (`#50` C11); Html Css Js `:where()`/`:is()` specificity & bounded native `&` nesting (`#61` C7, C8).
Batch 3 additions (2026-12-30, live MDN/Baseline verified): `#62` C5/6/8/9 (CSS Anchor Positioning, `subgrid`, `color-scheme`/`light-dark()`, narrowly scoped `:has()`); `#67` C8 (`scroll-snap-type` Baseline Widely Available, `proximity` trap guard).
