---
name: agent-cost-control
description: Control agent token and tool cost — micro-skills on demand, pruned tools, loop guards, billed-cost tracking, fail-open metering.
---

# Agent cost control

Tier 0 process skill. Necessity Test: routing budgets live in the
router and chunk discipline in `chunked-build-workflow`, but
nothing owns the running cost of agent work itself. The failure
this prevents: sessions that burn multiples of the needed tokens —
every tool schema loaded, whole libraries in context, retry loops
spinning — while the owner sees only a bill, and "optimisations"
kept on faith that save nothing or quietly degrade quality.

For the explained do / don't version, read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- Setting up agent instructions/tools for a project and deciding
  what loads by default.
- A session/task type costs more than its value, or loops/retries
  are eating budget.
- Evaluating a claimed token-saving trick before adopting it.

**Do NOT use when:** selecting SADS skills for a task (router
budget); project money/billing screens (use `billing-page`,
`money-screens`); model quality evaluation with no cost dimension
(use `research-and-testing`).

## Rules

1. **Micro-skills, loaded on demand.** Split standing instructions
   into small single-purpose units with clear triggers; load only
   the units the current task matches (the SADS 3–6/max-8 budget
   is this rule applied to design skills). A monolith instruction
   file paid on every turn is a cost defect.
2. **Prune the tool surface.** Expose only tools the task class
   needs; tool schemas are context paid every turn. Unused tools
   are removed or deferred behind discovery, and the pruned set
   is re-checked when task types change. [Enhancement] If a tool
   went unused across the trial window, it leaves the default set.
3. **Loop guards with budgets.** Every autonomous loop declares:
   max iterations, a no-progress detector (same error/state
   repeated), and a spend ceiling. Hitting a guard stops and
   reports with state preserved — it never retries silently or
   restarts the whole task from zero.
4. **Track billed cost, not estimates.** Measure actual billed
   tokens/cost per task type (input, output, cache hits) from
   provider/harness records. Estimates and token-count guesses
   guide design; only billed numbers prove a saving. Report cost
   alongside outcome (per chunk/feature), never as a bare total.
5. **Three-session trial before keeping an optimisation.** A
   cost trick (micro-skill split, tool pruning, cheaper model
   routing, cache-friendly prefix) is kept only after three
   comparable sessions show billed saving without quality loss
   (checks still green, no extra rework). One lucky session
   proves nothing; a saving that adds a fix-up round is a loss.
6. **Route by difficulty, cache by stability.** Mechanical work
   (formatting, extraction, classification) goes to the cheapest
   model that passes its checks; hard judgement stays on the
   strong model. Stable instruction prefixes stay byte-stable so
   prompt caching hits; volatile content goes last.
7. **Fail open.** Metering/budget tooling must never block or lose
   work: if cost tracking fails, work continues with a visible
   warning and the gap is logged. A hard spend ceiling the owner
   set is the one exception — and it stops cleanly with state
   saved, never mid-write.
9. **Batch repetitive tool calls as code, not round trips.**
   When one task is many similar tool/MCP calls (create N
   records, update N items), prefer one short program that loops
   the calls over N model round trips re-sending history and
   tool schemas each time. The program runs in a sandbox with
   no open internet, reaches only the same tools under the
   same permissions, and returns a brief summary, not every
   raw result. For huge tool surfaces, expose discovery +
   execute (search for the action, then run code) instead of
   every schema upfront. [Enhancement] Destructive or
   irreversible batches still need the normal approval gate
   and a dry-run/count preview first; batching never widens
   permissions, and vendor saving percentages are claims to
   verify with billed numbers (rule 4), never facts.
10. **Quality floors are not savings.** Cutting verification,
   accessibility, or security checks to save tokens is banned;
   savings come from loading less, looping less, and routing
   smarter. Any optimisation that weakens a gate needs owner
   approval as a risk decision, not a cost tweak.

## Checklist

- [ ] Instructions split into triggered micro-units; only matched units load
- [ ] Tool set pruned to the task class; unused tools removed/deferred
- [ ] Loops declare max iterations, no-progress detector, spend ceiling
- [ ] Billed cost per task type recorded from provider records, with cache hits
- [ ] Optimisations kept only after 3 comparable sessions: saving + no quality loss
- [ ] Cheap model for mechanical work; stable prefix for cache hits
- [ ] Metering failure warns and continues (fail open); owner ceiling stops cleanly
- [ ] Repetitive tool calls batched as one sandboxed program; summary returned
- [ ] No gate/verification cut in the name of savings

## Anti-patterns

- Every skill, tool, and doc loaded "just in case" on every turn.
- Retry loops with no iteration cap or no-progress detection.
- Savings claimed from estimates, or from one session, or while
  rework quietly doubled.
- Cost tooling that blocks work when it breaks, or a ceiling that
  kills a task mid-write with state lost.
- Cheaper model routed to judgement work, savings eaten by
  fix-up rounds nobody counted.
- Dozens of identical tool round trips, each re-sending full
  history and schemas, when one loop program would do.

## Verify

1. Context test: a fresh session's default load lists only
   matched micro-units and pruned tools; count is recorded.
2. Loop test: force a repeating failure in a fixture; the guard
   stops at its cap, state preserved, report names the guard.
3. Billed test: last three comparable sessions show billed cost
   per task type from provider records, cache hits included.
4. Trial test: each kept optimisation has its three-session
   before/after billed numbers and green checks on record.
5. Fail-open test: break metering in a fixture; work completes
   with a warning logged, nothing lost.
6. Batch test: a repetitive multi-call fixture runs as one
   sandboxed program, same permissions, summary-only return,
   destructive batch blocked without approval/dry-run.

## Source

Starred-repo audit, 2026-12-25: Microsoft's TokenEconomizer
(MIT — credited here, rules rewritten in SADS's own words, nothing
copied). Micro-skills, tool pruning, loop guards, billed-cost
tracking, and fail-open metering distilled from that audit; the
three-session trial rule is [Enhancement] SADS convention.
KodeKloud reel (posted 2026-11-21, caption+transcript read)
merged 2026-12-25: MCP Code Mode batching (rule 9); vendor
token-saving percentages flagged as demo claims, not copied
as fact; approval/dry-run guardrail [Enhancement].
Necessity Test: distinct trigger (agent running cost), distinct
verification (billed-cost trial + loop/fail-open tests), distinct
domain (token/tool economics) — router budget alone does not
cover it.
