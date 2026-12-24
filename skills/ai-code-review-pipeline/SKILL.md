---
name: ai-code-review-pipeline
description: Put an AI reviewer in the pull-request pipeline — every PR auto-reviewed for security, performance, and logic errors, prompted for architecture not syntax, merges gated on review completion, human keeps the final call. Use when setting up code review for AI-written or vibe-coded projects.
---

# AI code review pipeline

AI writes the code, a separate AI pass reviews it, and a human makes the
final call. The review runs as a pipeline stage on every pull request, so
problems are caught before users meet them — not after.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- A project where AI generates a large share of the code (vibe-coded apps,
  agent-built features) and pull requests merge with little human review.
- Setting up or tuning automated PR review, required status checks, or
  merge gates.
- Reviews that only catch formatting while logic and security issues ship.

**Do NOT use when:** reviewing a single change by hand, or as a replacement
for tests — this skill is the review stage, not the test suite (see
`app-security-hardening` for what the review should hunt).

## Rules

1. **Every PR triggers the review.** The AI reviewer runs automatically on
   each pull request and posts inline comments on the changed lines,
   checking security vulnerabilities, performance issues, and logic
   errors. A review that someone must remember to request will be skipped
   exactly when the deadline bites.
2. **Separate writer from reviewer.** The reviewing pass is a different
   role (ideally a different model or a fresh context with no memory of
   writing the code) from the generating pass. The author grading its own
   homework shares its own blind spots.
3. **Prompt for architecture, not syntax.** Default reviews catch typos and
   formatting. Customise the reviewer toward business-logic correctness,
   injection vectors, unhandled edge cases, and N+1 queries; tell it to
   ignore style preferences. Catch what breaks production, not what
   breaks a linter — the linter already runs.
4. **Flag the dangerous surfaces by name.** Anything touching auth,
   payments, or data deletions gets explicit reviewer attention and a
   human read, whatever the automated verdict says.
5. **Gate the merge on completion.** A required status check blocks merging
   until the AI review has run and passed. Review comments that arrive
   after merge are archaeology, not review.
6. **The human makes the call.** AI review does not auto-approve. A person
   reads the findings, decides fix-or-accept, and owns the merge.
   [Enhancement] Record accepted findings (what was waved through and
   why) in the PR, so the decision is auditable later.
7. **Unread AI code is debt.** Shipping generated code nobody has read
   leaves tech debt the team does not understand months later; the review
   stage is where understanding is forced, while the change is small.
8. [Enhancement] **Tune against false positives.** Track which findings
   humans dismiss; a reviewer that cries wolf on style gets ignored on
   security. Prune categories, keep signal.
9. [Enhancement] **Review is not testing.** Keep automated tests and, for
   security-sensitive changes, targeted checks (see
   `app-security-hardening`); the AI reviewer complements them and
   replaces neither.
10. [Enhancement] **Protect the pipeline itself.** Reviewer credentials
    are least-privilege, PRs from forks do not get secrets, and the
    review prompt/config changes go through the same gated review as code.

## Checklist

- [ ] Every PR auto-triggers AI review with inline comments
- [ ] Reviewer is a separate pass/context from the code generator
- [ ] Prompt targets logic, security, performance, edge cases — not style
- [ ] Auth, payments, and deletions flagged for human read
- [ ] Required status check blocks merge until review passes
- [ ] Human approves merges; accepted findings recorded
- [ ] False-positive rate reviewed and prompt pruned

## Anti-patterns

- AI writes, AI approves, nobody reads — automation theatre.
- Reviewer configured for formatting while injection holes sail through.
- Review runs after merge, or only when someone remembers to ask.
- Treating a clean AI review as proof of correctness or security.
- Ignoring every finding because most are noise, instead of tuning.

## Verify

1. Open a test PR with a deliberate logic error and an injection-shaped
   query: inline findings appear before merge is possible.
2. Try to merge with the review pending or failed: the required check
   blocks it.
3. Confirm a style-only change draws no blocking findings, and an
   auth-touching change is flagged for human read.
4. Check the record: merged PRs show findings, human decision, and any
   accepted-risk notes.

## Source

The Faction Group LLC Facebook reel, posted 2026-06-06:
https://www.facebook.com/reel/1274175121464493/ — caption read via the
connected Facebook account 2026-12-24 (no transcript returned); full
lesson extracted by signed-in desktop browser watch the same night
(narration complete; tool names in step 1 were not heard cleanly and are
not asserted). Rules rewritten in our own words; [Enhancement] items are
ours. See `SOURCES.md` in the repo root.
