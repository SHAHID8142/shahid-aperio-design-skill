# shahid-aperio-design-skill

[![Validate skills](https://github.com/SHAHID8142/shahid-aperio-design-skill/actions/workflows/validate-skills.yml/badge.svg)](https://github.com/SHAHID8142/shahid-aperio-design-skill/actions/workflows/validate-skills.yml)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](./LICENSE)

Shahid Aperio Design Skill — 127 UI/UX and development agent sub-skills plus the `sads`
router and seven generated umbrella packs (135 skill folders total),
for vibe-coded projects. One install command below installs the
router + packs (8 headers); that is the only supported default.

**The command is `SADS`.** In any agent or harness where these skills are
installed, say `SADS` (or `/SADS`) and the agent applies the sub-skills in
this collection that match your task, together, naming which ones it used.
That routing lives in [skills/sads/SKILL.md](skills/sads/SKILL.md).

**Current state (2026-12-25):** 135 skill folders = 1 router + 127 sub-skills + 7 umbrella packs,
tiers 0–4 (Process 10 / Foundations 34 / Components & Interactions 26 /
Screens, States & Flows 37 / Whole-Builds & Backend Systems 19). The
orchestrator runs Interview → Roadmap → Contract Lock (where the
archetype requires) → Preview → Chunk build → Gate → Ship, with
Pivot/Re-baseline enterable from any chunk; phases set by the eight
project archetypes below (incl. `print-docs`), preview framework-native (`/_preview`
route; static HTML only for static sites); every chunk closes
through `verification-gates`, and Ship runs `ship-safely`. Umbrella
packs (`sads-process`, `sads-foundations`, `sads-components`,
`sads-flows`, `sads-backend`, `sads-nonweb`, `sads-qa-ship`) are
generated indexes whose references carry full copies of their member
sub-skills, so router + packs (8 headers) is self-contained. See [CHANGELOG.md](CHANGELOG.md) and
[HANDOFF.md](HANDOFF.md).


**Core behaviour, always on, scaled by track:** wherever SADS is
installed, the agent natively runs three modes, with depth set by the
ceremony track below (Fast = gates only, Standard = brief challenge +
review/gate, Full = complete machine) — **devil's advocate** before
building (challenge with evidence, never flatter, never obey blindly),
**red team** during the build and before shipping (attack its own work),
and **autopsy** after failure and as completion review (root cause, no
blame, no comfort) — and ends with an honest verdict: what is good, what
is not good, and why. You never have to ask for them; the commands below
only intensify them. On first use in a project the agent writes these
directions into that project's agent memory file so they persist —
append-only inside a `<!-- SADS:START -->` … `<!-- SADS:END -->` block
in canonical `AGENTS.md` (created if absent), after showing the owner
the exact block and asking; existing memory content is never
overwritten. Other harnesses' existing native files (`CLAUDE.md`,
`GEMINI.md`, `.cursor/rules/`) get, with permission, one pointer line
only — "Follow the SADS rules in AGENTS.md (canonical
`<!-- SADS:START -->` block)" — never a duplicate full block that
would drift (multi-harness split-brain guard). Ceremony scales by track (Fast fix/polish =
gates only; Standard build/redesign = brief challenge + review/gate; Full
start/workflow/ship = complete machine); accessibility/security/law/data
floors are never waived. Project archetypes (`web-site`,
`full-stack-app`, `api-backend`, `desktop-webview`,
`desktop-native-plugin`, `mobile-app`, `cli-or-automation`,
`print-docs`) set the
phases: Contract Lock (schema/RBAC/state/API/IPC contract) after
Roadmap for full-stack/api/desktop-webview/mobile; preview on a
framework-native `/_preview` route (static HTML only for static
sites; preview routes must 404 in production and carry noindex —
the Ship gate fails unguarded preview routes and built-output
preview leaks); Pivot/Re-baseline on mid-build requirement change; shared
token/helper changes re-verify earlier chunks. Source authority: security/law/official
standards > project conventions > architecture rules > reel/opinion tips.

**Non-Coder Director Protocol:** the owner directs product, not
code, so approval is never asked on a raw diff or jargon spec.
Every spec, Contract Lock, preview, chunk verdict, and gate/ship
report opens with four plain lines — **You will see/do · Data
saved · Why this way · What could break**. Before UI approval the
agent runs the app itself (zero build/console errors) and gives
the exact local URL/launch step plus a 3–5 bullet manual
click-test ("Click X → you should see Y; if not, tell me").
Before each chunk, major refactor, or Pivot it auto-checkpoints
the last verified state (git tag `sads-checkpoint-<phase>-<time>`,
recorded in BUILD-STATE); saying "rollback" or "আগের অবস্থায়
ফেরত নাও" restores that checkpoint — current work preserved on a
rescue branch first, no Git knowledge needed (git restores code,
not live data; data changes need their own tested backup).
Project memory carries **Do-Not-Repeat rules, max 10 bullets**,
from real failures in that project, read at session start.

**Self-update, daily check:** SADS changes often, so an old install
silently misses new skills and rules. Wherever SADS is installed, the
agent checks for updates at least once every 24 hours — at the first
SADS use in a session or project (never mid-task). Timing is
deterministic, not memory: `node "<sads-skill-dir>/scripts/sads-update-check.mjs"`
(scripts ship inside the installed `sads` skill folder; in this repo
that is `skills/sads/scripts/`; `<sads-skill-dir>` is resolved by the
deterministic Node resolver in the router, checking
`.agents/skills/sads`, `~/.agents/skills/sads`,
`~/.claude/skills/sads`, then `skills/sads` — never a literal
placeholder or disk hunt) reads
`~/.sads-last-check` (exit 0 = DUE, exit 1 = NOT_DUE, no network when not
due); only when DUE does it run `npx skills check` or compare `VERSION` against
this repo's `main`. If an update exists, it tells you what changed in
plain words and **asks your permission first**; it never updates on its
own. On yes it runs the update command below, verifies the new skill
count, and records the check; on no it waits 24 hours before asking
again. Offline or check failed: it notes it, carries on with your work,
and retries the next day.

**Scope, honestly:** the UI/UX domain skills (Tiers 1–3, most of the
library) are for web projects. Non-web archetypes (`api-backend`,
`desktop-native-plugin`, `mobile-app`, `cli-or-automation`) get
Tier 0 process orchestration, verification gates, backend/ship
skills, and dedicated `cli-tool-design` / `desktop-plugin-design` /
`mobile-ux-navigation-offline` / `fullstack-data-auth-contracts`
skills — not web design rules forced onto them, and not yet the
same domain depth web has.

### Commands

`/SADS [command] [target]` — optional shortcuts into the same router.
They pre-set the mode and starter skills; routing, conflict rules, and
the audit report still apply.

| Command | What it does |
| --- | --- |
| `/SADS audit <screen>` | Find problems, ranked. No edits. |
| `/SADS polish <element>` | Visual refinement only; structure untouched. |
| `/SADS redesign <section>` | Restructure allowed; content preserved; slop tells counted before/after. |
| `/SADS unslop <section>` | AI-slop audit: tell checklist by severity, direction previews you pick from, before/after count must drop. Plain phrases ("এটা slop", "ভালো না" about look/layout, "অন্য ডিজাইন") route here automatically after first SADS use; "ভালো না" about logic/performance routes to fix/audit instead. |
| `/SADS fix <problem>` | One named issue, smallest change (e.g. `/SADS fix card-in-card`). |
| `/SADS build <thing>` | New screen, component, or flow from scratch. |
| `/SADS check [target]` | Verify current output, pass/fail per check. No edits. |
| `/SADS challenge <request>` | Full devil's-advocate pass (always on; this intensifies it). |
| `/SADS autopsy <thing>` | Full autopsy pass (always on after failure/completion; this intensifies it). |
| `/SADS redteam <thing>` | Full red-team pass (always on before shipping; this intensifies it). |
| `/SADS explain <skill>` | Why a rule exists, in plain words. |
| `/SADS workflow <project>` | Chunked build: roadmap, questions, component preview, one section per approval gate. |
| `/SADS start [project]` | Orchestrator first run: new project = one-question-at-a-time interview with defaults, output `docs/PROJECT.md`; old project = scan first, ask only missing, break nothing. Then phases set by project archetype (Interview, Roadmap, Contract Lock where required, Preview, Chunk, Gate, Ship; Pivot on requirement change; preview framework-native `/_preview`, HTML only for static sites) — no skipping active phases. |

No command means normal routing; an unknown command falls back to
normal routing and says so.

Skills come from several sources, all logged in [SOURCES.md](SOURCES.md):
lessons distilled from short-form reels and shorts (extracted, rewritten in
our own words as reusable rules with checklists and verification steps — no
verbatim transcripts, no creator endorsement claimed); owner-curated skills
grounded in web standards (WAI-ARIA APG, WCAG 2.2 AA, Core Web Vitals,
production UI and backend practice); owner-requested process skills (the
three always-on modes, verification gates, chunked workflow, handoff/logs,
ship-safely); and merges of the owner's own earlier skills (`sps-cms` →
`cms-build`, `sps-seo` → `seo-build`, originals untouched).

Skills use the open Agent Skills format (`skills/<name>/SKILL.md` with
`name` + `description` frontmatter), so they work in any agent or harness
that supports skills — Claude Code, Codex, Cursor, Gemini CLI, Copilot,
Windsurf, OpenCode, Hermes, and others — with no harness-specific code.

**Loading protocol (progressive disclosure):** never load the full SADS library. Level 0 names/descriptions only → Level 1 router → Level 2 selected 3–6 sub-skill `SKILL.md` files → Level 3 `references/` only when applying in detail or resolving a conflict. Never bulk-read `skills/`; re-select per task.

## Install (one command)

Requires Node.js 22.20 or later. **One installer, one command** —
router + seven umbrella packs (8 headers, ~250 tokens/turn), each
pack's `references/` carrying its member sub-skills' full rules, so
the install is self-contained with no mid-task installs:

```bash
npx skills add SHAHID8142/shahid-aperio-design-skill --skill sads --skill sads-process --skill sads-foundations --skill sads-components --skill sads-flows --skill sads-backend --skill sads-nonweb --skill sads-qa-ship -g -y
```

Drop `-g` to install into the current project instead. Pack copies
are generated from the canonical sub-skills by
`scripts/build-umbrellas.py`; the checker fails if a copy is stale,
and updates replace the whole pack. Trade-off: the agent reads member
rules from pack references (one extra index hop) and a single
sub-skill is not triggered by name.

Advanced/optional only (not a second supported mode): granular
install registers router + all 127 sub-skills (~4.5k tokens/turn,
direct name triggers, router-bypass risk) via the interactive
picker `npx skills add SHAHID8142/shahid-aperio-design-skill -g`
(skipping the seven packs), or one skill via `--skill <name>`.
**Never install both** — a no-filter `-g -y` install takes all 135
folders (~4.8k tokens, duplicate triggers); if that happened, remove
one set. List without installing: `npx skills add
SHAHID8142/shahid-aperio-design-skill -l`.

## Update (one command)

Update only the skills that came from this repo:

```bash
npx skills update -g --source SHAHID8142/shahid-aperio-design-skill -y
```

Check whether updates exist without applying them:

```bash
npx skills check
```

## Manual install (no Node, any harness)

Copy any `skills/<name>/` folder into your agent's skills directory, for
example `~/.agents/skills/` (shared), `~/.claude/skills/` (Claude Code), or
your project's `.agents/skills/`. Update by copying the newer folder over it.
Agents that only read `AGENTS.md` can use the catalog in [AGENTS.md](AGENTS.md)
and open the linked `SKILL.md` when a task matches.

## Deterministic scripts

Prompt rules alone can become theatre compliance on weak models, so two
checks are scripts (no network, exit codes are the contract). They ship
inside the router skill (`skills/sads/scripts/` in this repo), so
`npx skills add` installs them into other projects; `<sads-skill-dir>`
is the installed folder containing the router `SKILL.md`, resolved
deterministically by the Node snippet in the router (checks
`.agents/skills/sads`, `~/.agents/skills/sads`,
`~/.claude/skills/sads`, `skills/sads`; never pass the literal
placeholder). Zero-
dependency Node (`.mjs`) — the same runtime the install already needs,
no Python:

- `node "<sads-skill-dir>/scripts/sads-gate.mjs" --project <project> --trust-project` (own project only; omit for untrusted repos — state check commands then fail unrun) — reads
  `docs/BUILD-STATE.md` (Phase/Archetype/Track/Checks/Evidence/Owner
  approval/Rollback/Live verified) **and checks facts the record cannot
  fake**: git HEAD + working-tree state (`git status --porcelain`),
  lockfile presence when a dependency manifest exists, and the declared
  check command actually run — but BUILD-STATE is untrusted input, so
  only allowlisted commands run by default (npm/pnpm/yarn/bun
  test|build|lint|typecheck, pytest, cargo test, go test, make test);
  anything else FAILS unrun unless the operator passes the exact
  command via `--allow-cmd "<cmd>"`. Approval parsing is strict
  (only `approved` passes; corrections/pending/not-approved FAIL;
  waived needs scope+risk+approver), Ship requires a structured
  approval record bound to full HEAD SHA, evidence is commit-bound
  (`Evidence commit:` 7–40 char SHA = HEAD, stale/short FAILS),
  preview evidence per archetype must name an artifact file that
  exists on disk, at Ship an unguarded `/_preview` route
  (no production 404 + noindex) or a preview page in built output
  FAILS, and an optional generated `.sads/state.json` mirror (BUILD-STATE
  is canonical; never hand-edit the mirror) must agree with it.
  Approval fields are a record, not identity proof — the owner's
  confirmation in chat/tool/CI is the approval event. Exit 0 = record and
  facts agree, exit 1 = advance blocked. It never replaces owner
  approval, and the record must never be edited just to make it pass.
- `node "<sads-skill-dir>/scripts/sads-steer.mjs" serve --project <project> [--target http://127.0.0.1:<dev-port>]` — `/SADS live` point-and-instruct overlay (dev/localhost only, token-guarded, CSP untouched) appending owner instructions to `.sads/steer.jsonl`; `list`/`claim`/`reply`/`resolve` manage the queue.
- `node "<sads-skill-dir>/scripts/sads-update-check.mjs"` — 24h timestamp gate in
  `~/.sads-last-check`; exit 0 = DUE (run the update check, ask owner,
  then `--record`), exit 1 = NOT_DUE (no network call).

## Skills

1 router + 127 sub-skills + 7 umbrella packs (135 skill folders).

> **`sads` — the router command.** Say `SADS` or `/SADS` and the agent
> routes to the matching sub-skills below and applies them together.
> Router: [skills/sads/SKILL.md](skills/sads/SKILL.md).

### Umbrella packs (generated, umbrella-mode install)

Each pack is a generated index; its `references/` carry full copies of
its member sub-skills (partition of all 126, exactly once), regenerated
by `scripts/build-umbrellas.py` and sync-verified by the checker.
Canonical sub-skills below remain the source of truth.

| Pack | Members | Covers |
| --- | --- | --- |
| [sads-process](skills/sads-process/SKILL.md) | 8 | Challenge, workflow, handoff, review, orchestrator |
| [sads-foundations](skills/sads-foundations/SKILL.md) | 33 | Tokens, colour, type, layout, motion, accessibility, content |
| [sads-components](skills/sads-components/SKILL.md) | 26 | Buttons, forms, menus, tables, overlays, search, media |
| [sads-flows](skills/sads-flows/SKILL.md) | 39 | Screens, states, dashboards, auth, commerce, CMS, SEO, booking |
| [sads-backend](skills/sads-backend/SKILL.md) | 11 | APIs, auth, data, payments, security, distributed systems |
| [sads-nonweb](skills/sads-nonweb/SKILL.md) | 5 | Print, mobile, CLI, desktop/plugin |
| [sads-qa-ship](skills/sads-qa-ship/SKILL.md) | 4 | Verification gates, testing, CI/observability, ship |

### Tier 0: Process (10 skills)

| Skill | What it does | Source |
| --- | --- | --- |
| [devils-advocate](skills/devils-advocate/SKILL.md) | Challenge before building: no flattery, no blind obedience; steelman the opposite, evidence, category of wrong, better alternative, owner decides, then commit. | Owner request, 2026-12-25 |
| [autopsy](skills/autopsy/SKILL.md) | Root-cause dissection after failure: what died, timeline, cause vs symptom, evidence, fix list with recurrence guards; no blame, no comfort blanket. | Owner request, 2026-12-25 |
| [red-team](skills/red-team/SKILL.md) | Adversarial attack before abusers: attacker/abuser/confused-user personas, replayable exploit paths, severity, proof, mitigations. | Owner request, 2026-12-25 |
| [verification-gates](skills/verification-gates/SKILL.md) | Hard gates every chunk: evidence before claims (official docs checked, no training-data versions), latest-stable + dependency audit, pinned deps + lockfile, small files, checks run with output shown, atomic commits, rollback named, no self-approved gate. | Owner request, 2026-12-25 |
| [ai-code-review-pipeline](skills/ai-code-review-pipeline/SKILL.md) | AI reviewer on every PR, prompted for architecture not syntax, merge gated on review, human decides. | The Faction Group LLC reel, 2026-06-06 |
| [chunked-build-workflow](skills/chunked-build-workflow/SKILL.md) | Build in approved chunks, never one leap: roadmap, questions, component preview reused as-is, one section finished + audited + break-tested per approval gate. | Owner request, 2026-12-25 |
| [agent-handoff-and-logs](skills/agent-handoff-and-logs/SKILL.md) | Multi-agent continuity: append-only log, decisions, build-state, handoff packet, sign-off, verified resume, same-chunk change propagation to docs, hot/warm/cold log archiving — next agent starts exactly where the last stopped, cheaply. | Owner request, 2026-12-25 |
| [orchestrator-first-run](skills/orchestrator-first-run/SKILL.md) | SADS Orchestrator entry: first-run interview (one question, defaults, never blocks) or old-project scan (report found, ask missing, overwrite nothing), then a phase state machine (phases set by archetype, no skipping active phases) with checkable exit checks a low-end model can follow. | Owner request, 2026-12-25 |
| [testing-qa-automation](skills/testing-qa-automation/SKILL.md) | Testing that catches regressions: pyramid, fixtures, flaky control, honest coverage, CI gates. | Owner request, 2026-12-25 |
| [live-steer](skills/live-steer/SKILL.md) | `/SADS live` point-and-instruct: owner clicks an element/section in the dev browser and writes the instruction in Bangla/plain words (fix/add-above/add-below/remove/replace/style); agent gets the exact target via append-only `.sads/steer.jsonl` (open→claimed→replied→resolved). Not variant generation. Dev/localhost only, CSP never weakened; plain HTML + Vite dev claimed. | Owner request, 2026-12-25 |

### Tier 1: Foundations (35 skills)

| Skill | What it does | Source |
| --- | --- | --- |
| [design-tokens](skills/design-tokens/SKILL.md) | Colour roles by job, spacing and type scales, nested radius rule, two-layer tinted shadow elevation, dark-mode surfaces. | Design Motion reels, 2026-11-11 + 2026-11-16 |
| [elevation-shadow-system](skills/elevation-shadow-system/SKILL.md) | One light source for every shadow: drop/blur elevation scale (card/menu/dialog), lighter as it rises, values in tokens. | Design Motion reel, 2026-12-23 |
| [container-discipline](skills/container-discipline/SKILL.md) | Stop card-under-card nesting: two-visible-container budget, earn every border/fill/shadow, flatten with spacing, dividers, and type, padding math at 375px. | Owner request, 2026-12-25 |
| [component-reference](skills/component-reference/SKILL.md) | Reference-first components: study Radix/shadcn/MUI/APG, extract state/keyboard/ARIA aspect checklist, adapt concept to project tokens, licence check, no whole-library import for one button. | Owner request, 2026-12-25 |

**Owner reference libraries:** ask the agent for references/animation libraries and it shows the owner's nine: Osmo (Webflow/GSAP effects), OrbUI (AI-interface motion), Originkit (free animated gallery), beUI (React/Next/RN animated components), Transitions.dev (transition recipes), Bencho (React micro-interactions), affectUI (AI/SaaS React UI), BoardUI (dashboard design system), HorizonX (UI kits/shaders/mockups). Full links + use per library: [skills/component-reference/references/do-and-dont.md](skills/component-reference/references/do-and-dont.md). Verify live + licence/plan before copying; several are paid/Pro.
| [color-system](skills/color-system/SKILL.md) | 60-30-10 proportions, accent counted, tinted greys, blur test, WCAG contrast ratios for text, icons, borders, placeholders. | Design Motion reels, 2026-11-20 + 2026-11-14 |
| [gradient-color](skills/gradient-color/SKILL.md) | Gradients that keep their colour: interpolate in OKLCH, choose the hue path, fall back to sRGB, check contrast throughout. | Design Motion reel, 2026-12-03 |
| [font-choice](skills/font-choice/SKILL.md) | Choosing UI typefaces. Font from the product's world, actually loaded, one family two weights, tabular numbers. | Design Motion reels, 2026-11-02 + 2026-10-30 |
| [typography-scale](skills/typography-scale/SKILL.md) | One ratio type scale, few sizes, 45–75 character lines, line height shrinking as size grows, left-aligned body. | Design Motion reels, 2026-11-25 + 2026-11-28 |
| [icon-system](skills/icon-system/SKILL.md) | One icon set per product, chosen for character, stroke matched to font weight, style means state, sizes on a grid. | Design Motion reel, 2026-12-04 |
| [whitespace-proximity](skills/whitespace-proximity/SKILL.md) | Place white space so grouping is obvious: labels tight to fields, headings to their section, captions to their image, space before boxes. | Design Motion reel, 2026-12-18 |
| [alignment-edges](skills/alignment-edges/SKILL.md) | Align edges so screens look deliberate: one main edge, exact or clearly offset, spacing-grid edges, numbers right and text left. | Design Motion reel, 2026-12-16 |
| [rule-of-thirds-layout](skills/rule-of-thirds-layout/SKILL.md) | Compose with thirds instead of dead-center halves: subject on an intersection, 1/3 + 2/3 splits, look room, centered only when symmetry is the point. | Design Motion reel, 2026-12-18 |
| [layout-grid-system](skills/layout-grid-system/SKILL.md) | Page layout 768px to ultrawide. Container max-widths, breakpoint scale, grid tracks, no body overflow-x. | Owner-curated (Web Standards), 2026-12-20 |
| [mobile-layout](skills/mobile-layout/SKILL.md) | Responsive and phone layouts. Tables to cards under 640px, no iOS zoom, thumb targets, safe areas, 375px test. | Design Motion reels, 2026-10-22 + 2026-10-19 |
| [app-shell-navigation](skills/app-shell-navigation/SKILL.md) | App shells, sidebars, top navbars, breadcrumbs. Landmarks, skip link, aria-current, flat nav, mobile drawer/bottom tabs. | Owner-curated (Web Standards), 2026-12-20 |
| [motion-and-microinteractions](skills/motion-and-microinteractions/SKILL.md) | UI transitions and micro-feedback. Duration/easing tokens, compositor properties, reduced motion. | Owner-curated (Web Standards), 2026-12-20 |
| [ux-laws](skills/ux-laws/SKILL.md) | Classic UX laws as concrete rules: Jakob, Hick, Miller, Gestalt grouping, Serial Position, Fitts. | Strategy Fox reel, extracted 2026-12-20 |
| [human-texture](skills/human-texture/SKILL.md) | Deliberate grain/hand-mark imperfection so work reads human-made, not AI-clean. | Denny Kurien reel, extracted 2026-12-20 |
| [unslop-audit](skills/unslop-audit/SKILL.md) | Central AI-slop tell checklist with severity, grep/visual detection, 2–3 direction previews the owner picks, before/after gate (count must drop, S1 = 0). | Owner request, 2026-12-25 |
| [footer-and-site-chrome](skills/footer-and-site-chrome/SKILL.md) | Public header/footer, link columns, newsletter, legal bar, mobile collapse. | Owner-curated (Web Standards), 2026-12-20 |
| [dark-mode-craft](skills/dark-mode-craft/SKILL.md) | Dark elevation by lightness, desaturated accents, zero-flash theme, media adaptation. | Owner-curated (Web Standards), 2026-12-20 |
| [ux-microcopy-and-labels](skills/ux-microcopy-and-labels/SKILL.md) | Verb+noun labels, blame-free errors, one vocabulary, unambiguous formatting. | Owner-curated (Web Standards), 2026-12-20 |
| [keyboard-and-focus-system](skills/keyboard-and-focus-system/SKILL.md) | Focus-visible, tab order, roving tabindex, SPA focus, safe shortcuts. | Owner-curated (Web Standards), 2026-12-20 |
| [rtl-bidi-layout](skills/rtl-bidi-layout/SKILL.md) | Right-to-left mirroring, logical properties, icon flip rules, digit/punctuation discipline. | Unslop (CC BY 4.0) + Impeccable + Hallmark audit, 2026-12-20 |
| [cjk-typography](skills/cjk-typography/SKILL.md) | Chinese/Japanese/Korean type: loaded script family, leading, line-break and punctuation rules. | Unslop (CC BY 4.0) audit, 2026-12-20 |
| [accessibility-audit](skills/accessibility-audit/SKILL.md) | WCAG 2.2 AA end-to-end audit: keyboard walk, focus, contrast, targets, dragging alternatives, extremes. | Owner-curated (gap research), 2026-12-24 |
| [information-architecture](skills/information-architecture/SKILL.md) | Navigation structure: task grouping, predictive labels, wayfinding, breadcrumbs, mega menus, findability testing. | Owner-curated (gap research), 2026-12-24 |
| [internationalization](skills/internationalization/SKILL.md) | Locale system: formats, pluralisation, text expansion, translation workflow, global names/addresses. | Owner-curated (gap research), 2026-12-24 |
| [content-design](skills/content-design/SKILL.md) | Words as system: one vocabulary, voice/tone, reading level, copy patterns for error/empty/success. | Owner-curated (gap research), 2026-12-24 |
| [human-copywriting-seo](skills/human-copywriting-seo/SKILL.md) | Human page/article copy, English + Bangla: specificity, voice, intent-matched honest SEO, title/meta, anti-slop pass. | Owner file audited/enhanced, 2026-12-25 |
| [design-system-governance](skills/design-system-governance/SKILL.md) | System governance: component ownership/API, versioning, deprecation, docs, contribution, adoption. | Owner-curated (gap research), 2026-12-24 |
| [research-and-testing](skills/research-and-testing/SKILL.md) | Evidence for decisions: usability tests, heuristic evaluation, UX analytics, findings by impact. | Owner-curated (gap research), 2026-12-24 |
| [print-design](skills/print-design/SKILL.md) | Press-ready print design: CMYK, bleed, safe area, resolution, PDF/X, proofing. | Owner request, 2026-12-25 |
| [existing-project-token-sync](skills/existing-project-token-sync/SKILL.md) | Existing projects: extract tokens/components before section work, canonical vs drift, seam screenshot, no stealth restyle. | Owner request, 2026-12-25 |
| [bangla-typography](skills/bangla-typography/SKILL.md) | Bangla text: proven font loading, matra-safe leading, conjuncts, mixed script/digits, subsetting. | Owner request, 2026-12-25 |

### Tier 2: Components & Interactions (26 skills)

| Skill | What it does | Source |
| --- | --- | --- |
| [avatar-system](skills/avatar-system/SKILL.md) | Hashed-initial fallback, shape by entity, 30% stacks +N, status dot, 24/32/40/64 scale. | Design Motion reel, 2026-12-25 |
| [button-rules](skills/button-rules/SKILL.md) | 44px target, action labels, one primary per screen, loading without jump, visible focus, disabled explains why. | Design Motion reel, 2026-11-08 |
| [form-inputs](skills/form-inputs/SKILL.md) | Visible label, 44px height, 16px text, real focus ring, 3:1 border, errors after blur, right keyboard. | Design Motion reel, 2026-11-18 |
| [mobile-keyboard-inputs](skills/mobile-keyboard-inputs/SKILL.md) | Phone keyboard adapts per field: email @ keys, phone pad, decimal pad, calculator keypad for calculation fields. | Owner request, 2026-12-24 |
| [search-bar-obvious](skills/search-bar-obvious/SKILL.md) | Make a search field instantly recognisable as search: magnifier, scoped placeholder, visible shortcut, live results, clear + Escape order. | Design Motion reel, 2026-12-19 |
| [command-palette](skills/command-palette/SKILL.md) | Cmd+K palettes and launchers. Cached results first, progress hairline, action bar, second palette. | Design Motion reel, 2026-10-14 |
| [toolbar-choices](skills/toolbar-choices/SKILL.md) | Hick's law toolbars: 3–5 daily tools, one accent, word under every icon, rare tools behind More, expert shortcuts. | Design Motion reel, 2026-11-13 |
| [tree-navigation](skills/tree-navigation/SKILL.md) | File trees and hierarchies. 16px indent, guide lines, keyboard support, deep-link reveal. | Design Motion reel, 2026-10-16 |
| [tabs-and-disclosure](skills/tabs-and-disclosure/SKILL.md) | In-page tabs, segmented controls, accordions, disclosures. APG keys, URL tab state. | Owner-curated (Web Standards), 2026-12-20 |
| [modals-and-drawers](skills/modals-and-drawers/SKILL.md) | Dialogs, confirmations, drawers, bottom sheets. Focus trap/restore, Escape, unsaved warnings, destructive defaults. | Owner-curated (Web Standards), 2026-12-20 |
| [menus-and-popovers](skills/menus-and-popovers/SKILL.md) | Dropdown/overflow/context menus, popovers, tooltips. Pattern separation, collision positioning, APG keys, WCAG 1.4.13. | Owner-curated (Web Standards), 2026-12-20 |
| [toast-feedback](skills/toast-feedback/SKILL.md) | Toasts people actually read: readable timers, one position, stack of three, Undo in the toast, blocking errors inline. | Design Motion reel, 2026-12-15 |
| [status-badges](skills/status-badges/SKILL.md) | Four status meanings, tinted badges, icon per status, state not verb, quieter than the row name. | Design Motion reel, 2026-11-23 |
| [table-density](skills/table-density/SKILL.md) | Density presets that work: row height, padding, and font size coupled, three presets, tables never forms, saved per user and per view. | Design Motion reel, 2026-12-06 |
| [table-row-actions](skills/table-row-actions/SKILL.md) | Three icon actions visible per row, rest in overflow menu, tooltip and accessible name on every icon. | ReUI reel, 2026-12-19 |
| [data-grid-focus](skills/data-grid-focus/SKILL.md) | Escape closes popups and restores the same cell, arrow keys keep working, destructive dialogs default to Cancel. | ReUI reel, 2026-12-14 |
| [honest-charts](skills/honest-charts/SKILL.md) | Dashboards and analytics charts. Bars from zero, labelled axes, annotated events. | Design Motion reel, 2026-10-17 |
| [booking-calendar](skills/booking-calendar/SKILL.md) | Taken days unpickable, times listed per day, selection stated in words, timezone explicit, light and dark. | ReUI reel, 2026-12-18 |
| [ai-composer](skills/ai-composer/SKILL.md) | AI chat inputs. Focus ring, send wakes with content, grows with text, attachments in place, send becomes stop. | Design Motion reel, 2026-10-16 |
| [voice-recording](skills/voice-recording/SKILL.md) | Voice notes and hold-to-act. Hold records, slide cancels, loud state, accessible alternative. | Design Motion reel, 2026-10-14 |
| [media-and-file-upload](skills/media-and-file-upload/SKILL.md) | Uploads and media rendering. Dropzone+picker, queue progress, CLS-proof images, alt/loading priorities. | Owner-curated (Web Standards), 2026-12-20 |
| [pricing-tables](skills/pricing-tables/SKILL.md) | Pre-signup pricing cards, truthful billing toggle, comparison matrix, FAQ. | Owner-curated (Web Standards), 2026-12-20 |
| [bulk-actions-and-selection](skills/bulk-actions-and-selection/SKILL.md) | Multi-row selection, tri-state select-all, cross-page banner, bulk bar, partial-failure handling. | Owner-curated (Web Standards), 2026-12-20 |
| [gesture-and-drag-controls](skills/gesture-and-drag-controls/SKILL.md) | Drag/slider robustness: cancellation, second pointer, scroll axis, keyboard parity. | Impeccable audit, 2026-12-20 |
| [image-code-treatments](skills/image-code-treatments/SKILL.md) | Code-rendered image treatments within a canvas pixel budget. | Unslop (CC BY 4.0) audit, 2026-12-20 |
| [combobox-date-picker](skills/combobox-date-picker/SKILL.md) | Combobox and date-picker components: ARIA, keyboard, async options, date rules. | Owner request, 2026-12-25 |

### Tier 3: Screens, States & Flows (37 skills)

| Skill | What it does | Source |
| --- | --- | --- |
| [state-management](skills/state-management/SKILL.md) | Every state designed (loading/empty/partial/stale/offline/conflict/permission) and state ownership (URL/server/client/storage), one source of truth. | Owner request, 2026-12-24 |
| [perceived-performance](skills/perceived-performance/SKILL.md) | Optimistic updates for safe actions, pending marks, quiet retry with visible rollback, skeletons matching real content. | Design Motion reels, 2026-11-22 + 2026-11-06 |
| [error-and-recovery-states](skills/error-and-recovery-states/SKILL.md) | 404/403/500, error boundaries, offline, timeouts, session expiry. Isolated failures, three-part copy, recovery actions. | Owner-curated (Web Standards), 2026-12-20 |
| [blank-page](skills/blank-page/SKILL.md) | Editors and empty states. Focus in title, chrome on hover, one hint, starting points fold away. | Design Motion reel, 2026-10-26 |
| [filtering-and-pagination](skills/filtering-and-pagination/SKILL.md) | Faceted filters, sorting, chips, pagination/load-more, URL state sync. | Owner-curated (Web Standards), 2026-12-20 |
| [form-flows-and-validation](skills/form-flows-and-validation/SKILL.md) | Whole-form layout, grouping, wizards, error summaries, dirty-state save/discard. | Owner-curated (Web Standards), 2026-12-20 |
| [dashboard-overview](skills/dashboard-overview/SKILL.md) | Project/deployment overviews. Status dot plus word, last shipped, one primary, card actions in overflow. | Design Motion reel, 2026-11-01 |
| [billing-page](skills/billing-page/SKILL.md) | Subscription billing. Next charge first, card warnings, prorated changes, plain cancel. | Design Motion reel, 2026-10-28 |
| [money-screens](skills/money-screens/SKILL.md) | Balance largest, signed transactions, confirmation repeats recipient/amount/arrival, pending-to-complete status, freeze on card screen. | Design Motion reel, 2026-11-09 |
| [share-dialog-safety](skills/share-dialog-safety/SKILL.md) | Share dialogs as security screens: people and link access separated, role per person, owner locked, public access warned. | Design Motion reel, 2026-12-08 |
| [first-run-onboarding](skills/first-run-onboarding/SKILL.md) | Signup and activation. One question, few steps, end at the core action, no tours. | Design Motion reel, 2026-10-24 |
| [permission-prompts](skills/permission-prompts/SKILL.md) | System permission asks. After the relevant action, pre-prompt context, one real shot. | Design Motion reel, 2026-10-21 |
| [honest-promotions](skills/honest-promotions/SKILL.md) | Discounts without dark patterns: real reference prices, countdowns that end, stock counts that move. | Design Motion reel, 2026-11-27 |
| [landing-hero-and-conversion](skills/landing-hero-and-conversion/SKILL.md) | Marketing hero: above-fold message, real proof, one primary CTA, fast LCP. | Owner-curated (Web Standards), 2026-12-20 |
| [auth-and-login-screens](skills/auth-and-login-screens/SKILL.md) | Sign-in/up, reset, OTP/2FA, passkey/OAuth; password-manager friendly, enumeration-safe. | Owner-curated (Web Standards), 2026-12-20 |
| [notifications-and-activity-feeds](skills/notifications-and-activity-feeds/SKILL.md) | Bell popover, inbox, unread triage, deep-linked items, activity feeds. | Owner-curated (Web Standards), 2026-12-20 |
| [product-cards-and-pdp](skills/product-cards-and-pdp/SKILL.md) | Product cards/PDP: uniform ratios, labelled variants, keyboard gallery, sticky add-to-cart. | Owner-curated (Web Standards), 2026-12-20 |
| [cart-and-checkout-flow](skills/cart-and-checkout-flow/SKILL.md) | Cart + guest checkout, early costs, promo disclosure, Pay-total button, confirmation. | Owner-curated (Web Standards), 2026-12-20 |
| [print-and-invoice-views](skills/print-and-invoice-views/SKILL.md) | Printable invoices/receipts: @page A4/Letter, chrome stripped, break control. | Owner-curated (Web Standards), 2026-12-20 |
| [redesign-preservation](skills/redesign-preservation/SKILL.md) | Redesign without loss: scope triage, preservation, before/after inventory diff. | Unslop (CC BY 4.0) + Hallmark audit, 2026-12-20 |
| [email-design](skills/email-design/SKILL.md) | Email templates that survive mail clients, images-off readable. | Impeccable audit, 2026-12-20 |
| [web-performance-budget](skills/web-performance-budget/SKILL.md) | Bundle discipline with a measured initial-JavaScript ceiling. | Impeccable audit, 2026-12-20 |
| [imagery-and-proof-slots](skills/imagery-and-proof-slots/SKILL.md) | Imagery/proof slot planning: always renders, capped empties, photo budget. | Hallmark audit, 2026-12-20 |
| [page-anatomy-by-job](skills/page-anatomy-by-job/SKILL.md) | Job-led page anatomy: placement, native sections, matching close. | Hallmark audit, 2026-12-20 |
| [anti-template-rotation](skills/anti-template-rotation/SKILL.md) | Anti-template rotation across consecutive builds. | Hallmark audit, 2026-12-20 |
| [brand-truth-verification](skills/brand-truth-verification/SKILL.md) | Brand truth: safe fetch, mechanical extraction, dated cache. | Hallmark audit, 2026-12-20 |
| [comp-before-build](skills/comp-before-build/SKILL.md) | Comp-before-build direction approval. | Hallmark audit, 2026-12-20 |
| [page-shape-vocabulary](skills/page-shape-vocabulary/SKILL.md) | Page-shape vocabulary instead of hero-features-footer reflex. | Hallmark audit, 2026-12-20 |
| [data-visualization-deep](skills/data-visualization-deep/SKILL.md) | Chart choice by question, honest scales, annotation, small multiples, table pairing. | Owner-curated (gap research), 2026-12-24 |
| [search-ux-deep](skills/search-ux-deep/SKILL.md) | Search system: autocomplete, ranking, zero-results recovery, synonyms, facets, analytics. | Owner-curated (gap research), 2026-12-24 |
| [ai-ux-patterns](skills/ai-ux-patterns/SKILL.md) | Trustworthy AI: sources/citations, confidence, streaming, approval, undo, scope, labelling. | Owner-curated (gap research), 2026-12-24 |
| [collaboration-multiplayer](skills/collaboration-multiplayer/SKILL.md) | Shared work: presence, cursors, conflicts, locking, version history, comments, offline merge. | Owner-curated (gap research), 2026-12-24 |
| [trust-and-ethics](skills/trust-and-ethics/SKILL.md) | Anti-dark-pattern audit: symmetric consent, easy cancel, honest pricing, data/delete honesty. | Owner-curated (gap research), 2026-12-24 |
| [paywall-and-upgrade-flows](skills/paywall-and-upgrade-flows/SKILL.md) | Paywalls that convert honestly: value first, plain terms, limits warned, dignified downgrade. | Owner-curated (gap research), 2026-12-24 |
| [settings-admin-crud](skills/settings-admin-crud/SKILL.md) | Settings and admin CRUD screens: list-detail, dirty state, danger zone, audit. | Owner request, 2026-12-25 |
| [privacy-consent](skills/privacy-consent/SKILL.md) | Privacy and consent implementation: consent gating, data rights, retention, deletion. | Owner request, 2026-12-25 |
| [mobile-ux-navigation-offline](skills/mobile-ux-navigation-offline/SKILL.md) | Mobile navigation/gestures, safe areas, keyboard, permission denial, offline queue and sync honesty. | Owner request, 2026-12-25 |

### Tier 4: Whole-Builds & Backend Systems (19 skills)

| Skill | What it does | Source |
| --- | --- | --- |
| [app-security-hardening](skills/app-security-hardening/SKILL.md) | Anti-clone hardening: server-side logic, no secrets/source maps in bundle, rate-limited APIs. | Spillin AI reel, 2026-12-20 |
| [booking-system-build](skills/booking-system-build/SKILL.md) | Build a booking system end to end: owner interview spec, slot flow, database double-booking guard, reminders, abuse caps. | Professor Glitch reel, 2026-12-20 |
| [mobile-app-build](skills/mobile-app-build/SKILL.md) | Build a mobile app without the usual traps: scope/platform, auth, offline/sync, push, permissions, store billing and review, privacy labels, performance, fragmentation, states, release. | Owner request + store-policy research, 2026-12-25 |
| [backend-for-frontend](skills/backend-for-frontend/SKILL.md) | One backend per frontend over shared services: shaped responses per client, no over-fetch, teams decoupled. | CodeCupps reel, 2026-12-15 |
| [payment-idempotency-and-ledger](skills/payment-idempotency-and-ledger/SKILL.md) | No double charges: idempotency keys, append-only payment ledger, signed webhook ingestion, reconciliation. | KodeKloud reel, 2026-05-27 |
| [login-bot-defence](skills/login-bot-defence/SKILL.md) | Filter credential-stuffing traffic before bcrypt: fingerprint + device trust tiers, CAPTCHA for the borderline. | KodeKloud reel, 2026-10-15 |
| [database-indexing-and-query-performance](skills/database-indexing-and-query-performance/SKILL.md) | Indexes before full-table scans bite: query-shaped indexes, EXPLAIN checks, slow-query logging, pagination. | The Faction Group LLC reel, 2026-08-30 |
| [rest-api-design](skills/rest-api-design/SKILL.md) | Predictable REST APIs: resources not actions, honest status codes, consistent errors and formats, careful change. | Cloud X Berry reel, 2026-10-14 |
| [cms-build](skills/cms-build/SKILL.md) | Client-editable CMS on own hosting: collections, real uploads (never URL-only image fields), media library, auth/roles, draft/preview/publish/rollback, settings, inquiries, SEO, tested backups. | Owner repo sps-cms, merged+fixed 2026-12-25 |
| [ship-safely](skills/ship-safely/SKILL.md) | Unknown-unknowns launch protection: decisions the owner didn't know existed surfaced with defaults+costs, environments/secrets, domain/DNS/SSL, hosting, restore-tested backups, migrations, monitoring/alerts, privacy/legal/SEO, payments test→live proof, email SPF/DKIM/DMARC, storage/jobs, rehearsed rollback, cost caps, exit plan, launch checklist + first-week watch — plain language throughout. | Owner request + launch-readiness research, 2026-12-25 |
| [seo-build](skills/seo-build/SKILL.md) | SEO to current Google systems: eligibility first, canonical/hreflang/sitemap/robots, people-first content/E-E-A-T, supported structured data only, CWV field data, GBP/local, Search Console striking-distance, AI Overviews honesty, spam-policy guardrails — merged/improved from sps-seo + 21 reels. | Owner sps-seo v1.5.0 + Google guidance + reels, 2026-12-25 |
| [database-schema-migrations](skills/database-schema-migrations/SKILL.md) | Database schema and safe migrations: constraints, expand-contract, backfill, rollback. | Owner request, 2026-12-25 |
| [backend-auth-rbac](skills/backend-auth-rbac/SKILL.md) | Backend authentication and authorisation: sessions, RBAC, multi-tenant isolation, audit. | Owner request, 2026-12-25 |
| [cicd-observability](skills/cicd-observability/SKILL.md) | CI/CD and observability: pipelines, environments, logs, metrics, alerts. | Owner request, 2026-12-25 |
| [saga-distributed-workflows](skills/saga-distributed-workflows/SKILL.md) | Multi-service consistency: local steps with compensating actions run in reverse on failure; compensation is not rollback. | CodeCupps reel, 2026-12-17 |
| [database-scaling-and-sharding](skills/database-scaling-and-sharding/SKILL.md) | Database outgrowing one server: cheaper rungs first (indexes, cache, replicas, partitioning), then sharding with shard key/router, hot-shard and cross-shard costs; replication copies, sharding splits. | CodeCupps reel, 2026-11-16 |
| [cli-tool-design](skills/cli-tool-design/SKILL.md) | CLI tools: args/subcommands, --help as preview, exit codes, stdout/stderr, --json, dry-run, config precedence, packaging. | Owner request, 2026-12-25 |
| [desktop-plugin-design](skills/desktop-plugin-design/SKILL.md) | Desktop apps/plugins: host API compat, sandbox/permissions, IPC validation, lifecycle, persistence/migration, signing/auto-update, store rules. | Owner request, 2026-12-25 |
| [fullstack-data-auth-contracts](skills/fullstack-data-auth-contracts/SKILL.md) | Contract Lock before UI: schema/ERD, RBAC matrix, state transitions, API/IPC contract, contract tests. | Owner request, 2026-12-25 |

## How a new skill is added

**From a reel/short:**

1. A single link from the owner is a complete instruction: it is decoded,
   extracted, conflict-checked against existing skills, and triaged
   (NEW / MERGE / SKIP). Queued links live in [PENDING.md](PENDING.md);
   the nightly run processes the complete inbox without waiting for a
   per-batch approval (owner rule, 2026-12-24).
2. Caption, transcript, and on-screen text are extracted where possible;
   what could not be read is stated plainly, never invented.
3. Claims are fact-checked before trusting. Mistakes or incomplete
   information are flagged to the owner with enhancement proposals;
   nothing wrong is copied silently. Similar lessons merge into the
   existing skill as an enhanced version.
4. The lesson is rewritten as `SKILL.md` + `references/do-and-dont.md`
   and logged in [SOURCES.md](SOURCES.md) with creator, date, and link.

**Owner-curated (web standards):**

1. Scoped around a real UI/UX gap in the collection.
2. Grounded in WAI-ARIA APG, WCAG 2.2 AA, Core Web Vitals, and production
   standards; no fabricated video links or creator credits.
3. Written in the same `SKILL.md` + `references/do-and-dont.md` format and
   logged in [SOURCES.md](SOURCES.md) as `Owner-curated (Web Standards)`.

Either way, after editing any sub-skill regenerate the umbrella packs
(`python3 scripts/build-umbrellas.py`), and the final gate is the same:
`python3 scripts/check-skills.py --strict` must pass with 0 errors and
0 warnings before committing (it verifies skill counts, tier placement,
pool reachability, bundle size, required sections, and that every
generated umbrella copy matches its canonical sub-skill). Reels that could not yet be extracted are tracked in
[PENDING.md](PENDING.md).

## License

Licensed under the Apache License 2.0. See [LICENSE](./LICENSE) and
[NOTICE](./NOTICE).

The license applies to this repository's original rewritten rules,
checklists, examples, and scripts. Selected skills distill general UI/UX
principles inspired by public educational reels, shorts, and web
standards; [SOURCES.md](./SOURCES.md) credits the third-party creators
whose lessons inspired specific skills. No verbatim transcripts, creator
media, or proprietary brand assets are redistributed, and no endorsement
or partnership with any credited creator is claimed.

If you are a credited creator and want an attribution updated or a
reference removed, open a GitHub issue and it will be acted on promptly.

