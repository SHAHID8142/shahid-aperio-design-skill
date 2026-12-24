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
