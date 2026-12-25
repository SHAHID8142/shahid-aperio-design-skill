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

**Do:** Propagate every change in the same chunk: code, tokens,
design-system docs, preview/screenshots, README, BUILD-STATE, LOG,
DECISIONS (old → new + why). Prove it: grep the old value in all
spellings — zero hits in current files, proof in the log entry.
**Don't:** Change accent blue → red in code and update docs "later".
**Why:** Later never comes; the next agent reads blue in the docs,
builds blue, and the owner pays for the same change twice. Dated
history (old LOG/DECISIONS entries) keeps the old value — that is
history, not current truth.

**Do:** Single-source values (token/settings file) and generate
docs/previews from that source where possible.
**Don't:** Hand-copy hex values, names, or prices into documentation.
**Why:** A hand-copied value is a stale doc waiting for its date;
generated docs cannot drift from the source they were built from.

**Do:** Tier the record: hot INDEX + STATE + HANDOFF + latest LOG
(~2k tokens, read every resume), warm current quarter, cold verbatim
archive in `docs/archive/` opened only on demand.
**Don't:** One ever-growing LOG.md read in full at every resume.
**Why:** Reading cost grows with project age until continuity itself
burns the budget; tiers keep resume cost flat forever.

**Do:** Compact on threshold (~300 lines / ~4k tokens, or quarterly):
archive the closed period verbatim, leave 1–3 line summaries +
one-line decisions + pointers, update INDEX, log the compaction.
**Don't:** Delete or rewrite history to make files shorter.
**Why:** Summaries keep load-bearing facts cheap; verbatim cold keeps
disputes answerable. Deletion is data loss with good manners.

**Do:** Read index first; open an archive file only when a pointer or
question demands it, and name which file and why.
**Don't:** Bulk-read `docs/archive/` "for context".
**Why:** That re-creates exactly the token burn archiving prevents.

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

Bad: Accent changed blue → red in code; DESIGN.md, preview, and
README still say blue; LOG grows to 2,000 lines; next agent reads it
all (token burn), trusts the docs, ships blue buttons on a red site.
Good: Same chunk updates token source, generated docs/preview,
README, STATE, DECISIONS (blue → red + why); old-hex grep = 0 in
current files, pasted in LOG. Closed quarters sit verbatim in
`docs/archive/`; resume reads INDEX + STATE + HANDOFF + latest
entries only.

```text
Propagation gate (before sign-off):
[ ] Code + token/settings source updated
[ ] Docs/preview/screenshots/README regenerated or updated
[ ] BUILD-STATE + LOG + DECISIONS (old -> new) updated
[ ] Old value grepped in all spellings: 0 hits in current files
    (dated history exempt); grep + count pasted in LOG entry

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
6. Last value change: old value greps to zero in current code/docs/
   preview; new value in token source + docs + DECISIONS.
7. Hot tier (INDEX+STATE+HANDOFF+latest LOG) ≈ ≤2k tokens; closed
   periods archived verbatim and linked; nothing deleted.

## Decision inbox and guided review (plannotator merge)

**Do:** keep every pending owner decision in one inbox with options, a recommended default, and what it blocks; split large reviews into chapters (changed / why / risk / verify) approved one by one.

**Don't:** scatter decisions through chat threads, or hand over one giant diff/report for a single yes.

**Why:** a non-coder owner can decide chapter by chapter; a blob approval is a rubber stamp, and scattered questions get lost.

```text
Bad:  "Big update done, approve?" (40 files, 3 decisions buried inside)
Good: "Chapter 2 of 4: pricing change. Why… Risk… Verify: click X.
       Decision inbox: 2 open, defaults named, 1 blocks Ship."
```

## Cited repo wiki (Karpathy audit)

**Do:** starter pages chosen from read sources (entrypoint, auth/data flow, test surface); concept pages short with type/title/description/source-commit/confidence; question mode answers wiki-first then source, with citations; update mode edits only mapped concepts + log.
**Don't:** copy tracked source files into raw/, summarise the whole repo, claim behaviour from wiki alone, auto-stage wiki edits, or install hooks/instruction edits unapproved.
**Why:** a cited map narrows search for the next agent; an uncited summary becomes confident drift.

```text
Bad:  wiki: "Auth uses sessions." (no source, code moved to tokens)
Good: concept cites src/auth/session.ts @<commit>, verified_by
       test command; brief lists invariant + risk + check, then
       agent reads the cited file before editing.
```
