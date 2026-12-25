# SADS Catalog — Tier Triggers & Boundaries

Level 3 reference for the `sads` router. Load only when Step 0 pools and
bundles do not settle a selection, two candidate skills overlap, or a
trigger/skip boundary must be checked. Never load by default.

## 5. Complete 105-Skill Routing Map

### Tier 1: Foundations (27 Skills)
Global visual language, layout geometry, navigation frame, and motion physics.

| Skill | Use when (Triggers) | Do NOT use when (Skip) |
|---|---|---|
| `design-tokens` | Defining CSS variables, color roles, spacing/type scales, nested radius, shadows, or dark surfaces | One-off copy or behavior fixes with existing tokens |
| `elevation-shadow-system` | Shadow direction, elevation scale, blur/drop tokens | Flat hairline-only surfaces |
| `container-discipline` | Card-under-card nesting, container budget, flattening with spacing/dividers/type | Page grid/tracks (`layout-grid-system`) or shadow values (`elevation-shadow-system`) |
| `devils-advocate` | Challenging a request/plan before building: steelman opposite, evidence, category of wrong, alternative, owner decides | Post-failure dissection (`autopsy`) or adversarial attack (`red-team`) |
| `autopsy` | Root-cause dissection of finished/failed work: timeline, cause vs symptom, evidence, fix list with guards | Pre-build challenge (`devils-advocate`) or fresh user research (`research-and-testing`) |
| `red-team` | Adversarial attack: attacker/abuser/confused-user personas, exploit paths, severity, proof, mitigations | Building the controls (`app-security-hardening`) or conformance audit (`accessibility-audit`) |
| `verification-gates` | Every chunk close: evidence-before-claims, docs-checked versions, dependency audit, small files, checks output shown, atomic commits, no self-approved gate | Pure design critique, no code/claims (`ux-laws`); attack pass (`red-team`) |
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

### Tier 3: Screens, States & Flows (54 Skills)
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
| `chunked-build-workflow` | Multi-section build sequence: roadmap, questions, component preview, one section per approval gate | Single fix/polish; one component alone |
| `agent-handoff-and-logs` | Multi-session/multi-agent continuity: log/decisions/state/handoff, sign-off, verified resume, same-chunk change propagation to docs (old-value grep proof), hot/warm/cold log archiving | Single-session fix; build sequence (`chunked-build-workflow`) |
| `cms-build` | Client-editable CMS: collections, real uploads, global settings, AI copy-prompt button, auth/roles, draft/publish, inquiries, SEO, backups | Hosted SaaS CMS chosen; upload widget alone (`media-and-file-upload`) |
| `orchestrator-first-run` | First SADS use / `/SADS start`: new-project interview, old-project scan, phase state machine | Project already phased (`chunked-build-workflow`); end-user onboarding (`first-run-onboarding`) |
| `ship-safely` | Ship phase / any deploy: unknown decisions surfaced, environments, secrets, domain/DNS/SSL, hosting costs, restore-tested backups, migrations, monitoring/alerts, privacy/legal/SEO, payments live switch, email SPF/DKIM/DMARC, storage/jobs, rollback, launch + first-week checks | Chunk code verification (`verification-gates`); store release (`mobile-app-build`) |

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
