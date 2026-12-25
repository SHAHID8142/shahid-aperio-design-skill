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

8. **Speed audit in measured order, before/after same
   conditions.** Time the page first (same connection/
   device profile both runs) and write the number down.
   Then work the stack in order, only where measurement
   shows cost: images right-sized + modern format
   (WebP/AVIF where supported), below-fold lazy, space
   reserved (rule 7/`media-and-file-upload`); CDN +
   compression (brotli/gzip) + cache headers so returning
   visitors reuse downloads [Enhancement: cache rules
   must not serve stale HTML/private data]; per-route
   code only (rule 1), unused packages/fonts dropped,
   heavy third-party widgets (chat etc.) deferred until
   after first paint/interaction; database side via
   `database-indexing-and-query-performance` (indexes,
   N+1 → one query, select only shown fields, paginate,
   connection pooling, cache expensive answers); search
   input debounced, layout skeleton while data loads
   (`perceived-performance`). Re-time under the same
   conditions and show both numbers side by side; not
   faster on the measured profile = not done, whatever
   was changed.

9. **Keep-or-revert discipline (Addy Osmani audit).** Re-measure
   exactly as baselined — same command, profile, cache state, sample
   count; cold-vs-warm comparisons measure cache, not code. One
   change at a time, or measure each in isolation before shipping
   together. Beat the noise: repeat and compare the delta against
   run-to-run variance; a gain inside variance is not a gain.
   Neutral result = revert, not keep — complexity that bought
   nothing still costs maintenance. Correctness gates the metric:
   suite green and no needed work dropped (skipped validation,
   stale-cache tricks). Log every attempt including reverted ones,
   so the next agent does not re-try a measured dead end.

10. **React/Next waterfalls, bundle, server (Vercel
    `vercel-react-best-practices` audit, 2026-12-25; React/Next
    projects only).** Independent fetches run in parallel
    (`Promise.all`), never sequential `await` chains; start
    promises early and await late (incl. API routes), check
    cheap sync conditions before awaiting remote values, and
    move `await` into the branch that uses it. Import directly,
    not through barrel files; keep import/file paths statically
    analysable so bundlers/tracers do not pull broad trees;
    load feature modules only on activation and preload heavy
    routes/widgets on hover/focus intent. Server: per-request
    dedup (`React.cache()`), no module-level mutable request
    state, hoist static I/O (fonts, logos) to module level,
    minimise/dedupe data serialised into client components,
    non-blocking work after the response (`after()`), and
    authenticate Server Actions exactly like API routes
    (see `app-security-hardening`). Cross-request LRU caching
    only with a stated invalidation/tenancy rule — a shared
    cache serving another user's data is a security defect,
    not a performance win.

## Checklist

- [ ] Split by route
- [ ] Drop unused dependencies
- [ ] Lazy below the fold
- [ ] Budget with a number
- [ ] Measure on throttled profiles
- [ ] Asset/font inventory done; deletions reference-checked; baseline recorded
- [ ] Before/after timed same profile; both numbers shown
- [ ] Images sized/format/lazy/reserved; CDN+compression+cache checked
- [ ] Widgets deferred; DB/search/skeleton costs measured, not guessed

- [ ] Keep-or-revert: same-condition re-measure, delta beats variance, neutral reverted, attempts logged

## Anti-patterns

- Admin-only code shipped to marketing visitors.
- Budget claimed with no measured number.
- Applying a fixed fix list blindly; demo before/after numbers
  copied as expected results; caching private/stale HTML.

## Verify

1. Bundle analyser shows initial JS equals first-screen code.
2. Throttled load meets the stated ceiling.
3. Handoff names the measured result for each check above.
5. Speed test: before/after timings on the same throttled profile
   are recorded side by side; each applied fix names the cost it
   removed; no improvement means the audit is not done.
4. Deletion test: every removed asset/font shows a reference search (imports/CSS/config/CMS/runtime) with zero live references.

6. Revert test: last optimisation shows baseline, repeated
   same-condition result, variance, and keep/revert decision;
   a neutral change is absent from the shipped diff.

## Source

Gap-audit adoption 2026-12-20, inspired by Impeccable (Apache-2.0) — gap-audit inspiration, rewritten; no endorsement. Rules rewritten in
SADS measurable format; no external text copied.
 Owner QA/checklist files audited 2026-12-25: asset/font audit + baseline/timeout rules merged; Lighthouse-score gates rejected.
 Merge 2026-12-25: hayder.developer speed-fix reel
(caption+transcript read) — ordered measured audit merged as
rule 8. Flagged: 26s→1.2s and image-size figures are a
deliberately slowed demo on one connection, not expected
results; fix list applied only where measurement shows cost.
Addy Osmani `agent-skills` re-audit 2026-12-25 @702dac3 (MIT,
attributed; own words, nothing copied): merged rule above.
Audit merge 2026-12-25: Vercel `vercel-react-best-practices` (MIT), attributed in `SOURCES.md`; own words, nothing copied.
