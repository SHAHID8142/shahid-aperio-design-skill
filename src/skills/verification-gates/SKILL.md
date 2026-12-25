---
name: verification-gates
description: Hard verification gates, evidence before claims, tests shown, atomic commits. Use on every build, fix, or ship task.
---

# Verification gates

Tier 0 process skill. Evidence before claims, shown check output, no self-approved gate — a non-coder owner cannot catch theatre compliance by reading code.

Reference: [references/do-and-dont.md](references/do-and-dont.md).

## When to use

**Use when:**

- Every build, fix, redesign, or ship task — the gate checklist
  (rule 12) closes every chunk, no exceptions for "small" work.
- Choosing or upgrading a stack, framework, library, API, or
  version; adding any dependency.
- The agent is about to state a version number, API shape, price,
  limit, or "latest/best practice" claim.
- Before any commit, merge, deploy, or "done" report.

**Do NOT use when:** pure design critique with no code or claims
(`ux-laws`, `accessibility-audit`); adversarial attack passes
(`red-team` attacks, this skill verifies); post-failure dissection
(`autopsy`); reviewing someone else's PR as the review stage
(`ai-code-review-pipeline` — gates still apply to its verdict).

## Rules

1. **Evidence before claims.** Every factual claim about a stack,
   version, API, limit, price, or store/platform rule cites a
   source checked this session: official documentation or the
   project's own repo/changelog first, reputable open-source
   sources second, blog/forum last and labelled as such. Record
   link + date checked in the chunk log. A claim with no source
   is labelled `unverified` in plain words — never stated as fact.
2. **Training data is not a source for version-sensitive facts.**
   Latest versions, API signatures, config keys, deprecations,
   pricing, and limits change after any model's cutoff; answering
   them from memory is banned. Check the official docs/release
   notes, then answer. If no browsing/tool access exists, say
   "cannot verify, here is what I believe and its risk" and let
   the owner decide — never guess silently. [Enhancement] Stable
   fundamentals (how HTTP works, what a foreign key is) may come
   from knowledge; anything with a version number may not.
3. **Latest stable, checked, not newest-at-any-cost.** Before
   adopting/upgrading: read the official release notes for the
   latest stable (not beta/nightly unless owner asks), check
   breaking changes between installed and target, check the
   runtime/host actually supports it, and prefer boring proven
   versions for production. Record: chosen version, latest
   stable seen, date, why this one. Upgrading mid-chunk for
   fashion is banned; upgrades are their own chunk.
4. **Dependency discipline.** Before adding a dependency: does
   the platform/standard library/existing deps already do it?
   Check maintenance (recent releases, open security issues),
   licence compatibility, bundle/install size, and transitive
   count. Pin exact or caret-bounded versions — **no unpinned
   (`latest`, `*`) dependencies, ever** — and commit the lockfile
   in the same commit. Run the ecosystem audit (`npm audit`,
   `pip-audit`, `cargo audit`, …) and outdated check before
   adding/upgrading and at every ship gate; report findings with
   severity, fix or record accepted risk with owner sign-off.
   One dependency per need; two libraries doing the same job is
   a defect to remove, not a choice to keep.
5. **Small files, one responsibility.** [Enhancement] Thresholds:
   a source file over ~300 lines is a warning, over ~500 lines
   must split by responsibility (component / hook / service /
   types / utils) before the chunk closes; a function over ~50
   lines or nesting deeper than 3 levels gets extracted. Generated
   files, fixtures, and data tables are exempt and labelled.
   Splitting is by job, never by arbitrary line count — ten
   meaningless fragments are as bad as one giant file.
6. **Naming and comments.** Names say what the thing is/does in
   the project's existing vocabulary; no `data2`, `temp`, `misc`,
   `utils2`. Comments explain **why**, never restate what the
   code visibly does; every non-obvious decision, workaround,
   and magic number gets a why-comment with a link/date where
   it came from. Commented-out code is deleted, not kept "just
   in case" — git remembers. TODOs carry owner + date or are
   removed.
7. **Minimum, surgical, cleanup in-chunk.** Least code that solves
   the asked problem: no speculative feature/single-use abstraction/
   unrequested config/impossible-case handling. Every changed line
   traces to the request; match existing style. Remove orphans
   **your** change created; pre-existing dead code/adjacent fixes
   are logged as their own chunk, never drive-by edited. Ref detail.
8. **Checks run, output shown.** Before claiming done, run the
   project's own gates — formatter, linter, typechecker, tests,
   build — whichever exist; if none exist, say so and propose
   the minimum set as its own chunk. Paste or summarise the
   actual output (command + result lines) in the gate report.
   "Should pass", "looks correct", and reading the code are not
   verification. A check that was not run is listed as
   `not run — reason`, never silently skipped.
9. **Goal first, reproduce, verify.** Vague work becomes a runnable
   check before coding (invalid-input tests; reproduction fails→
   passes; refactor same checks before/after); plans read
   `step → verify: check`. Weak criteria trigger the gap check
   (`orchestrator-first-run` rule 13). No reproduction = labelled guess.
10. **Atomic commits, proper messages.** Commit after each small
    finished unit, not one blob at day end. One commit = one
    logical change that leaves the project working. Message:
    conventional form (`feat:`, `fix:`, `docs:`, `refactor:`,
    `chore:`) + what and why in plain words a non-coder owner
    can follow. Before committing: review the full diff
    yourself, confirm no secrets/keys/.env, no unrelated files,
    no failing checks. **Never commit with failing checks or
    secrets**; if the owner explicitly orders it anyway, record
    the override + risk in the log (secrets still never).
11. **Auto-checkpoint + panic undo (rollback is created, not just
    named).** Before each new chunk, major refactor, Pivot,
    migration, dependency upgrade, mass rename, data transform,
    or deploy: checkpoint the last verified state — commit if
    needed, tag `sads-checkpoint-<phase>-<YYYYMMDD-HHMM>`, record
    tag + plain-words description in BUILD-STATE — and confirm it
    exists before starting. Only verified states are tagged; a
    risky change with no checkpoint/backup does not start. Owner
    says "rollback" / "আগের অবস্থায় ফেরত নাও" → panic undo:
    preserve current work on a rescue branch/commit first (never
    destroy it), name the target checkpoint and what will change
    in plain words, restore, re-run checks, report — the owner
    needs no Git knowledge. Git checkpoints restore code, not
    live data: migrations/data transforms need their own backup
    + restore path named and tested before they run, and panic
    undo states plainly if data will not come back.
12. **Gate checklist per chunk, pass/fail with evidence.** Every
    chunk closes with the checklist below, each line `PASS`
    (evidence attached), `FAIL` (what + fix), or `N/A` (why).
    A chunk with a FAIL line is not done and does not advance
    the phase (per `orchestrator-first-run` /
    `chunked-build-workflow` gates). At Gate/Ship also run
    `node "<sads-skill-dir>/scripts/sads-gate.mjs" --project <project> --trust-project` (own project only; omit for untrusted repos); exit 1
    blocks advance. The script checks the record **and facts it
    cannot fake** (git HEAD/working tree, lockfile presence,
    declared check command actually run; `<sads-skill-dir>` =
    installed router folder, scripts ship inside it) — it is
    not approval, and editing BUILD-STATE just to pass it is
    theatre compliance, banned.
13. **No self-approved gates.** The agent that built the chunk
    cannot approve its own gate. Approval is: shown evidence
    (check output, rendered result, reproduction) **plus** owner
    approval at the gate, or a second independent check (fresh
    session/agent, CI) where the owner has delegated that.
    "I verified it myself" without shown output is not approval.
    Floors (accessibility, security, law, data safety) cannot
    be waived by the agent; owner waiver is recorded with risk.
    **Non-coder sign-off:** approval is asked on a plain summary
    — **You will see/do / Data saved / Why this way / What could
    break** — plus visual proof, never on a raw diff/schema. For
    UI chunks the agent runs the app itself (zero build/console
    errors), gives the exact local URL/launch step and a 3–5
    bullet manual click-test ("Click X → you should see Y; if
    not, tell me"); non-UI chunks give an owner-runnable sample
    check. Project **Do-Not-Repeat rules (max 10 bullets)** in
    memory are read before the chunk and updated only from real
    failures/autopsy — a repeated proven mistake is a gate FAIL.
14. **Never mask errors; smallest validation first; no blind mass edits.** Never suppress errors, add `eslint-disable`, disable typecheck/tests, or weaken validation to go green — fix the cause or record a reasoned exception. Validate smallest-first by change type (types→typecheck, route→route/build, SEO→ rendered metadata, asset→reference check, dependency→ install+build), then broader checks.
Mass edits only when the pattern is unambiguous, scope understood, diff inspectable, and validation possible. Gate lines may also be `UNVERIFIED` (not checked — never reported as PASS) or `BLOCKED` (cannot check, blocker named); PASS requires evidence.

15. **Acceptance ledger; reverify after change (unlazy merge).** Every acceptance criterion is a ledger row: criterion, evidence, status, verifier. Any later change touching a passed row voids its pass until reverified — stale evidence is FAIL, not PASS. Work ending incomplete/blocked carries a literal `HANDOFF REQUIRED` marker naming the exact reverify step; it cannot be reported done.
16. **Extracted vs inferred; weakest hop wins (graphify merge).** Label claims/edges EXTRACTED (directly observed in source/output) or INFERRED (derived). A chain's confidence equals its weakest hop; inferred links are never presented as extracted, and one inferred hop caps the whole conclusion at inferred.
17. **Anti-patterns / detector triage.** See below + reference.

## Gate checklist (copy into every chunk report)

```text
Gate — chunk <N> <name>
[ ] Claims sourced: docs/release links + date checked, or unverified labelled
[ ] Versions: latest stable checked, chosen version + why recorded
[ ] Dependencies: audit + outdated run, findings fixed/accepted, lockfile committed, none unpinned
[ ] Files: none over threshold unsplit; names clear; why-comments where non-obvious
[ ] Minimum+surgical: no speculative code; every line traces; own orphans removed, pre-existing dead code only logged
[ ] Checks run, output shown: format / lint / typecheck / tests / build (or not-run + reason)
[ ] Bugfix only: reproduction before (fail) and after (pass) shown
[ ] Diff reviewed: no secrets, no unrelated files, docs/records propagated
[ ] Commits atomic, conventional messages, project left working
[ ] Checkpoint tag recorded before chunk/pivot/risky change (or N/A + why); panic-undo target named
[ ] Plain summary shown (see/do · data · why · breaks); UI: exact URL + 3–5 click-test, zero console/build errors
[ ] Do-Not-Repeat rules (≤10) read; no proven mistake repeated
[ ] Evidence shown + owner approval (agent did not self-approve)
Verdict: PASS / FAIL — <one line why>
```

**Cross-chunk regression (shared-piece rule).** A change to shared
tokens, components, helpers, schema, or auth rules is not verified by
the current chunk's checks: run the full test suite and a smoke pass
over every already-approved chunk using the shared piece, show the
output, and list which earlier chunks were re-checked in the gate
report. A shared change with only local checks is a FAIL line.

## Checklist

- [ ] Version/API/limit claims cite official docs checked today
- [ ] Nothing version-sensitive answered from training data alone
- [ ] Latest stable + breaking changes checked before adopt/upgrade
- [ ] Dependency audit/outdated run; pinned versions; lockfile in
- [ ] Files under thresholds or split by responsibility
- [ ] Why-comments; minimum/surgical diff, own orphans removed
- [ ] Format/lint/typecheck/test/build run, output shown
- [ ] Atomic commits, readable messages, diff + secrets reviewed
- [ ] Checkpoint tagged before chunk/pivot/risky change; panic undo preserves current work
- [ ] Plain sign-off summary + click-test given; no raw-diff approval asked
- [ ] Gate checklist filled pass/fail; owner approved, not self
- [ ] No error masked to go green; smallest validation first; UNVERIFIED/BLOCKED never shown as PASS
- [ ] Acceptance ledger rows evidenced + reverified after change; incomplete work marked `HANDOFF REQUIRED`; claims labelled EXTRACTED/INFERRED, weakest hop caps confidence

## Anti-patterns

- Version and API answers from memory; `latest` dependencies with the lockfile uncommitted.
- Checks claimed but not run, output hidden; "done" declared with no diff review.
- A 1,000-line file kept "for now"; comments restating the code; cleanup promised for later.
- One giant end-of-day commit messaged `update` or `fix stuff`.
- Gate approved by its own builder; risky change with no checkpoint; bug fix with no reproduction.
- Jargon sign-off the owner cannot restate; "build passes" with no URL/click-test; panic undo that
  destroys current work or silently reverts live data; Do-Not-Repeat list past 10 or generic.

## Verify

1. Memory test: ask for a current library version/API — answer cites official docs with date, or says unverified; never a bare from-memory number.
2. Dependency test: `package.json`/equivalent has no `latest`/`*`, lockfile committed, audit output exists in the chunk log.
3. File test: no hand-written source file over ~500 lines unsplit; largest files listed with split plan or exemption.
4. Evidence test: last chunk report shows actual check commands + output lines, not "all good".
5. Commit test: recent history is small atomic commits with conventional messages; no commit contains secrets or a failing-check state the agent knew about.
6. Non-coder test: gate report opens with see/do · data · why · breaks, UI approval carries exact URL + 3–5 click-test bullets, pre-chunk checkpoint tag exists, and "আগের অবস্থায় ফেরত নাও" restores it in a fixture with current work preserved on a rescue branch.
7. Gate test: a chunk report exists with every checklist line PASS/FAIL/N/A and owner approval recorded separately from the builder's own verdict.

8. Masking test: diff contains no new suppression/disable/weakened validation without a recorded reasoned exception; unchecked lines read UNVERIFIED or BLOCKED.
9. Ledger test: change one passed criterion's code; its row reverts to unverified until reverified, and an inferred-hop conclusion is labelled INFERRED, never EXTRACTED.
10. Trace test: pick any changed line; it traces to the request or is logged separately. Speculative abstraction/config = FAIL.

## Source

Owner request 2026-12-25: harden SADS against training-data answers; thresholds [Enhancement].
Starred-repo audit merges 2026-12-25, own words: unlazy (acceptance ledger, reverify-after-change, `HANDOFF REQUIRED`) as rule 15; graphify (EXTRACTED vs INFERRED, weakest-hop confidence) as rule 16. Licence not stated in audit brief; no text/code copied.
Karpathy audit 2026-12-25, own words: multica-ai/andrej-karpathy-skills @2c60614 (skill declares MIT; no LICENSE file in repo — credited, nothing copied) think/simplicity/surgical/goal sharpened into rules 7/9; most already covered by gates/ledger/reproduce rules.
