# SADS — Shahid Aperio Design Skill

[![Validate skills](https://github.com/SHAHID8142/shahid-aperio-design-skill/actions/workflows/validate-skills.yml/badge.svg)](https://github.com/SHAHID8142/shahid-aperio-design-skill/actions/workflows/validate-skills.yml)
[![License: Apache 2.0](https://img.shields.io/badge/License-Apache_2.0-blue.svg)](./LICENSE)
![Skills](https://img.shields.io/badge/skills-135-111111)
![Node](https://img.shields.io/badge/node-%E2%89%A522.20-339933)

An agent orchestrator for vibe-coded projects: say `SADS`, the agent
routes your task to the right skills, builds in approved chunks, and
proves the result before calling it done.

127 UI/UX and development agent sub-skills, one router, seven
generated umbrella packs — **135 skill folders = 1 router + 127 sub-skills + 7 umbrella packs**.
Full catalog: [skills/sads/references/catalog.md](skills/sads/references/catalog.md).

## Install

One command. Router + 7 packs = 8 headers (~250 tokens/turn),
self-contained: each pack carries its member rules in `references/`.

```bash
npx skills add SHAHID8142/shahid-aperio-design-skill --skill sads --skill sads-process --skill sads-foundations --skill sads-components --skill sads-flows --skill sads-backend --skill sads-nonweb --skill sads-qa-ship -g -y
```

| Action | Command |
| --- | --- |
| Project-local install | Same command, drop `-g` |
| Update | `npx skills update -g --source SHAHID8142/shahid-aperio-design-skill -y` |
| Check for updates | `npx skills check` |
| List, no install | `npx skills add SHAHID8142/shahid-aperio-design-skill -l` |

Requires Node.js 22.20+. Never add a no-filter `-g -y` install on top:
it registers all 135 folders and duplicates triggers. Manual install:
copy any `skills/<name>/` folder into `~/.agents/skills/`,
`~/.claude/skills/`, or a project's `.agents/skills/`.

## Commands

`/SADS [command] [target]` — no command = normal routing.

| Command | Does |
| --- | --- |
| `/SADS start` | First run: interview (new) or scan (existing), then phased build |
| `/SADS workflow` | Chunked build, one section per approval gate |
| `/SADS build <thing>` | New screen, component, or flow |
| `/SADS fix <problem>` | One named issue, smallest change |
| `/SADS audit <screen>` | Problems ranked, no edits |
| `/SADS polish <element>` | Visual refinement, structure untouched |
| `/SADS redesign <section>` | Restructure, content preserved, before/after proof |
| `/SADS unslop <section>` | AI-slop audit; tell count must drop, S1 = 0 |
| `/SADS live` | Click an element in the dev browser, instruct in plain words |
| `/SADS check` | Verify output, pass/fail per check, no edits |
| `/SADS challenge` | Devil's-advocate pass, intensified |
| `/SADS redteam` | Adversarial pass before shipping |
| `/SADS autopsy` | Root-cause pass after failure or completion |
| `/SADS explain <skill>` | Why a rule exists, in plain words |

## How it works

| Layer | Rule |
| --- | --- |
| Routing | Project type first, then 3–6 skills (max 8), named in an audit block |
| Loading | Router first; sub-skills and references only on need, never bulk |
| Modes | Devil's advocate, red team, autopsy — always on, scaled by track |
| Tracks | Fast (fix/polish) · Standard (build/redesign) · Full (start/ship) |
| Floors | Accessibility, security, law, data safety — never waived |
| Conflicts | Accessibility/security > mobile usability > clarity > polish |
| Authority | Standards/docs > project conventions > architecture > reel tips |

Phases: Interview → Roadmap → Contract Lock (where required) →
Preview → Chunk build → Gate → Ship. Pivot/Re-baseline from any chunk.

Archetypes (8): `web-site` · `full-stack-app` · `api-backend` ·
`desktop-webview` · `desktop-native-plugin` · `mobile-app` ·
`cli-or-automation` · `print-docs`. The archetype sets the phases,
preview evidence, and whether Contract Lock is mandatory.

Tiers: Process 10 · Foundations 35 · Components & Interactions 26 ·
Screens, States & Flows 37 · Whole-Builds & Backend Systems 19.
UI/UX depth is web-first; non-web archetypes get process, gates,
backend/ship, and dedicated platform skills.

## Live Steer

`/SADS live` opens the dev app with a point-and-instruct overlay.
Click the exact element or section, pick fix / add-above / add-below /
remove / replace / style, write the instruction in Bangla or plain
words. No component names needed. Instructions queue in
`.sads/steer.jsonl` (open → claimed → replied → resolved).
Dev/localhost only, token-guarded, CSP never weakened.
Plain HTML + Vite dev claimed; other frameworks are later chunks.

## Non-Coder Director Protocol

The owner directs product, not code. Every spec, preview, and gate
opens with four plain lines: **You will see/do · Data saved · Why
this way · What could break**. UI approval comes with a running URL
and a 3–5 step click-test. Each chunk starts from an auto-checkpoint;
"rollback" / "আগের অবস্থায় ফেরত নাও" restores it, current work
preserved first. Project memory holds max 10 Do-Not-Repeat rules.

## Deterministic scripts

Ship inside the router skill; zero-dependency Node, exit codes are
the contract. `<sads-skill-dir>` is resolved by the router's snippet.

| Script | Checks |
| --- | --- |
| `sads-gate.mjs` | BUILD-STATE facts: git, lockfile, real check commands, approval, evidence, preview guard |
| `sads-steer.mjs` | Live Steer overlay server + instruction queue |
| `sads-update-check.mjs` | 24h update-check timestamp; agent asks before updating |

## Structure

```text
skills/sads/            router, catalog, scripts
skills/<name>/          127 canonical sub-skills + references
skills/sads-*/          7 generated umbrella packs (do not hand-edit)
scripts/                repo checker + umbrella builder
templates/              project AGENTS.md dispatcher template
```

State and sources: [HANDOFF.md](HANDOFF.md) ·
[SOURCES.md](SOURCES.md) · [PENDING.md](PENDING.md) ·
[CHANGELOG.md](CHANGELOG.md) · [AGENTS.md](AGENTS.md).
Validate: `python3 scripts/check-skills.py --strict` → 0 errors, 0 warnings.

## Licence & credits

Apache License 2.0 — see [LICENSE](./LICENSE) and [NOTICE](./NOTICE).
Rules are rewritten in our own words from public reels/shorts, web
standards (WCAG 2.2 AA, WAI-ARIA APG, Core Web Vitals), and owner
requests; [SOURCES.md](./SOURCES.md) credits every source, including
Unslop (CC BY 4.0, Damir Sokolovsky). No verbatim transcripts, creator
media, or endorsement claimed. Credited creators: open an issue for
attribution changes or removal.
