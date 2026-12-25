---
name: agent-handoff-and-logs
description: Log, handoff, sign-off, and multi-agent continuity — append-only work log, decisions record, build-state file, structured handoff packet, chunk claiming/locking, resume protocol that verifies live state before trusting the log, and owner approval recorded, so a new agent resumes exactly where the previous one stopped. Use on any multi-session or multi-agent project.
---

# Agent handoff and logs

Tier 3 screen/flow skill. The failure this prevents: agent A works,
stops or becomes unavailable, agent B starts cold — re-asks answered
questions, redoes finished work, contradicts recorded decisions, or
worse, trusts a stale summary and builds on a state that no longer
exists. Chat memory dies with the session; files in the repo survive.
Continuity is a file discipline, not a memory feature.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Any project spanning more than one session or more than one agent
  (switching tools, models, accounts, or people).
- Resuming work another agent/session started, or handing work over.
- Chunked builds (`chunked-build-workflow`) needing gates, sign-off,
  and resume safety between chunks.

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
   for the next agent, rewritten at every handoff). [Enhancement]
   State says *where we are*, log says *how we got here*, decisions
   say *why*, handoff says *what you do first*. One file doing all
   four does none reliably.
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
    entry stays tight; old log sections may be archived to
    `docs/log-archive/` with a pointer, never deleted. If resuming
    requires reading an hour of prose, the system has failed — fix
    the record, don't blame the reader.
12. **Anti-patterns — refuse these shapes.** Handoff written from chat
    narrative without checking git/files; log edited to look cleaner;
    "done" signed without evidence; two agents editing one chunk;
    resume by restarting from the brief; decisions living only in
    chat; approval assumed because nobody objected; packet with no
    next action; secrets pasted "for convenience". Each one makes the
    next agent slower or wronger than starting cold.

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

## Verify

1. Fresh-agent test: from BUILD-STATE + HANDOFF alone, the exact next
   step, its chunk status, and pending approvals are unambiguous.
2. Pick a signed-off chunk: its evidence (commit, check, render)
   reproduces; owner approval for it is on record with date.
3. Compare log against git: latest entry is not older than latest
   commit; no entry was edited after the fact (corrections appended).
4. Simulate a switch: stop mid-chunk, hand over, resume — no redone
   work, no re-asked answered question, claim transferred openly.
5. [Enhancement] Grep the record files for secret shapes (keys,
   tokens, passwords): zero values, only locations named.

## Source

Owner request (Shahidul, 2026-12-25): log management, handoff,
sign-off, and multi-agent management in SADS, so when one agent stops
or he switches agents, the next resumes exactly where the previous
ended; asked for research to make it better. Research applied:
freeze/transfer/thaw handoff phases with verify-before-write against
repository reality; structured packet fields (summary, changed files,
failed attempts, open risks, load-bearing next action); state/log/
decisions separation and size discipline; progress-file + git-history
resume (long-running agent harness practice). File layout, claim/
locking, sign-off, and stale-detection rules developed from that spec;
added specifics marked [Enhancement].
