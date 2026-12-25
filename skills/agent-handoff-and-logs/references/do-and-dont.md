# Agent handoff and logs — do and don't

## Rules

**Do:** Keep four files with four jobs: BUILD-STATE (where we are),
LOG (how we got here), DECISIONS (why), HANDOFF (what you do first).
**Don't:** One mega-notes file, or state held only in chat memory.
**Why:** Chat dies with the session; merged files rot into prose nobody
trusts or reads.

**Do:** Append a dated log entry every session and gate: agent/model,
task, done, evidence, untested, next step, blockers.
**Don't:** Edit or delete old entries to look cleaner.
**Why:** History is evidence; corrections are appended and referenced,
never rewritten.

**Do:** Write the handoff packet structured, with a single concrete
next action, verified against git and files before writing.
**Don't:** Summarise from chat narrative and hope it matches reality.
**Why:** A confident wrong handoff sends the next agent the wrong way
faster than no handoff.

**Do:** Freeze before leaving: commit or park work by name, name
running processes, update state/log/handoff, sign off with verdict.
**Don't:** Vanish mid-chunk with uncommitted work and a running server.
**Why:** The next agent inherits your mess as its first task.

**Do:** Resume by reading the record, verifying live state, and
reporting understanding before touching anything.
**Don't:** Trust the log blindly, or restart from the brief.
**Why:** Logs go stale; verification catches it, restarting wastes
approved work and re-asks answered questions.

**Do:** Sign every chunk (agent, date, verdict, evidence, untested)
and record owner approval/waiver with date and risk.
**Don't:** Leave approval assumed because nobody objected.
**Why:** Unrecorded approval gets re-litigated by every next agent.

**Do:** Claim a chunk in BUILD-STATE before editing; one writer at a
time; stale claims flagged, verified, re-claimed openly.
**Don't:** Two agents editing one chunk, or silently stealing/waiting.
**Why:** Parallel edits to one surface produce conflicts nobody owns.

**Do:** Record decisions with alternatives, why, who approved, and
what would reopen them; supersede, never delete.
**Don't:** Silently contradict a recorded decision.
**Why:** Challenge with evidence is allowed; quiet reversal destroys
trust in the whole record.

**Do:** Detect stale records on resume: log older than latest commit,
state disagreeing with files, evidence not reproducing.
**Don't:** Build on an unverified claim because it sounded confident.
**Why:** Verified live state wins; the discrepancy itself gets logged.

**Do:** Name where secrets live, never their values; reference diffs
and docs instead of pasting them.
**Don't:** Paste keys, tokens, `.env` contents, or customer data into
logs "for convenience".
**Why:** Every future session reads the log; a pasted secret is a
leaked secret, and deleting the line does not un-leak it.

## Bad vs Good

Bad: Agent A builds half a site, session ends. Agent B opens the
project, finds no state file, asks the owner the same questions,
rebuilds the navbar differently, contradicts the approved colours,
and reports "done" for work that was already approved last week.
Good: BUILD-STATE shows chunk 3 of 8 claimed by A, signed off to
chunk 2 with owner approval dated; LOG shows evidence per chunk;
HANDOFF names the exact stopping point and next action. B reads,
verifies git matches, reports understanding, claims chunk 3, and
continues — no redo, no re-ask, no contradiction.

```text
Resume gate (all must be true before editing):
[ ] BUILD-STATE + HANDOFF + latest LOG + DECISIONS read
[ ] Live state verified: git status/branch/HEAD, named files exist,
    signed-off chunks reproduce their evidence
[ ] Stale/contradictory items listed; corrections appended to LOG
[ ] Understanding reported: where work stands, exact next step
[ ] Chunk claimed in BUILD-STATE (agent + date) before first edit
```

## Quick test

1. Fresh agent, record only: can it state the exact next step and
   pending approvals without asking the owner?
2. Pick a signed-off chunk: evidence reproduces, approval on record.
3. Latest LOG entry vs latest commit: log is not older.
4. Stop mid-chunk and switch agents: resume with zero redone work.
5. [Enhancement] Grep record files for secret shapes: zero values.
