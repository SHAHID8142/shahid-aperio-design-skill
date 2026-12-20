# Changelog

## v1.0.0: Initial Public Release (59 Skills + SADS Router) — 2026-12-20

The first stable release of **Shahid Aperio Design Skill (`SADS`)**, a modular library of **59 UI/UX agent skills** (1 umbrella router + 58 sub-skills) built to give AI coding agents concrete, testable interface rules across marketing sites, SaaS apps, e-commerce storefronts, and printable documents.

Built on the open Agent Skills format (`skills/<name>/SKILL.md` with `references/do-and-dont.md` examples) plus an `AGENTS.md` catalog fallback, SADS works across Claude Code, Codex, Cursor, Gemini CLI, Copilot, Windsurf, OpenCode, Hermes, and other skill-aware harnesses without tool-specific lock-in.

### What's Included (59 Skills)

Say `SADS` (or `/SADS`) in your coding agent to invoke the `sads` umbrella router. It narrows scope by project type, selects only the matching sub-skills for your task, resolves overlapping rules, and reports which skills it applied.

* **Umbrella Router (1):** `sads` (Project-Type pre-filter, 3-tier routing, context budget, conflict hierarchy)
* **Tier 1: Foundations (19):** `design-tokens`, `color-system`, `gradient-color`, `font-choice`, `typography-scale`, `icon-system`, `whitespace-proximity`, `alignment-edges`, `rule-of-thirds-layout`, `layout-grid-system`, `mobile-layout`, `app-shell-navigation`, `motion-and-microinteractions`, `ux-laws`, `human-texture`, `footer-and-site-chrome`, `dark-mode-craft`, `ux-microcopy-and-labels`, `keyboard-and-focus-system`
* **Tier 2: Components & Interactions (21):** `button-rules`, `form-inputs`, `search-bar-obvious`, `command-palette`, `toolbar-choices`, `tree-navigation`, `tabs-and-disclosure`, `modals-and-drawers`, `menus-and-popovers`, `toast-feedback`, `status-badges`, `table-density`, `table-row-actions`, `data-grid-focus`, `honest-charts`, `booking-calendar`, `ai-composer`, `voice-recording`, `media-and-file-upload`, `pricing-tables`, `bulk-actions-and-selection`
* **Tier 3: Screens, States & Flows (18):** `perceived-performance`, `error-and-recovery-states`, `blank-page`, `filtering-and-pagination`, `form-flows-and-validation`, `dashboard-overview`, `billing-page`, `money-screens`, `share-dialog-safety`, `first-run-onboarding`, `permission-prompts`, `honest-promotions`, `landing-hero-and-conversion`, `auth-and-login-screens`, `notifications-and-activity-feeds`, `product-cards-and-pdp`, `cart-and-checkout-flow`, `print-and-invoice-views`

### Sources & Quality Gates

* **63 distilled short-form lessons** rewritten from educational reels and shorts across nine creators (Design Motion, ReUI, Strategy Fox, Denny Kurien, Html Css Js Developers, Memorisely, Devpulseco, Ania Kubow, and Zander), including `ux-laws` and `human-texture`, with creator attribution logged in `SOURCES.md`.
* **22 owner-curated web-standards skills** grounded in WAI-ARIA APG, WCAG 2.2 AA, CSS Paged Media, Core Web Vitals, and production UI engineering across core app shells, overlays, forms, data workflows, marketing sites, auth, e-commerce, print views, dark mode, microcopy, and keyboard focus.
* **Automated validation & intake:** Every skill folder, cross-reference, and catalog entry is checked by `python3 scripts/check-skills.py`, with pending reels tracked in `PENDING.md` and release history tracked in `CHANGELOG.md`.

### Install

Requires Node.js 22.20 or later:

```bash
# Install all skills globally for detected agents
npx skills add SHAHID8142/shahid-aperio-design-skill -g -y

# Or install into the current project only
npx skills add SHAHID8142/shahid-aperio-design-skill -y
```

No Node.js? Copy any `skills/<name>/` folder directly into `~/.agents/skills/`, `~/.claude/skills/`, or `.agents/skills/`, or point your agent to `AGENTS.md`.

### License & Attribution

Licensed under the Apache License 2.0 (see LICENSE and NOTICE). The license covers this repository's original rewritten rules, checklists, code examples, and validation scripts. Third-party creators whose public educational lessons inspired specific skills are credited in SOURCES.md; no verbatim transcripts or creator media are redistributed, and no endorsement is claimed.
