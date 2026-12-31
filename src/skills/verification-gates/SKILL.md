---
name: verification-gates
description: Hard verification gates, evidence before claims, tests shown, atomic commits. Use on every build, fix, or ship task.
---

# Verification gates

Tier 0 process owner for **evidence and deterministic gate truth**: zero-trust
verification, no training-data version guesses, no self-approved gates, honest
reporting of unverified work, and running `sads-gate.mjs`. Reference: [references/do-and-dont.md](references/do-and-dont.md).

## When to use

**Use when:**
- Closing any chunk, build, fix, redesign, or Ship gate (mandatory across all tracks).
- Choosing/upgrading packages, claiming versions/APIs/limits/pricing, or reviewing diffs before commit/deploy.

**Do NOT use when:** pure design critique with no code/claims (`ux-laws`,
`accessibility-audit`); adversarial attack (`red-team`); post-failure root cause
(`autopsy`).

## Rules

1. **Evidence before claims; training data banned for versions.** Cite official
   docs or repo changelogs checked this session (URL + date) for any version,
   API signature, config key, limit, or pricing claim. Unreachable source → state
   `unverified` and risk; never dress a memory guess as fact.
2. **Latest stable & pre-install dependency policy gate (`#50` C5).** Before installing any new package, enforce the pre-install gate: verify exact package name spelling (anti-typosquatting), licence compatibility, active maintenance/release notes, and runtime support; upgrades are their own chunk. Prefer stdlib/existing deps; zero unpinned (`latest`/`*`) versions; commit lockfiles with manifests; run ecosystem audit (`npm audit`, `pip-audit`, `cargo audit`) + outdated checks before adding/upgrading and at Ship.
3. **Small files, clear names & why-comments.** Warn ~300 lines, split by
   responsibility before ~500 lines (exempt generated/data files labelled);
   extract >50-line or >3-level nested functions. Comments explain **why**
   (with link/date); delete commented-out code; TODOs carry owner + date.
4. **Minimum, surgical, reuse ladder & shortcut record.** Take the lowest working
   rung: (1) skip unrequested work → (2) reuse codebase helper/component → (3)
   stdlib/platform → (4) already-installed dep → (5) readable one-liner → (6)
   minimum new code. Every changed line traces to the request; finish all callers,
   tests, and fixtures; remove own orphans (log pre-existing dead code separately).
   Deliberate shortcuts record `// shortcut: <limit>, <when to upgrade>`.
5. **Honest verification & reproduction.** Run formatter, linter, typechecker,
   tests, and build, and paste real command + output lines. "Should pass" or
   reading code is not verification. Bugfixes require observed fail-before →
   pass-after reproduction. **Builder pass ≠ user problem fixed:** explicitly
   list anything NOT live-checked (browser, auth, mobile viewport, real DB) as
   `UNVERIFIED` or `BLOCKED` with reason — never imply untested paths passed.
6. **Never mask errors; smallest-first validation.** Never add `eslint-disable`,
   skip tests, or weaken validation to go green — fix root cause or record a
   reasoned expiring exception. Validate smallest-first (types → route/build →
   rendered metadata → runtime), then full suite; mass edits only when
   unambiguous, diff-inspectable, and verifiable.
7. **Tiered constraints & detector triage.** Classify checks as floor (always
   on: no secrets, no masked errors), numeric threshold (coverage/budget), or
   measured-only, plus an expiring exceptions table. Scope expensive checks to
   the diff; rank proof by circularity (external tool/browser > project rules >
   own suite). Mechanical checks run per edit; taste checks run once at stop;
   any suppression uses the narrowest scope (value → rule → file → rule-owner).
8. **Acceptance ledger & provenance.** Track each acceptance criterion with
   evidence, status, and verifier; any later edit touching a passed row voids
   its pass until reverified. Incomplete/blocked work must carry literal
   `HANDOFF REQUIRED` with the exact reverify step. Label claims `EXTRACTED`
   (observed directly) or `INFERRED` (derived); weakest hop caps chain confidence.
9. **Deterministic gate (`sads-gate.mjs`) & No self-approved gates.** The builder
   cannot approve its own gate. Approval requires shown evidence plus owner
   approval (or delegated independent verifier/CI) recorded in `docs/BUILD-STATE.md`.
   At Gate and Ship, resolve `<sads-skill-dir>` (`sads` router) and run:
   `node "<sads-skill-dir>/scripts/sads-gate.mjs" --project <project> --trust-project`
   (omit `--trust-project` on untrusted repos; use `--allow-cmd "<cmd>"` only
   for operator-authorised non-allowlisted checks). Exit `1` blocks phase advance
   — never edit `BUILD-STATE.md` to fake a pass. The script verifies:
   - strict `Owner approval: approved` (or `waived` + scope/risk/approver)
   - Ship 7-field structured approval (`Approval id`, `Approved by`, `Approval scope`,
     `Approved commit` == full 40-char `HEAD`, `Approved at`, `Decision`, `Risk acknowledged`)
   - commit-bound `Evidence commit:` matching `HEAD`
   - git `HEAD`/clean-tree (warn Gate, fail Ship), lockfiles, `.sads/state.json` sync
   - archetype `Preview evidence:` artifact existence on disk
   - Ship production guards against unguarded `/_preview` routes/built leaks and
     Live Steer overlay leaks / un-gitignored `.sads/`.
   For hard-rail enforcement in Antigravity/Claude Code, install `sads-hook.mjs`
   via `sads-gate.mjs init --install-hooks` (or `init-hooks`) and drive state
   with `next`, `lock-contract`, `start-chunk`, `verify-chunk` (git file-scope +
   fresh screenshot mtime), and `approve`.
   [Enhancement] For cross-chunk regression, UI click-tests, and checkpoint tags
   see `chunked-build-workflow`; for atomic commits/push and `LOG.md` see
   `agent-handoff-and-logs`.
10. **Isolated Critic Sub-Agent (`Generator != Verifier`).** Before presenting
    any completed UI or feature chunk for owner approval, the builder agent must
    **never** grade its own work in the same polluted context.
    - **Sub-agent harnesses** (e.g. Antigravity `invoke_subagent` using
      `research` or fresh `self` context): spawn a fresh read-only Critic
      sub-agent inspecting ONLY: (a) `docs/CONTRACT.md` (if present), (b) the
      current chunk's `git diff`, and (c) the fresh rendered screenshot(s) /
      build output.
    - **Critic checks strictly (plus Auto-`CRITIC_FAIL` triggers):** contract
      compliance, out-of-scope edits, AI-slop tells / negative-reference
      violations (card-boxing, hairline spray, broken hierarchy, missing
      states), and unverified claims. Critic MUST return `CRITIC_FAIL` if:
      (a) any section/specimen is clipped below the fold in supplied
      screenshots, (b) any framework dev toolbar/overlay covers rendered content,
      (c) a claimed interactive state (such as open mobile menu) lacks visual
      proof, (d) `overflow-x: hidden` on `body`/`html` masks mobile
      horizontal overflow instead of fixing layout containment, (e) a tall
      full-page capture omits a readable `1:1` viewport crop where type/muted
      contrast (`>= 4.5:1`) needs inspection, or (f) stale/superseded
      screenshots remain mixed into the supplied evidence list. Otherwise
      returns `CRITIC_PASS` (or `CRITIC_FAIL` with concrete file/visual defects).
    - **On `CRITIC_FAIL`:** builder fixes and re-verifies (max 3 rounds total
      per chunk) before presenting to the owner.
    - **Honest harness fallback:** if the active harness has no sub-agent tool,
      state `Critic: same-context fallback (no sub-agent tool)` transparently in
      the 5-Line Director Card — never pretend an isolated review happened.
11. **Component Polish Protocol (Open Polish vs. Micro-Tweak).** Distinguish
    explicit surgical requests from open refinement requests for any UI element
    or section (e.g., navigation bar, card, form field, action button, or sheet):
    - **Micro-tweak** (explicit single-property instruction, e.g., *"bump gap
      by 4px"*): stays `Fast` — minimal surgical edit + quick build/visual check.
    - **Open Component Polish** (quality complaint or open polish ask, e.g.,
      *"not good / polish this / try better"*): never exit after a superficial
      CSS tweak. Verify and report all **6 points** before claiming done
      (marking any genuinely N/A point for static non-interactive items explicitly):
      1. **Placement & Hierarchy (`ux-laws`, `alignment-edges`, `whitespace-proximity`):**
         position, grouping, and primary focus/action dominance match user flow.
      2. **Complete State Matrix (`state-management` + owning component skill):**
         every applicable state wired (`default`, `hover`, `focus-visible`,
         `active`/pressed, `disabled`, `loading`/`error`/`empty`).
      3. **Interaction & Motion (`motion-and-microinteractions`):** responsive
         feedback, compositor-only properties (`transform`/`opacity`), and
         `prefers-reduced-motion` support.
      4. **Usability & Accessibility Floor (`accessibility-audit`, `keyboard-and-focus-system`):**
         `>= 44×44px` hit target on interactive controls, `>= 4.5:1` text / `>= 3:1`
         UI boundary contrast, keyboard reachability, visible focus ring.
      5. **Microcopy & Clarity (`ux-microcopy-and-labels`):** concise,
         unambiguous action/field labels with zero vague filler.
      6. **Before → After Visual Proof (`comp-before-build`):** readable `1:1`
         viewport crop of the polished target before and after edits (never
         claim "polished" from code alone).

## Checklist

- [ ] Version/API/limit claims cite official docs checked today (or labelled `unverified`)
- [ ] Pre-install gate passed (exact name/anti-typosquatting, licence, maintenance checked), pinned, audited, lockfile committed
- [ ] Files <~500 lines; minimum surgical diff; own orphans removed; reuse ladder followed
- [ ] Format/lint/typecheck/tests/build run with real output; bugfix fail→pass shown
- [ ] No masked errors; untested surfaces honestly marked `UNVERIFIED` / `BLOCKED`
- [ ] Acceptance ledger reverified after final edit; `EXTRACTED`/`INFERRED` labelled
- [ ] `sads-gate.mjs` exited `0`; evidence commit-bound; owner approved (not self-approved)
- [ ] Isolated Critic sub-agent returned `CRITIC_PASS` (or honest same-context fallback noted)
- [ ] Open `/SADS polish` requests verified against the 6-Point Component Polish Protocol (with before/after `1:1` visual proof; micro-tweak vs open-polish separated)

## Anti-patterns

- Answering version/API details from training memory, or leaving `latest`/`*` unpinned.
- Reporting "tests should pass" without running them, masking lint/type errors, or omitting `UNVERIFIED` gaps.
- Claiming builder/test success means the end-user flow works live without checking it.
- Self-approving a gate, or editing `docs/BUILD-STATE.md` just to make `sads-gate.mjs` pass.

## Verify

1. Version/API check: every versioned claim cites official docs with date or states `unverified`.
2. Evidence check: gate report pastes real command output and names any `UNVERIFIED` runtime surfaces.
3. Gate script check: `sads-gate.mjs --project <dir> --trust-project` exits `0` on Gate/Ship, and fails on stale `Evidence commit:`, missing lockfile, or unguarded `/_preview` / Live Steer markers.
4. Ledger check: editing a passed feature voids its ledger row until re-run; `sads` builder did not self-approve.
5. Critic check: UI/feature chunk inspected in fresh read-only Critic context (diff + contract + fresh full-page, `1:1` crop, and state screenshots) enforcing all Auto-`CRITIC_FAIL` triggers (`CRITIC_PASS`, or honest `same-context fallback` declared if sub-agent tool is absent).
6. Dependency gate check: any added package records exact registry spelling, licence, maintenance check, lockfile diff, and clean security audit.
7. Component polish check: explicit micro-tweaks stay minimal, while open polish complaints report all 6 protocol points (marking static N/A items explicitly) with before/after `1:1` viewport captures.

## Source

Owner 2026-12-25 (evidence before claims, thresholds, deterministic gates);
unlazy & graphify 2026-12-25 (`HANDOFF REQUIRED`, acceptance ledger, `EXTRACTED`/`INFERRED`);
multica-ai/andrej-karpathy-skills @2c60614 (MIT: surgical/goal);
Addy Osmani (MIT: tiered constraints); Impeccable (Apache-2.0: detector triage); Ponytail (MIT: reuse ladder);
Ania Kubow pre-install dependency policy gate (`#50` C5, 2026-12-30).
Cross-references: `chunked-build-workflow`, `agent-handoff-and-logs`, `ship-safely`.
