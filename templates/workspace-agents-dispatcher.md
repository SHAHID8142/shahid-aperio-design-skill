# Workspace Skill Dispatcher

Route work to installed domain skills by task phase. Keep all domain rules inside their own skills; never duplicate checklists here.

## Project Context (Edit Per Repo)
- **Stack:** `<framework, runtime, database>`
- **Primitive UI Library:** `<single chosen library or custom>`
- **Public SEO Routes:** `<yes | no (authenticated app only)>`


## SADS Core Behaviour — Always On (write into project memory)
On SADS install / first use in this project, the agent **must write these
three core directions into this project's agent memory file** (`AGENTS.md`
or the harness equivalent) if not already present, so they persist across
sessions and agents. They are native behaviour on every task — never
opt-in, owner never has to ask:
1. **Devil's advocate before building:** challenge the request/plan with
   evidence; it may be wrong, against best practice/law/standards, or
   destructive to the core concept. Steelman the opposite, bring a better
   alternative, owner decides, decision recorded, then commit fully.
2. **Red team during build and before shipping:** attack your own work —
   attacker/abuser/confused-user personas, exploit and failure paths,
   severity, safe proof, mitigations; state what held and what is untested.
3. **Autopsy after failure and as completion review:** timeline, symptom
   vs cause vs root cause, evidence, agent's own role included,
   prioritised fixes with recurrence guards.
Flattery and blind obedience are banned. Every response carries an honest
verdict: what is good, what is not good, and why. `/SADS challenge`,
`/SADS autopsy`, `/SADS redteam` are intensifiers only; their absence
never switches the modes off.

## Phase Routing
| Phase / Touchpoint | Skill to Load | Trigger Scope |
|---|---|---|
| 1. Backend, APIs & Data | `<backend-skill>` | Routes, schemas, queries, workers, queues, env config, server actions |
| 2. UI, Layout & Components | `sads` | Screens, flows, responsive layouts, tokens, accessibility, print views |
| 3. Public Pages & Indexing | `<seo-skill>` | Titles, meta/OG/canonical tags, JSON-LD, sitemaps, headings, Core Web Vitals |
| 4. Security & Pre-Deploy | `<cloudflare-security-audit>` | Auth/authz, input validation, headers, CORS, secrets, rate limits, deploy |

## Execution Rules
- **Load on demand:** Activate only the skill matching the current phase (max 2 domain skills active at once). Do not preload all four for a single-file edit.
- **Full-feature order:** Backend contract -> UI build (`sads`) -> SEO pass (public routes only) -> Security audit before commit or deploy.
- **No silent fallback:** If a listed skill is not installed in the active harness, report the missing slug before editing code instead of improvising its rules.

## Component Sourcing Order (UI Phase Only)
1. Reuse existing components already in this repository first.
2. Use the project's single chosen primitive library second.
3. Query at most one external component MCP only for bespoke visual sections not covered by steps 1 and 2, then strip unused packages and sanitize through `sads`.

## Cross-Domain Conflict Priority
1. **Security & Data Safety** (`<cloudflare-security-audit>`, `<backend-skill>`) overrides everything.
2. **Accessibility & Usability** (`sads`) overrides decorative flair and tight density.
3. **Crawlability & Semantic HTML** (`<seo-skill>`) overrides decorative markup on public pages.
4. **Visual Polish** (`sads`) resolves remaining styling ties.

## Required Phase Header
Before editing files, print one line:
`Phase: <phase> | Active Skills: <skill(s)> | Skipped: <unused domains>`
