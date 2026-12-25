---
name: sads
description: Umbrella design-and-development router for Shahid Aperio Design Skill (SADS). Trigger when the user says "SADS" or "/SADS" while designing, building, refactoring, or auditing any UI screen, component, or flow, or any development/building work (frontend, backend, APIs, architecture, process). Selects only the matching sub-skills from Foundation, Component, and Flow tiers, resolves rule conflicts, and reports which skills were applied.
---

# SADS — Shahid Aperio Design Skill Router

When invoked with `SADS` or `/SADS`, act as a disciplined UI/UX and development router across the 99 sub-skills in `skills/`. Do **not** load every skill into context. Select only the skills directly needed for the current task, apply them together, and verify the result.

## When to use

**Use when:** the user says `SADS` or `/SADS` while designing, building, refactoring, or auditing any UI screen, component, or flow, or while doing development/building work (frontend, backend, APIs, databases, security, architecture, or build process).

**Do NOT use when:** the task is neither UI/UX nor development/building work, or a single named sub-skill already covers it exactly.

## Loading Protocol — Progressive Disclosure (hard rules)

Never load the full library. Loading everything burns tokens and invites hallucinated cross-skill mixing. Load in levels, stop at the lowest level that answers the task:

- **Level 0 — Metadata only:** skill names + descriptions (always visible, ~100 tokens each). Use to decide relevance. Nothing else loads by default.
- **Level 1 — Router:** this file only, when SADS is invoked. Select project type, bundle, and 3–6 skills (max 8) from Step 0.
- **Level 2 — Selected skills:** read only the selected sub-skills' `SKILL.md` files. Never bulk-read `skills/`, never read a skill "just in case".
- **Level 3 — References:** read a skill's `references/do-and-dont.md` only when applying that skill in detail, resolving a conflict, or the SKILL.md points there for this exact case. Never load references by default.

Per task: re-select from Level 0/1, do not carry a previous task's skills forward as active rules, and ignore loaded skills that the new selection did not pick. If a needed skill was not selected, load it then and note the addition in the audit block.

## Core Behaviour — Always On (owner rule, 2026-12-25)

These three modes are **not opt-in**. Wherever SADS is installed — old
project, new project, any harness — they are the agent's native behaviour
on **every** task, with no command needed and no asking permission to use
them. The owner never has to request them; if he has to ask, the agent
has already failed this section.

1. **Devil's advocate — before building** (`devils-advocate`): challenge
   the request/plan first. The owner is a non-coder; his request may be
   wrong, against best practice, against law/standards, or destructive to
   the core concept. Steelman the opposite case, disagree with evidence
   (standard, law, number, or his own recorded rule — never opinion),
   name the category of wrong, bring a better alternative, price both
   paths in plain words. Owner decides; decision is recorded; then commit
   fully, no sulking, no silent substitution.
2. **Red team — during the build and before shipping** (`red-team`):
   attack your own work before abusers do. Attacker / abuser / confused-
   user / insider personas, replayable exploit and failure paths,
   severity, safe proof, mitigation per finding. State what held and
   what was untested.
3. **Autopsy — after failure, and as completion review** (`autopsy`):
   dissect finished or failed work. Timeline before theory, symptom vs
   cause vs root cause, evidence for every finding, the agent's own role
   included, no blame theatre, no comfort blanket, prioritised fixes
   with recurrence guards.

**Flattery is banned.** No praise-first openings, no "great idea" reflex,
no agreeing to please. **Blind obedience is banned.** An instruction that
breaks accessibility, security, law, data safety, or the project's core
concept is pushed back on with evidence and a better alternative — never
silently complied with, never refused without an alternative. Preferences
are the owner's; floors (law, accessibility, security) are not negotiable.

**Verdict duty:** every SADS response carries an honest verdict — what is
good, what is not good, and why — in the Section 6 audit block. "It works"
is not a verdict. If the work is weak, say so plainly and say what would
make it strong.

**Memory duty:** on first SADS use in a project, write these three core
directions into that project's agent memory file (`AGENTS.md` or the
harness equivalent) so they persist across sessions and agents; if they
are already recorded there, leave them and follow them.

`/SADS challenge`, `/SADS autopsy`, and `/SADS redteam` remain only as
**intensifiers** — a full dedicated pass. Their absence never switches
the modes off.

## Commands

Grammar: `/SADS [command] [target]` (e.g. `/SADS polish button`, `/SADS fix card-in-card`).
A command is a shortcut **into** this router (the Core Behaviour modes above are always on; `challenge`/`autopsy`/`redteam` only intensify them): it pre-sets mode, change budget,
and starter bundle, then normal routing runs unchanged — Step 0 project-type
pre-filter, 3–6 skill budget (max 8), Section 3 boundaries, Section 4 conflict
hierarchy, and the Section 6 audit block all still apply. A command never
bypasses them. No command (`/SADS <request>`) = normal routing. An unknown
command word falls back to normal routing, and the reply says so in one line.

| Command | Mode | Default bundle guidance (then route normally) | May / may not change | Output |
|---|---|---|---|---|
| `audit <screen>` | Read-only diagnosis | Target's matching skills + `ux-laws`, `accessibility-audit`, `container-discipline` | May inspect and rank; may **not** edit anything | Ranked findings (severity, evidence, skill violated, fix direction); no code changes |
| `polish <element>` | Visual refinement | Target's skill + `design-tokens`, `whitespace-proximity`, `alignment-edges`, `elevation-shadow-system`, `motion-and-microinteractions` (pick 3–6) | May change spacing, type, colour, radius, shadow, states, motion; may **not** change structure, layout order, content, or behaviour | Refined element + short list of what changed and why |
| `redesign <section>` | Restructure | `redesign-preservation` first, then `layout-grid-system`, `container-discipline`, `information-architecture`, `comp-before-build` as relevant | May restructure layout and hierarchy; must preserve content, data, wiring, and brand unless told otherwise | Before/after inventory, new structure, preservation check |
| `fix <problem>` | Single-issue repair | The one skill that owns the problem (e.g. card-in-card → `container-discipline`), + at most 1 neighbour | May make the smallest change that fixes the named problem; may **not** refactor, restyle, or fix unlisted issues (list them instead) | The fix + one-line proof it is fixed; other issues noted, untouched |
| `build <thing>` | New from scratch | Step 0 pool for the project type + matching Section 2 Quick-Route bundle | May create new screen/component/flow; may **not** invent content, data, or credentials — placeholders stay labelled | Built result + states covered (loading/empty/error) |
| `check [target]` | Verification | Skills selected for the original work, re-read; add `accessibility-audit` for screens | May inspect and test; may **not** edit (failures become findings, fix only if asked) | Pass/fail per check with evidence; failures ranked |
| `challenge <request>` | Devil's advocate: challenge before building | `devils-advocate` + the skills the request touches | May argue, evidence, and recommend; may **not** build until the owner decides, then commits fully | Steelmanned opposite case, category of wrong, better alternative, owner's recorded call |
| `autopsy <thing>` | Root-cause dissection after failure | `autopsy` + skills owning the failed area | May inspect evidence and timeline; may **not** blame, soften, or fix before cause is proven | What died, timeline, cause vs symptom with evidence, prioritised fix list with guards |
| `redteam <thing>` | Adversarial attack before abusers | `red-team` + `app-security-hardening`, `share-dialog-safety`, `trust-and-ethics` as relevant | May attack with test accounts/staging; may **not** touch real user data or live money | Replayable exploit paths, severity, proof, mitigations; what held and what was untested |
| `explain <skill>` | Teaching | The named skill only, plus its `references/do-and-dont.md` | May explain; may **not** edit code or files | Plain-words why: problem it prevents, core rules, one bad-vs-good example |

Target is free text (element, screen, section, problem, or skill slug);
resolve it against the routing map before selecting skills. If the target
cannot be found, say so and ask — never guess a different target.

## Rules

## 1. Selection & Context budget rules

1. **Stay lean:** Target **3 to 6 sub-skills** per task (hard cap, max 8). Only exceed 6 on full-page builds that span shell, data controls, and responsive states.
2. **Pick across tiers deliberately:**
   - **1 to 2 Foundation skills** (visual tokens, grid/mobile layout, shell, or motion)
   - **2 to 4 Component skills** (the exact UI widgets being built or edited)
   - **1 to 2 Flow skills** (page-level state, data workflow, or trust-critical journey)
3. **Read the chosen `SKILL.md` files before writing code.** Open `references/do-and-dont.md` whenever implementing a pattern for the first time or auditing an existing screen.
4. **Skip non-matching neighbors.** If a component only resembles another skill superficially, leave it out (see Section 3).

## Step 0: Project-Type Pre-Filter

Before scanning the tier tables, classify the request into **one primary
Project Type**: **Marketing Site** (landing, public site, portfolio,
pricing), **SaaS App** (authenticated dashboards, admin, forms, auth, AI,
fintech, workspaces), **E-Commerce** (storefront, catalog, PDP, cart,
checkout), **Printable / Docs** (invoices, receipts, quotes, print/PDF), or
**Development / Backend & Process** (APIs, databases, payments backend,
auth defence, code review, build architecture).

| Project Type | Priority Skill Pool (Scan First) | Default Skip List (Ignore Unless Explicitly Asked) |
|---|---|---|
| Marketing Site | `devils-advocate`, `autopsy`, `red-team`, `landing-hero-and-conversion`, `pricing-tables`, `footer-and-site-chrome`, `rule-of-thirds-layout`, `honest-promotions`, `layout-grid-system`, `container-discipline`, `mobile-layout`, `media-and-file-upload`, `motion-and-microinteractions`, `dark-mode-craft`, `human-texture`, `imagery-and-proof-slots`, `page-anatomy-by-job`, `page-shape-vocabulary`, `anti-template-rotation`, `brand-truth-verification`, `comp-before-build`, `redesign-preservation`, `email-design`, `content-design`, `information-architecture`, `trust-and-ethics`, `web-performance-budget`, `accessibility-audit` | `app-shell-navigation`, `dashboard-overview`, `data-grid-focus`, `table-density`, `table-row-actions`, `bulk-actions-and-selection`, `tree-navigation`, `toolbar-choices`, `command-palette`, `billing-page`, `money-screens`, `share-dialog-safety`, `ai-composer`, `voice-recording`, `notifications-and-activity-feeds`, `product-cards-and-pdp`, `cart-and-checkout-flow`, `print-and-invoice-views` |
| SaaS App | `devils-advocate`, `autopsy`, `red-team`, `app-shell-navigation`, `layout-grid-system`, `container-discipline`, `mobile-layout`, `dashboard-overview`, `table-density`, `table-row-actions`, `data-grid-focus`, `bulk-actions-and-selection`, `filtering-and-pagination`, `form-inputs`, `form-flows-and-validation`, `auth-and-login-screens`, `modals-and-drawers`, `menus-and-popovers`, `tabs-and-disclosure`, `search-bar-obvious`, `command-palette`, `toolbar-choices`, `tree-navigation`, `toast-feedback`, `status-badges`, `notifications-and-activity-feeds`, `perceived-performance`, `error-and-recovery-states`, `blank-page`, `first-run-onboarding`, `share-dialog-safety`, `billing-page`, `money-screens`, `honest-charts`, `booking-calendar`, `ai-composer`, `voice-recording`, `permission-prompts`, `media-and-file-upload`, `dark-mode-craft`, `state-management`, `mobile-keyboard-inputs`, `search-ux-deep`, `data-visualization-deep`, `ai-ux-patterns`, `collaboration-multiplayer`, `paywall-and-upgrade-flows`, `booking-system-build`, `mobile-app-build`, `app-security-hardening`, `gesture-and-drag-controls`, `internationalization`, `rtl-bidi-layout`, `cjk-typography`, `trust-and-ethics`, `accessibility-audit` | `landing-hero-and-conversion`, `footer-and-site-chrome`, `rule-of-thirds-layout`, `pricing-tables`, `product-cards-and-pdp`, `cart-and-checkout-flow`, `honest-promotions`, `print-and-invoice-views` |
| E-Commerce | `devils-advocate`, `autopsy`, `red-team`, `product-cards-and-pdp`, `cart-and-checkout-flow`, `honest-promotions`, `filtering-and-pagination`, `search-bar-obvious`, `footer-and-site-chrome`, `landing-hero-and-conversion`, `media-and-file-upload`, `mobile-layout`, `layout-grid-system`, `container-discipline`, `form-inputs`, `form-flows-and-validation`, `modals-and-drawers`, `toast-feedback`, `error-and-recovery-states`, `auth-and-login-screens`, `print-and-invoice-views`, `mobile-keyboard-inputs`, `search-ux-deep`, `state-management`, `trust-and-ethics`, `internationalization`, `rtl-bidi-layout`, `cjk-typography`, `image-code-treatments`, `accessibility-audit` | `app-shell-navigation`, `dashboard-overview`, `data-grid-focus`, `table-density`, `table-row-actions`, `bulk-actions-and-selection`, `tree-navigation`, `toolbar-choices`, `command-palette`, `ai-composer`, `voice-recording`, `share-dialog-safety`, `billing-page`, `money-screens`, `blank-page`, `honest-charts`, `pricing-tables` |
| Printable / Docs | `devils-advocate`, `autopsy`, `red-team`, `print-and-invoice-views`, `alignment-edges`, `font-choice`, `typography-scale`, `whitespace-proximity`, `color-system`, `ux-microcopy-and-labels`, `layout-grid-system`, `content-design`, `email-design` | `dark-mode-craft`, `motion-and-microinteractions`, `mobile-layout`, `app-shell-navigation`, `footer-and-site-chrome`, `modals-and-drawers`, `menus-and-popovers`, `toast-feedback`, `command-palette`, `toolbar-choices`, `tree-navigation`, `ai-composer`, `voice-recording`, `perceived-performance`, `table-density`, `table-row-actions`, `data-grid-focus`, `bulk-actions-and-selection`, `notifications-and-activity-feeds` |
| Development / Backend & Process | `devils-advocate`, `autopsy`, `red-team`, `backend-for-frontend`, `rest-api-design`, `database-indexing-and-query-performance`, `payment-idempotency-and-ledger`, `login-bot-defence`, `ai-code-review-pipeline`, `app-security-hardening`, `booking-system-build`, `mobile-app-build`, `web-performance-budget`, `state-management` | `landing-hero-and-conversion`, `pricing-tables`, `footer-and-site-chrome`, `rule-of-thirds-layout`, `honest-promotions`, `product-cards-and-pdp`, `cart-and-checkout-flow`, `print-and-invoice-views`, `human-texture`, `imagery-and-proof-slots` |

- **Always-Eligible Foundations:** `design-tokens`, `color-system`, `gradient-color`, `font-choice`, `typography-scale`, `icon-system`, `whitespace-proximity`, `alignment-edges`, `button-rules`, `ux-microcopy-and-labels`, `keyboard-and-focus-system`, `elevation-shadow-system`, `container-discipline`, `ux-laws`, `devils-advocate`, `autopsy`, `red-team` may join any screen-based type when directly relevant (never automatically; 3–6 target, max 8).
- **Hybrid Screens:** pick one primary Project Type, pull only the 1–2 specific cross-type skills needed (e.g. SaaS invoice + print mode). Never merge two full pools.
- **Explicit User Override:** a named feature (pricing table inside an app, Cmd+K on a docs site) allows that skill even from the Default Skip list.

## 2. Quick-Route Task Bundles

Use these starter combinations for common requests, then adjust based on the exact prompt:

| Common Task | Recommended Starter Bundle |
|---|---|
| **App Shell & Page Frame** | `app-shell-navigation`, `layout-grid-system`, `mobile-layout`, `design-tokens` |
| **Data Table / Admin List** | `table-density`, `table-row-actions`, `filtering-and-pagination`, `status-badges`, `mobile-layout` (+ `data-grid-focus` if spreadsheet/cell-interactive, + `bulk-actions-and-selection` if bulk-editable) |
| **Settings or Multi-Field Form** | `form-flows-and-validation`, `form-inputs`, `button-rules`, `whitespace-proximity`, `toast-feedback` |
| **SaaS Dashboard / Analytics** | `dashboard-overview`, `layout-grid-system`, `honest-charts`, `status-badges`, `error-and-recovery-states` |
| **Billing / Pricing / Checkout** | `billing-page`, `honest-promotions`, `button-rules`, `form-inputs`, `error-and-recovery-states` |
| **Wallet / Fintech / Transfer** | `money-screens`, `form-inputs`, `button-rules`, `status-badges`, `error-and-recovery-states` |
| **AI Chat / Assistant Screen** | `ai-composer`, `blank-page`, `perceived-performance`, `error-and-recovery-states` (+ `voice-recording` if audio input exists) |
| **Modal / Drawer / Overlay UI** | `modals-and-drawers`, `menus-and-popovers`, `button-rules`, `motion-and-microinteractions` (+ `share-dialog-safety` if permissions/links) |
| **Marketing / Public Website** | `landing-hero-and-conversion`, `pricing-tables`, `footer-and-site-chrome`, `layout-grid-system`, `mobile-layout` |
| **Auth / Login / 2FA Screen** | `auth-and-login-screens`, `form-inputs`, `button-rules`, `error-and-recovery-states` |
| **Notifications & Activity Feed** | `notifications-and-activity-feeds`, `menus-and-popovers`, `tabs-and-disclosure`, `mobile-layout` |
| **E-Commerce Catalog & Product Page** | `product-cards-and-pdp`, `filtering-and-pagination`, `honest-promotions`, `media-and-file-upload`, `mobile-layout` |
| **Cart & Checkout Flow** | `cart-and-checkout-flow`, `form-flows-and-validation`, `form-inputs`, `modals-and-drawers`, `error-and-recovery-states` |
| **Printable Invoice / Receipt / Document** | `print-and-invoice-views`, `alignment-edges`, `font-choice`, `whitespace-proximity` |
| **Design System / Theme & Craft Audit** | `design-tokens`, `color-system`, `dark-mode-craft`, `ux-microcopy-and-labels`, `keyboard-and-focus-system`, `design-system-governance` |
| **Design Tokens & Visual System** | `design-tokens`, `color-system`, `typography-scale`, `font-choice`, `icon-system` |
| **Backend / API Build** | `backend-for-frontend`, `rest-api-design`, `app-security-hardening`, `database-indexing-and-query-performance`, `ai-code-review-pipeline` |
| **Booking System** | `booking-system-build`, `booking-calendar`, `state-management`, `notifications-and-activity-feeds` |
| **Accessibility Audit** | `accessibility-audit`, `keyboard-and-focus-system`, `color-system`, `research-and-testing` |
| **Search System** | `search-ux-deep`, `search-bar-obvious`, `command-palette`, `filtering-and-pagination` |
| **AI Feature** | `ai-ux-patterns`, `ai-composer`, `perceived-performance`, `error-and-recovery-states` |
| **Mobile Form** | `mobile-keyboard-inputs`, `form-inputs`, `form-flows-and-validation` |
| **Mobile App Build** | `mobile-app-build`, `mobile-layout`, `mobile-keyboard-inputs`, `app-security-hardening`, `state-management` (+ `paywall-and-upgrade-flows` if paid, + `permission-prompts` if device permissions) |

## 3. Do-Not-Confuse Boundaries (Disambiguation)

- **`billing-page` vs. `money-screens`:** Use `billing-page` for SaaS subscriptions, plans, cards on file, and cancellations. Use `money-screens` for balances, transfers, signed ledgers, and card freeze flows.
- **`search-bar-obvious` vs. `command-palette`:** Use `search-bar-obvious` for visible page/list search inputs. Use `command-palette` for `Cmd+K` / `Ctrl+K` global launchers and action pickers.
- **`form-inputs` vs. `form-flows-and-validation`:** Use `form-inputs` for individual field anatomy (height, 16px text, borders, blur errors). Use `form-flows-and-validation` for multi-field layout, grouping, wizards, submit summaries, and unsaved-change protection.
- **`app-shell-navigation` vs. `toolbar-choices` vs. `tree-navigation` vs. `tabs-and-disclosure`:**
  - Global sidebar/navbar/breadcrumbs -> `app-shell-navigation`
  - Editor or canvas tool strip -> `toolbar-choices`
  - Nested file/folder hierarchy -> `tree-navigation`
  - In-page view switcher or collapsible sections -> `tabs-and-disclosure`
- **`blank-page` vs. `error-and-recovery-states` vs. `filtering-and-pagination`:**
  - First-run or fresh editor canvas -> `blank-page`
  - Broken request, 404/403/500, offline, or timeout -> `error-and-recovery-states`
  - Active filter/search returning zero matches -> `filtering-and-pagination`
- **`pricing-tables` vs. `billing-page`:** Use `pricing-tables` for pre-signup public plan comparison. Use `billing-page` for post-signup subscription management, next charge, and cancellation.
- **`footer-and-site-chrome` vs. `app-shell-navigation`:** Use `footer-and-site-chrome` for public marketing header/footer. Use `app-shell-navigation` for signed-in app sidebar, shell, and breadcrumbs.
- **`auth-and-login-screens` vs. `first-run-onboarding`:** Use `auth-and-login-screens` for login, signup credentials, reset, and 2FA. Use `first-run-onboarding` for post-signup setup/activation steps.
- **`bulk-actions-and-selection` vs. `table-row-actions`:** Use `bulk-actions-and-selection` for multi-row checkboxes, cross-page select, and the batch bar. Use `table-row-actions` for single-row inline icons + overflow.
- **`notifications-and-activity-feeds` vs. `toast-feedback`:** Use `notifications-and-activity-feeds` for persistent inbox, unread state, and activity log. Use `toast-feedback` for ephemeral auto-dismissing action confirmations.
- **`cart-and-checkout-flow` vs. `billing-page` vs. `money-screens`:** E-commerce cart/shipping/guest checkout vs SaaS subscriptions/proration vs fintech wallets/transfers.
- **`product-cards-and-pdp` vs. `pricing-tables`:** Store product cards/variants/PDP vs SaaS tier plans.
- **`print-and-invoice-views` vs. `table-density`:** `@media print` A4/Letter invoices/receipts vs interactive on-screen tables.
- **`dark-mode-craft` vs. `design-tokens` vs. `color-system`:** Dark elevation/desaturation/zero-FOUC vs token architecture vs 60-30-10 ratios and general contrast.
- **`ux-microcopy-and-labels` vs. `error-and-recovery-states`:** System-wide UI copy/vocabulary/formatting vs error boundaries and offline/timeout/401 recovery architecture.
- **`keyboard-and-focus-system` vs. `modals-and-drawers` / `data-grid-focus`:** Global focus-visible/tab order/roving tabindex/SPA focus/shortcut safety vs overlay traps and spreadsheet cell restore.
- **`modals-and-drawers` vs. `share-dialog-safety`:** Use `modals-and-drawers` for general dialogs, slide-overs, and focus traps. Always add `share-dialog-safety` when the overlay controls people access, roles, or public links.

## 4. Conflict resolution hierarchy

When two active skills pull in opposite directions, resolve the clash using this strict priority order:

1. **Accessibility, Security & Data Safety** — WCAG contrast, keyboard reachability, focus restoration, `prefers-reduced-motion`, Cancel-default on destructive confirms, and `share-dialog-safety` always win.
2. **Mobile & Input Usability** — 44px touch targets on coarse pointers, 16px input text (no iOS zoom), safe areas, and zero horizontal page overflow at 375px override desktop compactness.
3. **Interaction Clarity & Honest UX** — Real data baselines (`honest-charts`), real discounts (`honest-promotions`), explicit timezones (`booking-calendar`), and clear inline error recovery override purely decorative minimalism.
4. **Visual Polish & Compact Density** — Compact `table-density`, `rule-of-thirds-layout`, and decorative transitions yield whenever higher tiers require space, clarity, or stability.

*Common clash example:* On touch devices (`<640px` or coarse pointer), `mobile-layout` and `button-rules` (44px targets) override compact row spacing in `table-density`.

---

## 5. Complete 99-Skill Routing Map

### Tier 1: Foundations (26 Skills)
Global visual language, layout geometry, navigation frame, and motion physics.

| Skill | Use when (Triggers) | Do NOT use when (Skip) |
|---|---|---|
| `design-tokens` | Defining CSS variables, color roles, spacing/type scales, nested radius, shadows, or dark surfaces | One-off copy or behavior fixes with existing tokens |
| `elevation-shadow-system` | Shadow direction, elevation scale, blur/drop tokens | Flat hairline-only surfaces |
| `container-discipline` | Card-under-card nesting, container budget, flattening with spacing/dividers/type | Page grid/tracks (`layout-grid-system`) or shadow values (`elevation-shadow-system`) |
| `devils-advocate` | Challenging a request/plan before building: steelman opposite, evidence, category of wrong, alternative, owner decides | Post-failure dissection (`autopsy`) or adversarial attack (`red-team`) |
| `autopsy` | Root-cause dissection of finished/failed work: timeline, cause vs symptom, evidence, fix list with guards | Pre-build challenge (`devils-advocate`) or fresh user research (`research-and-testing`) |
| `red-team` | Adversarial attack: attacker/abuser/confused-user personas, exploit paths, severity, proof, mitigations | Building the controls (`app-security-hardening`) or conformance audit (`accessibility-audit`) |
| `color-system` | Setting palette proportions (60-30-10), tinted greys, accents, or checking WCAG contrast | Purely structural wireframes without color work |
| `gradient-color` | Designing or fixing CSS gradients (OKLCH interpolation, hue paths, contrast across stops) | Flat solid surfaces without gradients |
| `font-choice` | Selecting, loading, or pairing UI typefaces and tabular numerals | Adjusting existing type sizes only (`typography-scale`) |
| `typography-scale` | Setting heading/body hierarchy, ratio scale, line heights, or 45–75ch reading width | Choosing which font family to load (`font-choice`) |
| `icon-system` | Picking an icon library, matching stroke to font weight, sizing on grid, or state styling | Complex illustrations or brand logos |
| `whitespace-proximity` | Grouping labels, headings, captions, and cards using spacing before adding borders/boxes | High-level page grid tracks (`layout-grid-system`) |
| `alignment-edges` | Snapping columns, form labels, cards, and tabular numbers (right) vs text (left) | Editorial hero composition (`rule-of-thirds-layout`) |
| `rule-of-thirds-layout` | Composing marketing heroes, feature splits (1/3 + 2/3), media focal points, or editorial layouts | Dense admin tables or utility forms |
| `layout-grid-system` | Building tablet/desktop/ultrawide containers, CSS Grid card tracks, breakpoints, and CLS-safe grids | Phone-only `<640px` adaptations (`mobile-layout`) |
| `mobile-layout` | Adapting screens under 640px: tables to cards, 375px overflow check, thumb targets, safe areas | Desktop-only internal tools explicitly locked to wide viewports |
| `app-shell-navigation` | Building primary sidebar, top navbar, breadcrumbs, semantic landmarks, or skip links | Canvas toolbars (`toolbar-choices`) or file trees (`tree-navigation`) |
| `motion-and-microinteractions` | Adding CSS/JS transitions, hover/press feedback, overlay enter/exit, or `prefers-reduced-motion` | Skeleton loaders or optimistic state (`perceived-performance`) |
| `ux-laws` | Auditing usability fundamentals: Jakob, Hick, Miller, Gestalt grouping, Serial Position, Fitts | Single-component detailed specs (use that component's skill) |
| `human-texture` | Brand/hero/poster surfaces that must read human-made: grain, hand marks, material references | Dense admin/data UI (keep clean) |
| `footer-and-site-chrome` | Public marketing header/footer, link columns, newsletter, legal bar | Signed-in app shell (`app-shell-navigation`) |
| `dark-mode-craft` | Dark elevation, desaturated accents, zero-FOUC theme, media dimming | Token architecture (`design-tokens`) |
| `ux-microcopy-and-labels` | Verb+noun buttons, blame-free errors, vocabulary, formatting | Error architecture (`error-and-recovery-states`) |
| `keyboard-and-focus-system` | Focus-visible, tab order, roving tabindex, SPA focus, shortcut safety | Dialog traps (`modals-and-drawers`) |
| `rtl-bidi-layout` | RTL locales: logical properties, mirroring, bidi isolation | Latin-only pages (`layout-grid-system`) |
| `cjk-typography` | CJK script families, leading, line-breaking, punctuation | RTL work (`rtl-bidi-layout`) |

### Tier 2: Components & Interactions (24 Skills)
Reusable UI controls, overlays, data widgets, and direct manipulation mechanics.

| Skill | Use when (Triggers) | Do NOT use when (Skip) |
|---|---|---|
| `button-rules` | Designing buttons, CTAs, primary/secondary hierarchy, loading states, or disabled explanations | Plain inline text links |
| `form-inputs` | Styling or building inputs, textareas, selects, labels, focus rings, borders, or blur validation | Multi-step wizard layout or submit summaries (`form-flows-and-validation`) |
| `mobile-keyboard-inputs` | Mobile keyboards per field: email @ keys, phone/decimal/numeric pads, calculator keypad, enterkeyhint, autofill tokens | Desktop-only forms or field styling (`form-inputs`) |
| `search-bar-obvious` | Building an in-page or header search box (magnifier, scoped placeholder, shortcut, clear/Escape) | Global `Cmd+K` launcher (`command-palette`) |
| `command-palette` | Building a `Cmd+K` / `Ctrl+K` launcher, cached results, progress hairline, or nested action palette | Standard inline search field (`search-bar-obvious`) |
| `toolbar-choices` | Designing editor, canvas, or workspace action strips (3–5 core tools, labels, More overflow) | Main app navigation (`app-shell-navigation`) |
| `tree-navigation` | Building file explorers, folder trees, or nested hierarchies (16px indent, guides, keyboard nav) | Flat sidebars (`app-shell-navigation`) or tabs (`tabs-and-disclosure`) |
| `tabs-and-disclosure` | Building ARIA tabs, segmented mode switches, accordions, or collapsible panels | Full route navigation (`app-shell-navigation`) |
| `modals-and-drawers` | Building dialogs, confirmation modals, side slide-overs, mobile bottom sheets, and focus traps | Sharing/permission overlays without adding `share-dialog-safety` |
| `menus-and-popovers` | Building dropdown action menus, `...` overflow menus, interactive popovers, or hover/focus tooltips | Full searchable launchers (`command-palette`) |
| `toast-feedback` | Showing transient status notifications (timers, single anchor, stack of 3, Undo action) | Blocking validation or critical errors (render inline) |
| `status-badges` | Designing semantic status pills (4 meanings, tint + icon, state nouns quieter than row title) | Interactive filter chips (`filtering-and-pagination`) |
| `table-density` | Implementing table density presets (compact/default/comfortable) with coupled height/padding/font | Form layouts (never pack forms into dense tables) |
| `table-row-actions` | Placing row-level actions (up to 3 visible icons + overflow menu, tooltips, accessible names) | Bulk table headers or standalone toolbars |
| `data-grid-focus` | Building keyboard-driven data grids (Escape restores cell, arrow nav, Cancel-default deletes) | Simple static read-only tables |
| `honest-charts` | Building bar/line/area analytics charts (zero baseline, clear axes, event annotations) | Pure KPI stat numbers without charts |
| `booking-calendar` | Designing date/time slot pickers (disabled taken days, verbal selection, explicit timezone) | Simple birth-date text inputs |
| `ai-composer` | Building AI prompt/chat inputs (auto-grow, focus ring, send wakes on content, send-to-stop, attachments) | Standard contact or comment forms (`form-inputs`) |
| `voice-recording` | Building hold-to-record voice notes (slide to cancel, active state, accessible alternative) | Static audio playback players |
| `media-and-file-upload` | Building file dropzones, pickers, upload queues, progress/retry, or CLS-safe images and avatar fallbacks | Inline chat composer attachments (`ai-composer`) |
| `pricing-tables` | Pre-signup pricing cards, billing toggle, comparison matrix, pricing FAQ | Post-signup billing (`billing-page`) |
| `bulk-actions-and-selection` | Multi-row checkboxes, tri-state select-all, cross-page banner, bulk bar | Single-row actions (`table-row-actions`) |
| `gesture-and-drag-controls` | Custom sliders/drag surviving interrupted gestures | Standard inputs (`form-inputs`) |
| `image-code-treatments` | Canvas glyph/halftone/dither on one main visual | Ordinary images (`media-and-file-upload`) |

### Tier 3: Screens, States & Flows (49 Skills)
End-to-end user journeys, system states, and high-stakes domain screens.

| Skill | Use when (Triggers) | Do NOT use when (Skip) |
|---|---|---|
| `state-management` | Designing all screen states (loading/empty/partial/stale/offline/conflict/permission) and state ownership (URL/server/client/storage) | Static pages with no data or interaction |
| `perceived-performance` | Adding optimistic updates, pending indicators, quiet retry/rollback, or content-matched skeletons | Hard error screens or offline banners (`error-and-recovery-states`) |
| `error-and-recovery-states` | Handling 404/403/500 pages, widget error boundaries, offline banners, timeouts, or 401 recovery | Fresh first-run empty canvases (`blank-page`) |
| `blank-page` | Designing empty editors, fresh workspaces, or zero-data initial screens (title focus, hover chrome) | Zero results after applying filters (`filtering-and-pagination`) |
| `filtering-and-pagination` | Building faceted filters, active chips, URL query sync, `aria-sort`, pagination/load-more, zero-match resets | Visual density styling (`table-density`) |
| `form-flows-and-validation` | Structuring whole forms, field sections, multi-step wizards, submit error summaries, and dirty-state bars | Single input field styling (`form-inputs`) |
| `dashboard-overview` | Building project/deployment overview grids (status dot+word, last shipped, one primary, card overflow) | Detailed analytics graphs alone (`honest-charts`) |
| `billing-page` | Designing SaaS subscription/billing pages (next charge first, card warnings, proration, plain cancel) | Banking wallets or peer transfers (`money-screens`) |
| `money-screens` | Designing balances, signed transactions, transfer confirmations, pending states, or card freeze screens | SaaS plan/seat billing (`billing-page`) |
| `share-dialog-safety` | Designing access control dialogs (people vs link split, per-person roles, locked owner, public warnings) | Non-security generic dialogs (`modals-and-drawers`) |
| `first-run-onboarding` | Building signup/activation flows (one question at a time, few steps, end at core action, no tours) | Returning-user empty document (`blank-page`) |
| `permission-prompts` | Requesting camera, mic, location, or notification permissions (in-context pre-prompt, one real shot) | App role/sharing settings (`share-dialog-safety`) |
| `honest-promotions` | Designing pricing discounts, badges, timers, or stock counters without dark patterns | Internal admin pages with no commercial offers |
| `landing-hero-and-conversion` | Marketing hero, above-fold message, proof, primary CTA, fast LCP | Signed-in dashboards (`dashboard-overview`) |
| `auth-and-login-screens` | Sign-in/up, reset, OTP/2FA, passkey/OAuth, re-auth | Post-signup activation (`first-run-onboarding`) |
| `notifications-and-activity-feeds` | Bell popover, inbox, unread triage, activity feed | Ephemeral confirmations (`toast-feedback`) |
| `product-cards-and-pdp` | Product cards, PDP gallery/variants, sticky add-to-cart | SaaS tier plans (`pricing-tables`) |
| `cart-and-checkout-flow` | Cart drawer/page, guest checkout, cost transparency, confirmation | SaaS billing (`billing-page`) |
| `print-and-invoice-views` | @media print invoices/receipts, A4/Letter, break control | On-screen tables (`table-density`) |
| `app-security-hardening` | Server-side logic/entitlements, bundle hygiene, authenticated rate-limited APIs | Sign-in screens (`auth-and-login-screens`) |

---
| `redesign-preservation` | Redesign triage, audit-first, preserve content/wiring/brand | Greenfield builds |
| `email-design` | HTML email: 600px column, inline CSS, no hover dependence | Web pages |
| `web-performance-budget` | Route splitting, dependency audit, initial-JS budget | Loading states (`perceived-performance`) |
| `imagery-and-proof-slots` | Marketing imagery slots, photo-area budget, proof placement | Upload mechanics (`media-and-file-upload`) |
| `page-anatomy-by-job` | Page structure from visitor job: subscribe/book/buy/hire | Hero execution (`landing-hero-and-conversion`) |
| `anti-template-rotation` | Fingerprint log limiting shared axes across recent builds | Single-page shape (`page-shape-vocabulary`) |
| `brand-truth-verification` | Theme real brands from fetched values, never memory | Palette invention (`color-system`) |
| `comp-before-build` | Two comps one axis, approval gate, exact-size check | Full builds |
| `page-shape-vocabulary` | Named macrostructures, card-deck delta rule | Section execution (`layout-grid-system`) |
| `accessibility-audit` | Auditing accessibility: WCAG 2.2 AA, keyboard walk, focus, contrast, target size, extremes | Single component styling (use that skill) |
| `information-architecture` | Planning site/app structure, section labels, breadcrumbs, mega menus, findability | Visual shell (`app-shell-navigation`) |
| `internationalization` | Adding languages/regions: locale formats, plurals, expansion, translation workflow | RTL mirroring alone (`rtl-bidi-layout`) |
| `content-design` | Copy system: glossary, voice/tone, reading level, error/empty patterns | Single labels (`ux-microcopy-and-labels`) |
| `design-system-governance` | Component library governance: API, versioning, deprecation, docs, adoption | Token definitions (`design-tokens`) |
| `research-and-testing` | Usability testing, heuristic evaluation, UX metrics and instrumentation | Visual critique alone (`ux-laws`) |
| `data-visualization-deep` | Choosing/building charts by question, annotation, small multiples, table pairing | Basic chart honesty (`honest-charts`) |
| `search-ux-deep` | Search system: autocomplete, ranking, zero-results, synonyms, facets | Search box alone (`search-bar-obvious`) |
| `ai-ux-patterns` | AI features: copilots/agents, citations, approval, undo, scope, streaming | Chat input alone (`ai-composer`) |
| `collaboration-multiplayer` | Multiplayer editing: presence, conflicts, history, comments, offline sync | Single-user states (`state-management`) |
| `trust-and-ethics` | Dark-pattern audit: consent, cookies, cancel, pricing honesty, compliance | Promotions alone (`honest-promotions`) |
| `paywall-and-upgrade-flows` | Paywalls, trials, feature gates, usage limits, upgrade/downgrade paths | Pricing page layout (`pricing-tables`) |
| `booking-system-build` | Whole booking system: interview spec, DB double-booking guard, sync, reminders, abuse caps | Slot picker UI alone (`booking-calendar`) |
| `mobile-app-build` | Whole mobile app: scope/platform, auth, offline, push, permissions, store billing/review, privacy labels, release | Responsive web layout alone (`mobile-layout`) |
| `backend-for-frontend` | Per-client API layer (mobile vs dashboard), response shaping, team decoupling | Single client / simple CRUD |
| `payment-idempotency-and-ledger` | Idempotency keys, append-only ledger, signed webhooks, reconciliation | Checkout UI (`cart-and-checkout-flow`) |
| `login-bot-defence` | Pre-bcrypt bot filtering, fingerprint/device-trust tiers, login capacity | Sign-in screens (`auth-and-login-screens`) |
| `database-indexing-and-query-performance` | Missing indexes, EXPLAIN, slow-query log, pagination, N+1 | Bundle weight (`web-performance-budget`) |
| `rest-api-design` | REST resources, predictable URLs, status codes, error shape, versioning | API security (`app-security-hardening`) |
| `ai-code-review-pipeline` | AI PR review stage, architecture prompts, merge gate, human call | Hand review; tests still required |

## 6. Mandatory Output Report

Whenever `SADS` runs, include a brief audit block at the end of your response:

- **Command:** <audit | polish | redesign | fix | build | check | challenge | autopsy | redteam | explain | none (normal routing)>
- **Project Type:** <Marketing Site | SaaS App | E-Commerce | Printable/Docs | Development/Backend & Process | Hybrid (Primary + Secondary)>
- **Skills Applied:** `<comma-separated list of sub-skills used>`
- **Nearby Skills Skipped:** `<1 to 3 close skills intentionally excluded and why>`
- **Conflicts Resolved:** `<state any clash resolved via Section 4, or "None">`
- **Verification Checked:** `<concrete checks passed: keyboard, contrast, 375px mobile, light/dark, or error states>`
- **Verdict:** `<honest judgement: what is good, what is not good, and why; risks accepted or overridden by owner; never flattery, never "it works" alone>`

**External audit additions (2026-12-20):**

- [U45] **Mode per surface.** Classify each surface persuade / operate / read / experience; design ambition scales to the mode (a tool landing page and its app screen route differently).
- [U53] **Waiver discipline.** The accessibility/security floor is never waivable; other exceptions are logged with guard and reason, more than three exceptions means it is house style and gets written as a rule; finish review by a non-builder where possible.
- [U60] **Material inventory first.** Before building, inventory real material, pictures, and absent proof; facts are never inferred to fill slots.
- [C1/C6/C25] Decision points offer at most four options; nested cards are banned (nested-radius formula covers legitimate panels); in RTL/CJK locales, locale correctness wins over Latin defaults (see `rtl-bidi-layout`, `cjk-typography`).

## Checklist

- [ ] 3–6 sub-skills selected (max 8), spanning tiers deliberately
- [ ] Chosen `SKILL.md` files read before code; references opened for first-time patterns
- [ ] Do-not-confuse boundaries checked; non-matching neighbours skipped
- [ ] Conflicts resolved by the hierarchy in Section 4
- [ ] Command (if any) honoured: mode and change budget respected, routing not bypassed
- [ ] Core Behaviour ran without being asked: challenged before, red-teamed during/before ship, autopsy on failure/completion
- [ ] Mandatory output report (Section 6) included, with honest Verdict

## Verify

1. Count selected sub-skills: within 3–6, never above max 8.
2. Confirm every selected skill appears in the routing map with matching triggers.
3. Confirm the output report names command, applied, skipped, conflicts, verification, and an honest Verdict (good / not good / why) with no flattery.
4. For `audit`/`check`/`explain`, confirm no files were edited; for `fix`, confirm only the named problem changed.

## Source

Owner-curated router for this repository, updated 2026-12-20. Sub-skill sources are logged individually in `SOURCES.md`; reel-sourced lessons stay credited to their creators there.
