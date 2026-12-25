---
name: web-performance-budget
description: Keep bundles lean, code splitting, lazy loading, initial JS budget. Use when auditing bundle size or setting performance budgets.
---

# Web performance budget

Keep shipped bundles lean — route-level code splitting, unused dependency removal, lazy loading below the fold, and an initial-JavaScript budget tied to the first screen..

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Bundle audits, code splitting, load budgets.

**Do NOT use when:** Perceived loading states (`perceived-performance`) or image sizing (`media-and-file-upload`).

## Rules

1. **Split by route.** Initial JavaScript covers the first screen only; other routes load on demand.
2. **Drop unused dependencies.** Every shipped dependency is imported by shipped code; audit on a schedule.
3. **Lazy below the fold.** Non-critical widgets, charts, and embeds load after first paint or on approach.
4. **Budget with a number.** State an initial-JS ceiling and fail review when a change crosses it without justification.
5. **Measure on throttled profiles.** Budget checks run on mid-tier mobile CPU/network, not the developer machine.

6. [Enhancement] State the check result in handoff with the measured value, not an adjective.


- **Dependency audit cadence (merged from The Faction Group LLC reel, posted 2026-05-12, caption only).** Your real dependency count includes transitive dependencies, far beyond what you directly installed. Run the ecosystem audit (`npm audit` or equivalent) on a monthly cadence, budget about ten minutes, and commit the lockfile so versions are locked and reproducible. Flagged: the source's "847 dependencies, you installed 7" is an illustrative figure, not a measurement. [Enhancement] Audit output needs triage — reachability and severity before action; blind `audit fix` can break builds, so fixes land with tests green, and exact-pinning everything is not required when the lockfile is committed. Vulnerability angle: `app-security-hardening`.

7. **Asset and font audit before deleting anything.** Inventory
   assets (path, format, dimensions, size, referenced-by, above-fold
   or not); before deleting search imports, dynamic imports, CSS,
   JSON, config, CMS and runtime-generated references — uncertain
   means keep and flag. Fonts: drop unused weights, prefer variable
   where it wins, `font-display` set, preload only critical faces.
   Decide per image from rendered vs source size; never blind-convert
   formats or visibly degrade quality for a score. Baseline first,
   then optimise and re-measure; watch memory leaks/unbounded
   listeners; network calls carry timeouts and cancellation.

## Checklist

- [ ] Split by route
- [ ] Drop unused dependencies
- [ ] Lazy below the fold
- [ ] Budget with a number
- [ ] Measure on throttled profiles
- [ ] Asset/font inventory done; deletions reference-checked; baseline recorded

## Anti-patterns

- Admin-only code shipped to marketing visitors.
- Budget claimed with no measured number.

## Verify

1. Bundle analyser shows initial JS equals first-screen code.
2. Throttled load meets the stated ceiling.
3. Handoff names the measured result for each check above.
4. Deletion test: every removed asset/font shows a reference search (imports/CSS/config/CMS/runtime) with zero live references.

## Source

Gap-audit adoption 2026-12-20, inspired by Impeccable (Apache-2.0) — gap-audit inspiration, rewritten; no endorsement. Rules rewritten in
SADS measurable format; no external text copied.
 Owner QA/checklist files audited 2026-12-25: asset/font audit + baseline/timeout rules merged; Lighthouse-score gates rejected.
