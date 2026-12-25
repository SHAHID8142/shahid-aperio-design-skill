# AI code review pipeline — do and don't

## Do: review every PR, automatically, before merge

**Do:** Wire the reviewer into the pipeline so each pull request gets
inline findings on security, performance, and logic, and gate merging on
the review completing.

**Don't:** Ask the AI to "review this" in chat when someone remembers, or
read findings after the merge.

**Why:** A gate that depends on memory fails under deadline pressure,
which is exactly when bad code ships.

## Do: prompt for architecture, not syntax

**Do:** Point the reviewer at business-logic correctness, injection
vectors, edge cases, and N+1 queries; name auth, payments, and deletions
as always-flag surfaces.

**Don't:** Let it spend its comments on formatting and naming taste that
a linter already covers.

**Why:** Production breaks on logic and security, not on style. Noise
findings train humans to ignore the reviewer entirely.

## Do: separate writer, reviewer, and decider

**Do:** Generate with one pass, review with a fresh pass or different
model, and keep a human as the merge decision-maker who records any
accepted findings.

**Don't:** Let the generating agent review and approve its own change.

**Why:** Shared context means shared blind spots; the human call is
where accountability lives.

## Don't: treat a clean review as proof

**Do:** Keep tests and targeted security checks alongside the reviewer
(see `../SKILL.md` rule 9).

**Don't:** Drop tests because "the AI reviewed it."

**Why:** Review reads code; tests execute it. They catch different
failures, and neither substitutes for the other.

## Bad vs Good

Bad: AI generates a PR, the same agent approves it, merge happens unread.
Good: separate reviewer posts inline findings, required check gates merge, human decides.

```
PR opened -> AI review (architecture prompt) -> findings inline
          -> required check passes -> human approves -> merge
```

## Diff trace test (Karpathy audit)

**Do:** state the task, calibrate to project defaults, sort hunks traces / doesn't trace / can't tell, consolidate repeats, name what's clean, propose exact fixes (revert/restore/split), fix only on approval.
**Don't:** guess the task, flag project-sanctioned behaviour or orphan cleanup this change caused, or discard legitimate unrelated work instead of splitting it.
**Why:** agents reliably do more than asked; the trace test makes scope creep visible before it becomes history.

```text
Bad:  bug fix + reformat + deleted comments, accepted as one blob.
Good: "Task: empty-email crash. 5/8 hunks trace. Critical:
       comment deletion untraced. Warning: quote reformat.
       Clean: validator guard. Fix on approval: restore/split."
```

## Five axes, sizing, guard the bar (Addy Osmani audit, MIT)

**Do:** review correctness → simplicity → architecture → security →
performance; split oversized changes; treat any weakening of tests,
thresholds, or suppressions in the diff as a finding.
**Don't:** bury a correctness bug under style nits, approve a bulk
dependency bump unread, or let the change quietly lower its own bar.
**Why:** the easiest way to pass a gate is to move it; review exists
to catch exactly that.

```text
Bad:  1,200-line PR, coverage threshold 80→60, two tests skipped, "LGTM"
Good: split into 3 changes; bar change flagged, owner decides on record
```

## Load-assumed, case-proven review (Ponytail audit, MIT)

**Do:** state the expected load you assumed; prove every finding with a concrete input/situation; probe just below/above each limit; tag lean findings delete/reuse/stdlib/yagni/merge/split; respect a `shortcut:` comment that names its limit unless load already crosses it; end with verdict, lean line count, and Not checked.
**Don't:** flag scale failures the real load never reaches, report taste or vague worries, call code unused without grepping tests/config/dynamic refs, or split functions by line count.
**Why:** a finding without a case is an opinion the owner cannot act on; load-blind review invents work and misses the bug that actually pages someone.

```text
Bad:  "This loop is O(n^2), consider optimising" (list max 12 items)
Good: "Load assumed: 1 user. Finding 1 Must fix: limit 100,
       input 101 accepted (rule says reject) -> wrong total."
```

## Deep modules, seams, design-it-twice (mattpocock audit, MIT)

**Do:** measure depth as leverage at the interface (behaviour per
unit a caller must learn, interface = types + invariants + ordering
+ errors + config + performance). Run the deletion test, treat the
interface as the test surface, demand two adapters before a seam
exists, classify dependencies (in-process / local-substitutable /
remote-owned port / true-external mock), replace old shallow tests
with interface tests after deepening, scope candidates by recent
change history, present files/problem/solution/locality+leverage
benefit/strength with one top pick, and only then design the picked
interface 2-3 radically different ways under different constraints
and recommend one (or a hybrid).
**Don't:** keep pass-through wrappers, add one-adapter ports, expose
internal seams for tests, layer new tests over obsolete shallow
ones, propose interfaces before the owner picks a candidate, or
re-litigate an ADR without real friction (mark it when you do).
**Why:** shallow modules tax every caller and test with interface
complexity while hiding nothing; depth concentrates change, bugs
and verification in one place.

```text
Bad:  OrderService -> OrderManager -> OrderHelper, each forwarding one call; port with one adapter
Good: checkout(cart, payment) hides pricing/tax/ledger; tests cross that seam only
```
