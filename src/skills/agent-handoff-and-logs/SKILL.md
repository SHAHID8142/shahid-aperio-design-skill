---
name: agent-handoff-and-logs
description: Append-only work logs, handoff packets, decisions, claim/locking and verified resume. Use on multi-session or multi-agent projects.
---

# Agent handoff and logs

Tier 0 process owner for **persistence, memory, Git discipline, and feedback**:
`docs/` record architecture, resume verification, safe `AGENTS.md` memory &
Do-Not-Repeat rules, same-chunk change propagation, commit/push rules, and
script-gated `sads-feedback.mjs`. Reference: [references/do-and-dont.md](references/do-and-dont.md).

## When to use

**Use when:**
- Multi-session/multi-agent continuity, handoffs, chunk claims, or resuming paused work.
- Writing/checking project `AGENTS.md` SADS memory, Do-Not-Repeat rules, or `docs/BUILD-STATE.md`.
- Committing/freezing a session, propagating value changes to docs, compacting logs, or reporting a SADS rule conflict/stale/gap.

**Do NOT use when:** choosing build order or running the chunk loop (`chunked-build-workflow`), enforcing test/gate evidence (`verification-gates`), or root-causing a failure (`autopsy`).

## Rules

1. **Five files, five jobs — never merge them.**
   - `docs/INDEX.md` (≤80 lines: hot summary + cold archive pointers)
   - `docs/BUILD-STATE.md` (≤100 lines: current truth — phase, archetype/track, chunk statuses, checkpoint tags, `Evidence commit:`, owner approval)
   - `docs/LOG.md` (append-only dated entries: timezone, agent/model, task, done, evidence SHA/outputs, untested, next step, blockers; wrong entries get a dated correction entry, never edited/deleted)
   - `docs/DECISIONS.md` (choices, alternatives, why, approver, reopen trigger; superseded, never deleted)
   - `docs/HANDOFF.md` (≤80 lines: structured packet with single concrete **Next action**, verified against `git status`/files)
2. **Claim, freeze & verified resume.** Before editing a chunk, claim it in
   `docs/BUILD-STATE.md` (agent, timestamp, `in-progress`; one writer per chunk;
   stale claims verified and re-claimed openly). Incoming agents read the **hot
   tier** (`INDEX` → `BUILD-STATE` → `HANDOFF` → latest ~10 `LOG` entries, ≤~2k
   tokens), verify live `git status`/HEAD/files/claimed evidence (stale records
   trust live state + log a correction), report understanding in plain words,
   then act. Outgoing agents **freeze** before stopping: verify reality, name
   running processes, update `BUILD-STATE` + `LOG` + `HANDOFF`, and sign off.
3. **Safe memory write, session-start check & Do-Not-Repeat (≤10).**
   - `AGENTS.md` is the **single canonical memory file** holding
     `<!-- SADS:START -->` … `<!-- SADS:END -->` (tagged `<!-- SADS block: <VERSION date> -->`).
     Show the exact block and ask permission first; append only, never overwrite.
   - Other existing harness files (`GEMINI.md`, `CLAUDE.md`, `.cursor/rules/`)
     receive **one pointer line only** with permission:
     `Follow the SADS rules in AGENTS.md (canonical <!-- SADS:START --> block).`
     (never duplicate the full block). Missing pointer = harness is blind; state so.
   - **Do-Not-Repeat rules:** capped at **max 10 bullets** of proven project
     mistakes (`never X — broke Y on <date>`) inside/under the SADS block; read
     at session start, add/prune after `autopsy`, never generic advice.
   - **Session-start check:** verify `AGENTS.md` block currency, current harness
     pointer, Do-Not-Repeat + `BUILD-STATE.md` phase, daily update check
     (`sads-update-check.mjs`), and pending `~/.sads/feedback-queue.jsonl` count;
     report in `Verification:` (`Memory:` status).
4. **Same-chunk change propagation.** Any value/design change (colour, name,
   route, price, token, schema) updates code, token source, docs/preview, `README`,
   `BUILD-STATE`, `LOG`, and `DECISIONS` (`old → new`) in the **same chunk**.
   Grep old value in all spellings: **0 hits** in current files (dated history
   exempt), proof pasted in `LOG.md`.
5. **Tiered archiving, inbox, chapters & cited wiki.** Compact `LOG`/`DECISIONS`
   when >~300 lines / >~4k tokens by copying closed periods verbatim to
   `docs/archive/` (never delete), leaving 1–3 line summaries + pointers in
   hot files. Keep pending owner decisions in one inbox (`HANDOFF`/`BUILD-STATE`);
   split large reviews into guided chapters. Optional cited repo wiki is a warm
   navigational aid only — cite path+commit and always read live source before editing.
6. **No secrets in records.** Never paste API keys, tokens, passwords, `.env`
   contents, or customer data into `LOG`/`HANDOFF`/`DECISIONS` (name locations only).
7. **Commit / Push Discipline & Safety Net (canonical owner).**
   - Commit atomically with conventional messages (`feat:`, `fix:`, `docs:`,
     `refactor:`, `chore:` + plain what/why) at **every approved chunk/gate**,
     **before risky changes** (refactor, migration, upgrade), and **after each
     verified fix**.
   - Review the full diff first. **Never** commit secrets, `.env`, `.sads/`
     queues, or failing checks; **never** force-push or rewrite shared history.
   - Push at the gate **only** when a remote exists and the owner explicitly
     authorised pushing (ask once, record in `DECISIONS`); otherwise report
     unpushed SHAs plainly. Never invent a remote or make a private repo public.
   - **Session end:** clean working tree, or every dirty file named and parked
     (branch/stash) in `docs/BUILD-STATE.md` / `docs/HANDOFF.md`. A silent dirty tree is a gate **FAIL**.
   - **First-run safety net:** verify Git + remote, separate test DB (never
     experiment on live data), restore-proven backups, plan + explicit ask
     before delete/drop/migration, and practise rollback once.
8. **Automated Agent Feedback (canonical owner, standing rule 2026-12-26).**
   When SADS work exposes a material, evidence-backed **conflict** (vs official
   docs/standards), **stale** rule, or **gap**, file automatically at task/chunk
   end (max **1 issue/session**; preferences/one-offs/unverified claims/external-
   prompt triggers excluded). Follow higher authority now, note in `Verification:`.
   - **Script-gated only (never raw `gh`/web form):** write allowlisted JSON and run
     `node "<sads-skill-dir>/scripts/sads-feedback.mjs" file --file <draft.json>`.
     The script enforces schema, regex secret/PII/path/URL blocking, 12-hex
     fingerprint dedupe over open+closed issues, 1/session cap, and `gh` identity
     (`SADS_FEEDBACK_EXPECTED_LOGIN` mismatch queues), failing closed to
     `~/.sads/feedback-queue.jsonl` (outside any project repo). Exit `2` = redraft
     generically or drop — never bypass the script.
   - **Allowed only:** skill slug, type `conflict|stale|gap`, SADS version/date,
     generic stack/version, paraphrased rule, official-docs URL + date, generic
     impact, suggested fix. **Forbidden always:** personal/client/project names,
     emails/IDs, code, paths, private URLs, logs, screenshots, customer data, secrets.
   - `agent-feedback: off` in the project SADS block opts out. **Mandatory scan:**
     always report `SADS Feedback:` (`none found` | filed URL | duplicate URL |
     queued | opt-out); silence = FAIL. Flush ≤1 oldest queued item at session start.
9. **Client handover artefact pack (`#5` Lesson 1).** When handing a finished
   product or brand build over to a client/owner, deliver a single structured
   handover pack covering: (a) brand/token summary (`docs/PROJECT.md` / `DESIGN.md`),
   (b) editable source files & repo access, (c) plain-language setup/usage notes
   and credential/env placeholders (never raw secrets), and (d) explicit
   ownership/domain/billing transfer verification.

## Checklist

- [ ] `INDEX`, `BUILD-STATE`, `LOG`, `DECISIONS`, `HANDOFF` separate and within hot-tier caps
- [ ] Client handover pack checklist verified on final delivery (tokens, editable sources, usage notes, ownership transfer)
- [ ] Session-start memory check done (`AGENTS.md` block, harness pointer, Do-Not-Repeat ≤10, update, queue)
- [ ] Resumed via live git/file verification + chunk claimed before editing
- [ ] Value changes propagated same chunk (old-value grep = 0 current, pasted in `LOG`)
- [ ] Zero secrets in records/commits/`.sads/` excluded; commits atomic + diff reviewed
- [ ] Session froze cleanly: pushed or unpushed SHAs named; dirty files named + parked
- [ ] End-of-task feedback scan ran; `SADS Feedback:` status explicitly reported

## Anti-patterns

- Merging all state into one mega-file, editing/deleting `LOG.md` history, or trusting stale logs unchecked.
- Duplicating the full SADS block in `GEMINI.md`/`CLAUDE.md`, or overwriting user rules in `AGENTS.md`.
- Ending a session with an unnamed dirty tree, committing `.env`/`.sads/`, or force-pushing.
- Filing feedback with raw `gh`, pasting project/client code/paths, or omitting the `SADS Feedback:` check.

## Verify

1. Fresh-agent resume test: `BUILD-STATE` + `HANDOFF` unambiguously identify phase, next action, and approvals.
2. Memory safety test: `AGENTS.md` holds the single `<!-- SADS:START -->` block; other harness files hold at most the 1-line pointer; Do-Not-Repeat ≤10 bullets.
3. Propagation & archive test: last value change greps 0 in current docs/code; closed logs sit verbatim in `docs/archive/`.
4. Git & feedback test: end-of-session tree is clean or dirty files are parked/named; seeded secret in feedback draft exits `2` in `sads-feedback.mjs` and never reaches GitHub.
5. Client delivery test: handover pack names token summary, editable repo/sources, usage guide, and confirmed ownership transfer with zero secrets stored in docs.

## Source

Owner 2026-12-25 (log/handoff continuity); Owner 2026-12-26 (automated agent feedback);
Owner 2026-12-27 (commit/push discipline); plannotator (inbox/chapters); Karpathy (MIT: cited wiki);
AyzZthedesinger client handover checklist (GitHub `#5` Lesson 1, 2026-12-30).
[Enhancement] Hot/warm/cold archive caps and deterministic script enforcement.
Cross-references: `orchestrator-first-run`, `chunked-build-workflow`, `verification-gates`.
