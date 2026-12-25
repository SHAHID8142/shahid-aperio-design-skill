---
name: orchestrator-first-run
description: SADS first run: interview new projects, scan old ones, set archetype/track/phase. Use on /SADS start or first use.
---

# Orchestrator first run

Tier 3 screen/flow skill. Prevents two failures: fifty questions at once or guessing everything and building the wrong thing in one leap; and SADS landing in an old project and overwriting working code. One entry point, fixed phase order, one question at a time, defaults that never block, checkable exit conditions.

For the explained do / don't version — how to design it and how not to, with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- `/SADS start`, or the first SADS use in any project, new or old.
- Owner says what he wants in one line ("a cleaning shop site", "an app for my shop") with no brief yet.
- A project has no `docs/PROJECT.md`, or no phase recorded in `docs/BUILD-STATE.md`, so nobody knows
  which phase it is in.
- Resuming and the phase is unclear: re-enter at the recorded phase, never restart the interview.

**Do NOT use when:** a project already has `docs/PROJECT.md` and a recorded phase (continue that phase;
sequence/gates belong to `chunked-build-workflow`); end-user signup/activation screens
(`first-run-onboarding`); a single fix/polish (`/SADS fix`, `/SADS polish`); resuming another agent's
chunk (read the record per `agent-handoff-and-logs` first, then enter at its phase).

## Rules

1. **One entry point, detect before asking.** `/SADS start` (or first use) first checks, silently: does
   `docs/PROJECT.md` exist? Does `docs/BUILD-STATE.md` record a phase? Is there existing code/docs/git
   history? Empty or near-empty project = new-project interview (rule 2). Existing code/docs = old- project
   scan (rule 4). Recorded phase = go straight there. Existing design present:
   `existing-project-token-sync` extraction is mandatory before any section/component work. [Enhancement]
   Detection is file checks, not a question: never ask the owner what the folder already answers.
2. **New project: interview, one question at a time.** Plain language, owner's language where known,
   exactly one question per message, each with a recommended default he can accept with "ok" / "your
   choice". Order: (a) what do you want to make — classify **archetype** first (`web-site`,
   `full-stack-app`, `api-backend`, `desktop-webview`, `desktop-native-plugin`, `mobile-app`,
   `cli-or-automation`; default from his words, confirm in one line)? A CRM/SaaS/ dashboard is
   `full-stack-app`, never a plain web-site; a phone app is `mobile-app` even with web tech; Tauri/Electron
   is `desktop-webview`, native/host plugin is `desktop-native-plugin`. (b) why — what should it do for
   you? (c) who uses it? (d) where will it live / deploy? (e) budget and time? (f) content ready (text,
   photos, prices) or placeholders? (g) design taste — any site/app you like, colours you hate? (h)
   backend/CMS — who edits content after launch, you or me? Stop when all eight are answered or defaulted;
   do not add questions the roadmap can settle later.
3. **Unknown never blocks.** "Don't know" takes the recommended default, recorded as `default taken,
   owner can change` in `docs/PROJECT.md` and `docs/DECISIONS.md`. Never invent facts to fill a gap: no
   fake prices, testimonials, credentials, or content — placeholders stay labelled. [Enhancement] Defaults
   must be the boring safe choice (static hosting, no CMS until editing is needed, placeholder content
   labelled), priced in plain words when money is involved.
4. **Old project: scan first, ask only what is missing.** Read before asking: file tree, README/docs,
   `package.json` or equivalent, git log/status, existing design tokens/components, deploy config. Report
   found facts in plain words (stack, what exists, what looks unfinished, risks). Then ask only the
   interview questions the scan could not answer. **Break nothing, overwrite nothing:** no renames, no
   reformatting, no "cleanup" during onboarding. Create `docs/INDEX.md`, `docs/BUILD-STATE.md`,
   `docs/LOG.md`, `docs/DECISIONS.md` only if absent (formats per `agent-handoff-and-logs`), seeded from
   scan facts, marked `inferred from scan — owner to confirm` where unsure.
5. **Interview output is a file, not a chat.** Write `docs/PROJECT.md`: archetype, ceremony track
   (Fast/Standard/Full per router), what, why, who, deploy target, budget/time, content state, design
   taste, backend/CMS decision, defaults taken, open questions. Owner confirms or corrects it in one read.
   Every later phase reads this file instead of re-asking. Changes to it follow change propagation (old →
   new recorded, per `agent-handoff-and-logs`).
6. **State machine, no phase skipping.** Phases in order: **Interview → Roadmap → Contract Lock
   (archetypes that require it) → Preview → Chunk build → Gate → (next chunk | Ship)**, with
   **Pivot/Re-baseline** enterable from any chunk (rule 6c). Current phase + chunk live in
   `docs/BUILD-STATE.md`, updated at every transition. A phase starts only when the previous phase's exit
   check passes (rule 8). Owner may waive a phase explicitly; waiver + risk recorded in
   `docs/DECISIONS.md`. Floors never waived: accessibility, security, law. [Enhancement] If the recorded
   phase and the files disagree, trust verified files, fix the record, tell the owner — never silently
   jump.
6b. **Archetype sets the phases; preview form follows archetype.** `web-site`: Interview → Roadmap →
    Preview → Chunk → Gate → Ship. `full-stack-app`: Interview → Roadmap → **Contract Lock** (schema/ERD,
    RBAC matrix, state transitions, API contract — `fullstack-data-auth-contracts`, owner-approved) →
    Preview → Chunk → Gate → Ship. `api-backend`: Contract Lock (API/schema/ auth examples) instead of
    visual preview; skip UI tiers/SEO. `desktop-webview` (Tauri/Electron): Contract Lock (IPC, local data,
    permissions) → real-UI preview → Chunk → Gate → Ship. `desktop-native-plugin`: host-surface preview;
    skip HTML/web SEO. `mobile-app`: Contract Lock (API/sync/auth) → real-screen preview on simulator/device
    → Chunk → Gate → Ship; `mobile-ux-navigation-offline` governs navigation/offline, web CSS/hover/SEO
    rules never apply. `cli-or-automation`: command/dry-run preview (`--help`, sample runs/input/output,
    idempotency, rollback); skip UI tiers/SEO. **Preview form:** framework projects (React/Next/Astro/Tauri)
    preview real components on a temporary `/_preview` route/story page inside the project — static HTML
    preview file only for static sites — so approved preview code is production code, no drift on
    conversion; remove or gate the preview route before Ship. Record `Archetype:` and `Track:` in
    BUILD-STATE. A non-web project forced through HTML preview, or a mobile app forced through web rules, is
    a routing failure. Ceremony depth follows track: Fast = gates only, Standard = brief devil (max 3) +
    review/gate, Full = complete machine; floors never waived.
6c. **Pivot / Re-baseline — requirement change mid-build.** From any chunk: stop coding, update
    `docs/PROJECT.md`, contract, roadmap, and `docs/BUILD-STATE.md` first, list impacted
    chunks/migrations/screens and cost, owner approves, then resume at the named chunk. Schema/role/state
    changes after Contract Lock always pivot. The record must never describe the old plan while code follows
    the new one.
6d. **Cross-chunk regression.** Changing shared tokens, components, helpers, schema, or auth rules
    re-opens earlier chunks: full test suite + smoke pass over every approved chunk using the shared piece,
    same chunk, before its gate.
7. **Per-phase skills, loaded per phase only.** Interview: `orchestrator-first-run`, `devils-advocate`.
   Roadmap: `chunked-build-workflow`, `information-architecture`, `devils-advocate`. Contract Lock:
   `fullstack-data-auth-contracts` (+ `backend-auth-rbac`, `database-schema-migrations` as needed). Preview
   (web-site/ full-stack/desktop-webview): `comp-before-build`, `design-tokens`, `container-discipline`,
   `button-rules`; mobile preview loads `mobile-ux-navigation-offline`; non-web preview loads its
   contract/command/host/dry-run skills instead (e.g. `rest-api-design`, `testing-qa-automation`). Chunk
   build: `chunked-build-workflow` + the chunk's owning skills (Step 0 pool, 3–6 total). Gate: `red-team`,
   `accessibility-audit`, `agent-handoff-and-logs`. Ship: `red-team`, `web-performance-budget` or
   `mobile-app-build` release rules, `autopsy` as completion review. Never load a later phase's skills
   early "to prepare".
8. **Exit checks are checkable, one line each.** Interview done = `docs/PROJECT.md` exists, eight
   answers/defaults recorded, owner confirmed. Roadmap done = pages/sections in build order, chunk list,
   deploy target named. Preview done = the archetype's preview exists and owner approved it (framework
   web/desktop-webview: `/_preview` route with real components; static site: one HTML preview file; api:
   contract examples; cli/automation: help/sample runs; desktop-native: host-surface mock; mobile: real
   screens on simulator/device). Contract Lock done (where required) = contract document approved, version
   recorded in BUILD-STATE. Before Gate/Ship, run `node "<sads-skill-dir>/scripts/sads-gate.mjs" --project <project> --trust-project` (own project only; omit for untrusted repos); exit 1 blocks advance (never edit the record just to pass). Chunk done = section renders, states covered, audit +
   break-test evidence logged. Gate done = owner approval or corrections recorded. Ship done = deploy
   verified live, rollback path named, sign-off logged. A phase with no passing exit check is not done,
   whatever the chat said.
9. **Low-end model proofing.** Every instruction the agent gives itself or the owner: one line, one job,
   checkable condition ("button text ≥16px", not "make it premium"). Number steps. Name the file to open,
   the thing to change, the proof to show. Vague quality words are banned unless followed by the measurable
   condition that satisfies them.
10. **Recovery step per phase.** Interview stuck (owner silent or unsure): take defaults, write
    PROJECT.md, ask confirm. Roadmap disputed: `devils-advocate` pass, owner decides, record. Preview
    rejected twice: show 2–3 rendered options on one axis, owner picks. Chunk fails audit/break-test: fix
    inside the chunk, re-verify, never advance broken. Gate corrections: loop inside the chunk; component
    changes propagate to preview + approved uses. Ship fails: roll back first, `autopsy` second, fix third.
    A failed phase returns to its own start, never skips forward.
11. **Pause is a state, not a failure.** Owner can stop at any gate; agent freezes per
    `agent-handoff-and-logs` (state, log, handoff, next action) so any agent/model resumes at the exact
    phase. Resuming never re-runs the interview or re-asks answered questions.
12. **Engineer ladder, not vibe leap.** Stack (framework, database, auth, integrations) decided and written in `docs/PROJECT.md`/`docs/DECISIONS.md` before code — "the AI tool" is never the stack. Design follows written tokens/preview; APIs follow current official docs, not memory (`verification-gates`). Chunk briefs structured: context, task, constraints, expected proof. Real decision points: ask until context suffices. Destructive actions need explicit owner approval naming the target, every time. Ship needs CI tests + review (`testing-qa-automation`, `ai-code-review-pipeline`) and error monitoring (`ship-safely`); monitoring may open a fix PR, never auto-merge — it re-enters at Gate. [Enhancement]
13. **Anti-patterns — refuse these shapes.** See `## Anti-patterns` below.
## Phase table

Interview (no PROJECT) → PROJECT.md confirmed. Roadmap → chunk list + deploy named. Contract Lock (where required) → contract approved, version recorded. Preview → archetype preview approved. Pivot (any chunk) → records + impact approved. Chunk → renders, states, audit/break-test logged. Gate → owner approval/corrections recorded. Ship → live verified, rollback named, sign-off + autopsy logged.

## Checklist

- [ ] Detected new vs old vs recorded-phase before asking anything
- [ ] Interview: one question at a time, default offered each time
- [ ] Unknowns defaulted + recorded; nothing invented; no blocking
- [ ] Old project scanned and reported; nothing broken/overwritten
- [ ] `docs/PROJECT.md` written and owner-confirmed
- [ ] Archetype + track recorded; Contract Lock done where required; preview form per archetype (/_preview framework, HTML static only)
- [ ] Phase recorded in BUILD-STATE; no phase skipped unwaived; sads-gate.mjs exit 0 at Gate/Ship
- [ ] Only current phase's skills loaded (3–6, max 8)
- [ ] Exit check passed with evidence before advancing
- [ ] Stack written before code; chunk brief structured; destructive actions owner-approved; CI + monitoring named

## Anti-patterns

- Fifty questions in one message; an interview with no defaults, so the owner must know everything.
- Building during the interview; `PROJECT.md` living only in the chat.
- An old project "scanned" by rewriting it; answered questions re-asked on resume.
- Phase claimed done with no exit-check evidence, or a phase skipped outright.
- "Build me an app, make no mistakes" briefs; stack = the AI tool's name; destructive action taken on a
  vague "clean up"; auto-fix merged without gate.
- All skills loaded "for the whole project"; vague "make it premium" instructions a weak model cannot
  check; defaults taken silently.
- HTML preview / web UI ceremony forced on API, CLI, desktop-native, mobile, or automation work; CRM
  classified as plain web-site with no Contract Lock; requirement changed in code while records describe
  the old plan; full ceremony on a one-line fix (or Fast track used to skip floors).

## Verify

1. Fresh-folder test: `/SADS start` asks question (a) only, with a default, and builds nothing.
2. "Don't know" test: every answer unknown still produces a complete PROJECT.md with defaults recorded,
   zero invented facts.
3. Old-project test: scan report matches files/git; diff after onboarding shows only new `docs/` record
   files, no code edits.
4. Phase test: BUILD-STATE phase matches reality; trying to build before preview approval is refused or
   waiver-recorded.
5. Weak-model test: each phase instruction is one line, one job, with a checkable condition and a named
   recovery step.
6. Resume test: stop at a gate, new session enters at recorded phase without re-interviewing.
7. Archetype test: a CLI/API request produces no HTML preview step, a CRM request enters Contract Lock
   before UI, a mobile request loads no web CSS/SEO rules, and BUILD-STATE records archetype + track;
   `sads-gate.mjs` fails a Gate record with FAIL checks and passes an evidenced one.
8. Pivot test: change a role/state mid-build in a fixture project; records + impact list update and
   owner approval precede any code change; shared-token change triggers full tests + earlier-chunk smoke
   before the gate.
9. Ladder test: ask "what stack is this on, where does it run, what breaks first?" — answers come from
   PROJECT/DECISIONS files, not the agent's memory; a vague "clean up unused tables" stops for named-target
   approval, drops nothing.

## Source

Owner request (Shahidul, 2026-12-25): interview first, handle old projects, one Orchestrator robust for low-end models; plan owner-approved. Specifics marked [Enhancement]. Seven archetypes, Contract Lock, Pivot, cross-chunk regression, framework-native preview added 2026-12-25 after audit simulation (owner-approved). Engineer ladder merged 2026-12-25 from Artem Techman reel (caption + transcript read); gated offer not taken.
