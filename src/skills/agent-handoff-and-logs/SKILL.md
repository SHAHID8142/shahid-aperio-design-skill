---
name: agent-handoff-and-logs
description: Append-only work logs, handoff packets, decisions, claim/locking and verified resume. Use on multi-session or multi-agent projects.
---

# Agent handoff and logs

Tier 0 process skill. Continuity is a file discipline: repo records survive sessions; propagation + tiered archiving stop drift and token burn.

Reference: [references/do-and-dont.md](references/do-and-dont.md).

## When to use

**Use when:**

- Multi-session/multi-agent projects (tools/models/people switch).
- Resuming or handing over another agent's work.
- Chunked builds needing gates/sign-off/resume safety.
- Any change that other files describe: tokens/colours, names, prices,
  settings, routes, component behaviour (propagation, rule 12).
- Long-term projects with growing LOG/DECISIONS (rules 13–15).

**Do NOT use when:** a single-session, single-file fix with nothing to
resume (the diff is the record); choosing build sequence/gates (use
`chunked-build-workflow` — this skill owns the *record*, it owns the
*order*); root-causing a failure (use `autopsy`, then log its verdict);
multiplayer product features for end users (use
`collaboration-multiplayer`).

## Rules

1. **Four files, four jobs — never merge them.** In the project repo:
   `docs/BUILD-STATE.md` (current truth: goal, chunk list with status,
   exact stopping point, next step — overwritten as state changes);
   `docs/LOG.md` (append-only history: dated entries, who did what,
   evidence, next); `docs/DECISIONS.md` (choices + why + who approved,
   ADR-style, superseded never deleted); `docs/HANDOFF.md` (the packet
   for the next agent, rewritten at every handoff); plus
   `docs/INDEX.md`, the one-screen hot summary + archive pointers
   (rule 13). [Enhancement] State says *where we are*, log says
   *how we got here*, decisions say *why*, handoff says *what you
   do first*, index says *what to read*. One file doing all of
   them does none reliably.
2. **Log every work session, append-only.** Each `LOG.md` entry:
   date/time with timezone, agent name + model/tool, task/chunk,
   what was done, evidence (commit SHA, test/render result, file
   list), what was NOT done/untested, next step, blockers. Write it
   at the end of the session and at every approval gate — not from
   memory days later. [Enhancement] Entries are never edited or
   deleted; a wrong entry gets a new dated correction entry that
   references it. History is evidence, not a draft.
3. **Handoff packet is structured, not a summary essay.** `HANDOFF.md`
   carries: goal (one line); state as of date/time; done + evidence
   (commits, verified checks); in-progress exact point (file, chunk,
   half-finished what); **next action** — the single first concrete
   step; blockers and open questions; files changed / uncommitted
   work and where it lives; how to verify current state (commands,
   what passing looks like); risks and do-not-touch zones; owner
   approvals given and pending; failed attempts worth not repeating.
   A packet without a next action is a status report, not a handoff.
4. **Freeze before leaving.** The outgoing agent, before stopping:
   commit or explicitly park work (branch/stash named in the packet),
   stop or name running processes/servers, update BUILD-STATE + LOG +
   HANDOFF from verified reality (`git status`, branch, diff — not
   chat narrative), and sign off (rule 6). [Enhancement] If reality
   contradicts the narrative, the packet documents reality and flags
   the gap. A confident wrong handoff is worse than none.
5. **Resume protocol: read, verify, report, then work.** Incoming
   agent first reads BUILD-STATE, latest LOG entries, DECISIONS, and
   HANDOFF — then verifies live state before trusting any of it:
   git status/branch/HEAD, files named actually exist, claimed-done
   chunks actually render/pass, approvals recorded actually match.
   Then report understanding back in plain words: where work stands,
   exact next step, anything stale or contradictory found. Only then
   continue. Never silently restart, redo approved work, or re-ask
   questions DECISIONS already answers.
6. **Sign-off protocol per chunk.** When a chunk finishes, the agent
   signs it in LOG + BUILD-STATE: agent name/model, date, chunk,
   verdict (good / not good / why), evidence, untested list. Owner
   approval is recorded the same way (approved / corrections / waived
   + risk, date, owner's words where short). Unsigned work is
   unclaimed work; unrecorded approval will be re-litigated by the
   next agent. [Enhancement] Sign-off is a claim the next agent can
   check, so it names evidence, not effort ("worked hard" signs
   nothing).
7. **One writer at a time: claim before touching.** Before starting a
   chunk, record the claim in BUILD-STATE (chunk, agent, date/time,
   status: claimed/in-progress). A claimed chunk is not edited by
   another agent until released or signed off. Parallel agents take
   different chunks/files; shared files (state, log, settings) are
   append-or-merge carefully, never overwrite another agent's entry.
   Stale claim (no log entry since, agent gone): incoming agent flags
   it, verifies the work's real state, then re-claims with a log entry
   — never silently steals or silently waits forever.
8. **Decisions are recorded once, with why.** Every material choice
   (stack, design direction, scope cut, waiver, default taken for an
   unanswered question) lands in DECISIONS.md: date, decision,
   alternatives considered, why, who decided/approved, what would
   reopen it. A later agent may challenge a decision with evidence
   (`devils-advocate`) but may not silently contradict it; changing
   one adds a superseding entry, the old one stays readable.
9. **Stale-log detection is part of resume.** Treat the record as
   suspect when: last entry predates the latest commit; BUILD-STATE
   status disagrees with files/git; claimed evidence cannot be
   reproduced; approvals recorded but work absent (or work present,
   approval absent). On mismatch: trust verified live state, log the
   discrepancy as a correction entry, update BUILD-STATE, tell the
   owner plainly what was stale. Never build on an unverified claim
   because the log sounded confident.
10. **No secrets, no chat dumps in the record.** Logs/handoffs never
    carry API keys, tokens, passwords, `.env` contents, or customer
    data — name where a secret lives, never its value. Reference
    detail (diffs, PRs, docs) instead of pasting it; the packet stays
    readable in minutes. [Enhancement] If a secret was pasted into a
    log by a previous agent, flag it to the owner for rotation and
    append a correction — deleting the line does not un-leak it.
11. **Keep the record small enough to actually be read.** BUILD-STATE
    and HANDOFF stay one-screen-ish; LOG grows append-only but each
    entry stays tight; old sections archive by tier (rules 13–15),
    never deleted. If resuming requires reading an hour of prose, the
    system has failed — fix the record, don't blame the reader.
12. **Change propagation: one change, every record, same chunk.** A change is not done
    when the code changes; it is done when every place that *describes* it agrees. Same
    chunk, before sign-off, update all that apply: code; token/theme source; design-
    system docs (`DESIGN.md`, component preview/HTML, Storybook); README; BUILD-STATE;
    LOG entry; DECISIONS if it was a choice (accent blue → red is a decision, record old
    → new + why + who approved); screenshots/preview images; settings/CMS defaults;
    tests/fixtures naming the old value. [Enhancement] Proof, not promise: grep the repo
    for the old value in all its spellings (hex, rgb/hsl, token name, colour word, old
    name/route/price) — **zero results** outside dated history (LOG/DECISIONS/archive
    entries describing the past stay, they are history, not current truth) — and paste
    the grep + result count into the log entry. Any hit in current docs/code = chunk not
    done. Prevention beats grep: single-source values (tokens/settings file) and
    *generate* docs/previews from that source where possible (see `design-tokens`); a
    hand-copied value in docs is a stale doc waiting for its date. Gate/resume:
    spot-grep 2–3 current values docs vs code; mismatch fixed + logged.
13. **Hot / warm / cold tiers — the record has a reading budget.** [Enhancement] **Hot**
    (read every resume, target ≤ ~2k tokens total): `docs/INDEX.md` (one-screen summary:
    goal, current state, active decisions one line each, archive pointers, last-
    compacted date), BUILD-STATE, HANDOFF, latest ~10 LOG entries. **Warm** (read on
    need): current-quarter LOG/DECISIONS detail, component preview, roadmap. **Cold**
    (read only when a question points there): `docs/archive/LOG-YYYY-Qn.md`,
    `docs/archive/DECISIONS-YYYY.md`, old handoffs — full verbatim history, indexed from
    INDEX, never loaded by default. Budgets: INDEX ≤ 80 lines, BUILD-STATE ≤ 100,
    HANDOFF ≤ 80, hot LOG section ≤ 200 lines; a file over budget triggers compaction
    (rule 14), not a longer read.
14. **Compaction protocol — summarise closed work, archive verbatim, delete nothing.**
    Trigger: LOG or DECISIONS over ~300 lines / ~4k tokens, or monthly/quarterly,
    whichever first; run it as its own small chunk between gates, never mid-chunk.
    Steps: (a) copy the closed period verbatim to `docs/archive/LOG-YYYY-Qn.md`
    (decisions likewise); (b) replace it in the hot file with a compact summary block:
    per closed chunk 1–3 lines (what, verdict, commit/evidence pointer, owner approval
    date), per decision one line (date, decision, status active/superseded, archive
    link); (c) update INDEX (state, active decisions, archive pointers, last-compacted
    date); (d) log the compaction itself as an entry (what moved where, line counts
    before/after). [Enhancement] Summaries keep load-bearing facts — decisions,
    approvals, evidence pointers, open risks — and drop process narration; anything a
    future agent might dispute stays reachable verbatim in cold. Compaction that deletes
    is data loss with good manners.
15. **Reading protocol — index first, archive on demand.** Resume reads hot only: INDEX
    → BUILD-STATE → HANDOFF → latest LOG entries → active-decisions lines. Open
    warm/cold only when the task or a pointer demands it (a decision's why, a chunk's
    evidence, a regression's origin), and say which archive file was opened and why.
    Never bulk-read `docs/archive/` "for context"; that re-creates the token burn
    archiving exists to prevent. Same discipline as SADS loading: metadata/index first,
    detail on need.
16. **Decision inbox + guided review chapters (plannotator merge).** Pending owner decisions live in one decision inbox (in HANDOFF/BUILD-STATE): each with options, recommendation/default, and what blocks on it — never scattered through chat. Large reviews are split into guided chapters (what changed / why / risk / how to verify), approved chapter by chapter, so the owner never faces one giant undifferentiated diff or report.
17. **Cited repo wiki (optional warm layer, never authority).**
    Large repos may add a small concept wiki (component/workflow/
    invariant/decision/test/recipe/failure pages): 2–5 cited
    starters, every claim citing source path+commit, raw capture
    only for non-git material, one bounded source at a time.
    Brief tasks from it (files/invariants/risks/verification,
    cited), but read cited source before any implementation
    claim; stale/thin stated plainly. Update only diff-mapped
    concepts; doctor checks links/citations/staleness. Hooks
    remind only. Small repos: records suffice. Ref detail.
18. **Anti-patterns — refuse these shapes.** See `## Anti-patterns` below.
## Handoff packet format

```text
# Handoff — <project> (state as of <date time tz>)
From: <agent/model>  To: next agent  Owner approvals pending: <list/none>
Goal: <one line>
State: <chunk N of M; status per BUILD-STATE; branch/HEAD; uncommitted: none/where>
Done + evidence: <chunk — commit SHA, checks passed, rendered where>
In progress, exact point: <file/chunk, half-finished what, or "between chunks">
Next action: <single first concrete step>
Blockers / open questions: <list, or none>
Failed attempts not to repeat: <what, why it failed>
Risks / do-not-touch: <zones, fragile parts, accepted risks>
Verify by: <commands + what passing looks like>
Sign-off: <agent, date, verdict good/not good/why, untested list>
```

## Checklist

- [ ] BUILD-STATE, LOG, DECISIONS, HANDOFF exist in repo, four jobs separate
- [ ] Every session/gate appended a dated log entry with evidence + next step
- [ ] History never rewritten; corrections appended and referenced
- [ ] Handoff packet structured, verified against git/files, next action named
- [ ] Outgoing agent froze: committed/parked, processes named, signed off
- [ ] Incoming agent read record, verified live state, reported understanding
- [ ] Chunk claimed before editing; one writer; stale claims handled openly
- [ ] Decisions recorded with why; superseded, never silently contradicted
- [ ] Owner approvals/waivers recorded with date and risk
- [ ] No secrets in any record file; packet readable in minutes
- [ ] Change propagated same chunk (code/tokens/docs/preview/state/
      log/decisions); old-value grep = 0 current, proof in LOG
- [ ] Hot tier in budget; compaction on threshold; archive verbatim
- [ ] Resume read hot only; archive opened on demand, named, justified
- [ ] Decision inbox current; large reviews chaptered; wiki (if any) cited, doctor-clean, never cited over source

## Anti-patterns

- Handoff written from chat narrative, git/files unchecked; packet with no next action.
- Log edited to look cleaner; "done" signed without evidence; approval assumed from silence.
- Two agents editing one chunk; resume restarting from the brief, re-asking answered questions.
- Decisions living only in chat; secrets pasted into the record "for convenience".
- Value changed in code, docs updated "later", old value still greppable; compaction deleting instead of archiving.

## Verify

1. Fresh-agent test: from BUILD-STATE + HANDOFF alone, the exact next step, its chunk status, and pending approvals are unambiguous.
2. Pick a signed-off chunk: its evidence (commit, check, render) reproduces; owner approval for it is on record with date.
3. Compare log against git: latest entry is not older than latest commit; no entry was edited after the fact (corrections appended).
4. Simulate a switch: stop mid-chunk, hand over, resume — no redone work, no re-asked answered question, claim transferred openly.
5. [Enhancement] Grep the record files for secret shapes (keys, tokens, passwords): zero values, only locations named.
6. Propagation test: pick the last value change (accent/name/price); grep old value across code + current docs + preview: zero hits outside dated history; new value present in token source, docs, and preview; DECISIONS records old → new.
7. Inbox test: every pending owner decision is in the inbox with options/default/blocker; last large review was chaptered, not one blob.
8. Budget test: INDEX + BUILD-STATE + HANDOFF + latest LOG entries read in one sitting (~2k tokens); archives exist for closed periods, linked from INDEX, verbatim; nothing deleted.
9. Wiki test: every concept claim cites source+commit, task brief cites pages+files, stale page flagged; no claim rests on wiki alone.

## Source

Owner request 2026-12-25: log/handoff/sign-off continuity, propagation, hot/warm/cold archiving; specifics [Enhancement].
plannotator merge 2026-12-25, own words: decision inbox + guided chapters rule 16; licence unstated in brief, nothing copied.
Karpathy audit 2026-12-25, own words: jokim1/karpathy-skills @55b9f0a (MIT, Joseph Kim) cited repo-wiki merged as rule 17 (helper/manifest/hook machinery not adopted; SADS record files stay canonical).
