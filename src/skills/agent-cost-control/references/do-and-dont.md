# Agent cost control — do and don't

Cost is a design property of the setup — what loads, what tools
exist, when loops stop — not a surprise on the invoice.

## Load less, prune tools

**Do:** split instructions into triggered micro-units; expose only
the tools the task class uses; defer the rest behind discovery.

**Don't:** ship a monolith instruction file and full tool schemas
on every turn "just in case".

**Why:** default context is paid per turn whether it is used or
not; unused surface is pure tax and extra ways to go wrong.

## Guard loops, measure billed

**Do:** cap iterations, detect no-progress repeats, set a spend
ceiling that stops cleanly with state saved; track billed
tokens/cost per task type including cache hits.

**Don't:** let retries spin, restart whole tasks from zero, or
claim savings from estimates.

**Why:** loops are where cost explodes silently; only billed
numbers separate a real saving from a story.

## Prove it over three sessions, fail open

**Do:** keep an optimisation only after three comparable sessions
show billed saving with checks green and no extra rework; if
metering breaks, warn and continue.

**Don't:** adopt on one lucky run, cut verification to save
tokens, or let cost tooling block/lose work.

**Why:** variance lies, rework eats savings, and a meter that
stops the work costs more than the tokens it counts.

## Batch repetitive tool calls

**Do:** write one short loop program for many similar tool/MCP
calls; run it sandboxed (no open internet, same permissions),
return a summary. Huge tool surface: discovery + execute.

**Don't:** make the model round-trip every call, re-sending
history and schemas; or batch destructive calls without
approval and a dry-run count.

**Why:** round trips multiply tokens and latency; the calls
themselves are unchanged, only who loops them changes.

## Bad vs Good

```text
Bad:  all 40 tools + full instruction monolith every turn;
      retry loop ran 60 times; "saved 30%" from a token estimate.

Good: 6 matched micro-units + 5 tools loaded; loop guard stopped
      at 5 no-progress repeats with state saved; billed cost per
      chunk down over 3 comparable sessions, checks green,
      cache-hit rate recorded.
```

## Quick test

Fresh session: list what loaded by default and what it costs.
Force a loop failure: guard stops it cleanly. Open billed records
for three comparable sessions. Pass = pruned load, guarded loops,
billed proof — and metering failure only ever warns.

## Instruction-file audit (Karpathy audit)

**Do:** discover layers on a fixed list only (visible system/developer, active skills, root-to-target AGENTS/CLAUDE, known global/auto-memory; mark unreadable with reason, never recursive-sweep); coverage Present/Partial/Missing by substance; quality axes lean/unambiguous/current/contradiction-free/rules-to-judgment/disclosure/duplication/memory-routing/references; rank by tokens x replay tier; tag every cut safe-for-all vs frontier-only; consolidated report with what's good + concrete diff.
**Don't:** flag legitimate architecture maps/commands/vocabulary as bloat, double-count coverage gaps as quality findings, soften safety rules, hoist to a global file some harnesses never load, or rewrite before approval.
**Why:** the instruction file is itself LLM-read code on every turn; bloat, vagueness and contradictions there manufacture the exact failures it exists to prevent.

```text
Bad:  "File is long, delete half." (strips low-tier reader's only copy)
Good: "Coverage 3/4 (goal partial). Critical CE4 contradiction
       lines 40/88. Cut safe-for-all: stale roadmap (every-turn).
       Keep duplicate: only copy Codex reader sees (CE11)."
```

## Context packing (Addy Osmani audit, MIT)

**Do:** selective include by hierarchy, compact early, protect
decisions/contract/evidence, current task last.
**Don't:** brain-dump whole specs/logs, or silently choose between
conflicting instructions.
**Why:** context is attention budget; irrelevant tokens tax every
later decision in the session.

```text
Bad:  entire 5,000-word spec + 500-line test output for one failure
Good: auth section + the one failing assertion line + open decision
```

## Skill per repeated job

**Do:** one skill folder per repeated job on the existing agent; write the checkable done-definition first, interview the job's owner, save sanitised best examples; fix errors in the skill so future runs inherit the correction, then re-test on a past example.
**Don't:** spin up a new agent/persona per job, or correct the same mistake in chat every run.
**Why:** a skill is cheaper to load, version, and fix than an agent; chat corrections evaporate, skill lines persist.

```text
Bad:  new "report agent" persona; owner re-explains format weekly
Good: report skill: done = 1 page, 3 sections, totals match source;
      2 sanitised past reports attached; format fix edited into skill
```
