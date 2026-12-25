# SEO build — do and don't

## Rules

**Do:** Check indexation, canonical, snippet eligibility first;
content work only matters on eligible pages.
**Don't:** Sell GEO/AEO packages, llms.txt compliance, or
answer capsules as AI-search requirements.
**Why:** Google states AI Overviews/AI Mode eligibility is
indexed + snippet-eligible + technical requirements met. The
rest is industry heuristic, and presenting it as Google law
misleads the owner and wastes his money.

**Do:** Write unique, first-hand, people-first content; interview
the owner for expertise competitors lack.
**Don't:** Generate many thin pages per keyword/query variation,
or insert keywords mechanically to hit a density number.
**Why:** Scaled content abuse is a spam policy regardless of
human/AI production; Google has no optimal keyword density.

**Do:** Use structured data for supported types, matching
visible content, required properties present.
**Don't:** Add FAQ/HowTo schema promising rich results or AI
citations.
**Why:** HowTo rich results ended 2023, FAQ rich results ended
2026 in Google. Dead markup earns nothing.

**Do:** Judge Core Web Vitals by field data p75: LCP ≤2.5s,
INP ≤200ms, CLS ≤0.1.
**Don't:** Chase Lighthouse 100 or sub-second LCP as Google law.
**Why:** Lab score is not a ranking factor; INP is field-only.
Tighter budgets are internal [Enhancement] targets.

**Do:** Mine Search Console striking-distance queries and apply
the decision tree: strengthen page, internal-link from power
pages, or create a page only with real added value.
**Don't:** Repeat exact-match anchors, change slugs without
redirects, or promise click numbers from a reel anecdote.
**Why:** Manipulative anchors and URL churn cause real damage;
anecdotes are not evidence.

**Do:** Complete the Google Business Profile truthfully, keep
NAP consistent, earn reviews and local mentions.
**Don't:** Copy a competitor's category blindly, stuff keywords
in the business name, fake addresses, or buy dofollow links.
**Why:** Local ranking is relevance/distance/prominence; fake
signals risk suspension, link schemes risk spam action.

**Do:** Diagnose traffic drops by date, scope, and policy match,
verified against Google's own update dashboard.
**Don't:** React to a drop by rewriting everything or trusting a
plugin to name the exact policy.
**Why:** Wrong diagnosis turns a recoverable dip into damage.

## Bad vs Good

Bad — dead-feature schema sold as AI optimisation:

```html
<script type="application/ld+json">
{"@type":"FAQPage","mainEntity":[{"@type":"Question",
"name":"Best cleaning service?","acceptedAnswer":
{"@type":"Answer","text":"Us. Call now."}}]}
</script>
<!-- plus llms.txt required for "AI compliance" -->
```

Good — eligible page, supported schema matching visible content:

```html
<link rel="canonical" href="https://example.com/cleaning/">
<meta name="description" content="Home cleaning in Dhaka: prices, areas, booking.">
<script type="application/ld+json">
{"@type":"LocalBusiness","name":"Example Cleaning",
"address":{"@type":"PostalAddress","addressLocality":"Dhaka"},
"telephone":"+8801XXXXXXXXX"}
</script>
```

## Pre-ship SEO checklist

- [ ] Titles/meta unique per indexable page; OG preview shared/tested
- [ ] Canonical absolute + consistent; hreflang reciprocal if used
- [ ] Sitemap canonical-only + submitted in Search Console
- [ ] Robots allows crawling; exclusions via noindex (crawlable)
- [ ] Staging noindexed/protected, absent from search results
- [ ] Structured data supported + visible-content-true + validated
- [ ] Alt text descriptive; decorative images alt=""
- [ ] CWV field data recorded; obvious LCP/CLS/INP fixes done
- [ ] GBP complete + NAP consistent (local businesses)
- [ ] No spam-policy pattern anywhere; no ranking guarantee made

## Quick test

Pick the money page. In Search Console: is it indexed, is the
chosen canonical the intended URL, which queries sit at
positions 4–20 with real impressions, and does the page answer
them better than the pages above it? If any answer is unknown,
SEO work starts there — not with schema, llms.txt, or keywords.

## Audit mechanics, not scores

**Do:** classify routes, configure one origin, validate rendered output P0-first, diagnose cannibalisation from Search Console evidence.

**Don't:** invent a 0–100 score, keyword/backlink gaps, or per-fix ranking gains from one URL.

**Why:** web search is not a crawl and a score without data is model variance dressed as measurement.

```text
Bad:  SEO Score 62/100, fix titles for +3 rankings in 30 days
Good: P0: 4 indexable orphans, 2 soft-404s; P1: duplicate titles; blockers: origin unset
```

## INP, GEO honesty, programmatic safeguards (claude-seo merge)

**Do:** gate responsiveness on INP; earn generative-engine citations with citable, entity-clear, people-first content; ship programmatic pages only with unique value, an indexation threshold, and a prune rule.

**Don't:** audit against retired FID, sell GEO/llms.txt as ranking levers (`llms.txt` is not a ranking factor), or publish thousands of thin templated pages.

**Why:** stale metrics and myth levers waste the budget that eligibility and content quality actually spend well.

```text
Bad:  "FID pass, llms.txt added, 5,000 city pages live — GEO ready."
Good: "INP p75 in field data; 120 programmatic pages with unique
       local data indexed, rest noindexed; prune review dated."
```
