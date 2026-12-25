---
name: orchestrator-first-run
description: SADS first run: interview new projects, scan old ones, set archetype/track/phase. Use on /SADS start or first use.
---

# Orchestrator first run

Tier 3 screen/flow skill. The failure this prevents: owner installs
SADS, says "make me an app", and the agent either interrogates him
with fifty questions at once or guesses everything and builds the
wrong thing in one leap. Second failure: SADS lands in an old
project and the agent overwrites working code, ignores existing
docs, or re-asks what the repo already answers. Third failure: a
weak model loads vague advice ("design it well") and drifts. The
fix is one entry point with a fixed phase order, one question at a
time, defaults that never block, and checkable conditions per phase.

For the explained do / don't version — how to design it and how not
to, with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- `/SADS start`, or the first SADS use in any project, new or old.
- Owner says what he wants in one line ("a cleaning shop site",
  "an app for my shop") with no brief yet.
- A project has no `docs/PROJECT.md`, or no phase recorded in
  `docs/BUILD-STATE.md`, so nobody knows which phase it is in.
- Resuming and the phase is unclear: re-enter at the recorded
  phase, never restart the interview.

**Do NOT use when:** a project already has `docs/PROJECT.md` and a
recorded phase (continue that phase; sequence/gates belong to
`chunked-build-workflow`); end-user signup/activation screens
(`first-run-onboarding`); a single fix/polish (`/SADS fix`,
`/SADS polish`); resuming another agent's chunk (read the record
per `agent-handoff-and-logs` first, then enter at its phase).

## Rules

1. **One entry point, detect before asking.** `/SADS start` (or
   first use) first checks, silently: does `docs/PROJECT.md`
   exist? Does `docs/BUILD-STATE.md` record a phase? Is there
   existing code/docs/git history? Empty or near-empty project =
   new-project interview (rule 2). Existing code/docs = old-
   project scan (rule 4). Recorded phase = go straight there.
   [Enhancement] Detection is file checks, not a question: never
   ask the owner what the folder already answers.
2. **New project: interview, one question at a time.** Plain
   language, owner's language where known, exactly one question
   per message, each with a recommended default he can accept
   with "ok" / "your choice". Order: (a) what do you want to
   make — classify **archetype** first (`web-ui`, `api-backend`,
   `cli-tool`, `desktop-plugin`, `automation-script`; default from
   his words, confirm in one line)? (b) why — what should it do
   for you? (c) who uses it?
   (d) where will it live / deploy? (e) budget and time?
   (f) content ready (text, photos, prices) or placeholders?
   (g) design taste — any site/app you like, colours you hate?
   (h) backend/CMS — who edits content after launch, you or me?
   Stop when all eight are answered or defaulted; do not add
   questions the roadmap can settle later.
3. **Unknown never blocks.** "Don't know" takes the recommended
   default, recorded as `default taken, owner can change` in
   `docs/PROJECT.md` and `docs/DECISIONS.md`. Never invent facts
   to fill a gap: no fake prices, testimonials, credentials, or
   content — placeholders stay labelled. [Enhancement] Defaults
   must be the boring safe choice (static hosting, no CMS until
   editing is needed, placeholder content labelled), priced in
   plain words when money is involved.
4. **Old project: scan first, ask only what is missing.** Read
   before asking: file tree, README/docs, `package.json` or
   equivalent, git log/status, existing design tokens/components,
   deploy config. Report found facts in plain words (stack, what
   exists, what looks unfinished, risks). Then ask only the
   interview questions the scan could not answer. **Break
   nothing, overwrite nothing:** no renames, no reformatting, no
   "cleanup" during onboarding. Create `docs/INDEX.md`,
   `docs/BUILD-STATE.md`, `docs/LOG.md`, `docs/DECISIONS.md`
   only if absent (formats per `agent-handoff-and-logs`), seeded
   from scan facts, marked `inferred from scan — owner to
   confirm` where unsure.
5. **Interview output is a file, not a chat.** Write
   `docs/PROJECT.md`: archetype, ceremony track (Fast/Standard/Full
   per router), what, why, who, deploy target, budget/time,
   content state, design taste, backend/CMS decision, defaults
   taken, open questions. Owner confirms or corrects it in one
   read. Every later phase reads this file instead of re-asking.
   Changes to it follow change propagation (old → new recorded,
   per `agent-handoff-and-logs`).
6. **State machine, no phase skipping.** Phases in order:
   **Interview → Roadmap → Component preview → Chunk build →
   Gate → (next chunk | Ship)**. Current phase + chunk live in
   `docs/BUILD-STATE.md`, updated at every transition. A phase
   starts only when the previous phase's exit check passes
   (rule 8). Owner may waive a phase explicitly; waiver +
   risk recorded in `docs/DECISIONS.md`. Floors never waived:
   accessibility, security, law. [Enhancement] If the recorded
   phase and the files disagree, trust verified files, fix the
   record, tell the owner — never silently jump.
6b. **Archetype sets the phases; HTML preview is web-ui only.** `web-ui`: Interview → Roadmap → HTML component
   preview → Chunk → Gate → Ship. `api-backend`: contract preview (API/schema examples) instead of HTML; skip
   UI tiers/SEO. `cli-tool`: command preview (`--help` + sample runs); skip web UI/SEO. `desktop-plugin`:
   host-surface preview; skip web SEO/HTML preview. `automation-script`: dry-run preview (sample input/output,
   idempotency, rollback); skip UI tiers/SEO. Record `Archetype:` and `Track:` in BUILD-STATE. A non-web
   project forced through HTML preview is a routing failure. Ceremony depth follows track: Fast = gates only,
   Standard = brief devil (max 3) + review/gate, Full = complete machine; floors never waived on any track.
7. **Per-phase skills, loaded per phase only.** Interview:
   `orchestrator-first-run`, `devils-advocate`. Roadmap:
   `chunked-build-workflow`, `information-architecture`,
   `devils-advocate`. Preview (web-ui): `comp-before-build`,
   `design-tokens`, `container-discipline`, `button-rules`;
   non-web preview loads its contract/command/host/dry-run skills
   instead (e.g. `rest-api-design`, `testing-qa-automation`).
   Chunk build: `chunked-build-workflow` + the chunk's owning
   skills (Step 0 pool, 3–6 total). Gate: `red-team`,
   `accessibility-audit`, `agent-handoff-and-logs`. Ship:
   `red-team`, `web-performance-budget` or `mobile-app-build`
   release rules, `autopsy` as completion review. Never load a
   later phase's skills early "to prepare".
8. **Exit checks are checkable, one line each.** Interview done
   = `docs/PROJECT.md` exists, eight answers/defaults recorded,
   owner confirmed. Roadmap done = pages/sections in build
   order, chunk list, deploy target named. Preview done = the
   archetype's preview exists and owner approved it (web-ui: one
   HTML preview file, components approved; api: contract examples;
   cli: help/sample runs; desktop: host-surface mock; automation:
   dry-run sample). Before Gate/Ship advance, run
   `node "<sads-skill-dir>/scripts/sads-gate.mjs" --project <project>`; exit 1
   blocks advance until the BUILD-STATE record and the facts
   (git state, lockfile, declared check command run) match
   real evidence (never edit the record just to pass;
   `<sads-skill-dir>` = installed router folder).
   Chunk done = section renders, states covered, audit +
   break-test evidence logged. Gate done = owner approval or
   corrections recorded. Ship done = deploy verified live,
   rollback path named, sign-off logged. A phase with no
   passing exit check is not done, whatever the chat said.
9. **Low-end model proofing.** Every instruction the agent gives
   itself or the owner: one line, one job, checkable condition
   ("button text ≥16px", not "make it premium"). Number steps.
   Name the file to open, the thing to change, the proof to
   show. Vague quality words are banned unless followed by the
   measurable condition that satisfies them.
10. **Recovery step per phase.** Interview stuck (owner silent
    or unsure): take defaults, write PROJECT.md, ask confirm.
    Roadmap disputed: `devils-advocate` pass, owner decides,
    record. Preview rejected twice: show 2–3 rendered options
    on one axis, owner picks. Chunk fails audit/break-test:
    fix inside the chunk, re-verify, never advance broken.
    Gate corrections: loop inside the chunk; component changes
    propagate to preview + approved uses. Ship fails: roll
    back first, `autopsy` second, fix third. A failed phase
    returns to its own start, never skips forward.
11. **Pause is a state, not a failure.** Owner can stop at any
    gate; agent freezes per `agent-handoff-and-logs` (state,
    log, handoff, next action) so any agent/model resumes at
    the exact phase. Resuming never re-runs the interview or
    re-asks answered questions.
12. **Engineer ladder, not vibe leap.** Before code, the stack is
    decided and written (framework, database, auth, integrations)
    in `docs/PROJECT.md`/`docs/DECISIONS.md` — "the AI tool" is
    never the stack answer. Design follows written tokens/
    conventions (`design-tokens`, component preview), APIs follow
    current official docs, not memory (`verification-gates`).
    Every chunk brief is structured: context, task, constraints,
    expected output/proof. At a real decision point (queue, auth
    strategy, database) the agent asks until it has enough
    context instead of deciding quietly. Destructive actions
    (drop/delete/migrate production data, force-push, mass
    rename) need explicit owner approval naming the target,
    every time. Ship needs CI tests + review on the change
    (`testing-qa-automation`, `ai-code-review-pipeline`,
    `cicd-observability`) and production error monitoring
    (`ship-safely`). [Enhancement] Docs may arrive via MCP,
    web, or vendored files — the requirement is current docs
    checked, not one transport; monitoring may open a fix PR,
    never auto-merge it, and the fix re-enters at Gate.
13. **Anti-patterns — refuse these shapes.** See `## Anti-patterns` below.
## Phase table

```text
Phase      Entry condition          Exit check (all must pass)
Interview  /SADS start, no PROJECT  PROJECT.md written, 8 answers/
                                    defaults, owner confirmed
Roadmap    PROJECT.md confirmed     Chunk list in order, deploy
                                    named, v1 refusals listed
Preview    Roadmap approved         Archetype preview approved
                                    (HTML only if web-ui)
Chunk      Preview approved         Section renders, states done,
                                    audit + break-test logged
Gate       Chunk evidence shown     Owner approval/corrections
                                    recorded in LOG + STATE
Ship       All chunks gated         Live verified, rollback named,
                                    sign-off + autopsy logged
```

## Checklist

- [ ] Detected new vs old vs recorded-phase before asking anything
- [ ] Interview: one question at a time, default offered each time
- [ ] Unknowns defaulted + recorded; nothing invented; no blocking
- [ ] Old project scanned and reported; nothing broken/overwritten
- [ ] Missing record files created only if absent, seeded from scan
- [ ] `docs/PROJECT.md` written and owner-confirmed
- [ ] Archetype + track recorded; HTML preview only for web-ui
- [ ] Phase recorded in BUILD-STATE; no phase skipped unwaived; sads-gate.mjs exit 0 at Gate/Ship
- [ ] Only current phase's skills loaded (3–6, max 8)
- [ ] Exit check passed with evidence before advancing
- [ ] Instructions one line / one job / checkable; recovery named
- [ ] Stack written before code; chunk brief structured; destructive actions owner-approved; CI + monitoring named

## Anti-patterns

- Fifty questions in one message; an interview with no defaults, so the owner must know everything.
- Building during the interview; `PROJECT.md` living only in the chat.
- An old project "scanned" by rewriting it; answered questions re-asked on resume.
- Phase claimed done with no exit-check evidence, or a phase skipped outright.
- "Build me an app, make no mistakes" briefs; stack = the AI tool's name; destructive action taken on a vague "clean up"; auto-fix merged without gate.
- All skills loaded "for the whole project"; vague "make it premium" instructions a weak model cannot check; defaults taken silently.
- HTML preview / web UI ceremony forced on API, CLI, desktop, or automation work; full ceremony on a one-line fix (or Fast track used to skip floors).

## Verify

1. Fresh-folder test: `/SADS start` asks question (a) only, with
   a default, and builds nothing.
2. "Don't know" test: every answer unknown still produces a
   complete PROJECT.md with defaults recorded, zero invented facts.
3. Old-project test: scan report matches files/git; diff after
   onboarding shows only new `docs/` record files, no code edits.
4. Phase test: BUILD-STATE phase matches reality; trying to
   build before preview approval is refused or waiver-recorded.
5. Weak-model test: each phase instruction is one line, one job,
   with a checkable condition and a named recovery step.
6. Resume test: stop at a gate, new session enters at recorded
   phase without re-interviewing.
7. Archetype test: a CLI/API request produces no HTML preview step
   and BUILD-STATE records archetype + track; `sads-gate.mjs` fails a
   Gate record with FAIL checks and passes an evidenced one.
8. Ladder test: ask "what stack is this on, where does it run,
   what breaks first?" — answers come from PROJECT/DECISIONS
   files, not the agent's memory; a vague "clean up unused
   tables" stops for named-target approval, drops nothing.

## Source

Owner request (Shahidul, 2026-12-25): SADS installed anywhere should interview him first (what/why/where/how),
handle old projects on first `/SADS`, and act as one Orchestrator tool — workflow, design, when to pause, what
to follow or drop — robust enough that even a low-end model works well. Plan approved by owner 2026-12-25.
Added specifics (detection checks, defaults, exit checks, recovery steps) marked [Enhancement]. Archetypes/tiered ceremony/deterministic gate added 2026-12-25 after external audit (owner-approved).

Merged 2026-12-25 from Artem Techman reel (posted 2026-12-18, caption + transcript read): the vibe-coder-to-
engineer ladder (stack/architecture doc before code, custom design skills/tokens, real docs over stale
training data, structured briefs, ask-until- context, approval on destructive calls, CI + agent review,
production error monitoring) as rule 12. Most rungs already existed in SADS skills named there; structured
brief, explicit destructive-approval, and fix-PR-never-auto-merge guardrails added, transport/gating specifics
marked [Enhancement]. The reel's gated blueprint offer was not taken.
