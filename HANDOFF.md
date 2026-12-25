# SADS Handoff — read this first

You are taking over SADS (`SHAHID8142/shahid-aperio-design-skill`, public, Apache-2.0) for Shahidul Islam, Sr. Graphic Designer (15+ years), Asia/Dhaka. He sends Facebook/YouTube reel or short links; each becomes a checked design skill in this repo. Say SADS or /SADS invokes the router in `skills/sads/SKILL.md`.

## Current state (2026-12-25)
- 126 skills = 1 router (`sads`) + 125 sub-skills. Tiers: 9/34/26/37/19 (Tier 0/1/2/3/4) = Process / Foundations / Components & Interactions / Screens, States & Flows / Whole-Builds & Backend Systems (re-tiered 2026-12-25, owner-approved big fixes).
- `python3 scripts/check-skills.py --strict` must pass 0 errors, 0 warnings before any push.
- PENDING.md Inbox at handoff: check live before trusting this line (2026-12-25). New links Shahidul sends go in as plain bullets and are processed by the nightly run or on his "Process inbox".
- Seven archetypes (web-site/full-stack-app/api-backend/desktop-webview/desktop-native-plugin/mobile-app/cli-or-automation), Contract Lock, Pivot/Re-baseline, cross-chunk regression, visual-only slop triggers, framework-native `/_preview` preview (HTML static only), existing-project token extraction — added 2026-12-25 audit simulation, owner-approved.
- Nightly routine was set on the old account (process full inbox every night ~23:30 Dhaka, report commit); recreate it on the new account.

## How Shahidul works
- Short, direct instructions ("Push", "Process inbox", "Approved", a link). A single reel link is a complete instruction: decode, extract, triage, inbox, push, report commit + what could actually be read + inbox count.
- "Process inbox" = execute all triaged items, no re-asking. A bare "Approved" after a decision report = full recommended package.
- Report verified facts only: commit SHA, checker output, counts read from disk/live. State unreadable parts plainly, never invent.
- If a spec's numbers are stale against disk/live repo, correct plainly and proceed on true state.
- Approval gates are real for big/irreversible work; show scope first. No merge/deploy/production changes without explicit approval.

## Standing SADS rules
1. Every skill has `references/do-and-dont.md` (Do/Don't/Why, Bad vs Good with code, quick test) and SKILL.md links it.
2. Reel similar to existing skill: merge as enhanced version without asking; credit the additional source in SOURCES.md.
3. Reel has mistakes/incomplete info: flag the specific problem, propose improvements, never copy wrong instructions silently.
4. Never alter/fabricate claims attributed to source creators in SOURCES.md. Standards-based additions are marked `[Enhancement]`. Owner-curated skills never get fabricated reel credits.
5. Rewrite lessons in your own words; never copy transcript/caption verbatim. Log creator, date, link, and what was actually read (transcript / caption only / on-screen).
6. New skill registration: folder `skills/<kebab-name>/` (with `## Anti-patterns`), catalog tier table (tier source of truth), router tier list + pool/bundle, README tier table, AGENTS.md tier table, SOURCES.md row, counts updated everywhere (README/router/catalog/VERSION/HANDOFF — checker verifies), bundles/boundaries where relevant.
7. Track every new source creator in ACCOUNTS.md. Dedupe against SOURCES.md + PENDING.md Processed before inboxing.
8. Do not silently rewrite SKILL.md files to silence validator errors/warnings; report and ask.
9. Router law: Project-Type Pre-Filter first (Marketing Site / SaaS App / E-Commerce / Printable-Docs / Development-Backend & Process), 3-6 skills per task max 8, conflict hierarchy Accessibility/Security/Data Safety > Mobile & Input Usability > Interaction Clarity & Honest UX > Visual Polish & Compact Density, mandatory audit block (Command, Phase, Project Type, Skills Applied, Nearby Skills Skipped, Conflicts Resolved, Verification Checked, Verdict). Core Behaviour always on: devil's advocate before, red team during/before ship, autopsy after; verification-gates close every chunk; ship-safely runs Ship; daily self-update check, permission first.
10. Tooltip hover delay is 400-600ms (Design Motion), superseding the old Hallmark 800-1000ms.

## Account sweep rule (Shahidul, 2026-12-24)
Sweep all tracked accounts' reels/shorts without him sharing links manually. Extract UI/UX instruction AND development/building instruction (frontend, backend, architecture, process) that helps build products. Skip only unrelated content (business, entertainment, off-topic). Report per account: enumerated, new, extracted, skipped off-topic, blocked.

## Extraction routes
- Facebook: decode share link, then post read for caption/transcript/author/date. Some profiles return 403 Profile Not Accessible and some reels 404 via connector; then watch in browser and extract on-screen text. Audio you cannot hear is unreadable, not invented.
- His saved-reels collection lives on his second Facebook account; the connector holds one account at a time.

## Open items (do not re-ask unprompted)
- CHANGELOG.md now carries an Unreleased current-state entry (126 skills, 2026-12-25); the v1.0.0 notes below it still describe 59 skills and are marked stale there. Update-in-place vs publish v1.1.0 remains his choice; no new Release published.
- `.github/workflows/validate-skills.yml` cannot be pushed by the GitHub integration (403, no workflow scope); he commits it via Actions tab, then verify first CI run green. README badge already points at it.
- GitHub Release v1.0.0 publish and About description/topics are his manual UI steps.
- `templates/workspace-agents-dispatcher.md` placeholders (`<backend-skill>`, `<seo-skill>`, `<cloudflare-security-audit>`) are still unfilled by design: they name the *project's* installed domain skills. SADS equivalents now exist (`backend-auth-rbac`/`rest-api-design`, `seo-build`, `app-security-hardening`) and are noted in the template; fill the placeholders only with the owner's exact installed slugs.
- ACCOUNTS.md "Owner accounts (saved collections)" section: his call to keep/trim/remove.
- Install on his machine unverified: `npx skills add SHAHID8142/shahid-aperio-design-skill -g -y`; update: `npx skills update -g --source SHAHID8142/shahid-aperio-design-skill -y`.

## First message to send the new agent
"Read HANDOFF.md, README.md, AGENTS.md, PENDING.md, ACCOUNTS.md and SOURCES.md in SHAHID8142/shahid-aperio-design-skill, verify live state (skill count, checker --strict, inbox), report it back, then process the inbox. From now on process the full inbox every night and report the commit. I will send reel links; inbox, triage and push each one, and merge similar lessons into existing skills."
- Account sweep in progress: Design Motion enumerated at 135 reels, batch 1 (15 reels) processed in the first nightly run, more batches remain; The Faction Group LLC and Harun R. Rayhan are queued for full sweeps; other tracked accounts in ACCOUNTS.md await sweeps in batches.
