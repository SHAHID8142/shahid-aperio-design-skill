---
name: chunked-build-workflow
description: Build in approved chunks, never one leap — roadmap, component preview, approval gates. Use for multi-section builds for non-coders.
---

# Chunked build workflow

Tier 3 screen/flow skill. Plan first, preview components, build **one section at a time**, prove it, stop for approval; never jump ahead.

Explained version: [references/do-and-dont.md](references/do-and-dont.md).

## When to use

**Use when:**

- Starting any website/app with more than one section or screen, or
  resuming one mid-build.
- Owner gives a brief ("a cleaning shop website like this") and expects
  a finished product.
- A previous one-leap build needs restructuring into reviewable chunks.

**Do NOT use when:** a single named fix/polish (use `/SADS fix` /
`/SADS polish`), one component alone (its owning skill, e.g.
`button-rules`), whole mobile-app store/release map (use
`mobile-app-build`), or booking-system specifics (use
`booking-system-build`). This skill owns the *sequence and gates*;
other skills own each slice's craft.

## Rules

1. **Roadmap and documentation before any code.** First deliverable is
   a written plan, not a page: goal, pages/sections in build order,
   components needed, data/CMS shape, backend pieces, deploy target,
   risks, and what v1 refuses to do. Check existing project docs first
   (README, AGENTS.md, briefs, prior decisions) and follow or explicitly
   challenge them — never silently contradict recorded decisions.
   [Enhancement] Keep the roadmap in the repo (e.g. `docs/ROADMAP.md`)
   so any agent/session resumes from the same plan.
   Spec before code: each chunk gets a concise spec — who for,
   normal behaviour, missing/invalid input, constraints,
   out-of-scope, verification; then tasks, then implement.
   Unanswered questions become agent guesses; surface them in the
   spec. Disposable prototype = prompt is fine; payments/private
   data/security/shared code = spec mandatory, concise, never a
   30-page unread document. Verifiable behaviour, not "looks right".
   **Non-coder sign-off:** every spec, Contract Lock, preview, and
   gate report opens with four plain lines — **You will see/do /
   Data saved / Why this way / What could break** — in the owner's
   language, jargon-free. Approval is asked on that summary plus
   visual proof, never on a raw code diff/schema the owner cannot
   judge; a spec he cannot restate is rewritten, not approved.
2. **Ask missing-info questions before building.** Batch once,
   plain words: audience, goal, content (real or placeholder?),
   deploy/domain, backend/CMS, SEO, languages, budget/deadline,
   must-have vs later. [Enhancement] Recommended default per
   question; record answers/defaults. Never invent content,
   prices, testimonials, credentials — label placeholders.
3. **Preview by archetype — form follows archetype.**
   Record archetype + track in BUILD-STATE (router). Before Preview,
   archetypes that require it pass **Contract Lock** (Roadmap →
   Contract Lock → Preview): `full-stack-app`, `api-backend`,
   `desktop-webview`, `mobile-app` lock schema/ERD, RBAC matrix,
   state transitions, API/IPC contract first
   (`fullstack-data-auth-contracts`); `desktop-native-plugin` locks host
   SDK/API, entry points, command IDs, thread/UI; `print-docs` locks
   trim/bleed/CMYK/fonts/imposition. Owner-approved, in BUILD-STATE; no build code before lock. Preview forms:
   `web-site`/`full-stack-app`/`desktop-webview` on a framework
   (React/Next/Astro/Tauri): temporary `/_preview` route/story page
   rendering the **real components** with real tokens and demo data
   (per role where roles exist); static HTML preview file **only**
   for static sites. `api-backend`: contract examples. `mobile-app`:
   real screens on simulator/device. `desktop-native-plugin`:
   host-surface mock. `cli-or-automation`: `--help` + sample runs /
   dry-run input-output + idempotency/rollback. Non-web chunks are
   modules/endpoints/commands/jobs/screens, not page sections;
   never force HTML preview or web ceremony onto them. Owner
   reviews, refines, approves the preview; remove or gate
   `/_preview` before Ship. [Enhancement] Preview uses real tokens
   and real component code, not a picture of them, so approval
   means something and conversion drift cannot occur.
   Existing project: `existing-project-token-sync` extraction
   precedes preview/section work; preview is built inside the
   project's tokens/components, drift reported, never stealth-
   restyled.
4. **Approved components are reused as-is — this is a rule.** What the
   owner approved in the preview is what ships in the site: same
   markup, tokens, states, behaviour. No silent redesign during
   assembly, no second button style invented on page three. If a
   section genuinely needs a variant, show the variant, get approval,
   add it to the preview/library, then use it.
5. **Auto-checkpoint before the chunk; panic undo always available.**
   Before starting a chunk, major refactor, or Pivot, checkpoint
   the last verified state: commit if needed, tag
   `sads-checkpoint-<phase>-<YYYYMMDD-HHMM>`, record it in
   BUILD-STATE. Only verified states are tagged. Owner says
   "rollback" / "আগের অবস্থায় ফেরত নাও" → preserve current work
   on a rescue branch/commit (never destroy it), name the target
   checkpoint + what changes in plain words, restore, re-run
   checks, report — no Git knowledge required. Git restores code,
   not live data; data/migration rollback needs its own backup
   named before the change. Project memory also carries
   **Do-Not-Repeat rules (max 10 bullets)** from real failures in
   this project; read them before planning a chunk, add/prune
   after autopsy, never generic advice.
   **Commit/push discipline (owner rule 2026-12-27):** commit at
   every approved chunk/gate, before risky changes, after each
   verified fix — never one session-end blob. Push at gate when
   remote exists + owner authorised (ask once, record; else
   report unpushed, never invent remote/make repo public).
   Risky/multi-chunk on a branch, not live/main. Conventional
   message + plain what/why; diff reviewed; never secrets/
   `.env`/`.sads/`; never force-push/shared-history rewrite.
   Session end: clean tree or dirty named+parked in BUILD-STATE/
   HANDOFF; silent dirty = gate FAIL. **Safety net (reel):**
   first run checks Git+remote, separate test DB (never live
   data), restore-proven backups, plan before destructive work,
   ask before delete/drop/migration, rollback practised; backup
   frequency fits loss tolerance. Detail: reference.
6. **Build one section at a time, in page order.** Navbar, then hero,
   then trust strip, then each section, footer last (or the roadmap's
   order). One chunk = one section/screen/flow the owner can see and
   judge whole. [Enhancement] Chunk sizing: if a chunk needs more than
   one sitting or touches unrelated areas, split it; if two chunks
   cannot be judged separately, merge them. Never parallel-build
   unapproved sections "to save time".
7. **Each section is finished completely before reporting.** Frontend,
   backend, CMS/data connection, UI polish, UX details, responsive
   (mobile/tablet/desktop), states (loading/empty/error), accessibility
   basics, and content wiring — all of it, for that section only.
   A pretty section with fake data and no error state is not done;
   it is a demo. Placeholder content stays labelled as placeholder.
8. **Audit, verify, try to break — then report.** Before the gate:
   self-audit against the selected SADS skills, verify by actually
   running/rendering (not by reading code and hoping), and red-team
   the chunk (broken input, empty CMS, slow network, tiny screen,
   keyboard only, double submit). Fix what breaks. Report what was
   checked with evidence, what is untested, and the honest verdict.
9. **Approval gate: stop and wait.** Run
   `node "<sads-skill-dir>/scripts/sads-gate.mjs" --project <project>`
   at Gate/Ship; exit 1 blocks advance until BUILD-STATE matches
   facts (git, lockfile, checks run). End with gate format, **stop**.
   Never start next section without approval — not "while waiting",
   not scaffolding. Owner attention: one finished thing at a time.
10. **Correction loop stays inside the chunk.** Corrections are applied
   to the current section, re-verified, re-reported at the same gate. A Pivot
   starts with an auto-checkpoint (rule 5) before records change.
   If a correction changes an approved component, update the preview/
   library and every already-approved use, and say so. **Shared-piece
   regression:** any change to shared tokens, components, helpers,
   schema, or auth rules triggers the full test suite plus a smoke
   pass over every already-approved chunk using that piece, in the
   same chunk before its gate — current-chunk checks alone never
   close a shared change. **Pivot:** a requirement/schema/role
   change mid-build stops coding; PROJECT/contract/roadmap/
   BUILD-STATE update + impact list + owner approval come first,
   then resume at the named chunk. Any value
   change (accent colour, name, price) propagates in the same chunk
   to code, tokens, design-system docs, preview, README, state/log/
   decisions, with old-value grep = zero in current files as proof
   (see `agent-handoff-and-logs` rule 12) — docs updated "later"
   means the chunk is not done. [Enhancement]
   After two correction rounds on the same point, stop guessing:
   show 2–3 concrete options (rendered, not described) and let the
   owner pick.
11. **State file makes resume safe.** [Enhancement] `docs/BUILD-STATE.md`:
    roadmap link, chunk statuses, decisions/defaults, approved
    components, open questions; update every gate. New session
    reads it first, continues from gate, never restarts.
12. **Exceptions narrow and named.** Tiny fixes skip workflow,
    still verified/reported. Owner gate waiver recorded + risk;
    one chunk's waiver ≠ project's. Floors (accessibility,
    security, law, data safety) never waived.
13. **Refactor only on evidence, in gated slices.** Name problem
    + payoff (future change made easier; none = no refactor);
    ground candidates in churn/co-change/fix-cluster history
    (exclude merges/bulk/lockfiles), not taste — cold-but-ugly =
    **Do Not Refactor**. Baseline recorded verbatim pre-edit;
    red/missing = characterization-test-first or report-only.
    1–2 snapshot-revertible slices verified vs baseline; failure
    restores slice, owner edits intact. Report-only: weak
    verification/high risk/behaviour change/framework removal/
    hot path sans benchmark; cross-cutting escalates to Pivot.
    Sensitive areas need strong pre-existing tests. Ledger every
    verdict + commit. DRY/SOLID/patterns are questions, not
    commandments. Detail: reference.
14. **Anti-patterns — refuse these shapes.** See `## Anti-patterns` below.
15. **Capability map before spec; delta spec after (Addy Osmani audit).** Bundled capabilities decompose first: stable kebab-case module ids, one-way dependencies, provider-boundary interfaces, build order — owner-approved, then recurse per module. Roadmap carries **Not Doing** with reasons. Follow-ups get delta specs (current → new, success, boundaries), never rewritten history; unchecked tasks finish, carry, or drop by owner agreement.

## Approval gate format

```text
Chunk N of M: <section> — ready for your approval
You will see/do: <plain words, no jargon>
Data saved: <what, or "none">
Why this way: <vs the alternative>
What could break: <honest, plain>
Built: <what, frontend/backend/CMS, real or placeholder content>
Try it: <exact local URL or launch step; agent already ran it, zero build/console errors>
Click-test: 1) Click X → you should see Y; if not, tell me. 2) … (3–5 bullets; non-UI: sample command/input → expected output)
Checked: <rendered sizes, states, keyboard, audit, break attempts>
Not checked / risks: <honest list>
Checkpoint: <sads-checkpoint-… tag before this chunk; say "rollback" / "আগের অবস্থায় ফেরত নাও" to return>
Verdict: <good / not good / why>
Next chunk (not started): <section>
Reply: approve / corrections…
```

## Checklist

- [ ] Roadmap written before code; existing docs checked
- [ ] Missing-info questions asked once, answers/defaults recorded
- [ ] Contract Lock approved where archetype requires; archetype preview shown/refined/approved (/_preview framework, HTML static only); sads-gate.mjs exit 0 at Gate/Ship
- [ ] Approved components reused as-is; variants re-approved
- [ ] One section per chunk, page order, nothing built ahead
- [ ] Section complete: frontend + backend + CMS + polish + responsive + states
- [ ] Audited, verified by rendering, try-to-break attempted
- [ ] Gate report sent (plain summary + URL + 3–5 click-test + checkpoint tag); stopped; waiting for approval
- [ ] Checkpoint tagged before chunk/pivot; Do-Not-Repeat (≤10) read before planning
- [ ] Committed at gate/before risky/after verified fix; pushed if remote+authorised, else unpushed reported; tree clean or dirty parked+named
- [ ] Corrections looped inside chunk; component changes propagated
- [ ] State file current at every gate
- [ ] Refactor chunks: evidence + payoff + baseline recorded; ≤2 gated slices; Do-Not-Refactor list present

## Anti-patterns

- Whole-site one-leap build; backend built for sections not yet approved.
- Preview approved, then redesigned during assembly; a second button style invented on page three.
- "Done" reported from reading code, never from rendering or running the section.
- Next section started "while waiting" at the approval gate, even as mere scaffolding.
- Corrections applied silently to approved sections; roadmap written after the build to justify it.
- Jargon spec rubber-stamped; approval asked on raw diff; "build passes" with no URL/click-test;
  chunk/pivot with no checkpoint; panic undo destroying current work.
- UI built before Contract Lock on a CRM/API/mobile/desktop-webview build; requirement pivoted in code while records describe the old plan; shared token/helper changed with only current-chunk checks.
- Taste refactor of cold code; ten-candidate cleanup run; behaviour changed under a refactor label; baseline never recorded.

## Verify

1. Roadmap/state match reality; no unplanned section exists.
2. Shipped components match approved preview or variant approval.
3. Render mobile/tablet/desktop, real + empty data; states honest.
4. Nothing beyond current chunk built (state-file timestamps).
5. Non-coder test: gate report opens with see/do · data · why · breaks, gives exact URL + 3–5
   click-test bullets, names the pre-chunk checkpoint tag; "আগের অবস্থায় ফেরত নাও" restores it in a
   fixture while current work survives on a rescue branch.
6. Fresh agent test: next step + gate unambiguous from state file.
7. Refactor test: evidence+payoff cited, baseline pre-edit, failed slice restores tree/owner edits, cold code Do-Not-Refactor.

8. Map test: bundled request → approved capability map (stable ids, acyclic deps, Not Doing) before specs; follow-up = delta spec, plan intact.
9. Git test: approved chunk ends committed (+pushed if remote/authorised); seeded secret/`.sads/` file excluded; session-end dirty tree named/parked, never silent.

## Source

Owner request 2026-12-25 (Bengali): roadmap, questions, component preview, approved components reused, one section at a time, approval gate, never jump ahead; specifics [Enhancement]. Karpathy audit 2026-12-25, own words: jokim1/karpathy-skills @55b9f0a (MIT, Joseph Kim) evidence-gated refactor rule 13; its autonomous no-approval mode rejected — SADS gates win.
Addy Osmani `agent-skills` re-audit 2026-12-25 @702dac3 (MIT,
attributed; own words, nothing copied): rule 15 merged.
Owner rule 2026-12-27: commit/push discipline in rule 5 (agent had
not committed regularly on a real project). Mindset Affiliates reel
2026-12-26 safety-net checklist merged into rule 5, own words.
