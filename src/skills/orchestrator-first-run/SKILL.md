---
name: orchestrator-first-run
description: SADS first run: interview new projects, scan old ones, set archetype/track/phase. Use on /SADS start or first use.
---

# Orchestrator first run

Tier 0 Detect, interview/scan, fixed phases, defaults, checkable exits. Reference: [references/do-and-dont.md](references/do-and-dont.md).

## When to use

**Use when:**
- `/SADS start`, or first SADS use in any project, new or old.
- One-line want, no brief yet.
- No `docs/PROJECT.md`, or no phase in `docs/BUILD-STATE.md`.
- Unclear phase: re-enter recorded phase, never re-interview.

**Do NOT use when:** PROJECT.md + recorded phase exist (continue it; sequence/gates =
`chunked-build-workflow`); end-user onboarding (`first-run-onboarding`); single fix/polish; resuming
another agent's chunk (read record per `agent-handoff-and-logs` first).

## Rules

1. **One entry point, detect before asking.** `/SADS start` (or first use) first checks, silently: does
   `docs/PROJECT.md` exist? Does `docs/BUILD-STATE.md` record a phase? Is there existing code/docs/git
   history? Empty or near-empty project = new-project interview (rule 2). Existing code/docs = old- project
   scan (rule 4). Recorded phase = go straight there. Existing design present:
   `existing-project-token-sync` extraction is mandatory before any section/component work. [Enhancement]
   Never ask what the folder already answers.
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
   Later phases read it instead of re-asking; changes follow change propagation.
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
    (`verification-gates`). Briefs (chunk/delegation/AI feature) are structured: role, context
    (for whom/why), task+limits, constraints, format, proof; first output is a draft, iterate
    with named changes. [Enhancement] Role = scope label, not authority; code-consumed
    output gets machine-checkable format. Destructive
    actions need explicit owner approval naming the target, every time. Ship needs CI + review and
    error monitoring; monitoring may open a fix PR, never auto-merge — re-enters at Gate. [Enhancement]
13. **Gap check first; grill singly; glossary + ADR 3-test.** A
   question is owed only if all four hold: owner didn't settle it;
   repo/docs/tools can't answer (lookup first); >1 plausible
   answer; choice changes files/behaviour/schema/copy/done-check.
   Then one round, max 3, each with missing fact + impact +
   recommendation; dependent work waits. No gap = proceed quietly.
   Partial answer = recommendation for rest; never re-ask settled;
   assumption never substitutes for an owed answer. Grill open
   decisions singly; one term per concept in `CONTEXT`; ADR only
   if hard-to-reverse + surprising + trade-off. Ref detail.
13b. **Decision frontier + domain sharpening (mattpocock audit).** Dependency-order owed questions, recompute per answer (rule 2/13 caps win); facts looked up, decisions owner's, build after confirmed shared understanding. Sharpen terms live (glossary conflicts, canonical/qualified terms, edge scenario, stated-vs-code asked); glossary updated immediately, domain-only, lazy files; load-bearing rejections recorded. Detail: reference.
14. **Anti-patterns — refuse these shapes.** See `## Anti-patterns` below.
## Phase table

Interview → Roadmap → Contract Lock (where required) → Preview → Chunk → Gate → Ship; Pivot any chunk. Exits per rule 8.

## Checklist

- [ ] Detected new/old/recorded-phase before asking; interview one question at a time, default each time
- [ ] Unknowns defaulted + recorded, nothing invented; old project scanned, nothing broken; `docs/PROJECT.md` owner-confirmed
- [ ] Archetype + track recorded; Contract Lock done where required; preview form per archetype (/_preview framework, HTML static only)
- [ ] Phase recorded in BUILD-STATE; no phase skipped unwaived; sads-gate.mjs exit 0 at Gate/Ship
- [ ] Plain summary + URL/click-test at sign-off; no raw-diff approval
- [ ] Checkpoint tag recorded before each chunk/pivot; Do-Not-Repeat list read, ≤10 bullets
- [ ] Only current phase's skills loaded (3–6, max 8); exit check evidenced before advancing
- [ ] Stack before code; destructive actions approved; gap check passed; grill singly, ADR 3-test
- [ ] Frontier ordered; terms sharpened, glossary inline

## Anti-patterns

- Fifty questions at once; interview with no defaults; building during interview; `PROJECT.md` only in chat.
- Old project "scanned" by rewriting it; answered questions re-asked; phase done/skipped without exit evidence.
- "Make no mistakes" briefs; stack = AI tool's name; destructive action on vague "clean up"; auto-fix merged ungated.
- Jargon/rubber-stamp approvals, raw-diff approval, "build passes" with no URL/click-test; no checkpoint; panic undo destroying work/live data; Do-Not-Repeat >10 or generic.
- All skills loaded; uncheckable "make it premium" instructions; silent defaults.
- Web ceremony on API/CLI/mobile; CRM as web-site; stale records; full ceremony on one-line fix; Fast skipping floors.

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
7. Archetype test: CLI/API gets no HTML preview, CRM enters Contract Lock before UI, mobile loads no web CSS/SEO; BUILD-STATE records archetype + track; `sads-gate.mjs` fails FAIL records, passes evidenced ones.
8. Pivot test: change a role/state mid-build in a fixture project; records + impact list update and
   owner approval precede any code change; shared-token change triggers full tests + earlier-chunk smoke
   before the gate.
9. Non-coder test: plain summary + URL/click-test, zero console errors; rollback phrase restores checkpoint preserving work; Do-Not-Repeat ≤10.
10. Grill/gap test: repo-answerable choice never asked; outcome-changing choice ≤3 questions + recommendations, dependent work waits; reversible choice = DECISIONS line, not ADR.
10b. Frontier test: dependent question deferred; fuzzy term split same round; contradiction asked.
11. Ladder test: ask "what stack is this on, where does it run, what breaks first?" — answers come from
   PROJECT/DECISIONS files, not the agent's memory; a vague "clean up unused tables" stops for named-target
   approval, drops nothing.
12. Brief test: role/context/task+limits/constraints/format/proof named; vague wish rewritten.

## Source

Owner 2026-12-25; archetypes/Contract Lock/Pivot/Non-Coder Protocol; ladder: Artem Techman.
mattpocock/skills 2026-12-25 @688f28b (MIT, attributed, own words): rules 13/13b; ask-whole-frontier rejected.
Karpathy audit 2026-12-25: anshuxinha/karpathy-skills-extended @8fe0d8d (MIT) gap check, rule 13.
Muhammad Dastgeer reel 2026-12-26: structured brief, rule 12.
