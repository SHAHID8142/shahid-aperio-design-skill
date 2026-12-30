# SADS — Shahid Aperio Design Skill

[![Validate skills](https://github.com/SHAHID8142/shahid-aperio-design-skill/actions/workflows/validate-skills.yml/badge.svg)](https://github.com/SHAHID8142/shahid-aperio-design-skill/actions/workflows/validate-skills.yml)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](./LICENSE)
![Skills](https://img.shields.io/badge/skills-8%20installable%20%C2%B7%20131%20source-111111)
![Node](https://img.shields.io/badge/node-%E2%89%A522.20-339933)

### Say what you want. SADS runs the build.

An agent orchestrator for vibe-coded projects. You direct the product
in plain words; SADS classifies the project, routes the right skills,
locks the contract, builds in approved chunks, attacks its own work,
and proves the result before calling it done.

131 UI/UX and development agent sub-skills behind one router —
**8 installable skills = 1 router + 7 umbrella packs**, generated from
131 source sub-skills in `src/skills/` (not installed directly, so a
standard install can never register 139 headers or duplicate triggers).
Full catalog: [skills/sads/references/catalog.md](skills/sads/references/catalog.md).

```text
/SADS start     →  interview, roadmap, contract, preview, chunked build
/SADS live      →  click an element, instruct in plain words
/SADS unslop    →  "this looks AI-made" → audit, fix, before/after proof
```

## The problem

AI coding agents are fast and confident — and that is the risk.
Generic AI-slop design, invented facts, skipped states, broken
accessibility, insecure defaults, and "done" claims with no evidence.
A non-coder owner cannot catch any of it by reading diffs.

## The fix

| Failure | SADS control |
| --- | --- |
| Wrong skills, bloated context | Project-type routing (`routing.md`), 3–6 sub-skill references per task (max 8; small-model: 2–4, max 5), loaded on need |
| Building the wrong thing | Interview → roadmap → `docs/TASTE.md` calibration → SHA-256 `Contract Lock` → Living `/_preview` sheet + `1:1` crops |
| AI-slop design | Tell-count + cliché placeholder check, direction previews you pick, before/after proof + Isolated Critic review |
| Theatre compliance | Deterministic `sads-gate.mjs` state machine + global/project fail-closed `PreToolUse` hook (`sads-hook.mjs`), git/lockfile/mtime checks |
| Irreversible mistakes | Auto-checkpoint per chunk; "rollback" restores the last verified state |
| Jargon approvals | Plain sign-off: you see/do · data saved · why · what could break |
| "That button, no, the other one" | Live Steer: click the exact element, instruct in Bangla or plain words |
| Flattery and blind obedience | Devil's advocate, red team, autopsy — always on, scaled by track |

## Workflow

```text
  You: plain words
        │
        ▼
  Classify ──► Route ──► Challenge ──► Contract ──► Preview
  archetype    3–6 refs    devil's      Lock*       framework-
  + track      named       advocate     schema/RBAC  native
                                                     │
                                                     ▼
                                              You approve preview
                                              plain summary
                                                     │
        ┌────────────────────────────────────────────┘
        ▼
  ┌─ Chunk build ──► Red team ──► Gate script ──► You approve chunk ─┐
  │  one section     attack own    evidence       plain summary     │
  │  at a time       work          checks         + click-test      │
  └──────────────────────────── next chunk ◄────────────────────────┘
        │  (approval gate after EVERY chunk — no chunk starts
        │   until you approve the previous one)
        ▼
  Ship: evidence + structured approval, preview/overlay leak check
        ▲
        └── Pivot / Re-baseline from any chunk (records first, then code)
```

\* Contract Lock is mandatory for full-stack, API, desktop-webview,
mobile, desktop-native-plugin (host SDK/command contract), and
print-docs (trim/bleed/CMYK/font/imposition) archetypes. Floors never waived: accessibility, security,
law, data safety.

## Features

| | |
| --- | --- |
| **Router** | Project type first, then a named skill bundle with an audit block: applied, skipped, conflicts resolved |
| **8 archetypes** | `web-site` · `full-stack-app` · `api-backend` · `desktop-webview` · `desktop-native-plugin` · `mobile-app` · `cli-or-automation` · `print-docs` |
| **Ceremony tracks** | Fast (fix/polish) · Standard (build/redesign) · Full (start/ship) — small fixes stay small |
| **Live Steer** | `/SADS live`: point-and-instruct overlay on your dev app, queue in `.sads/steer.jsonl`, dev/localhost only |
| **Non-Coder Protocol** | 5-Line Director Card (`Summary`, `Scope & Skills`, `Verification`, `Try It`, `Git & Next`) + 3–5 step click-test, never raw diffs |
| **Deterministic gates & hard rails** | Zero-dependency Node scripts (`sads-gate.mjs`, `sads-hook.mjs`): hook-capable harnesses (Antigravity, Claude Code) get global or project `.agents/hooks.json` fail-closed `PreToolUse` blocking; other harnesses enforce the same state machine via `sads-gate.mjs` (`next`, `lock-contract`, `start-chunk`, `verify-chunk`, `approve`) |
| **Taste calibration & Living `/_preview`** | Love-vs-Pass reference calibration into `docs/TASTE.md` (with opt-in Accent Scarcity / No-Name-Echo editorial postures), plus a dev-only `/_preview` Living Style & Component Sheet (`1:1` crops + unobstructed full-page captures) |
| **Isolated Critic (`Generator != Verifier`)** | Before owner sign-off, a fresh read-only Critic sub-agent inspects contract, `git diff`, and fresh screenshots (`CRITIC_PASS`/`CRITIC_FAIL` with auto-fail triggers for clipped frames, dev toolbars, missing state proof, or `overflow-x: hidden` masking, or honest same-context fallback) |
| **Memory that persists** | Canonical `AGENTS.md` SADS block, one-line pointers for other harnesses, session-start memory check every session, max 10 Do-Not-Repeat rules |
| **Self-update** | Daily check, summary of what changed, your permission first — never auto, never mid-task |
| **Agent feedback** | Rule conflict/stale/gap found in the field → one GitHub issue filed automatically through `sads-feedback.mjs` only (schema allowlist, secret/PII/path regex blocking, dedupe, max 1/session, fail-closed); queue in `~/.sads/` outside any project when offline; end-of-task scan, always-present feedback line, no silent skip |
| **Harness-agnostic** | Plain `SKILL.md` folders; Claude Code, Codex, Gemini CLI, Antigravity, OpenCode, any skills host |

## Who it's for

- **Non-coder founders / vibe coders** shipping real products with AI agents.
- **Designers** who want editorial, human, anti-slop output by default.
- **Developers** who want process discipline: contracts, gates, evidence.

Not for: one-off throwaway prototypes where process costs more than
the result, or anyone wanting an autonomous runtime — SADS is the
instruction and verification layer; your agent executes.

## Quickstart

One command. Router + 7 packs = 8 compact skill headers,
self-contained: each pack carries its member rules in `references/`.
`skills/` contains only these 8, so the standard install is safe by
construction — the 131 sources in `src/skills/` are never registered.

```bash
npx skills add SHAHID8142/shahid-aperio-design-skill -g -y
```

Then, in your agent:

```text
You    /SADS start — a booking app for my print shop
SADS   Interview (one question at a time) → PROJECT.md → roadmap
       → Contract Lock (schema, roles, states) → preview → approve?
You    Approved
SADS   Chunk 1 built. You will see: … Data saved: …
       Try it: open <url>, click X → you should see Y.
```

| Action | Command |
| --- | --- |
| Project-local install | Same install command, drop `-g` |
| Update | `npx skills update -g --source SHAHID8142/shahid-aperio-design-skill -y` |
| Check for updates | `npx skills check` |
| List, no install | `npx skills add SHAHID8142/shahid-aperio-design-skill -l` |

Requires Node.js 22.20+. List shows exactly 8 skills. Never copy the
repo's `src/skills/` sources into an install alongside the packs.

## Commands

`/SADS [command] [target]` — no command = normal routing.

| Command | Does |
| --- | --- |
| `start` · `workflow` | First run / chunked build, one section per approval gate |
| `build <thing>` · `fix <problem>` | New screen or flow / one named issue, smallest change |
| `audit` · `check` | Ranked problems / pass-fail verification — no edits |
| `polish` · `redesign` · `unslop` | Refine / restructure with preservation / slop audit with proof |
| `live` | Click an element in the dev browser, instruct in plain words |
| `challenge` · `redteam` · `autopsy` | Intensify the always-on modes |
| `explain <skill>` | Why a rule exists, in plain words |

## Architecture

```text
skills/            ONLY the 8 installable skills:
  sads/              lean router, commands, modes, scripts, references/ (routing.md, catalog.md)
  sads-*/            7 generated umbrella packs (do not hand-edit)
src/skills/        131 canonical source sub-skills, tiers 0–4, each
                   with rules, checklist, anti-patterns, verify,
                   reference — generated into packs, never installed
scripts/           repo checker + umbrella builder + CI test suites (hard-rails, slop-check, routing-evals)
templates/         project AGENTS.md dispatcher template
docs/internal/     HANDOFF + PENDING inbox (maintainer docs)
```

Tiers: Process 12 · Foundations 37 · Components & Interactions 26 ·
Screens, States & Flows 37 · Whole-Builds & Backend Systems 19.
UI/UX depth is web-first; non-web archetypes get process, gates,
backend/ship, and dedicated platform skills. Loading is progressive:
router first (`SKILL.md`), static pools/bundles in `routing.md`,
trigger/skip boundaries in `catalog.md`, sub-skills and references only
on need, never bulk.

Scripts ship inside the router skill (`sads-gate.mjs`, `sads-hook.mjs`,
`sads-steer.mjs`, `sads-update-check.mjs`, `sads-slop-check.mjs`,
`sads-feedback.mjs`) — zero-dependency Node:
- **Hard pre-edit rails (`sads-hook.mjs` + `sads-gate.mjs`):** on
  hook-capable harnesses (Antigravity, Claude Code), `init --install-hooks`
  (or `init-hooks`) wires `.agents/hooks.json` so `PreToolUse` fails closed
  against out-of-phase source edits, locked contract mutations, out-of-scope
  chunk edits, edits during `AwaitingApproval`, state/hook tampering, and
  `git commit --no-verify`. Harnesses without `PreToolUse` hooks use
  `sads-gate.mjs` (`next` phase card, `lock-contract`, `start-chunk`,
  `verify-chunk`, `approve`) as deterministic CLI gates.
- **Fact & leak checks:** git HEAD/dirty tree, lockfile presence, real
  check-command execution, strict approval parsing, commit-bound evidence,
  fresh screenshot `mtime` checks, and Ship production guards (`/_preview`
  404 + noindex, zero Live Steer leaks). Live Steer binds `127.0.0.1` only,
  checks session token + Origin + Host, and auto-adds `.sads/` to `.gitignore`.

Docs: [docs/internal/HANDOFF.md](docs/internal/HANDOFF.md) ·
[SOURCES.md](SOURCES.md) ·
[docs/internal/PENDING.md](docs/internal/PENDING.md) ·
[CREATORS.md](CREATORS.md) · [CHANGELOG.md](CHANGELOG.md) · [AGENTS.md](AGENTS.md).
Validate: `python3 scripts/check-skills.py --strict` → 0 errors, 0 warnings ·
`node scripts/test-hard-rails.mjs` · `node scripts/test-slop-check.mjs` ·
`node scripts/test-routing-evals.mjs` · `node scripts/test-feedback-gate.mjs` ·
`node scripts/test-steer-security.mjs` (all passing in GitHub Actions CI).

## Licence

Apache License 2.0 — see [LICENSE](./LICENSE).
