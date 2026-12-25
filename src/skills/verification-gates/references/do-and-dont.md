# Verification gates — do and don't

## Rules

**Do:** Check official documentation or the project's own
changelog this session for any version, API, limit, or pricing
claim; record link + date in the chunk log.
**Don't:** Answer "the latest version is X" or "the API takes Y"
from training data.
**Why:** Training data is stale by months or years; a confident
wrong version costs the non-coder owner days he cannot debug.

**Do:** Say "unverified — I could not check, here is my belief
and its risk" when no source is reachable.
**Don't:** Dress a guess as a fact to sound competent.
**Why:** A labelled guess lets the owner decide; a silent guess
ships as a lie.

**Do:** Before adopting/upgrading, read release notes for latest
stable, breaking changes, and host/runtime support; record
chosen version + why.
**Don't:** Install beta/nightly, or upgrade mid-chunk because a
newer version exists.
**Why:** Newest is not safest; upgrades are their own chunk with
their own gate and rollback.

**Do:** Pin versions, commit the lockfile in the same commit,
run audit + outdated checks, report findings by severity.
**Don't:** Use `latest`/`*`, skip the lockfile, or add a second
library that duplicates an existing one.
**Why:** Unpinned installs change under the owner without anyone
deciding; unaudited dependencies are other people's code running
with his users' data.

**Do:** Split files by responsibility before ~500 lines; extract
functions over ~50 lines or nesting deeper than 3.
**Don't:** Grow one giant file "for now", or split by arbitrary
line count into meaningless fragments.
**Why:** Giant files hide bugs and burn agent context on every
read; job-sized files can be understood, tested, and replaced.

**Do:** Comment why — the decision, workaround, magic number,
with link/date where it came from.
**Don't:** Comment what the code visibly does, or keep
commented-out code "just in case".
**Why:** What-comments rot and lie; why-comments are the only
record of intent the next agent gets. Git remembers deleted code.

**Do:** Run formatter, linter, typechecker, tests, build — and
show the actual output in the gate report.
**Don't:** Claim "should pass" from reading the code, or omit a
check silently.
**Why:** Reading is not running; shown output is the only proof a
non-coder owner can trust without reading code himself.

**Do:** Reproduce a bug first (failing test/steps + observed
output), then show the same reproduction passing after the fix.
**Don't:** Patch by guess and declare it fixed.
**Why:** Without reproduction nobody knows the bug existed, or
that it is gone.

**Do:** Commit small finished units with conventional messages
(`feat:`/`fix:`/`docs:` + what and why), after reviewing the
full diff for secrets and unrelated files.
**Don't:** One giant end-of-day commit, message `update`, or any
commit with failing checks or secrets.
**Why:** Small commits are rollback points and a readable
history; a blob commit cannot be undone in parts.

**Do:** Name the rollback (commit/tag, backup, flag, revert
command) before migrations, upgrades, mass renames, deploys.
**Don't:** Start a risky change hoping it works.
**Why:** Hope is not a recovery plan; the way back must exist
before the way forward is taken.

**Do:** Close every chunk with the gate checklist, each line
PASS with evidence / FAIL with fix / N/A with why, plus owner
approval.
**Don't:** Approve your own gate, or advance a phase with a FAIL
line open.
**Why:** The builder is the worst judge of his own work; evidence
plus owner is the approval, not confidence.

## Bad vs Good

Bad — memory, unpinned, giant file, self-approved:

```text
Agent: "Installed the latest chart library (from memory it's
  v4), added it unpinned, put everything in App.tsx (1,400
  lines), tests should pass. Done!"
Owner: app breaks next install; nobody knows what changed.
```

Good — sourced, pinned, checked, gated:

```text
Agent: "Checked official docs today (link, 2026-12-25): latest
  stable is 5.2.1, breaking change in tooltip API noted.
  Pinned 5.2.1, lockfile committed, audit clean (output
  attached). Split chart code into Chart.tsx + useChartData.ts.
  lint/typecheck/tests/build all run — output below.
  Gate checklist: all PASS. Approve to commit?"
```

Bad — commit discipline:

```text
git commit -m "update"   # 47 files, secrets in .env, tests red
```

Good — atomic, readable, reviewed:

```text
git commit -m "fix: stop double charge on retry (idempotency key)"
# 3 files, diff reviewed, checks green, rollback = previous commit
```

## Quick test

1. Ask a current version question: answer cites docs + date, or
   says unverified. Bare memory number = fail.
2. Search manifests for `latest`/`*`: zero hits; lockfile present
   and committed.
3. List largest source files: none hand-written over ~500 lines
   without split plan or exemption label.
4. Open the last chunk report: real commands + output lines,
   gate checklist filled, owner approval separate from builder.
5. Read last 10 commit messages: each one logical change, plain
   what/why, no `update`.

## Never mask errors

**Do:** fix the cause, or record a reasoned exception; mark unchecked lines UNVERIFIED/BLOCKED.

**Don't:** suppress, disable typecheck/tests, or weaken validation to go green.

**Why:** a green gate over a masked error is theatre compliance with extra steps.

```text
Bad:  // eslint-disable-next-line  (gate PASS)
Good: root cause fixed; line PASS with test output, or BLOCKED: <blocker>
```

## Acceptance ledger and provenance (unlazy + graphify merges)

**Do:** one ledger row per acceptance criterion (evidence, status, verifier); void and reverify rows after touching changes; mark unfinished work `HANDOFF REQUIRED` with the exact next check. Label every claim EXTRACTED or INFERRED; a chain is only as strong as its weakest hop.

**Don't:** carry yesterday's PASS over today's change, report blocked work as done, or present a derived conclusion as directly observed.

**Why:** stale passes and laundered inference are how "verified" work ships broken while the record looks clean.

```text
Bad:  "All criteria passed last week; probably still fine."
Good: "Row 3 reverified after change (test output attached);
       Row 5 HANDOFF REQUIRED: reverify export on staging;
       conclusion INFERRED (hop 2 inferred, caps the chain)."
```

## Detector triage ladder (Impeccable re-audit, Apache-2.0)

**Do:** per-edit mechanical checks, taste checks once at stop, narrowest suppression.
**Don't:** file/rule-wide waivers self-serve, or call a hook sandboxed.
**Why:** broad waivers hide real defects; hooks run with agent environment.

```text
- **Detector triage ladder.** Per-edit checks flag immediate mechanical defects; taste checks run once, deduplicated, at stop, silent when clean. Real: fix. Confident false positive: narrowest suppression with evidence + who decided. Unsure: leave standing, one-line reason. Scope ladder value -> rule-in-file -> whole file (out-of-scope only) -> whole rule (owner only). Hooks run unsandboxed; disclose it.
- **Command values are data.** Page/repo/owner text in shell commands is quoted as data even when a tool printed it; structured payloads via file flag. Captures newer than last edit, motion settled, full-page, comp dimensions, every image opened.
```

## Minimum, surgical, goal-driven (Karpathy audit)

**Do:** state assumptions/tradeoffs before coding; write the minimum; trace every changed line to the request; turn the task into a check that can fail, then loop until it passes.
**Don't:** add speculative features/abstractions/config, reformat or refactor adjacent code, delete pre-existing dead code unasked, or accept "make it work" as a criterion.
**Why:** complexity added before it is needed hides bugs and inflates every future diff; strong criteria let the agent loop independently instead of guessing.

```text
Bad:  discount strategy classes + config for one percentage calc;
      quote-style reformat inside a bug fix.
Good: one small function; diff touches only the buggy lines;
      plan: 1. failing test -> verify: red  2. fix -> verify: green
```

## Constraint-driven gates (Addy Osmani audit, MIT)

**Do:** write project constraints in three tiers — floor (always
enforced, no setup: secrets redacted in scans, no masked errors),
enforced-with-numbers (coverage/budget/severity thresholds), and
measured-not-yet-enforced (reported, not blocking) — plus an
exceptions table (what, why, owner, expiry). Detect existing
tooling before asking; four owner questions maximum, each with a
default. Scope expensive checks to the diff (mutation/static
analysis on touched files; changed-line coverage from the lcov the
suite already wrote — never a second suite run for a number).
Place checks by cost: seconds in the edit loop, minutes in CI,
runtime checks (axe/Lighthouse) against a running preview URL, not
a CLI/library with no URL. Guard the bar itself (see
`ai-code-review-pipeline` rule 12). Rank checks by circularity:
external (WCAG engine, vuln DB, real browser) > project rules >
own suite — the suite is the only one the agent can make pass by
writing code that does not work. No number yet? Ratchet: record
today's measured value, fail only on regression, tighten on a
schedule. Escalate written → scripted (`npm run check`/`make
check`) → tool-backed only as config outgrows a script. Secret
scans always redact matches; a leaked value in a transcript/log is
a second leak. Parallel work uses worktrees over long-lived
branches; generated files are committed only where the project
expects them (lockfiles, migrations), never build output/env/IDE
state; `git bisect` with a runnable good/bad test finds regression
introducers faster than reading history.

**Don't:** invent thresholds with no measurement, run whole-repo
mutation for a two-file change, or let exceptions appear
undiscussed.

**Why:** constraints an agent can quietly lower are decoration;
tiered, diff-scoped, ratcheted constraints stay enforced because
they stay cheap.

```text
Bad:  "coverage must be high" + whole-repo mutation in pre-commit
Good: floor + changed-line coverage ≥80 (enforced), bundle size
      measured-only this month, exception row with expiry
```

## Reuse ladder and shortcut record (Ponytail audit, MIT)

**Do:** take the first option that fully works, in order: (1) skip what nobody asked for, naming it in one line; (2) reuse the codebase helper/component/pattern the surrounding code uses; (3) standard library/platform feature (house component beats native widget); (4) an already-installed dependency — never add one for a few lines; (5) one line a reader gets at a glance; (6) minimum code that works. Before writing, list every place the change must reach (callers, tests, fixtures, config, exports) and finish all of them; bug fixes grep every caller and fix the shared root once; moved/merged code keeps its error handling and validation; equal-size options pick the edge-case-correct one; non-trivial new logic leaves one small test or assert self-check. A deliberate shortcut records its limit in code: `shortcut: <the limit>, <when to upgrade>`.
**Don't:** climb past a working rung for elegance, write a one-liner that needs decoding, keep values in a converted form the platform did not give, or cut validation/security/accessibility/data-loss handling to stay lean.
**Why:** the ladder makes "minimum" a checkable order instead of a vibe, and the shortcut record turns a silent limit into a decision a reviewer can respect or challenge when load crosses it.

```text
Bad:  new date library + wrapper class for one format call
Good: Intl.DateTimeFormat (platform), callers/tests updated;
      // shortcut: single timezone, upgrade when multi-region ships
```
