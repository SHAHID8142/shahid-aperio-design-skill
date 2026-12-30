---
name: ai-code-review-pipeline
description: AI reviewer in the PR pipeline for security, performance and logic, human keeps final call. Use for AI-written code review.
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

**Do NOT use when:** as a replacement for tests — review is not
the test suite (see `app-security-hardening` for what to hunt).
Also use pre-commit on one in-progress diff (rule 11).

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
11. **Diff trace test before commit/accept.** State the task the
    change was meant to do (ask one question if intent is truly
    unavailable — never guess it), calibrate to project defaults
    in AGENTS/CLAUDE (sanctioned deletion is not a violation),
    then sort every hunk: traces / doesn't trace / can't tell
    (ask). Flag collateral files, drive-by refactors, reformatting/
    style drift, speculative new code, orphans this change left,
    and missing verification. **Every deletion is guilty until it
    traces** — removed code/comments and pre-existing dead code
    are the classic silent side effect. Report first, fix only on
    approval; legitimate-but-unrelated work is split to its own
    commit, never discarded. Report names what's clean too, with
    traceability count (X of Y hunks). A test whose expected value
    is computed by the code under test proves nothing.

12. **Five axes, sized changes, guarded bar (Addy Osmani audit).**
   Review in order: correctness, readability/simplicity, architecture,
   security, performance — tests first, then implementation, findings
   ordered by leverage, not nit count. Size guide [Enhancement]:
   ~100 changed lines is reviewable, ~300 needs care, ~1,000 split
   unless deletion/automated refactor; a file crossing ~1,000 total
   lines is an inspection trigger. Structural remedies beat comments:
   typed model/dispatcher over conditional chains, collapse duplicate
   branches, separate orchestration from logic, reuse canonical helper,
   delete pass-through wrappers. Guard the bar in every diff: threshold
   lowered, test skipped/deleted/assertions thinned, new suppression
   (`ts-ignore`/`eslint-disable`/coverage-ignore), stub/TODO-as-done, or
   a new exception row = blocking finding until owner-approved.
   Dependency upgrades: read changelog/migration notes, one (or one
   related group) per change, review lockfile + transitive diff, green
   suite before and after; never bulk "bump deps". Dead code: list it,
   ask before deleting. Approve when health clearly improves, not
   when perfect; quantify harm where possible.

13. **Load-assumed, case-proven review (Ponytail audit).** Before
   judging scale/speed, find the expected load in README/deploy
   config (one user script vs many users/processes), state the
   load assumed, and judge against it — check-then-write races,
   per-item queries, unbounded growth, per-process shared state
   are findings only at a load that reaches them. Every finding
   needs a concrete case ("this input/situation → this wrong
   result"); no case, no finding, no style taste, no vague
   "consider". At every limit probe just-below and just-above
   against the rule the code itself follows, not only ticket
   examples. Lean findings are tagged: delete / reuse (name the
   existing helper path) / stdlib-native / yagni (one-impl
   abstraction, unset config) / merge near-copies / split by job
   (never by line count, never helpers that only shorten).
   Before calling code unused, grep tests, fixtures, config,
   and string/dynamic references. A `shortcut: <limit>, <when
   to upgrade>` comment naming its limit is a recorded decision,
   not a finding — unless expected load already crosses it.
   Report plainly for a non-coder: what the change/repo does,
   numbered Must/Should/Nice findings (whole-repo audit caps
   at 20, say how many left out), each what/problem/fix/if-we-
   skip, verdict, `Lean: -N lines possible` when lean findings
   exist, and `Not checked:` for unread parts. Report only;
   fixes wait for approval (rule 11).

14. **Deep-module architecture review (mattpocock audit).** Judge
   a module by depth: behaviour exercised per unit of interface
   a caller must learn. Interface means everything a caller must
   know — types plus invariants, ordering, error modes, required
   config, performance character — not just signatures. Shallow
   signal: interface nearly as complex as the implementation,
   pass-through wrappers, understanding one concept requires
   bouncing across many small modules, pure functions extracted
   for testability while bugs hide in how they are called.
   Apply the deletion test: deleting it makes complexity vanish
   (pass-through, delete) or reappear across N callers (earning
   its keep). The interface is the test surface — wanting to
   test past it means the shape is wrong. One adapter = a
   hypothetical seam; two adapters = a real one — no port/
   indirection unless something actually varies across it, and
   internal seams stay private, never exposed for tests.
   Classify dependencies before deepening: in-process (merge,
   test through new interface); local-substitutable (test
   stand-in exists, seam stays internal); remote-but-owned
   (port at the seam, production + in-memory adapters);
   true external (injected port, mock adapter). When deepening,
   replace don't layer: new tests at the deepened interface,
   old shallow-module tests deleted once covered. Scope by
   change history first (hot spots pay back; cold code is
   `chunked-build-workflow` Do-Not-Refactor territory), present
   candidates as files/problem/solution/benefit-in-locality-
   and-leverage/strength (Strong/Worth exploring/Speculative)
   with a top recommendation, and propose no interface until
   the owner picks a candidate. A candidate contradicting an
   ADR surfaces only when friction is real enough to reopen it,
   marked as such. For a picked candidate, design it twice:
   2–3 radically different interfaces under different
   constraints (minimise entry points / maximise flexibility /
   optimise the common caller), compared on depth, locality and seam placement, ending in one recommendation or hybrid — not a menu. Naming uses the project glossary; a new domain term is added to it when named. Detail: reference.
15. **Audit graders for reward hacking & test gaming (`#12` item 12).** Periodically audit automated PR graders, LLM judges, and benchmark suites against real failure fixtures so reviewers/agents cannot game synthetic rubric checks while real bugs ship.

## Checklist

- [ ] Every PR auto-triggers AI review with inline comments
- [ ] Reviewer is a separate pass/context from the code generator
- [ ] Prompt targets logic, security, performance, edge cases — not style
- [ ] Auth, payments, and deletions flagged for human read
- [ ] Required status check blocks merge until review passes
- [ ] Human approves merges; accepted findings recorded
- [ ] False-positive rate reviewed and prompt pruned
- [ ] Diff trace test run: task stated, hunks sorted, deletions traced, what's-clean named

- Five-axis order, change size, guard-the-bar diff scan, dependency-upgrade discipline checked
- [ ] Expected load stated; every finding has a concrete case; lean tags + Not checked line present
- [ ] Architecture candidates: depth/deletion test applied, dependency category named, one-adapter seams refused, strength + top pick, no interface before owner picks
- [ ] Automated PR graders audited against real failure cases for reward hacking or test gaming

## Anti-patterns

- AI writes, AI approves, nobody reads — automation theatre.
- Reviewer configured for formatting while injection holes sail through.
- Review runs after merge, or only when someone remembers to ask.
- Treating a clean AI review as proof of correctness or security.
- Accepting a diff unread: collateral files, reformatting, unexplained deletions hiding inside the real change.
- Ignoring every finding because most are noise, instead of tuning.
- Shallow pass-through modules kept, one-adapter ports added as
  indirection, internal seams exposed for tests, old shallow
  tests layered under new interface tests after deepening.

## Verify

1. Open a test PR with a deliberate logic error and an injection-shaped
   query: inline findings appear before merge is possible.
2. Try to merge with the review pending or failed: the required check
   blocks it.
3. Confirm a style-only change draws no blocking findings, and an
   auth-touching change is flagged for human read.
4. Check the record: merged PRs show findings, human decision, and any
   accepted-risk notes.
5. Trace test: seed a diff with one collateral file, one reformat,
   one unexplained comment deletion; review flags all three,
   names the tracing hunks clean, and fixes nothing unapproved.

6. Size/bar test: seed a 1,000-line mixed change plus a lowered
   threshold and a skipped test; review demands a split and blocks
   the bar-lowering until owner approval is recorded.
7. Depth test: seed a pass-through wrapper and a one-adapter
   port; review flags both via deletion/one-adapter tests, names
   the dependency category for a real candidate, and proposes
   no interface until the owner picks it.
8. Load/case test: seed a per-item query in a single-user script
   and a boundary bug at a limit; review states assumed load,
   does not flag scale the load never reaches, and proves the
   boundary bug with just-below/just-above cases.
9. Grader integrity test: run automated reviewer/grader against known-buggy fixtures to confirm honest failure instead of synthetic rubric gaming.

## Source

The Faction Group LLC Facebook reel, posted 2026-06-06:
https://www.facebook.com/reel/1274175121464493/ — caption read via the
connected Facebook account 2026-12-24 (no transcript returned); full
lesson extracted by signed-in desktop browser watch the same night
(narration complete; tool names in step 1 were not heard cleanly and are
not asserted). Rules rewritten in our own words; [Enhancement] items are
ours. See `SOURCES.md` in the repo root.
Karpathy audit 2026-12-25, own words: jokim1/karpathy-skills
@55b9f0a (MIT, Joseph Kim) diff trace test merged as rule 11.
Addy Osmani `agent-skills` re-audit 2026-12-25 @702dac3 (MIT,
attributed; own words, nothing copied): merged rule above.
Ponytail audit 2026-12-25, DietrichGebert/ponytail @c018488
(MIT, Dietrich Gebert; attributed, own words, nothing copied):
merged rule 13 load/case/lean review discipline.
mattpocock/skills audit 2026-12-25 @688f28b (MIT, Matt Pocock;
attributed, own words, nothing copied): rule 14 deep-module
architecture (codebase-design/improve-codebase-architecture);
its HTML-report/Tailwind-CDN machinery not adopted.
The Faction Group LLC Batch 1 (`#12` item 12: audit graders for reward hacking/test gaming, 2026-12-30).
