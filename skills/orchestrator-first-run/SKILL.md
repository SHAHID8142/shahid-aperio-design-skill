---
name: orchestrator-first-run
description: SADS first run: interview new projects, scan old ones, set archetype/track/phase. Use on /SADS start or first use.
---

# Orchestrator first run

Tier 3 screen/flow skill. Prevents fifty-questions-at-once, guessing and building the wrong thing in one leap, and overwriting working code in an old project. One entry point, fixed phases, defaults that never block, checkable exits.

Explained do/don't version: [references/do-and-dont.md](references/do-and-dont.md).

## When to use

**Use when:**

- `/SADS start`, or first SADS use in any project, new or old.
- Owner states the want in one line with no brief yet.
- No `docs/PROJECT.md`, or no phase in `docs/BUILD-STATE.md`.
- Resuming with unclear phase: re-enter at recorded phase, never re-interview.

**Do NOT use when:** PROJECT.md + recorded phase exist (continue it; sequence/gates =
`chunked-build-workflow`); end-user onboarding (`first-run-onboarding`); single fix/polish; resuming
another agent's chunk (read record per `agent-handoff-and-logs` first).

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
   backend/CMS — who edits content after launch, you or me? Stop at eight answered/defaulted; no roadmap-settleable questions.
3. **Unknown never blocks.** "Don't know" takes the recommended default, recorded `default taken,
   owner can change` in PROJECT/DECISIONS. Never invent facts (prices, testimonials, credentials) —
   placeholders labelled. [Enhancement] Defaults = boring safe choice, priced plainly when money involved.
4. **Old project: scan first, ask only missing.** Read file tree, docs, `package.json`, git
   log/status, tokens/components, deploy config; report facts plainly (stack, exists, unfinished,
   risks); ask only unanswered questions. **Break/overwrite nothing** (no renames/reformat/cleanup).
   Create absent `docs/INDEX|BUILD-STATE|LOG|DECISIONS.md` only (per `agent-handoff-and-logs`),
   seeded from scan, unsure parts marked `inferred from scan — owner to confirm`.
5. **Interview output is a file, not a chat.** Write `docs/PROJECT.md`: archetype, ceremony track
   (Fast/Standard/Full per router), what, why, who, deploy target, budget/time, content state, design
   taste, backend/CMS decision, defaults taken, open questions. It opens with the Non-Coder Director
   plain summary — **You will see/do / Data saved / Why this way / What could break** — jargon-free, in
   the owner's language; the same four lines open every Contract Lock, preview, chunk verdict, and
   gate/ship sign-off. Owner confirms or corrects it in one read; he is never asked to approve a raw
   code diff or schema. A spec he cannot restate is rewritten, not approved.
   Every later phase reads this file instead of re-asking. Changes to it follow change propagation (old →
   new recorded, per `agent-handoff-and-logs`).
6. **State machine, no skipping.** **Interview → Roadmap → Contract Lock (where required) → Preview →
   Chunk → Gate → (next chunk | Ship)**; **Pivot** enterable any chunk (6c). Phase + chunk in
   BUILD-STATE, updated every transition; phase starts only when prior exit check passes (rule 8).
   Explicit owner waiver + risk recorded; floors (accessibility/security/law) never waived.
   [Enhancement] Record vs files disagree: trust verified files, fix record, tell owner.
6b. **Archetype sets phases; preview form follows archetype** (full table: router). Contract Lock
    after Roadmap for `full-stack-app`/`api-backend`/`desktop-webview`/`mobile-app` (schema/ERD, RBAC,
    transitions, API/IPC — `fullstack-data-auth-contracts`, owner-approved). Preview: framework
    web/desktop-webview = real components on temporary `/_preview` route (static HTML only for static
    sites; remove/gate before Ship); api = contract examples; cli = `--help`/sample/dry-run;
    desktop-native = host-surface mock; mobile = real screens on simulator/device, web CSS/hover/SEO
    never apply. Record `Archetype:` + `Track:` in BUILD-STATE. Non-web forced through HTML preview,
    mobile through web rules, or CRM as plain web-site = routing failure. Track depth: Fast gates only,
    Standard brief devil (max 3) + review/gate, Full complete machine; floors never waived.
6c. **Pivot / Re-baseline — requirement change mid-build.** From any chunk: auto-checkpoint first
    (rule 6e), stop coding, update
    `docs/PROJECT.md`, contract, roadmap, and `docs/BUILD-STATE.md` first, list impacted
    chunks/migrations/screens and cost, owner approves, then resume at the named chunk. Schema/role/state
    changes after Contract Lock always pivot. The record must never describe the old plan while code follows
    the new one.
6d. **Cross-chunk regression.** Changing shared tokens, components, helpers, schema, or auth rules
    re-opens earlier chunks: full test suite + smoke pass over every approved chunk using the shared piece,
    same chunk, before its gate.
6e. **Auto-checkpoint + panic undo.** Before each new chunk, major refactor, or Pivot, checkpoint the
    last verified state: commit if needed, tag `sads-checkpoint-<phase>-<YYYYMMDD-HHMM>`, record tag +
    plain-words description in BUILD-STATE. Unverified/broken states never get a checkpoint tag. Owner
    says "rollback" / "আগের অবস্থায় ফেরত নাও" → preserve current work on a rescue branch/commit first
    (never destroy it), name the target checkpoint and what will change in plain words, restore it,
    re-run checks, report — no Git knowledge required from the owner. Git restores code, not live data:
    migration/data rollback needs its own named backup before the change runs.
6f. **Do-Not-Repeat rules (project memory, max 10).** Read the project's capped Do-Not-Repeat list in
    `AGENTS.md` at first run/session start before planning. Add a bullet only from a real
    failure/autopsy in this project ("never X — broke Y, <date>"); merge/prune to stay ≤10; generic
    advice does not belong there. First run creates the empty section inside/under the SADS memory
    block (append-only, owner permission per router safe-memory rule).
7. **Per-phase skills only.** Interview: this + `devils-advocate`. Roadmap: `chunked-build-workflow`,
   `information-architecture`, `devils-advocate`. Contract Lock: `fullstack-data-auth-contracts`
   (+ backend/schema as needed). Preview: `comp-before-build`, `design-tokens`, `container-discipline`,
   `button-rules` (mobile: `mobile-ux-navigation-offline`; non-web: its contract/command/host skills).
   Chunk: `chunked-build-workflow` + owning skills (3–6). Gate: `red-team`, `accessibility-audit`,
   `agent-handoff-and-logs`. Ship: `red-team`, performance/mobile release rules, `autopsy`. Never load
   a later phase's skills early "to prepare".
8. **Exit checks are checkable, one line each.** Interview done = `docs/PROJECT.md` exists, eight
   answers/defaults recorded, owner confirmed. Roadmap done = pages/sections in build order, chunk list,
   deploy target named. Preview done = the archetype's preview exists and owner approved it (framework
   web/desktop-webview: `/_preview` route with real components; static site: one HTML preview file; api:
   contract examples; cli/automation: help/sample runs; desktop-native: host-surface mock; mobile: real
   screens on simulator/device; UI preview/chunk approval also requires the agent to have run it with
   zero build/console errors and given the exact URL/launch step + 3–5 bullet manual click-test —
   "Click X → you should see Y; if not, tell me" — non-UI: owner-runnable sample check). Contract Lock done (where required) = contract document approved (plain summary first), version
   recorded in BUILD-STATE. Before Gate/Ship, run `node "<sads-skill-dir>/scripts/sads-gate.mjs" --project <project> --trust-project` (own project only; omit for untrusted repos); exit 1 blocks advance (never edit the record just to pass). Chunk done = section renders, states covered, audit +
   break-test evidence logged. Gate done = owner approval or corrections recorded. Ship done = deploy
   verified live, rollback path named, sign-off logged. A phase with no passing exit check is not done,
   whatever the chat said.
9. **Low-end model proofing.** Instructions: one line, one job, checkable condition ("button text
   ≥16px", not "make it premium"). Number steps; name file, change, proof. Vague quality words banned
   without the measurable condition.
10. **Recovery per phase.** Interview stuck: defaults + PROJECT.md + confirm. Roadmap disputed:
    `devils-advocate`, owner decides, record. Preview rejected twice: 2–3 rendered options, owner picks.
    Chunk fails: fix inside chunk, re-verify, never advance broken. Gate corrections loop in-chunk;
    component changes propagate. Ship fails: roll back, `autopsy`, fix. Failed phase returns to its
    own start, never skips forward.
11. **Pause is a state.** Owner may stop at any gate; freeze per `agent-handoff-and-logs` so any
    agent resumes at the exact phase, never re-interviewing.
12. **Engineer ladder, not vibe leap.** Stack written in PROJECT/DECISIONS before code ("the AI tool"
    is never the stack); design follows tokens/preview; APIs follow current official docs
    (`verification-gates`). Chunk briefs: context, task, constraints, expected proof. Destructive
    actions need explicit owner approval naming the target, every time. Ship needs CI + review and
    error monitoring; monitoring may open a fix PR, never auto-merge — re-enters at Gate. [Enhancement]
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
- [ ] Every sign-off opened with plain summary (see/do · data · why · breaks); UI approval had URL + 3–5 click-test; no raw-diff approval asked
- [ ] Checkpoint tag recorded before each chunk/pivot; Do-Not-Repeat list read, ≤10 bullets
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
- Jargon spec the owner rubber-stamps; approval asked on a raw diff; "build passes" offered as proof with
  no URL/click-test; chunk/pivot started with no checkpoint; panic undo destroying current work or
  silently reverting live data; Do-Not-Repeat list bloated past 10 or filled with generic advice.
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
9. Non-coder test: PROJECT.md/contract/gate report opens with see/do · data · why · breaks in plain
   words; UI chunk approval includes exact URL + 3–5 click-test bullets and zero console/build errors;
   a checkpoint tag exists before the chunk/pivot, and "আগের অবস্থায় ফেরত নাও" in a fixture restores it
   while preserving current work on a rescue branch; Do-Not-Repeat list is ≤10 project-proven bullets.
10. Ladder test: ask "what stack is this on, where does it run, what breaks first?" — answers come from
   PROJECT/DECISIONS files, not the agent's memory; a vague "clean up unused tables" stops for named-target
   approval, drops nothing.

## Source

Owner request (2026-12-25): interview first, old projects, low-end-robust Orchestrator; [Enhancement]
specifics marked. Archetypes/Contract Lock/Pivot/regression/framework preview + Non-Coder Director
Protocol (plain sign-off, click-test, auto-checkpoint/panic undo, Do-Not-Repeat ≤10) added 2026-12-25
after audits (owner-approved). Engineer ladder: Artem Techman reel, 2026-12-25.
