---
name: seo-build
description: SEO built to current Google systems, crawl, canonicals, content, vitals. Use for SEO setup, audit, content, or local visibility.
---

# SEO build — current Google systems, no myths

Tier 3 skill. Merged and improved from the owner's `sps-seo`
(v1.5.0) on 2026-12-25; the original repo is untouched. What was
kept: consultation before changes, technical audit discipline,
schema care, internal-linking hygiene, Search Console setup,
asking before applying changes. What was removed or corrected
against Google's 2025–2026 guidance: FAQ/HowTo rich-result
promises (dead), llms.txt as compliance (Google ignores it),
keyword-density targets (no such optimum), Lighthouse-100 /
sub-second laws (field thresholds are the measure),
deterministic 100-point "certification" (invented), IndexNow
"instant Google" (Google does not participate), GEO/AEO as
separate mechanics (Google: AI-search optimisation is still SEO).

For the explained do / don't version read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill. The pre-ship SEO checklist lives there too.

## When to use

**Use when:**

- New site/page SEO setup: titles, meta, canonical, sitemap,
  robots, structured data, social preview, Search Console.
- SEO audit or traffic-drop diagnosis on an existing site.
- Content planning/writing meant to rank or be cited in AI
  Overviews / AI Mode.
- Local business visibility: Google Business Profile, citations,
  reviews, LocalBusiness data.
- Migration, redesign, or URL changes that must not lose search
  visibility.

**Do NOT use when:** launch/deploy protection (`ship-safely`
closes the launch; this skill owns search visibility); page
speed engineering in depth (`web-performance-budget`); content
voice/labels (`content-design`, `ux-microcopy-and-labels`);
paid ads; social-media posting. Never promise rankings,
traffic numbers, or AI citations — nobody can.

## Rules

1. **Consult before changing.** Silent-check current state
   first (indexation, titles, canonicals, sitemap, robots,
   Search Console if access exists), report in plain words,
   then ask only what the site cannot answer: goal, audience,
   geography, language, existing content, competitors. Defaults
   recorded, nothing invented, changes approved before applied.
2. **Eligibility before optimisation.** A page must be
   crawlable, indexable, canonical-correct, and snippet-eligible
   before any content work matters. That same eligibility is
   the whole entry ticket for AI Overviews / AI Mode — there
   is no separate AI submission, file, or schema. Preview
   controls (`nosnippet`, `max-snippet`, `data-nosnippet`,
   `noindex`) are set deliberately, never by accident.
3. **Canonical, hreflang, sitemap, robots by the book.**
   Canonical is a strong hint, not a directive; use absolute
   URLs, one consistent signal set, hreflang pages canonicalise
   to same-language. Hreflang is bidirectional with self +
   every alternate + `x-default`, one method only. Sitemap
   lists canonical indexable URLs only (Google ignores
   `priority`/`changefreq`; `lastmod` only if truthful).
   Robots.txt controls crawling, not indexing — to exclude a
   page use `noindex` and keep it crawlable so Google sees it.
4. **People-first content is the ranking work.** Unique,
   non-commodity content from first-hand experience; Who / How
   / Why evident (author, how it was made incl. AI disclosure
   where expected, people-first purpose). E-E-A-T is not a
   score or single factor; trust weighs most, YMYL topics get
   extra scrutiny. Interview the owner for expertise
   competitors lack ("information gain") instead of asking AI
   to write from a keyword cold. [Enhancement: expert-interview
   workflow from reel sources, see Source.]
5. **No keyword mechanics.** No density target, no exact-match
   stuffing in title/slug/H1/opening, no slug changes without
   redirects. Semantic matching means natural, complete coverage
   of the topic beats repetition. One H1 and clean heading
   order are clarity/accessibility practice, not a ranking law;
   say so honestly.
6. **Structured data only where it still earns something.**
   Supported baseline: Organization, Breadcrumb, Article,
   Product/Offer, LocalBusiness, Event, JobPosting, Recipe,
   VideoObject. Markup must match visible content, required
   properties present, no rich result is ever guaranteed.
   FAQ/HowTo/Course-Info/sitelinks-searchbox features are dead
   in Google — never add or sell them for a search feature;
   existing harmless markup may stay. Self-serving reviews on
   Organization/LocalBusiness are ineligible.
7. **Core Web Vitals from field data.** Good at 75th percentile
   (CrUX 28-day, mobile/desktop separately): LCP ≤2.5s,
   INP ≤200ms, CLS ≤0.1. Lighthouse lab score is not a ranking
   factor; INP is field-only. Image dimensions reserved,
   fonts/subsetting, and interaction cost are the usual fixes;
   deeper work routes to `web-performance-budget`. Budgets
   tighter than Google's thresholds are labelled [Enhancement]
   internal targets, never "Google requires".
8. **Search Console striking-distance workflow.** Mine queries
   Google already associates with a page: high impressions,
   position worse than ~3, low CTR for the position. Decision
   tree, not tricks: relevant query → strengthen that page's
   content/answer; wrong page ranking ("ghost query") → only
   create a dedicated page if it adds real value, else improve
   and internal-link; strong page → internal-link from
   well-linked "power pages" with descriptive (not repeated
   exact-match) anchors. Thresholds are heuristics
   [Enhancement]; no click/traffic guarantees.
9. **Diagnose drops before reacting.** Align drop date with
   Google update/spam-policy changes, check whether one page
   or a whole group fell, match fallen pages against spam
   policies (doorway city-swapped pages, scaled content, site
   reputation abuse). Verify update dates against Google's
   dashboard, never from a reel or memory.
10. **Local SEO is profile-first.** Ranking factors: relevance,
    distance, prominence. Google Business Profile complete and
    accurate (correct primary category for the real business,
    services, hours, areas), name/address/phone consistent
    everywhere, duplicates removed, reviews earned and answered.
    LocalBusiness schema supports understanding; it is not the
    engine. Earned local presence: chamber, suppliers, local
    news, sponsorships, citable first-hand local content.
    Keyword-stuffed names, fake/virtual addresses, duplicate
    listings risk suspension — never.
11. **Links earned, never bought or farmed.** No free-dofollow
    lists, paid links, reciprocal schemes, forum/comment spam.
    Genuine participation and mentions only, community rules
    and disclosure honoured. Third-party authority scores
    (Moz/Ahrefs/Semrush) are guesses Google does not use; say so.
12. **Spam-policy guardrails always on.** Scaled content abuse
    (many low-value generated pages, incl. one page per
    query/AI fan-out variation), site reputation abuse,
    expired-domain abuse, doorway, link spam, cloaking,
    scraped content — the skill must refuse or redesign any
    request that walks the owner into these, with the policy
    named in plain words and a safe alternative offered.
13. **AI-search honesty.** llms.txt is ignored by Google
    Search incl. AI Overviews/AI Mode; maintain one only as
    optional-for-other-services, never as compliance. No
    chunking content into tiny pieces for AI, no answer-capsule
    word counts as law, no inauthentic mentions. What works:
    indexed, snippet-eligible, unique people-first content
    that answers real questions completely.
14. **Titles/meta/social per page, truthful.** Unique title +
    meta description per indexable page, Open Graph/Twitter
    preview verified by sharing the link, alt text descriptive
    for meaningful images and `alt=""` for decorative ones.
    Auto-generated meta/alt at scale is reviewed, never shipped
    blind.
15. **Migration/redesign protection.** URL inventory before,
    redirect map (old → new, one hop), canonical/sitemap/
    internal links updated same chunk, Search Console monitored
    after; no URL changes "for SEO" without redirect + reason.
    Staging noindexed and password/robots protected so it never
    competes with production.
16. **Measure, report plainly, re-check live.** Search Console
    + analytics wired, baseline recorded before changes, report
    impressions/clicks/position with dates and what changed;
    attribute cautiously (correlation is not proof). Google
    rules change — re-verify current guidance per
    `verification-gates` before repeating any rule here as fact.

17. **Audit mechanics, not scores (owner files 2026-12-25, sanitised).** Inventory every route and classify it (indexable / noindex / auth / admin / API / internal-search / parameterised) before touching indexation; never blind-noindex. Canonical/OG/sitemap/ robots URLs derive from one configured production origin (e.g. `SITE_URL`) — never invent or hard-code a fake domain; production build warns/fails when unset.
One metadata/schema/ breadcrumb/sitemap generator, framework convention first, no per-template SEO logic. Schema entities reuse stable `@id`s (Organization/WebSite/WebPage/Article/Product/breadcrumb graph), no duplicate conflicting blocks. Important content/links exist in initial/server HTML, not only after interaction or delayed API calls.
Invalid routes return real 404 (no soft-404 200), error pages unindexable, trailing-slash/case normalised, query/ pagination/facet duplicates handled deliberately (page 2 never canonicalises to page 1), redirect chains/loops audited. Orphan indexable pages and broken internal links found and fixed; important pages reachable by links, not sitemap only. LCP/hero image priority-loaded, never lazy; below-fold lazy.
Correct `<html lang>`/viewport matching visible content. Cannibalisation diagnosed from Search Console alternating-URL evidence, then consolidate or differentiate intent; competitor comparison is intent/coverage/proof only, never invented keyword/backlink data. Business facts cross-checked across pages, header/footer, metadata, JSON-LD, OG, config/CMS, alt and ARIA text (normalise phone/format variants first);
conflicting stats are an owner decision, never a guess. Validate locally on rendered output (generated HTML/sitemap/ robots/schema, not source alone) with P0 indexing/canonical/ robots before P1–P3 polish; report PASS/FAIL/N/A plus blockers needing domain, facts, or owner decision. No 0–100 score, no per-fix ranking estimate, no fix-without-approval.

18. **INP, GEO honesty, programmatic safeguards (claude-seo merge, sanitised).** Responsiveness is INP, not FID (FID is retired — any audit still gating on FID is stale). Generative-engine visibility (GEO) is earned the honest way: citable, entity-clear, people-first content with supported structured data; no citation/ranking guarantee is ever sold, and `llms.txt` is not a ranking factor (rule 13) — adding one is at most a cheap experiment, never reported as SEO progress. Programmatic pages ship only with unique value per page, an indexation threshold (thin/near-duplicate variants noindexed or unpublished), internal-link support, and a prune rule for pages earning no impressions.

## Checklist

- [ ] Consulted first; goal/audience/geography recorded; changes approved
- [ ] Crawlable, indexable, canonical + snippet eligibility verified
- [ ] Hreflang bidirectional + x-default (if multilingual)
- [ ] Sitemap canonical-only, submitted; robots vs noindex correct
- [ ] Unique people-first content; Who/How/Why evident; no density games
- [ ] Structured data supported types only, matches visible content
- [ ] CWV field data checked (LCP/INP/CLS p75), fixes routed
- [ ] Search Console striking-distance review done with decision tree
- [ ] Local: GBP complete, NAP consistent, reviews, no fake signals
- [ ] Links earned only; no lists/paid/reciprocal/forum spam
- [ ] Spam policies checked; no scaled/doorway/reputation abuse
- [ ] No llms.txt/GEO myths sold; AI eligibility = SEO eligibility
- [ ] Titles/meta/OG unique + preview verified; alt text correct
- [ ] Migration redirect map + monitoring (if URLs changed)
- [ ] Baseline + dated plain report; rules re-verified live
- [ ] Route inventory classified; origin configured; orphans/soft-404s/chains audited; rendered output validated P0-first
- [ ] INP (not FID) gated; GEO claims honest, llms.txt never sold as ranking factor; programmatic pages pass unique-value + indexation threshold + prune rule

## Anti-patterns

- Keyword-density targets and exact-match anchor schemes; scaled AI pages built for the index, not people.
- `llms.txt` and structured-data spam sold as ranking levers where they earn nothing.
- Canonical, hreflang, and sitemap contradicting each other; staging `noindex` left on production.
- Redesign with no URL inventory and guessed redirects; a traffic drop blamed on the algorithm before diagnosis.
- Lab Core Web Vitals score celebrated while field data at the 75th percentile fails; duplicated or clickbait titles.
- Bought, farmed, or free-dofollow links instead of links the content earns.
- Invented SEO score, 90-second "full crawl", keyword/backlink gaps or ranking gains claimed from one URL with no data source.

## Verify

1. Index test: `site:` checks + Search Console URL Inspection
   on key pages show indexed, canonical as intended, snippet
   eligible; staging absent from results.
2. Signal test: canonical/hreflang/sitemap/robots fetched live
   and mutually consistent; no conflicting signals, no
   robots-blocked `noindex` pages.
3. Schema test: Rich Results Test / validator passes for
   supported types; markup matches visible content; no dead
   FAQ/HowTo feature promised anywhere in the report.
4. Field test: CrUX/PageSpeed field data (not lab alone)
   recorded for LCP/INP/CLS mobile + desktop vs thresholds.
5. Honesty test: report contains no ranking/traffic/citation
   guarantee, no density target, no llms.txt compliance claim,
   no invented score; every heuristic labelled [Enhancement].

6. Currency test: no FID gate anywhere in the audit; programmatic set shows per-page unique value and prune list; report makes no GEO/llms.txt ranking claim.
7. Mechanics test: route table classified, generated HTML/sitemap/robots/schema inspected, orphan/soft-404/redirect-chain checks shown, hero image not lazy, no score or ranking estimate in report.

## Source

Merged 2026-12-25 from owner's `SHAHID8142/sps-seo` v1.5.0
(original repo untouched; consultation/audit/schema/linking
discipline kept, outdated claims corrected). Current-Google
corrections researched 2026-12-25 against official guidance:
AI-search optimisation is still SEO, E-E-A-T/Who-How-Why,
FAQ/HowTo/sitelinks-searchbox removal, CWV field thresholds,
canonical/hreflang/sitemap/robots rules, llms.txt ignored,
scaled-content/site-reputation/expired-domain spam policies
(developers.google.com/search). Reel lessons merged own-words
from 21 owner-sent reels (2026-12-25 batch, see SOURCES.md):
Search Console striking-distance mining, information-gain
expert interview, drop diagnosis, technical pre-ship baseline,
GBP/local citations and earned local links; free-dofollow-list
reel merged as anti-pattern only; 3 HeyTony reels unreadable/
partial, no rule taken. Reel claims flagged where unverified;
thresholds/heuristic workflows marked [Enhancement].
 Owner files audited 2026-12-25 (`SEO_5`, Dainik guide): audit mechanics merged as rule 17; score/90-second-crawl/keyword-backlink/ranking-estimate claims rejected as unverifiable.
Starred-repo audit merge 2026-12-25, own words: claude-seo INP-not-FID, honest GEO, programmatic safeguards as rule 18; llms.txt ranking claims rejected (not a ranking factor). Licence not stated in audit brief; no text/code copied.
