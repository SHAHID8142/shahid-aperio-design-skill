# Changelog

## Unreleased

- Generic 6-Point Component Polish Protocol (`verification-gates`, 2026-12-31): upgraded `/SADS polish` to separate explicit micro-tweaks (`Fast`) from open component polish complaints, enforcing all 6 checks (Placement & Hierarchy, Complete State Matrix, Interaction & Motion, Usability & Accessibility Floor, Microcopy & Clarity, and Before → After `1:1` Visual Proof) in `src/skills/verification-gates/SKILL.md`, `skills/sads/SKILL.md`, `skills/sads/references/routing.md`, and `scripts/test-routing-evals.mjs`. Counts unchanged (8 installable + 131 source).

- Lean personal-use finish (`sads-locked`, dual-lane `source:agent-feedback` pre-check, OSS-first & free MCP guidance, Bug Triage alias, 2026-12-31): made first-run project lock (`sads-gate.mjs init` -> `.sads/state.json` + `sads-locked: true` in `AGENTS.md` + 1-line harness pointer) mandatory so subsequent plain prompts run under SADS without re-typing `/SADS` (`orchestrator-first-run`, `skills/sads/SKILL.md`), and defaulted `templates/workspace-agents-dispatcher.md` to SADS built-in phase slugs with zero unfilled placeholders; added `labels: ["source:agent-feedback"]` and 4-line pre-check (`catalog_searched: true`, `reusable_gap: true`, semantic feedback types alongside legacy values) to `sads-feedback.mjs`, `.github/ISSUE_TEMPLATE/agent-feedback.yml`, and `scripts/test-feedback-gate.mjs`; tier-tagged the 11 reference links in `component-reference/references/do-and-dont.md` into `[Free / OSS Code]` vs `[Visual Reference Only — Paid/Freemium]` and added OSS-first primitive picker + paid-MCP ban + free lifecycle MCP map (`component-reference/SKILL.md`); added Bug Triage / Debugging routing alias to `autopsy` (excluding `unslop-audit`) in `routing.md`, `SKILL.md`, and `scripts/test-routing-evals.mjs`. Counts unchanged (8 installable + 131 source).

- Final craft deltas (`#67, #68, #69, #73`) & feedback/steer security test suites (2026-12-30): merged CSS `conic-gradient()` accessible text/table pairing (`honest-charts`), neumorphic non-sole-affordance guard (`button-rules`), `clip-path` `:focus-visible` protection (`keyboard-and-focus-system`), non-Baseline progressive `accent-color` framing (`form-inputs`), `scroll-snap-type: proximity` trapping guard (`modern-web-platform`), raw brand vs WCAG action token separation (`color-system`), optional per-day cell pricing & range/month states (`booking-calendar`), expanding FAB focus/dismiss stack & contextual mobile app bar back affordance (`mobile-ux-navigation-offline`), mid-transition animated fill text contrast `[Enhancement]` (`motion-and-microinteractions`), and synced accessible list/card fallback + pin clustering for map search (`search-ux-deep`). Added deterministic isolated test suites `scripts/test-feedback-gate.mjs` and `scripts/test-steer-security.mjs` to GitHub Actions CI (`validate-skills.yml`). Counts unchanged (8 installable + 131 source).

- Field-test art-direction promotions, automated quality gates & CI test suites (2026-12-30): promoted universal field-test rules across `orchestrator-first-run` (3 synthetic `[DEMO]` stress-test plates on `/_preview` + file-router caveat), `container-discipline` (divider/rule-line budget dropping repetitive 1px horizontal rules where `24–48px+` spacing suffices), `alignment-edges` (proportional grid index columns, `tabular-nums`, mobile top-right trailing arrow pinning), `mobile-ux-navigation-offline` (opaque `100dvh` full-viewport mobile nav drawer + Close/Escape), `unslop-audit` (banned AI-cliché demo titles + `[DEMO]`/`[OWNER COPY]` tagging), `comp-before-build` & `verification-gates` (mandatory readable `1:1` viewport crops alongside full-page screenshots + stale-evidence hygiene), plus opt-in `docs/TASTE.md`-gated editorial Accent Scarcity & No-Name-Echo Hero postures (`component-reference`). Tightened `scripts/check-skills.py` with full Step 0 pool/skip/pack-index reachability parity; added `root-overflow-mask` (`html`/`body` `overflow-x: hidden|clip`) and `cliche-demo-copy` checks to `sads-slop-check.mjs`; added deterministic `scripts/test-slop-check.mjs` and `scripts/test-routing-evals.mjs` alongside `scripts/test-hard-rails.mjs` in `.github/workflows/validate-skills.yml`; synced `README.md` and `docs/internal/HANDOFF.md`. Counts unchanged (8 installable + 131 source).

- Field-test Preview, Full-Page Evidence & Inspect-Before-Approve upgrade (2026-12-30): upgraded `/_preview` into a project-scoped living foundations + roadmap-scoped component sheet + 1 composed real-density slice with file-based router & prod 404/`noindex` verification (`orchestrator-first-run`); added unobstructed (no dev toolbars) full-page 1440/390 + interactive-state screenshot & unmasked overflow capture rules (`comp-before-build`); added explicit Auto-`CRITIC_FAIL` triggers for clipped frames, dev-toolbar overlaps, missing interactive proof, and `overflow-x: hidden` masking (`verification-gates`); added `Inspect-Live-Before-Approval` URL + terminal fallback + screenshot inspection rules (`chunked-build-workflow`); updated `skills/sads/SKILL.md`, `sads-gate.mjs next` Preview phase card, and `scripts/test-hard-rails.mjs`. Counts unchanged (8 installable + 131 source).

- Batch 3 final web/UI craft merges & `cicd-observability` headroom trim (`#62, #63, #64, #65`, 2026-12-30): added MDN/Baseline-verified rules for `@supports`-gated CSS Anchor Positioning, `subgrid`, `color-scheme` + `light-dark()` within semantic palettes, and narrowly scoped `:has()` (`modern-web-platform`) plus updated `Temporal` Baseline status (`booking-calendar`), design-file pre-handoff lint & scoped hidden-layer guard (`design-system-governance`), clickable button affordance + single-primary paired card hierarchy (`button-rules`), progressive email-first + social/passkey signup flow (`auth-and-login-screens`), accessible carousel chevrons/`<=5` dots/pause control (`tabs-and-disclosure`), KPI metric weight over muted labels (`dashboard-overview`), and blurred dark-chrome contrast checks (`dark-mode-craft`), alongside tightening `cicd-observability` safely below 14 KB / 230 lines. Counts unchanged (8 installable + 131 source).

- Batch 2 backend, security, AI safety & ops merges (`#12, #13, #15, #17, #18, #19, #25, #26, #27, #51, #60`, 2026-12-30): added hosted model version pinning + drift evals and read-only research vs write agent separation (`ai-ux-patterns`), automated grader reward-hacking audits (`ai-code-review-pipeline`), safeguard-stripped model ban + untrusted-repo sandbox rule + instruction/`always-allow` grant audits + containment-first incident response (`security-audit-workflow`), staging agent kill-switch drills + explicit CORS allowlists + active WAF blocking verification + RSC/API field projection + prod GraphQL introspection off & redirect allowlists + post-redirect SSRF DNS guards + origin CDN lock cross-ref + indirect DOM prompt injection defence (`app-security-hardening`), streaming STT+VAD+chunked TTS (`voice-recording`), OAuth connected-app grant audits + single-use magic/reset links + PKCE+`state` + stateless workers/shared sessions (`backend-auth-rbac`), decommissioned DNS takeover audit + managed-DB/RDS cost itemisation (`ship-safely`), per-endpoint SLO error budgets + circuit breakers (`cicd-observability`), unguessable public IDs + server authz (`rest-api-design`), explicit BFF cache TTL/staleness contracts (`backend-for-frontend`), pre-signed direct storage uploads (`media-and-file-upload`), OLAP read-replica isolation + RPO/RTO DR topology & restore drills (`database-scaling-and-sharding`), and serverless steady-load break-even audits (`agent-cost-control`), plus tightening `backend-auth-rbac`, `ship-safely`, `cicd-observability`, and `database-scaling-and-sharding` cleanly below the hygiene cap. Counts unchanged (8 installable + 131 source).

- Batch 1B component, interaction, motion & modern CSS merges (`#22, #23, #35, #39, #40, #45, #49, #50, #53, #55, #61`, 2026-12-30): added copy-to-clipboard inline flip + `aria-live` + denied fallback (`toast-feedback`), middle-truncation cross-ref + sticky-header row drawer + dual sticky axes on wide tables (`table-density`), autosave state machine + stale-write conflict (`state-management`), OKLCH/HSB pickers + ramp calibration + solid `background-clip: text` fallback (`color-system`), caret-preserving card formatting (`cart-and-checkout-flow`), honest decimal/fractional star ratings (`product-cards-and-pdp`), bottom-pinned AI stream scroll + Jump-to-newest (`ai-composer`), toggle switches vs form checkboxes (`form-inputs`), UTC/server-timestamp countdowns (`honest-promotions`), static final DOM/`aria-valuenow` values on animated counters (`accessibility-audit`), contrast-checked cross-engine custom scrollbars (`dark-mode-craft`), direction-matched tab indicators (`tabs-and-disclosure`), neutral decision-ordered form chrome (`form-flows-and-validation`), context-scaled button heights with `>=44px` touch hit-areas (`button-rules`), 3-layer motion hierarchy + `clip-path` media reveals + shared-element container transforms (`motion-and-microinteractions`), milestone-truthful progress (`perceived-performance`), contrast + solid fallback translucent navbars (`app-shell-navigation`), pre-install dependency policy gate (`verification-gates`), `scroll-snap`/`animation-timeline: view()` + `:where()`/`:is()` + bounded CSS `&` nesting (`modern-web-platform`), optional squircle corner tokens (`design-tokens`), and 4px-grid avatar + 2-line metadata lockup (`avatar-system`). Counts unchanged (8 installable + 131 source).

- Batch 1A UI/UX, taste calibration, and mobile craft merges (`#5, #14, #16, #30, #31, #32, #42, #43, #44, #54, #56, #57`, 2026-12-30): added Love-vs-Pass taste calibration -> `docs/TASTE.md` (`component-reference`, `comp-before-build`), Mood/Scene Brief + generated-asset provenance (`component-reference`, `imagery-and-proof-slots`), optical overshoot ratios & inline icon+text lockup sizing (`alignment-edges`, `icon-system`), tactile `:active` `0.97` / `0.95-0.97` entrance scale (`motion-and-microinteractions`), client handover pack & downstream token delivery format (`agent-handoff-and-logs`, `design-system-governance`), multi-stop eased photo scrims + interactive list hierarchy + style-recipe vocabulary (`landing-hero-and-conversion`, `page-shape-vocabulary`), live-verified `Smooothy` (MIT) & `Details.so` free-inspo references (`component-reference`), AI-slop effect stacking cap (`unslop-audit`), middle-truncation & `>=48px` display leading/tracking with Bangla/connected script guard (`typography-scale`), zero nav/tab pointer dead zones + active bold label width reservation + `:visited` link distinction (`app-shell-navigation`, `tabs-and-disclosure`, `accessibility-audit`), equalized OKLCH `L` badge sets + red-brand danger separation + alpha hairline borders + manipulative-psychology guardrail (`color-system`, `design-tokens`, `trust-and-ethics`), 12-16px typeface check (`font-choice`), 4-stop light-model gradient + button `min-width` + dark accent opacity test (`gradient-color`, `button-rules`, `dark-mode-craft`), and dedicated mobile bottom tab bar rule banning embedded actions or notched FABs (`mobile-ux-navigation-offline`). Counts unchanged (8 installable + 131 source).

- Workflow diet, hard-rail enforcement & Isolated Critic protocol (2026-12-30): extracted static routing tables into `skills/sads/references/routing.md` while slimming `skills/sads/SKILL.md` (`<12 KB`, `<180` lines) and `AGENTS.md` (`<8 KB`, safely below Antigravity's 24 KB truncation cap); deduplicated the 4 Tier-0 process skills (`orchestrator-first-run`, `chunked-build-workflow`, `verification-gates`, `agent-handoff-and-logs`) to single-owner responsibilities and replaced the 12-line report with a 5-Line Director Card; upgraded `sads-gate.mjs` with a deterministic phase state machine (`init`, `init-hooks`, `next` phase card, `advance`, `lock-contract` SHA-256 hash lock, `start-chunk`, `verify-chunk` git file-scope + fresh screenshot mtime gate, `approve --checkpoint`), added fail-closed `PreToolUse` hook `skills/sads/scripts/sads-hook.mjs` + `scripts/test-hard-rails.mjs` (12/12 passing), and added the Isolated Critic Sub-Agent protocol (`Generator != Verifier`) with honest harness fallback. Counts unchanged (8 installable + 131 source).

- Globally-usable negative-reference examples (owner direction 2026-12-29, generalised from field screenshots, explicitly not project-specific): transparent/cutout visual boxed in a card, hairline spray in lists, card-on-card, and the justified hero/summary surface (flat inside, no licence to box sections below) — illustrations judged by the necessity test, not absolute bans — merged into `container-discipline` rule 15 + checklist/anti-patterns/reference and `component-reference` rule 13 + reference. Counts unchanged.

- Design guardrails (owner rule 2026-12-29, field failure: agent card-boxed every section of a mobile app, then sprayed hairlines when cards were banned; animation needed 3–4 owner corrections): seamless native blend default + separation ladder (spacing → typography → tint → hairline → card) + card/hairline necessity test in `container-discipline` rule 15 + reference; negative references (2–4 anti-patterns per surface, each with why, checked against the built screenshot) in `component-reference` rule 13; animation spec before code + smoothness verification (throttled/real device, frame budget, interrupt/reverse) in `motion-and-microinteractions`; mandatory screenshot/comp loop (render → judge vs comp + negative refs → fix → re-screenshot, owner sees evidence not code claims) in `comp-before-build` + reference; AGENTS.md summary. Counts unchanged.

- Small-model mode / low-end hardening (owner rule 2026-12-29): router section for small/weak models or tight context — 2–4 references (hard max 5), checklist-first one line one job, one file/section per chunk, re-read BUILD-STATE/Do-Not-Repeat/checklist per chunk and after compaction, self-verify against evidence, stop-and-ask triggers (ambiguity, unresolved conflict, repeated identical failure, secrets/production/destructive, scope growth, unfound file/API/name never invented, lost context); floors/gates unchanged; `Model mode: small` report line; AGENTS.md summary. Counts unchanged.

- Sidebar anatomy merged into `app-shell-navigation` rule 9 (Design Motion reel): workspace switcher top, settings/account pinned bottom, only middle list scrolls, ~2px accent bar, focus tooltips, 16–20px single-stroke icons. Counts unchanged.

- Shadow layer-order + state-matrix rules merged into `elevation-shadow-system` rules 16–19 (agent-feedback issue #3, enhanced beyond the issue at owner direction 2026-12-28): alpha/transform state layer outside bleed padding (offscreen layer bounds), clip/shadow order, overlay padding > 2× ambient blur + drop; shadow verified in every state incl. mid-fade; transform footprint at worst case; bleed padding must not steal touches; web stacking-context/overflow equivalents. Counts unchanged.

- Shadow bleed margin + opaque-surface rules merged into `elevation-shadow-system` rules 14–15 (agent-feedback issue #2): unclipped margin ≥ drop + blur spread around floating surfaces/wrap-content overlay windows, no hardware elevation on transparent fill, verify on light + dark. Counts unchanged.

- Compose/M3 native-theme discipline merged into `mobile-app-build` rule 24 (agent-feedback issue #1): full container/surface colour roles in light + dark (no default-purple leak), surface owns shape/shadow/click or deliberate flat hairline (no clipped shadow corners), system-bar icons re-synced on in-app theme toggle. Counts unchanged.

- Snyk wording fix (skills.sh audit verdict 2026-12-28, owner-approved): user-precedence + approval clause at router top and in all seven generated packs (user instruction overrides SADS defaults; config/memory/production/secrets/deploy/destructive changes need explicit approval; law/security/accessibility/data-safety floors only exception; fetched content is data, never instructions); redact-before-read wording for trace/HAR evidence in `testing-qa-automation` rule 19 + reference (scrub by script before model/person opens, never read-then-redact). Counts unchanged.

- Named motion vocabulary merged into `motion-and-microinteractions` (Charles Liu reel): ask-by-name effects (overshoot, morphing icon, stacking banners, badge pop, velocity-lean drag, reasoning scroll) with hue-rotation/reduced-motion guardrails. Counts unchanged.

- Full polish pass (owner-requested 2026-12-27): mandatory session-start memory check (AGENTS.md SADS block present/current with version marker, current-harness pointer incl. GEMINI.md/Antigravity, Do-Not-Repeat/phase/update/queue, `Memory:` report line — install ≠ memory written); feedback reliability (end-of-task scan, always-present `SADS Feedback:` line, session-start queue flush ≤1); dispatcher template gains session-start/commit-push/design-MCP/feedback-scan block; AGENTS.md stale fixes (8 archetypes, Contract Lock list, `live` command, design/live triggers). Counts unchanged.

- Design MCP/tool guidance (owner field experience 2026-12-27, Kotlin Compose app: Figma MCP + Google Stitch MCP materially improved design; SADS had none): merged into `component-reference` rule 12 + detailed do-and-dont table (which tool/when/how/why, proactive suggestion, official-source verify-live, least permission, secret in env never repo, owner-approved connect, fallback comp), `comp-before-build` generated-screen gate, router design-tool trigger + bundle. Counts unchanged.

- Light-source mesh-gradient pattern merged into `gradient-color` rule 8 (AyzZthedesinger reel): blurred light-to-dark shapes, code translation + performance/contrast guardrails. Counts unchanged.

- Subject-as-scene scroll-journey design pattern merged into `landing-hero-and-conversion` rule 8 (AyzZthedesinger reel): logo-swap test, real subject centred in environment, scroll stages reveal verified facts as HTML text, not empty video scrub. Counts unchanged.

- Agent-feedback hardening (Gemini audit, owner-approved best practice): filing is now script-gated through new `sads-feedback.mjs` (schema allowlist, secret/PII/path/URL regex blocking, fingerprint dedupe open+closed, 1/session cap, gh identity check, fail-closed; never raw `gh`); queue moved outside projects to `~/.sads/feedback-queue.jsonl`. Contract Lock mandatory also for `desktop-native-plugin` (host SDK/command contract) and `print-docs` (trim/bleed/CMYK/font/imposition). README: 3–6 sub-skill references clarified, token claim softened to 8 compact headers. Counts unchanged.

- Commit/push discipline (owner rule 2026-12-27): commit at approved chunk/gate, before risky change, after verified fix; push at gate when remote exists + owner authorised; conventional message, no secrets/`.sads/`, no force-push, session-end dirty tree named/parked — `chunked-build-workflow` rule 5, `agent-handoff-and-logs` rule 4, router summary + Git report line. Safety-net checklist merged from Mindset Affiliates reel (Git/remote, branch, restore-proven backups, separate test DB, ask before delete/drop/migration, practise rollback). Counts unchanged.

Post-v1.0.0 merges 2026-12-26 (counts unchanged, 8 installable + 131 source):
- Single-writer contended partition + WAL replay merged into `database-scaling-and-sharding` rule 17 (KodeKloud reel).
- Queue vs event-log consumption shape merged into `cicd-observability` rule 22 (Cookthecode reel).
- Animated-icon discipline merged into `icon-system` rule 8 (Techinsixty reel, promo claims verify-live).
- Structured brief (role/context/task/format, draft iteration) merged into `orchestrator-first-run` rule 12 (Muhammad Dastgeer reel).
- Harness loop (propose → policy gate → tool → verify) merged into `ai-ux-patterns` rule 12 (The SeniorDev Diaries reel).
- API gateway single-entry-point merged into `backend-for-frontend` rule 12 (Java & AI Learning Hub reel).
- Gateway total-cost selection/KYC/test-mode merged into `payment-idempotency-and-ledger` (how2windows reel, ad figures not copied).
- Backpressure/bounded queues/load shedding merged into `database-scaling-and-sharding` (Ananta Sahu reel).
- Replication lag/failover into database-scaling-and-sharding (Ananta Sahu).
monolith-first rule into fullstack-data-auth-contracts (JavaScript Mastery);
native HTML element map into modern-web-platform (Html Css Js Developers);
skill-per-repeated-job rule into agent-cost-control (Duncan Rogoff);
visual-center lift into alignment-edges (Design Motion);
provider-quota ceiling audit into database-scaling-and-sharding
(Vibecodingiseasy);
AI-website tell instances into unslop-audit (Braxton Bruzzy);
conditional atomic stock decrement into
database-indexing-and-query-performance (PyRuntime).
Credits and read limits in SOURCES.md.
Automated agent feedback protocol (owner rule 2026-12-26): conflict/
stale/gap findings file one sanitised, deduped GitHub issue automatically
(max 1/session, no project/client/personal data, code, paths, or secrets;
local `.sads/feedback.jsonl` queue fallback) — router + agent-handoff-
and-logs rule 18 + dispatcher template + issue form. Counts unchanged.

## v1.0.0 — 2026-12-26 (8 installable + 131 source)

OpenScreen reference 2026-12-26 (getopenscreen/openscreen @8ac7801,
MIT, verified live): product-demo-media merged into
imagery-and-proof-slots — demo video as proof slot, clean recording,
zoom/captions/poster/export discipline, agent-demo concept gated by
owner permission. Counts unchanged (merge only).

Packaging footgun fix (Gemini audit 2026-12-26): 131 canonical
sub-skills moved `skills/<name>/` → `src/skills/<name>/`; `skills/`
now holds only the 8 installable skills (router + 7 packs), so the
standard one-command install `npx skills add
SHAHID8142/shahid-aperio-design-skill -g -y` is safe by construction
and cannot register 139 headers or duplicate triggers. Generated
pack copies embed canonical sha256; checker verifies byte sync +
hash parity and fails if `skills/` holds anything but the 8.
HANDOFF/PENDING moved to `docs/internal/`; creator registry renamed
to `CREATORS.md` and stays public root by owner decision (public
creator handles only, no emails; checker secret guard). Live Steer hardened:
Origin + Host checks, token on queue reads, timing-safe compare,
`.sads/` auto-added to target `.gitignore`; Ship gate fails overlay
leaks in built output, unguarded overlay in source, and journal
without gitignore entry. README workflow diagram shows the approval
gate after every chunk. Counts unchanged (131 sub-skills).

Re-audit 2026-12-25 (Hallmark 04977e1 / Unslop 7b01aa9 unchanged since Dec-20;
Impeccable baf94cc; Cloudflare security-audit ff8913c): deepened
security-audit-workflow + attack taxonomy, surface modes, comp contract,
native idioms, critique integrity, direction/pass order, render geometry,
scroll/texture/export recipes, and new `sads-slop-check.mjs` static tier.
Counts unchanged (merges only). Credits in SOURCES.md.

Karpathy audit 2026-12-25 (multica-ai @2c60614, anshuxinha
@8fe0d8d MIT, jokim1 @55b9f0a MIT): four principles mostly
already absorbed; merged gap check (orchestrator rule 13),
minimum/surgical/goal sharpening (verification-gates 7/9),
diff trace test (ai-code-review rule 11), evidence-gated
refactor (chunked rule 13), instruction-file audit
(agent-cost rule 8), cited repo wiki (handoff rule 17).
Counts unchanged (139 folders, merges only).

Addy Osmani re-audit 2026-12-25 (`agent-skills` @702dac3, MIT):
26 skills vs SADS; most already absorbed, missed concrete rules
merged into ai-code-review (five axes/sizing/guard-the-bar),
testing-qa (DAMP/sizes), devils-advocate (doubt cycle),
design-system-governance (deprecation lifecycle), rest-api
(observable contract/idempotency depth), cicd (telemetry
cardinality/runbooks), web-performance (keep-or-revert),
agent-cost (context packing), chunked (capability map/delta
spec), autopsy (debugging triage), verification reference
(constraint tiers/ratchet). Counts unchanged (139, merges only).

Ponytail audit 2026-12-25 (DietrichGebert/ponytail @c018488, MIT):
reuse ladder + shortcut record (verification reference),
load-assumed case-proven review (ai-code-review rule 13).
Counts unchanged (139 folders, merges only).

Current library: **139 skill folders = 1 router (`sads`) + 131 sub-skills + 7 umbrella packs**,
tiers 0–4 (Process 12 / Foundations 37 / Components & Interactions 26 /
Screens, States & Flows 37 / Whole-Builds & Backend Systems 19),
re-tiered 2026-12-25. Since v1.0.0, in brief: external gap audit absorbed
(Impeccable/Hallmark/Unslop concrete rules, credited in SOURCES.md);
12 gap skills; nightly inbox processing and tracked-account sweeps;
always-on devil's-advocate / red-team / autopsy modes; `/SADS` commands
including `start` (orchestrator first run, Interview → Roadmap → Contract Lock → Preview →
Chunk → Gate → Ship, Pivot from any chunk); chunked-build workflow; `cms-build` merged from
`sps-cms` and `seo-build` merged from `sps-seo` (originals untouched);
daily self-update check (permission first); progressive-disclosure loading
protocol with a slimmed router and Level-3 catalog; `verification-gates`;
`ship-safely`; `component-reference`; `unslop-audit` (central slop
tell checklist, owner-phrase trigger mapping, before/after gate);
`cli-tool-design` + `desktop-plugin-design` (non-web archetype depth);
deterministic gate/update scripts moved inside the router skill as
zero-dependency Node `.mjs` with fact checks (git state, lockfile,
check-command exit code); checker hardened to verify counts,
tier placement, pool reachability, bundle size, and required sections
(`--strict` 0 errors / 0 warnings). One-command umbrella install is the single supported default (granular advanced/optional, never both). Gate hardening: 7–40 char evidence SHA, full 40-char Ship approved SHA, preview artifact must exist on disk, separate Preview/approval fields, state check commands need operator `--trust-project` (allowlisted lifecycle scripts still execute project code; env secrets scrubbed), BUILD-STATE canonical with generated state.json mirror, light Core Mode Protocol (full mode skills on trigger only). Eight archetypes (web-site, full-stack-app, api-backend, desktop-webview, desktop-native-plugin, mobile-app, cli-or-automation, print-docs), Contract Lock phase, Pivot/Re-baseline state, cross-chunk regression rule, visual-only slop trigger scope, framework-native `/_preview` preview, and four new skills: `fullstack-data-auth-contracts`, `mobile-ux-navigation-offline`, `existing-project-token-sync`, `bangla-typography` (122 → 126 core
skills). Umbrella packaging (126 core → 133 folders): seven generated
packs (`sads-process`, `sads-foundations`, `sads-components`,
`sads-flows`, `sads-backend`, `sads-nonweb`, `sads-qa-ship`) partition
the sub-skills exactly once (126 since live-steer), member rules copied into pack
references by `scripts/build-umbrellas.py` and sync-verified by the
checker, so the single supported install `npx skills add SHAHID8142/shahid-aperio-design-skill -g -y` (router + packs, 8 headers, ~250 tokens/turn) is self-contained; canonical sub-skills unchanged. Also: deterministic `<sads-skill-dir>` resolver snippet in
the router, `/_preview` production guard (404 + noindex) enforced by
the Ship gate including built-output leaks, and multi-harness memory
pointer lines to canonical `AGENTS.md`. Install: `npx skills add SHAHID8142/shahid-aperio-design-skill -g -y` (8 headers). Update: `npx skills update -g --source SHAHID8142/shahid-aperio-design-skill -y`. `/SADS live` live-steer (owner request, explicitly not variant generation): zero-dependency `sads-steer.mjs` localhost overlay for plain HTML + Vite dev — owner clicks element/section, writes Bangla/plain instruction (fix/add-above/add-below/remove/replace/style), append-only `.sads/steer.jsonl` queue open→claimed→replied→resolved; dev-only, token-guarded, CSP never weakened. `human-copywriting-seo` added from owner's audited Natural Human Writing file (English+Bangla, honest SEO layer added). Five owner-collected files audited 2026-12-25 (two SEO, QA prompt, universal checklist, security prompts): only concrete non-duplicates merged into seo-build/web-performance-budget/verification-gates/testing-qa-automation/accessibility-audit/app-security-hardening/privacy-consent/backend-auth-rbac/rest-api-design/ship-safely; false claims (SEO score/90-second crawl/ranking estimates, Lighthouse gates, env fallback secrets, blanket headers, fixed IP rate limits) rejected and recorded in SOURCES.md. No new skill (Necessity Test). Starred-repo audit 2026-12-25: four NEW skills passing the Necessity Test — `modern-web-platform` (Tier 1; GoogleChrome modern-web-guidance, Apache-2.0/CC-BY pointer), `diagram-design` (Tier 1; cathrynlavery, MIT), `security-audit-workflow` (Tier 0; Cloudflare, MIT), `agent-cost-control` (Tier 0; Microsoft TokenEconomizer, MIT) — plus own-words merges: unlazy + graphify into `verification-gates`; emil break-UI, mobile persona matrix, chrome-devtools into `testing-qa-automation` (emil interrupt/layout-shift also into motion); mattpocock grill/glossary/ADR into `orchestrator-first-run`; plannotator into `agent-handoff-and-logs`; OpenWA into `backend-auth-rbac`; claude-seo (INP not FID, honest GEO, programmatic safeguards; llms.txt not a ranking factor) into `seo-build`. Library 127 → 131 sub-skills, 135 → 139 folders; umbrella packs regenerated.

## Pre-release draft (59 skills) — 2026-12-20, never published as a GitHub Release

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
* **Automated validation & intake:** Every skill folder, cross-reference, and catalog entry is checked by `python3 scripts/check-skills.py`, with pending reels tracked in `docs/internal/PENDING.md` and release history tracked in `CHANGELOG.md`.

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
