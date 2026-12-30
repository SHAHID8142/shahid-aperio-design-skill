---
name: chunked-build-workflow
description: Build in approved chunks, never one leap — roadmap, component preview, approval gates. Use for multi-section builds for non-coders.
---

# Chunked build workflow

Tier 0 process owner for **the execution loop and Director approval**: roadmap &
chunk specs, component reuse, one micro-chunk at a time, cross-chunk regression,
auto-checkpoint/panic undo, max 3 remediation rounds, and stopping at every gate.
Explained version: [references/do-and-dont.md](references/do-and-dont.md).

## When to use

**Use when:**
- Building or resuming any multi-section site, app, API, or multi-step deliverable.
- Restructuring a broken one-leap build into gated, reviewable chunks.

**Do NOT use when:** single named fix/polish (`/SADS fix` / `/SADS polish`),
one standalone component (`button-rules`), or initial project interview/scan
(`orchestrator-first-run`).

## Rules

1. **Roadmap, capability map & chunk spec before code.** Write `docs/ROADMAP.md`
   in build order with an explicit **Not Doing** list; check existing docs/decisions
   and never contradict them silently. Decompose bundled requests into an approved
   capability map (stable kebab-case ids, acyclic dependencies, provider boundaries).
   Each chunk gets a concise spec (user, normal case, invalid input, constraints,
   out-of-scope, verifiable acceptance criteria); follow-ups use delta specs
   (current → new) rather than rewriting history. [Enhancement] Keep specs concise
   and verifiable, never 30-page prose.
2. **Batch missing info once; never invent facts.** Ask unresolved chunk
   questions once with recommended defaults (`orchestrator-first-run` gap check).
   Label placeholders explicitly; never invent prices, testimonials, or credentials.
3. **Approved components are reused as-is.** After Preview approval (form &
   Contract Lock per `orchestrator-first-run`), ship the exact approved tokens,
   markup, states, and behaviour across all subsequent chunks. Never invent a
   second button style on page three; new variants require preview + approval first.
   Existing projects extract tokens/components via `existing-project-token-sync` first.
4. **One micro-chunk at a time, finished completely.** Build in roadmap order —
   one judgeable section/screen/endpoint/command per chunk. Finish frontend,
   backend/CMS wiring, polish, responsive breakpoints, loading/empty/error states,
   and accessibility basics for that chunk before reporting. [Enhancement] Never
   build or scaffold unapproved future sections "while waiting" at a gate.
5. **Cross-chunk regression (shared-piece rule).** Any change to shared tokens,
   components, helpers, schema, or auth rules re-opens earlier chunks: run the
   full test suite plus a smoke pass over every already-approved chunk using the
   shared piece, inside the same chunk before its gate.
6. **Auto-checkpoint & Panic Undo.** Before starting each chunk, major refactor,
   or Pivot, tag the last verified state `sads-checkpoint-<phase>-<YYYYMMDD-HHMM>`
   (commit if needed) and record it in `docs/BUILD-STATE.md`. Never tag an
   unverified state. When the owner says `"rollback"` / `"আগের অবস্থায় ফেরত নাও"`:
   preserve current work on a rescue branch/commit first (never destroy it), name
   the target checkpoint and what changes in plain words, restore, re-run checks,
   and report. Git restores code, not live data — migrations/data changes require
   their own backup + restore path named before execution.
7. **Director 5-Line Sign-Off, Click-Test & Approval Gate.** Follow the loop
   `start-chunk` → build → `verify-chunk` → **Isolated Critic pass** →
   5-Line Director Card + hard stop. Before asking approval, run/render the
   deliverable yourself (zero build/console errors), pass `verification-gates`
   (`sads-gate.mjs verify-chunk` + fresh-context Isolated Critic returning
   `CRITIC_PASS`, or honest `same-context fallback` where no sub-agent exists),
   and present the **5-Line Director Card** (`Summary`, `Scope & Skills`,
   `Verification`, `Try It` [exact local URL/launch step + 3–5 bullet click-test
   for UI, or sample command/output for non-UI], `Git & Next`). **Inspect-Live-Before-Approval (Preview & visual chunks):** never ask the owner to approve visual UI they cannot inspect in full. Verify the local dev server returns `HTTP 200`, give the exact clickable `http://127.0.0.1:<port>/...` URL plus a 1-line terminal fallback command (honestly noting if the harness stops background servers at turn end), list all complete full-page + interactive-state screenshot paths (`comp-before-build`), and explicitly invite the owner to inspect the live browser view and screenshots *before* deciding to edit or approve (per `orchestrator-first-run` living `/_preview` component sheet). **Stop and wait** — never advance without explicit owner approval via `sads-gate.mjs approve` (recorded in `docs/BUILD-STATE.md` / `.sads/state.json`), with `sads-hook.mjs` blocking out-of-scope edits and edits during `AwaitingApproval`.
8. **Correction loop & max 3 remediation attempts.** Corrections stay inside the
   active chunk, update affected components/uses, and propagate across docs/records
   in the same chunk (`agent-handoff-and-logs`). **Max 3 remediation attempts per
   chunk:** after 2 failed rounds on the same issue, show 2–3 rendered options;
   after 3 failed remediation attempts, stop coding and escalate to the owner
   (Pivot/re-scope via `orchestrator-first-run` or rollback) instead of looping.
9. **Evidence-gated refactor & simplification guard.** Refactor only on
   history evidence (churn, cross-boundary co-change, fix clusters) with a named
   future payoff; cold-but-ugly code is **Do Not Refactor**. Record baseline
   verbatim pre-edit (red/missing baseline → characterization test first or
   report-only). Apply 1–2 snapshot-revertible slices; check Chesterton's fence
   before deleting abstractions; automate >~500-line refactors (codemod/AST).
   Failed slices restore clean without losing owner edits.
10. **Narrow, named exceptions.** Tiny isolated fixes skip multi-chunk ceremony
    but still verify via `verification-gates`. Gate waivers require recorded
    scope + risk + approver; floors (a11y, security, law, data safety) never waive.

## Checklist

- [ ] `docs/ROADMAP.md` (with **Not Doing**) & chunk spec written before code; existing docs checked
- [ ] Approved preview components reused without silent redesign
- [ ] Exactly one micro-chunk built (complete states/responsive/wiring); nothing built ahead
- [ ] Shared-piece changes ran full tests + earlier-chunk smoke in the same chunk
- [ ] `sads-checkpoint-<phase>-<YYYYMMDD-HHMM>` tagged before chunk/refactor/Pivot
- [ ] App run with dev `HTTP 200` + clickable `127.0.0.1:<port>` URL (+ terminal fallback); full-page/state screenshots listed; Isolated Critic `CRITIC_PASS` (or honest fallback); 5-Line Director Card inviting live/screenshot inspection before approval
- [ ] Corrections kept in-chunk (max 3 remediation rounds); gate stopped for owner approval
- [ ] Git commits/tree & persistence delegated per `agent-handoff-and-logs`; evidence per `verification-gates`

## Anti-patterns

- One-leap multi-page builds, or scaffolding the next chunk while waiting at a gate.
- Redesigning approved preview components mid-assembly, or shipping fake data with missing error/empty states.
- Looping >3 remediation rounds on a failing chunk instead of showing options or escalating to Pivot/rollback.
- Modifying shared tokens/schema/auth and verifying only the current chunk.
- Refactoring cold code for taste without baseline or churn evidence, or panic-undoing by destroying uncommitted work.

## Verify

1. `docs/ROADMAP.md` and `docs/BUILD-STATE.md` match built code; zero unplanned/unapproved sections exist.
2. Shipped buttons/cards/tokens diff identically against the approved preview (or logged variant approval).
3. Modifying a shared token/helper produces full-suite + earlier-chunk smoke evidence in the gate report.
4. Gate report delivers the 5-Line Director Card, verified dev HTTP 200 URL (`127.0.0.1:<port>`) + terminal fallback, unobstructed full-page/state screenshot paths, click-test, pre-chunk checkpoint tag, and invites live inspection before stopping for owner approval; `"আগের অবস্থায় ফেরত নাও"` restores the checkpoint while keeping rescue work intact.

## Source

Owner 2026-12-25 (Bengali: roadmap, preview reuse, one chunk per gate, Non-Coder Director, panic undo);
jokim1/karpathy-skills @55b9f0a (MIT: evidence-gated refactor rule 9);
Addy Osmani `agent-skills` @702dac3 (MIT: capability map, delta specs, Chesterton's fence).
Cross-references: `orchestrator-first-run`, `verification-gates`, `agent-handoff-and-logs`.
