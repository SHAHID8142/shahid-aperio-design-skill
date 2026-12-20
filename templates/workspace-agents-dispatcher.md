# Workspace Skill Dispatcher

Route work to installed domain skills by task phase. Keep all domain rules inside their own skills; never duplicate checklists here.

## Project Context (Edit Per Repo)
- **Stack:** `<framework, runtime, database>`
- **Primitive UI Library:** `<single chosen library or custom>`
- **Public SEO Routes:** `<yes | no (authenticated app only)>`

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
