# SADS Catalog — Tier Triggers & Boundaries

Level 3 reference for the `sads` router. Load only when Step 0 pools and
bundles do not settle a selection, two candidate skills overlap, or a
trigger/skip boundary must be checked. Never load by default.

## 1. Complete 131-Skill Routing Map

### Tier 0: Process (12 Skills)
How work is run: challenge, workflow, gates, continuity, review, testing. Always-on behaviour lives here; load the full text only when the phase or a finding needs it.

| Skill | Use when (Triggers) | Do NOT use when (Skip) |
|---|---|---|
| `devils-advocate` | Challenging a request/plan before building: steelman opposite, evidence, category of wrong, alternative, owner decides | Post-failure dissection (`autopsy`) or adversarial attack (`red-team`) |
| `autopsy` | Root-cause dissection of finished/failed work: timeline, cause vs symptom, evidence, fix list with guards | Pre-build challenge (`devils-advocate`) or fresh user research (`research-and-testing`) |
| `red-team` | Adversarial attack: attacker/abuser/confused-user personas, exploit paths, severity, proof, mitigations | Building the controls (`app-security-hardening`) or conformance audit (`accessibility-audit`) |
| `verification-gates` | Every chunk close: evidence-before-claims, docs-checked versions, dependency audit, small files, checks output shown, atomic commits, no self-approved gate | Pure design critique, no code/claims (`ux-laws`); attack pass (`red-team`) |
| `ai-code-review-pipeline` | AI PR review stage, architecture prompts, merge gate, human call | Hand review; tests still required |
| `chunked-build-workflow` | Multi-section build sequence: roadmap, questions, component preview, one section per approval gate | Single fix/polish; one component alone |
| `agent-handoff-and-logs` | Multi-session/multi-agent continuity: log/decisions/state/handoff, sign-off, verified resume, same-chunk change propagation to docs (old-value grep proof), hot/warm/cold log archiving | Single-session fix; build sequence (`chunked-build-workflow`) |
| `orchestrator-first-run` | First SADS use / `/SADS start`: new-project interview, old-project scan, phase state machine | Project already phased (`chunked-build-workflow`); end-user onboarding (`first-run-onboarding`) |
| `testing-qa-automation` | Test strategy/automation: unit/integration/e2e pyramid, fixtures, flaky control, coverage honesty, CI gates | Manual usability research (`research-and-testing`); AI PR review (`ai-code-review-pipeline`) |
| `live-steer` | `/SADS live`: owner clicks element/section in dev browser, writes Bangla/plain instruction (fix/add-above/add-below/remove/replace/style), agent claims exact target from `.sads/steer.jsonl` | Variant generation (`comp-before-build`); unambiguous chat fix; production sites (dev/localhost only) |
| `security-audit-workflow` | Repeatable security audit: scope/baseline, diff vs last audit, independent verifier disproves findings, disposable read-only sandbox, stable finding IDs | Attack planning (`red-team`); building controls (`app-security-hardening`) |
| `agent-cost-control` | Agent running cost: micro-skills on demand, tool pruning, loop guards/budgets, billed-cost tracking, 3-session optimisation trial, fail-open metering | Skill selection budget (router); billing screens (`billing-page`) |

### Tier 1: Foundations (37 Skills)
Global visual language, layout geometry, navigation frame, motion physics, and cross-cutting craft systems.

| Skill | Use when (Triggers) | Do NOT use when (Skip) |
|---|---|---|
| `design-tokens` | Defining CSS variables, color roles, spacing/type scales, nested radius, shadows, or dark surfaces | One-off copy or behavior fixes with existing tokens |
| `elevation-shadow-system` | Shadow direction, elevation scale, blur/drop tokens | Flat hairline-only surfaces |
| `container-discipline` | Card-under-card nesting, container budget, flattening with spacing/dividers/type | Page grid/tracks (`layout-grid-system`) or shadow values (`elevation-shadow-system`) |
| `component-reference` | Study mature library/APG reference before building a component; extract aspect checklist, adapt concept to project tokens, licence check; design MCP/tool choice (Figma/Stitch: which/when/how/why, official-source + secret + fallback guardrails) for design improvement/direction/design-to-code | Existing project component (reuse it); token values (`design-tokens`); direction approval gate (`comp-before-build`) |
| `color-system` | Setting palette proportions (60-30-10), tinted greys, accents, or checking WCAG contrast | Purely structural wireframes without color work |
| `gradient-color` | Designing or fixing CSS gradients (OKLCH interpolation, hue paths, contrast across stops) | Flat solid surfaces without gradients |
| `font-choice` | Selecting, loading, or pairing UI typefaces and tabular numerals | Adjusting existing type sizes only (`typography-scale`) |
| `typography-scale` | Setting heading/body hierarchy, ratio scale, line heights, or 45–75ch reading width | Choosing which font family to load (`font-choice`) |
| `icon-system` | Picking an icon library, matching stroke to font weight, sizing on grid, or state styling | Complex illustrations or brand logos |
| `whitespace-proximity` | Grouping labels, headings, captions, and cards using spacing before adding borders/boxes | High-level page grid tracks (`layout-grid-system`) |
| `alignment-edges` | Snapping columns, form labels, cards, and tabular numbers (right) vs text (left) | Editorial hero composition (`rule-of-thirds-layout`) |
| `rule-of-thirds-layout` | Composing marketing heroes, feature splits (1/3 + 2/3), media focal points, or editorial layouts | Dense admin tables or utility forms |
| `layout-grid-system` | Building containers/grid tracks/breakpoints at `>=640px` (tablet, desktop, ultrawide) and CLS-safe grids | Phone-only `<640px` adaptations (`mobile-layout`) |
| `mobile-layout` | Adapting screens under 640px: tables to cards, 375px overflow check, thumb targets, safe areas | Desktop-only internal tools explicitly locked to wide viewports |
| `app-shell-navigation` | Building primary sidebar, top navbar, breadcrumbs, semantic landmarks, or skip links | Canvas toolbars (`toolbar-choices`) or file trees (`tree-navigation`) |
| `motion-and-microinteractions` | Adding CSS/JS transitions, hover/press feedback, overlay enter/exit, or `prefers-reduced-motion` | Skeleton loaders or optimistic state (`perceived-performance`) |
| `ux-laws` | Auditing usability fundamentals: Jakob, Hick, Miller, Gestalt grouping, Serial Position, Fitts | Single-component detailed specs (use that component's skill) |
| `human-texture` | Brand/hero/poster surfaces that must read human-made: grain, hand marks, material references | Dense admin/data UI (keep clean) |
| `unslop-audit` | Owner says slop/redesign/ভালো না (visual context only; logic/perf routes to fix/audit): central AI-slop tell checklist, severity count, direction previews owner picks, before/after gate | Greenfield direction (`comp-before-build`); single-component fix (owning skill); copy-only (`content-design`) |
| `footer-and-site-chrome` | Public marketing header/footer, link columns, newsletter, legal bar | Signed-in app shell (`app-shell-navigation`) |
| `dark-mode-craft` | Dark elevation, desaturated accents, zero-FOUC theme, media dimming | Token architecture (`design-tokens`) |
| `ux-microcopy-and-labels` | Verb+noun buttons, blame-free errors, vocabulary, formatting | Error architecture (`error-and-recovery-states`) |
| `keyboard-and-focus-system` | Focus-visible, tab order, roving tabindex, SPA focus, shortcut safety | Dialog traps (`modals-and-drawers`) |
| `rtl-bidi-layout` | RTL locales: logical properties, mirroring, bidi isolation | Latin-only pages (`layout-grid-system`) |
| `cjk-typography` | CJK script families, leading, line-breaking, punctuation | RTL work (`rtl-bidi-layout`) |
| `accessibility-audit` | Auditing accessibility: WCAG 2.2 AA, keyboard walk, focus, contrast, target size, extremes | Single component styling (use that skill) |
| `information-architecture` | Planning site/app structure, section labels, breadcrumbs, mega menus, findability | Visual shell (`app-shell-navigation`) |
| `internationalization` | Adding languages/regions: locale formats, plurals, expansion, translation workflow | RTL mirroring alone (`rtl-bidi-layout`) |
| `content-design` | Copy system: glossary, voice/tone, reading level, error/empty patterns | Single labels (`ux-microcopy-and-labels`) |
| `human-copywriting-seo` | Page/article copy English+Bangla: human voice, specificity, intent-matched honest SEO, title/meta, anti-slop pass | UI labels (`ux-microcopy-and-labels`); copy system (`content-design`); technical SEO (`seo-build`) |
| `design-system-governance` | Component library governance: API, versioning, deprecation, docs, adoption | Token definitions (`design-tokens`) |
| `research-and-testing` | Usability testing, heuristic evaluation, UX metrics and instrumentation | Visual critique alone (`ux-laws`) |
| `print-design` | Press-ready print design: CMYK, bleed/trim/safe area, resolution, fonts, PDF/X, proof, paper/finishing | Web @media print invoices (`print-and-invoice-views`) |
| `existing-project-token-sync` | Adding sections to an existing project: extract tokens/components first, canonical vs drift, seam check, no stealth restyle | Greenfield tokens (`design-tokens`); third-party brand (`brand-truth-verification`) |
| `bangla-typography` | Bangla text: real family proven loaded, matra-safe leading, conjuncts, mixed script/digits, subsetting | CJK (`cjk-typography`); RTL (`rtl-bidi-layout`); locale system (`internationalization`) |
| `modern-web-platform` | Platform-feature choice: search current guidance before legacy workaround, Baseline status, native semantics, feature detection, fallback <50 lines, origin-trial gate (`.mwgrc`) | Component patterns (`component-reference`); weight budget (`web-performance-budget`) |
| `diagram-design` | Node-arrow diagrams: one question, paragraph test, ≤9 nodes/≤12 arrows, snapped geometry, labelled exits, text equivalent | Quantitative charts (`honest-charts`); IA (`information-architecture`) |

### Tier 2: Components & Interactions (26 Skills)
Reusable UI controls, overlays, data widgets, and direct manipulation mechanics.

| Skill | Use when (Triggers) | Do NOT use when (Skip) |
|---|---|---|
| `avatar-system` | Designing user/team avatars, initials fallback, stacks, presence dots, member lists | Uploading/cropping the photo (`media-and-file-upload`) |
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
| `combobox-date-picker` | Combobox/autocomplete + date picker: ARIA pattern, keyboard, async options, date constraints/timezone | Slot booking calendar (`booking-calendar`); plain select (`form-inputs`) |

### Tier 3: Screens, States & Flows (37 Skills)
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
| `redesign-preservation` | Redesign triage, audit-first, preserve content/wiring/brand | Greenfield builds |
| `email-design` | HTML email: 600px column, inline CSS, no hover dependence | Web pages |
| `web-performance-budget` | Route splitting, dependency audit, initial-JS budget | Loading states (`perceived-performance`) |
| `imagery-and-proof-slots` | Marketing imagery slots, photo-area budget, proof placement | Upload mechanics (`media-and-file-upload`) |
| `page-anatomy-by-job` | Page structure from visitor job: subscribe/book/buy/hire | Hero execution (`landing-hero-and-conversion`) |
| `anti-template-rotation` | Fingerprint log limiting shared axes across recent builds | Single-page shape (`page-shape-vocabulary`) |
| `brand-truth-verification` | Theme real brands from fetched values, never memory | Palette invention (`color-system`) |
| `comp-before-build` | Two comps one axis, approval gate, exact-size check | Full builds |
| `page-shape-vocabulary` | Named macrostructures, card-deck delta rule | Section execution (`layout-grid-system`) |
| `data-visualization-deep` | Choosing/building charts by question, annotation, small multiples, table pairing | Basic chart honesty (`honest-charts`) |
| `search-ux-deep` | Search system: autocomplete, ranking, zero-results, synonyms, facets | Search box alone (`search-bar-obvious`) |
| `ai-ux-patterns` | AI features: copilots/agents, citations, approval, undo, scope, streaming | Chat input alone (`ai-composer`) |
| `collaboration-multiplayer` | Multiplayer editing: presence, conflicts, history, comments, offline sync | Single-user states (`state-management`) |
| `trust-and-ethics` | Dark-pattern audit: consent, cookies, cancel, pricing honesty, compliance | Promotions alone (`honest-promotions`) |
| `paywall-and-upgrade-flows` | Paywalls, trials, feature gates, usage limits, upgrade/downgrade paths | Pricing page layout (`pricing-tables`) |
| `settings-admin-crud` | Settings/admin CRUD anatomy: list-detail, dirty state, danger zone, audit, bulk-safe edits | Single form field styling (`form-inputs`); CMS collections (`cms-build`) |
| `privacy-consent` | Privacy/consent implementation: cookie consent, data rights, retention, deletion/export, tracking gating | Dark-pattern audit (`trust-and-ethics`); legal advice (not a lawyer) |
| `mobile-ux-navigation-offline` | Mobile app navigation/gestures, safe areas, keyboard, permission denial, offline queue/sync honesty | Responsive web (`mobile-layout`); whole-app/store (`mobile-app-build`) |

### Tier 4: Whole-Builds & Backend Systems (19 Skills)
Whole products and backend systems: scope, data, auth, release. They do not replace the component/flow skills for the screens inside them.

| Skill | Use when (Triggers) | Do NOT use when (Skip) |
|---|---|---|
| `app-security-hardening` | Server-side logic/entitlements, bundle hygiene, authenticated rate-limited APIs | Sign-in screens (`auth-and-login-screens`) |
| `booking-system-build` | Whole booking system: interview spec, DB double-booking guard, sync, reminders, abuse caps | Slot picker UI alone (`booking-calendar`) |
| `mobile-app-build` | Whole mobile app: scope/platform, auth, offline, push, permissions, store billing/review, privacy labels, release | Responsive web layout alone (`mobile-layout`) |
| `backend-for-frontend` | Per-client API layer (mobile vs dashboard), response shaping, team decoupling | Single client / simple CRUD |
| `payment-idempotency-and-ledger` | Idempotency keys, append-only ledger, signed webhooks, reconciliation | Checkout UI (`cart-and-checkout-flow`) |
| `login-bot-defence` | Pre-bcrypt bot filtering, fingerprint/device-trust tiers, login capacity | Sign-in screens (`auth-and-login-screens`) |
| `database-indexing-and-query-performance` | Missing indexes, EXPLAIN, slow-query log, pagination, N+1 | Bundle weight (`web-performance-budget`) |
| `rest-api-design` | REST resources, predictable URLs, status codes, error shape, versioning | API security (`app-security-hardening`) |
| `cms-build` | Client-editable CMS: collections, real uploads, global settings, AI copy-prompt button, auth/roles, draft/publish, inquiries, SEO, backups | Hosted SaaS CMS chosen; upload widget alone (`media-and-file-upload`) |
| `ship-safely` | Ship phase / any deploy: unknown decisions surfaced, environments, secrets, domain/DNS/SSL, hosting costs, restore-tested backups, migrations, monitoring/alerts, privacy/legal/SEO, payments live switch, email SPF/DKIM/DMARC, storage/jobs, rollback, launch + first-week checks | Chunk code verification (`verification-gates`); store release (`mobile-app-build`) |
| `seo-build` | SEO setup/audit/content/local: crawl-index eligibility, canonical/hreflang/sitemap/robots, people-first content/E-E-A-T, supported structured data, CWV field data, GBP/local, Search Console striking-distance, AI Overviews eligibility, spam-policy guardrails | Launch/deploy (`ship-safely`); speed engineering (`web-performance-budget`); content voice (`content-design`) |
| `database-schema-migrations` | Schema design + migrations: keys/constraints, expand-contract, backfill, rollback, zero-downtime | Query speed/indexes (`database-indexing-and-query-performance`) |
| `backend-auth-rbac` | Server auth: sessions/tokens, RBAC/permissions, multi-tenancy isolation, audit log | Sign-in screen design (`auth-and-login-screens`); bot filtering (`login-bot-defence`) |
| `cicd-observability` | CI/CD + observability: pipelines, environments, logs/metrics/traces, alerts, error tracking | Launch decisions (`ship-safely`); chunk gates (`verification-gates`) |
| `saga-distributed-workflows` | Cross-service order/payment/inventory consistency: local steps + compensating actions in reverse | Single-database flows (one transaction); money mechanics (`payment-idempotency-and-ledger`) |
| `database-scaling-and-sharding` | One database saturated: scaling ladder, shard key/router, hot shard, cross-shard tax, replication vs sharding | Merely slow app (`database-indexing-and-query-performance`); schema/migrations (`database-schema-migrations`) |
| `cli-tool-design` | CLI tool: args/subcommands, --help preview, exit codes, stdout/stderr, --json, dry-run/confirm, config precedence, packaging | Web UI tiers; REST API (`rest-api-design`) |
| `desktop-plugin-design` | Desktop app/plugin: host API compat, sandbox/permissions, IPC validation, lifecycle, persistence/migration, signing/auto-update, store rules | Web UI tiers; mobile app (`mobile-app-build`) |
| `fullstack-data-auth-contracts` | Contract Lock: schema/ERD, RBAC matrix, state transitions, API/IPC contract before UI (CRM/SaaS/full-stack) | Auth enforcement (`backend-auth-rbac`); migrations (`database-schema-migrations`) |

## 2. Do-Not-Confuse Boundaries (Disambiguation)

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

- **`design-tokens` vs. `color-system` / `typography-scale` / `elevation-shadow-system` / `dark-mode-craft`:** `design-tokens` owns token naming/storage/architecture only; the neighbour owns the values (palette ratios, type ratio, shadow scale, dark treatment). Load both only when defining a whole system, not for a single value change.
- **`honest-charts` vs. `data-visualization-deep` vs. `dashboard-overview`:** Basic chart honesty (zero baseline, axes) vs choosing/annotating chart types across a report vs overview card layout/status. KPI number formatting alone has no owning skill yet — use `ux-microcopy-and-labels` formatting + `alignment-edges` tabular alignment and say so.
- **`search-bar-obvious` vs. `search-ux-deep` vs. `filtering-and-pagination`:** Field anatomy vs search system (ranking, synonyms, zero-results) vs facet/sort/page state. A search results page usually needs the second plus the third, not the first alone.
- **`ai-composer` vs. `ai-ux-patterns`:** Input component vs trust behaviour (citations, approval, undo, scope, streaming). Any AI that acts on user data needs `ai-ux-patterns` even if the composer looks finished.
- **`state-management` vs. `perceived-performance` vs. `error-and-recovery-states` vs. `blank-page`:** Which states exist and who owns them vs making waits feel fast (optimistic/skeleton) vs failure recovery vs first-run emptiness. Zero filter results belong to `filtering-and-pagination`, not `blank-page`.
- **`pricing-tables` vs. `paywall-and-upgrade-flows` vs. `billing-page` vs. `honest-promotions` vs. `trust-and-ethics`:** Pre-signup comparison vs gate/trial/upgrade moment vs post-signup management vs discount presentation vs whole-flow dark-pattern audit (consent, cancel, cookies). Cancel flow touches the last three; audit with `trust-and-ethics`, build with `billing-page`.
- **`app-security-hardening` vs. `red-team` vs. `login-bot-defence` vs. `auth-and-login-screens` vs. `share-dialog-safety`:** Build the controls vs attack them vs login-endpoint bot filtering vs sign-in screen design vs who-can-access UI. `red-team` findings are fixed in the owning skill, never in `red-team` itself.
- **`chunked-build-workflow` vs. `orchestrator-first-run` vs. `agent-handoff-and-logs` vs. `verification-gates` vs. `ship-safely` vs. `comp-before-build`:** Section-by-section build sequence vs first-run interview/phase machine vs cross-session continuity vs per-chunk evidence gate vs launch vs direction approval before building. One owner per phase; do not load all six for one chunk.
- **`cms-build` / `booking-system-build` / `mobile-app-build` vs. component skills:** Whole-system builds own scope, data, auth, and release; they do not replace the component/flow skills for the screens inside them (e.g. `booking-calendar`, `media-and-file-upload`, `mobile-layout`).
- **`unslop-audit` vs. `redesign-preservation` vs. `anti-template-rotation` vs. `human-texture`:** Detect/count tells + before/after gate vs preserve content/wiring/brand during redesign vs fingerprint variation across consecutive builds vs human-made surface texture. A slop complaint loads the first two together; fixes land in each tell's owning skill.
- **`content-design` vs. `ux-microcopy-and-labels`:** Copy system (glossary, voice, patterns) vs single labels/errors/formatting. A one-button rename is the second; inconsistent terms across screens is the first.
- **`human-copywriting-seo` vs. `content-design` / `seo-build`:** Writing/humanising page or article copy (English/Bangla, intent, title/meta) vs copy system across screens vs technical SEO eligibility/audit. A service page rewrite loads the first; ranking setup loads `seo-build` too.
- **`internationalization` vs. `rtl-bidi-layout` vs. `cjk-typography`:** Locale system (formats, plurals, expansion, workflow) vs mirroring/bidi vs CJK script rules. Adding Arabic/Hebrew needs the first two; adding Japanese needs the first and third.
- **`accessibility-audit` vs. `keyboard-and-focus-system` / `color-system` / `button-rules` / `mobile-layout`:** Whole-screen WCAG audit vs the single mechanism being fixed. Audit findings are fixed in the mechanism skill; re-audit with `accessibility-audit`.
- **`media-and-file-upload` vs. `imagery-and-proof-slots` vs. `image-code-treatments` vs. `human-texture`:** Upload/render mechanics vs which marketing images/proof go where vs canvas-treated hero visual vs human-made grain/marks. Grain texture is `human-texture`, not `image-code-treatments`.
- **`notifications-and-activity-feeds` vs. `menus-and-popovers` vs. `toast-feedback`:** Persistent inbox/activity vs popover mechanics vs ephemeral confirmation. A bell popover needs the first two; a save confirmation needs only the third.
- **`page-anatomy-by-job` vs. `page-shape-vocabulary` vs. `anti-template-rotation` vs. `landing-hero-and-conversion`:** Sections by visitor job vs macrostructure choice vs variation across consecutive builds vs hero execution. Planning a page may need the first two; building the hero needs the last.
- **`form-inputs` vs. `mobile-keyboard-inputs` vs. `auth-and-login-screens`:** Field anatomy vs phone keyboard per field vs credential flow. A mobile login form needs all three only if keyboard types are actually being set; otherwise the first and third.
- **Known numeric conflicts — hierarchy wins, note it in the audit block:** (a) `motion-and-microinteractions` token bands (micro 100–150ms, stagger 40–60ms, <=6 items) override its merged worked example (~250ms toggle, ~400ms/80ms stagger) — example is illustrative, bands are the rule. (b) Public header collapses `<768px` (`footer-and-site-chrome`) while the signed-in shell switches `<640px` (`app-shell-navigation`/`mobile-layout`) — different surfaces, do not unify without owner approval. (c) `button-rules` one primary per screen means per decision surface: a modal or drawer over a page gets its own primary, the page behind keeps its one. (d) Dense table rows (`table-density`) never shrink touch targets below 44px on coarse pointers (hierarchy level 2 over level 4).
- **`fullstack-data-auth-contracts` vs `backend-auth-rbac` / `database-schema-migrations` / `rest-api-design`:** Lock the contract (entities, matrix, transitions, operations) vs enforce auth vs migrate schema vs name endpoints. Contract Lock loads the first; chunks load the rest as they implement it.
- **`mobile-ux-navigation-offline` vs `mobile-app-build` / `mobile-layout`:** In-app navigation/offline experience vs whole-app/store/release map vs responsive web. A mobile-app archetype build loads the first two; web rules never substitute.
- **`existing-project-token-sync` vs `design-tokens` / `redesign-preservation`:** Extract and build inside an existing system vs define a new token architecture vs preserve content/wiring during redesign. Old-project section work starts with extraction.
- **`bangla-typography` vs `cjk-typography` / `internationalization`:** Bengali script craft (matra, conjuncts) vs CJK script rules vs locale system. Bangla + English product loads bangla + internationalization only if locales multiply.

- **`security-audit-workflow` vs `red-team` / `app-security-hardening` / `verification-gates`:** Repeatable audit process (baseline/diff, disproof, stable IDs) vs attack the plan vs build controls vs chunk-close evidence.
- **`agent-cost-control` vs router budget:** Running cost of agent work (tools, loops, billed tokens) vs which design skills load for a task; both apply, neither replaces the other.
- **`modern-web-platform` vs `component-reference` / `web-performance-budget`:** Whether the browser now does it natively (Baseline/fallback/trial gate) vs component pattern study vs weight budget.
- **`diagram-design` vs `honest-charts` / `data-visualization-deep`:** Node-arrow relationships vs quantitative data display.

## 3. Umbrella Packs (generated, the only install)

The one-command install registers only the router + these seven packs
(8 Level 0 headers); each pack index lists its members and its
`references/` carry their full rules. Membership partitions the 131
source sub-skills above exactly once and is generated by
`scripts/build-umbrellas.py` from `src/skills/` (catalog tier +
explicit overrides); the checker verifies every copy byte-for-byte
plus sha256 parity against its canonical source. Sources in
`src/skills/` are not installable, so a standard no-filter install
cannot register 139 headers or duplicate triggers.

| Pack | Members | Covers |
|---|---|---|
| `sads-process` | 10 | Challenge, workflow, handoff, review, orchestrator, security audit, agent cost |
| `sads-foundations` | 36 | Tokens, colour, type, layout, motion, accessibility, content, platform, diagrams |
| `sads-components` | 26 | Buttons, forms, menus, tables, overlays, search, media |
| `sads-flows` | 39 | Screens, states, dashboards, auth, commerce, CMS, SEO, booking |
| `sads-backend` | 11 | APIs, auth, data, payments, security, distributed systems |
| `sads-nonweb` | 5 | Print, mobile, CLI, desktop/plugin |
| `sads-qa-ship` | 4 | Verification gates, testing, CI/observability, ship |
