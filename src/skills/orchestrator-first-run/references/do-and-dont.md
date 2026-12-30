# Orchestrator first run — do and don't

## Rules

**Do:** Detect before asking: check `docs/PROJECT.md`,
`docs/BUILD-STATE.md`, existing code/docs/git. Empty = interview,
existing = scan, recorded phase = go there.
**Don't:** Ask "is this a new or old project?" when the folder
already answers it.
**Why:** Every question the files could answer taxes a non-coder
owner and teaches him the agent does not look.

**Do:** Interview one question at a time, plain language, with a
recommended default: "Where will it live? Default: free static
hosting, change later. Ok?"
**Don't:** Send a 20-question form, or ask without a default.
**Why:** One question gets answered; a form gets abandoned. A
default lets "ok" and "don't know" both move forward.

**Do:** Take defaults for unknowns, record `default taken, owner
can change` in PROJECT.md + DECISIONS.md, label placeholders.
**Don't:** Block until the owner knows everything, or invent
prices, testimonials, content, credentials to fill gaps.
**Why:** Blocking kills momentum; invented facts ship as lies the
owner must later hunt down.

**Do:** Old project: scan files/docs/git/design first, report
found facts plainly, ask only what the scan could not answer,
create missing record files only if absent.
**Don't:** Rename, reformat, "clean up", or overwrite anything
during onboarding.
**Why:** First contact that breaks working code destroys trust in
every later gate; the scan is read-only by design.

**Do:** Write `docs/PROJECT.md` (what/why/who/deploy/budget/
content/taste/backend-CMS/defaults/open questions) and get one
owner confirmation read.
**Don't:** Keep the brief in chat memory.
**Why:** Chat dies with the session; the next agent/model reads
the file instead of re-interviewing.

**Do:** Run the state machine in order — Interview → Roadmap →
Contract Lock (where required) → Preview → Chunk → Gate → Ship —
phase recorded in BUILD-STATE, advance only on passing exit checks,
waivers recorded with risk.
**Don't:** Build during interview, preview after building, or
claim a phase done because the chat sounded finished.
**Why:** Skipped phases are where wrong assumptions get expensive;
the exit check is the barrier, not the agent's confidence.

**Do:** Load only the current phase's skills (3–6, max 8).
**Don't:** Load the whole library "for the project".
**Why:** Token burn and hallucination rise with context; the
phase table already names what this phase needs.

**Do:** Write instructions one line, one job, checkable:
"Primary button: text ≥16px, tap target ≥44px, proof: screenshot
at 375px."
**Don't:** "Make it premium / modern / clean."
**Why:** A low-end model cannot check an adjective; it can check
a number, a file, and a proof.

**Do:** Name the recovery step when a phase fails: defaults for
stuck interview, 2–3 options after two preview rejections, fix
inside chunk after failed audit, rollback before autopsy on
failed ship.
**Don't:** Push forward broken, or restart the whole project.
**Why:** A named way back keeps a weak model (and a tired owner)
from improvising the worst option under pressure.

**Do:** Pause cleanly at any gate: freeze state/log/handoff with
exact next action, resume at the recorded phase.
**Don't:** Re-run the interview or re-ask answered questions on
resume.
**Why:** Re-asking is the fastest way to make the owner stop
using the system.

## Engineer ladder (Artem Techman merge)

**Do:** Write the stack decision before code, brief each chunk as
context / task / constraints / expected proof, and stop for
named-target owner approval before anything destructive.
**Don't:** Answer "what stack?" with the AI tool's name, brief
with "build this, make no mistakes", or let "clean up" drop a
production table.
**Why:** The owner manages the system only when decisions live
in files he can read; quiet agent decisions are where wrong
auth, wrong database, and dropped tables come from.

**Do:** Ground API work in current official docs (MCP, web, or
vendored — transport is [Enhancement], currency is the rule),
gate changes with CI tests + review, and let monitoring open a
fix PR that re-enters at Gate.
**Don't:** Code deprecated methods from training memory, ship
untested on a Friday, or auto-merge an agent's production fix.
**Why:** Stale memory hallucinates confidently; tests, review,
and a human gate are what turn a generated fix into a safe one.

## Bad vs Good

Bad — one-leap guess, no interview, no phase:

```text
Owner: "I need an app for my shop."
Agent: *builds full app + backend + fake products + prices*
Owner: spends days fixing wrong assumptions piece by piece.
```

Good — detect, interview with defaults, file, phase:

```text
Owner: "/SADS start — app for my shop."
Agent: (folder empty -> new project) "What should the app do
  first: show products, take orders, or both? Default: show
  products + WhatsApp order button. Ok?"
Owner: "Ok."
Agent: ... one question at a time ... writes docs/PROJECT.md,
  phase=Interview done, next=Roadmap. Builds nothing yet.
```

Bad — old project onboarding that edits:

```text
Agent: "I cleaned up your folders, renamed components, and
  rewrote the README to match SADS."
```

Good — scan, report, ask missing only:

```text
Agent: "Found: Astro site, 6 pages, no CMS, last commit 3 weeks
  ago, no docs/ record. Created docs/INDEX/STATE/LOG/DECISIONS
  from scan, changed no code. Missing: who edits prices after
  launch — you, or me? Default: you, via CMS later."
```

## Quick test

1. Empty folder, `/SADS start`: exactly one question, with a
   default, nothing built.
2. Answer "don't know" to everything: PROJECT.md still complete,
   defaults recorded, zero invented facts.
3. Old project: post-onboarding diff = new `docs/` files only.
4. Try to build before preview approval: refused, or waiver +
   risk recorded.
5. Stop at a gate, new session: enters at recorded phase, no
   re-interview.

## Grill, glossary, ADR 3-test (mattpocock merge)

**Do:** take open decisions one at a time — options, recommendation, owner picks, record. Keep one canonical domain term per concept in the project `CONTEXT` glossary. Write a full ADR only when the choice is hard to reverse, surprising without context, and a real trade-off was weighed.

**Don't:** bundle five unresolved decisions into one approval, let synonyms drift across code/docs, or ADR every reversible preference.

**Why:** single decisions get real answers; glossary drift and ADR theatre both tax every future session.

```text
Bad:  "Approve the plan?" (auth, billing, hosting all undecided inside)
Good: "Decision 1 of 3: who edits prices? Recommend CMS (you, no code).
       Pick, then we take hosting." Glossary: 'press job' everywhere.
```

## Gap check (Karpathy audit, extended)

**Do:** lookup before asking; ask only facts passing all four tests, one round of at most three, each naming what changes and your recommendation; wait on dependent work, keep reading.
**Don't:** grill every branch on an ordinary prompt, ask what the repo/delegation already answers, announce the check when there is no gap, or write an assumption instead of asking an owed question.
**Why:** intent decisions belong to the owner, facts belong to lookup; asking everything taxes the owner, asking nothing invents scope.

```text
Bad:  "Add delete button" -> silently hard-deletes records.
Good: "Hide, mark inactive, or remove? Recommend inactive
       (matches this table). Waiting on that; reading code meanwhile."
       Rename with one reading -> just rename, no question.
```

## Decision frontier, live domain sharpening (mattpocock audit, MIT)

**Do:** keep owed questions dependency-ordered — ask only what
settled answers already unblock, recompute after each answer, and
confirm shared understanding before acting. Sharpen terms as they
surface: conflict with the glossary is called out, fuzzy words get
one canonical term, generic nouns are qualified by their owner
("Message Action", not "Action") inside one context, edge scenarios
probe concept boundaries, and stated behaviour is checked against
the code. Glossary edits land immediately; the glossary stays
implementation-free; files are created lazily at first entry.
**Don't:** dump the whole decision tree in one round, batch glossary
updates for later, turn the glossary into a spec/scratchpad, or
record an ADR for an ephemeral rejection.
**Why:** dependent questions asked early collect guesses that the
parent answer then invalidates; fuzzy terms silently fork the model
across code, docs and tests.

```text
Bad:  Q1 hosting? Q2 database? Q3 auth? (Q2/Q3 depend on Q1) + "account" everywhere
Good: "First: who edits content — you or me? Recommend you (CMS)."
      -> settles hosting/auth branches; "Customer" vs "Login" split in glossary now
```

## Structured brief (Muhammad Dastgeer merge)

**Do:** brief any delegated agent or AI feature like a new teammate: role, context (for whom, why), exact task with limits, constraints, output format, expected proof. Treat the first output as a draft and iterate with named changes.
**Don't:** send a bare wish ("write an email", "make it better") and blame the model, or re-ask vaguely when the draft misses.
**Why:** most weak output is an underspecified brief; structure is cheaper than rework rounds. [Enhancement] Role labels scope, it does not grant authority; machine-consumed output gets a machine-checkable format.

```text
Bad:  "Write an email about the delay."
Good: "Role: support writer. Context: customer waiting on a press job.
       Task: apology + new date, under 120 words, calm tone.
       Format: subject + 3 short paragraphs. Proof: date matches order."
```
