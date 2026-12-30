---
name: orchestrator-first-run
description: SADS first run: interview new projects, scan old ones, set archetype/track/phase. Use on /SADS start or first use.
---

# Orchestrator first run

Tier 0 process owner for **pre-build setup**: detect new vs old vs recorded
phase, interview/scan, classify archetype & ceremony track, lock contracts, and
enforce phase entry/exit order. Reference: [references/do-and-dont.md](references/do-and-dont.md).

## When to use

**Use when:**
- `/SADS start`, or first SADS use in any project (new or existing).
- One-line idea with no `docs/PROJECT.md` or no phase in `docs/BUILD-STATE.md`.
- Mid-build Pivot/Re-baseline requiring updated scope, archetype, or contract.

**Do NOT use when:** `docs/PROJECT.md` + recorded phase exist without a Pivot
(continue via `chunked-build-workflow`); resuming another session (read records
via `agent-handoff-and-logs`); single fix/polish; end-user onboarding
(`first-run-onboarding`).

## Rules

1. **Detect before asking.** Silently check `docs/PROJECT.md`,
   `docs/BUILD-STATE.md`, existing code/docs, and git history. Empty = new
   interview (rule 2); existing code/docs = read-only scan (rule 4, plus mandatory
   `existing-project-token-sync` before UI edits); recorded phase = resume
   directly via `agent-handoff-and-logs`. Never ask what the folder answers.
2. **New project interview — one question at a time.** Plain language, owner's
   language where known, one question per message with a recommended safe
   default. Order: (a) **what + archetype** (`web-site`, `full-stack-app`,
   `api-backend`, `desktop-webview`, `desktop-native-plugin`, `mobile-app`,
   `cli-or-automation`, `print-docs`; CRM/SaaS/dashboard = `full-stack-app`,
   phone app = `mobile-app`, Tauri/Electron = `desktop-webview`, host plugin =
   `desktop-native-plugin`); (b) why; (c) users; (d) deploy target; (e) budget
   & timeline; (f) content ready or placeholders; (g) design taste; (h) who
   edits content/backend post-launch. Stop at 8 answered/defaulted.
3. **Unknowns never block.** "Don't know" adopts the recommended default, logged
   `default taken, owner can change` in `docs/PROJECT.md` and `docs/DECISIONS.md`.
   Never invent prices, testimonials, or credentials; label placeholders.
4. **Old project: scan first, break nothing.** Read file tree, docs, manifests,
   git log/status, design tokens, and deploy config; report stack, existing
   surfaces, unfinished work, and risks plainly; ask only missing questions.
   **Never** rename, reformat, or refactor during scan. Seed only missing `docs/`
   record files (`agent-handoff-and-logs`), marking guesses
   `inferred from scan — owner to confirm`.
5. **Interview output is `docs/PROJECT.md`.** Record archetype, ceremony track
   (`Fast`/`Standard`/`Full`), answers, defaults, and open questions. Open with
   the plain-language `Summary:` from the 5-Line Director Card (`sads` router) —
   never ask the owner to approve a raw diff or schema. Rewrite if the owner
   cannot restate it.
6. **Phase state machine (no skipping active phases).**
   **Interview → Roadmap → Contract Lock (where required) → Preview → Chunk →
   Gate → Ship**, with **Pivot** enterable from any chunk. Record `Phase:` and
   `Archetype:`/`Track:` in `docs/BUILD-STATE.md`. Advance only when the phase
   exit check passes (rule 9); explicit owner waiver + risk required (floors —
   accessibility, security, law, data safety — never waived). If records and
   files disagree, trust verified files and update the record.
7. **Archetype rules, Contract Lock & `/_preview` guard.**
   - **Mandatory Contract Lock** after Roadmap before UI/endpoint/preview code:
     `full-stack-app`, `api-backend`, `desktop-webview`, `mobile-app` (schema/ERD,
     RBAC, state transitions, API/IPC via `fullstack-data-auth-contracts`);
     `desktop-native-plugin` (host SDK/API version, entry points, command IDs,
     thread/UI limits); `print-docs` (trim, bleed, CMYK profile, fonts, imposition).
     `web-site` locks only if accounts/records exist; `cli-or-automation` locks
     command/input contract in preview.
   - **Preview form by archetype:** framework web / `desktop-webview` uses a
     dev-only `/_preview` route rendering a **Project-Scoped Living Style &
     Component Sheet** (static HTML only for static sites); `api-backend` =
     contract + sample requests/responses; `cli-or-automation` = `--help` +
     dry-run/idempotency; `desktop-native-plugin` = host mock; `mobile-app` =
     simulator/device screens; `print-docs` = exported PDF + preflight.
     Web/webview `/_preview` requirements before approval:
     1) *Full Foundations:* live typography & pairing sheet (exact font families,
        loaded weights, every active text role — Display/H1, H2, H3, Body,
        Secondary/Meta, Mono if used — rendered at realistic sentence lengths
        with printed `px`/`rem`, weight, line-height, tracking); complete
        colour/surface/ink/border/accent ladder (plus semantic states if
        forms/apps); spacing/grid/radius tokens; loading skeleton +
        motion/reduced-motion sample; and whenever media/work tiles exist,
        **3 synthetic `[DEMO]` visual stress-test plates** (Dark, Light/Off-White,
        and Busy/Saturated) to test border, margin, and caption tension without
        external/stolen images.
     2) *Roadmap-Scoped Components (Zero Unused Extras):* render ONLY components
        `docs/ROADMAP.md` requires (with real interactive states: default,
        hover, focus, active, disabled/error where used, plus closed + open
        mobile drawer/menu). Never invent unused generic SaaS cards, badges, or
        modals contradicting `docs/TASTE.md`. Approved components lock for
        verbatim reuse in Chunks 1–N; net-new components added later must be
        previewed first.
     3) *One Composed Real-Density Slice:* include one realistic mini
        composition (e.g., Nav + Hero + 2 representative content/list entries)
        so the owner judges foundations and components together at real density.
   - **`/_preview` router & production guard `[Enhancement]`:** file-based
     routers (e.g., Astro, Next.js App Router) often ignore `_`-prefixed
     filenames (`_preview.astro`), so keep a real route slug/conditional handler
     returning dev `HTTP 200` on `/_preview` and production `404` / zero
     `_preview` built output plus `<meta name="robots" content="noindex, nofollow">`
     (`X-Robots-Tag: noindex`, zero real user data/secrets).
8. **Pivot / Re-baseline.** Mid-build requirement, schema, role, or scope change
   triggers: auto-checkpoint first (`chunked-build-workflow`), stop coding,
   update `docs/PROJECT.md`, contract, `docs/ROADMAP.md`, and `docs/BUILD-STATE.md`
   with impacted chunks/migrations/cost, obtain owner approval, then resume.
   [Enhancement] Shared-piece changes trigger cross-chunk regression in `chunked-build-workflow`.
9. **Per-phase skill loading, exit checks & recovery.** Load only the current
   phase's skills (3–6, max 8; small-model: 2–4, max 5), never later phases early:
   - *Interview:* `orchestrator-first-run`, `devils-advocate` → exit: `docs/PROJECT.md` confirmed + **one-time project lock** completed: (a) run `node "<sads-skill-dir>/scripts/sads-gate.mjs" init --project . --archetype <type>` so `.sads/state.json` exists (activating the global `PreToolUse` rail), (b) show the compact `<!-- SADS:START -->` lock block carrying `sads-locked: true` (`agent-handoff-and-logs` rule 3) and ask one quick `"Ok?"` before writing it into `AGENTS.md` plus a 1-line pointer in the active harness file (`GEMINI.md`, `CLAUDE.md`, or `.cursor/rules/`). Once `sads-locked: true` and `.sads/state.json` exist, every future prompt in this workspace obeys SADS routing, hard-rail gates, and the Option A 24h update check automatically without re-typing `/SADS`.
   - *Roadmap:* `chunked-build-workflow`, `information-architecture`, `devils-advocate` → exit: ordered chunks + deploy target.
   - *Contract Lock:* `fullstack-data-auth-contracts` (+ backend/host/print skills) → exit: plain-summary contract approved + versioned.
   - *Preview:* `comp-before-build`, `design-tokens`, `container-discipline`, `button-rules` (or non-web/mobile equivalent) → exit: archetype preview + UI run/click-test approved.
   - *Chunk / Gate / Ship:* hand off to `chunked-build-workflow`, `verification-gates` (`sads-gate.mjs` exit 0), and `ship-safely`.
   Failed phases recover from their own start (defaults, 2–3 rendered preview
   options, in-chunk fixes, rollback + `autopsy`), never skip forward. Pause at
   any gate cleanly via `agent-handoff-and-logs`.
10. **Low-end / small-model proofing.** Instructions are one line, one job, with
    a checkable condition (`>= 16px`, not "make it premium"); number steps and
    name exact file, change, and proof.
11. **Engineer ladder & structured briefs.** Record stack in `docs/PROJECT.md` /
    `docs/DECISIONS.md` before code (never "the AI tool"). Ground APIs in
    current official docs (`verification-gates`). Delegate/AI briefs specify:
    role (scope only, not authority), context, task + limits, constraints,
    machine-checkable format, and proof. Destructive actions require explicit
    owner approval naming the target. Monitoring may open fix PRs (re-entering
    at Gate), never auto-merge.
12. **Gap check, decision frontier, glossary & ADR 3-test.** Lookup repo/docs/tools
    before asking. Ask a question only if all four hold: unsettled, unanswerable
    from lookup, >1 plausible option, changes output/behaviour. Dependency-order
    questions (≤3 per round, each with impact + recommendation), wait on dependent
    work, sharpen domain terms live into `CONTEXT` glossary, and write a full ADR
    only when hard-to-reverse + surprising + trade-off weighed.

## Checklist

- [ ] Detected new / old / recorded phase silently before asking; old code untouched
- [ ] Interview asked 1 question at a time with defaults (≤8); `docs/PROJECT.md` owner-confirmed
- [ ] `Archetype:` and `Track:` recorded in `docs/BUILD-STATE.md`; Contract Lock done where required; one-time project lock active (`.sads/state.json` + `sads-locked: true` in `AGENTS.md` + 1-line harness pointer)
- [ ] Preview is project-scoped (full foundations + roadmap components + 1 composed slice, zero unused extras); `/_preview` returns dev 200 and prod 404 + `noindex`
- [ ] Only current phase's skills loaded (3–6, max 8; small-model 2–4, max 5)
- [ ] Stack written pre-code; gap check, frontier & glossary enforced; destructive steps approved
- [ ] Memory/git/feedback handled per `agent-handoff-and-logs`; gates verified per `verification-gates`

## Anti-patterns

- Dumping 20+ questions at once, asking without defaults, or building during Interview.
- Rewriting/cleaning an old project during onboarding scan.
- Skipping `Contract Lock` on CRM/API/mobile/desktop/print builds, or forcing HTML preview on CLI/API/mobile.
- Loading all skills early, writing uncheckable "make it clean" instructions, or pushing forward past failed exits.
- Pivoting code while `PROJECT.md` / contract / `BUILD-STATE.md` still describe the old plan.

## Verify

1. Empty folder `/SADS start` asks question (a) only with a default, writes zero app code, and locks the workspace on confirm (`.sads/state.json` + `sads-locked: true` in `AGENTS.md` + 1-line harness pointer) so later plain prompts obey SADS automatically.
2. Answering "don't know" to all questions still yields a complete `docs/PROJECT.md` with labelled defaults and zero invented facts.
3. Old-project onboarding diff creates only missing `docs/` record files and edits zero source files.
4. Attempting UI/endpoint code before `Contract Lock` (on required archetypes) or before `Preview` approval is blocked unless a risk-logged waiver exists.
5. Preview check (web/webview): dev `/_preview` returns HTTP 200 with full foundations, roadmap-only components, and 1 composed slice; prod build returns 404 with `<meta name="robots" content="noindex, nofollow">` and zero leaked output.

## Source

Owner 2026-12-25 (archetypes, Contract Lock, Pivot, Non-Coder Director; ladder: Artem Techman);
mattpocock/skills 2026-12-25 @688f28b (MIT, own words: frontier/glossary/ADR 3-test);
anshuxinha/karpathy-skills-extended @8fe0d8d (MIT: gap check);
Muhammad Dastgeer 2026-12-26 (structured brief). Cross-references:
`chunked-build-workflow`, `verification-gates`, `agent-handoff-and-logs`.
