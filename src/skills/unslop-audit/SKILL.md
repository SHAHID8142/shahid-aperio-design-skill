---
name: unslop-audit
description: Audit AI-slop tells, count severity, preview directions, verify count drops. Use when owner says slop, redesign, or not good.
---

# Unslop audit

One central checklist for "this looks AI-made": find the tells, count
them with severity, preserve what works, let the owner pick the new
direction, then prove the tell count actually dropped. The tells were
scattered across twenty-plus skills; an agent loading 3–6 skills per
task would miss half of them. This skill is the index — each tell
names its owning skill, where the fix rules live.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Owner says slop / AI slop / unslop / redesign / অন্য ডিজাইন /
  ভালো না about existing work, or runs `/SADS unslop` or
  `/SADS redesign`.
- Reviewing a screen before ship for template/AI-made reads.
- A redesign needs a before/after proof, not a vibe claim.

**Do NOT use when:** greenfield direction-setting with nothing built yet
(use `comp-before-build`, `page-shape-vocabulary`), a single named
component fix (use that component's skill), or copy-only edits (use
`content-design`).

**Trigger scope:** "ভালো না" / "slop" opens this skill only in
visual/design context (look, layout, section, page). About logic,
performance, query speed, or backend behaviour it routes to
`fix`/`audit` with the owning skill — never an unslop audit.
Ambiguous: ask one short question (look or function?).

## Rules

1. **Preservation first, always.** Before any tell is fixed, run
   `redesign-preservation`: triage scope (heavy/light/none), inventory
   content, wiring, routes, data, analytics, and brand marks that must
   survive. Unslop changes the read, never silently drops a working
   form, endpoint, or fact.
2. **Count before touching.** Audit first, edit second. Produce the
   tell table below for the target surface: tell, severity, evidence
   (grep hit count or screenshot observation), instances. No table,
   no redesign — "it looks sloppy" is a symptom, not a diagnosis.
3. **Severity is weighted, density is the signal.** [Enhancement]
   S1 = dishonest or broken (fake proof, fake urgency, placeholder
   shipped as real): weight 5, must reach zero. S2 = strong template
   read (default palette, identical cards, emoji icons): weight 2.
   S3 = weak tell, fine alone, damning in a cluster (one em dash, one
   "seamless"): weight 1. One S3 is not a crime; six S3s on one page
   is the slop read. Report raw counts and the weighted score.
   **AI-slop effect stacking cap (`#30` Card 2):** combining multiple trendy
   tells simultaneously (e.g. glassmorphism + glow/mesh gradients + em-dash
   filler + glowing pastel-icon bento cards) compounds into instant AI-slop
   even where one element alone might pass — cap at ≤1 deliberately earned
   surface signature and score stacked combinations as S2.
4. **Direction preview: 2–3 directions, owner picks.** When the fix
   changes direction (palette, type, layout shape, material), present
   2–3 named directions before building: each with a material or
   reference anchor, palette/type/layout axes, what it preserves, and
   its fingerprint against recent builds (see
   `anti-template-rotation`). The agent recommends one with evidence;
   the owner picks. The agent never silently picks a new direction —
   that is how one slop becomes another. Single-tell fixes with no
   direction change (remove fake stat, swap emoji icons) skip the
   preview and go straight to the gate.
5. **Fix in the owning skill, not here.** This skill detects and
   counts; the fix follows the owning skill's rules (table's last
   column). Load `unslop-audit` + `redesign-preservation` + the 1–3
   owning skills for the worst tells, inside the max-8 budget. Do not
   load twenty skills to chase twenty tells in one pass — worst
   severity first, next chunk for the rest.
6. **Before/after gate: the count must drop.** Re-run the same audit
   on the result. Pass requires: weighted score strictly lower than
   before, S1 count zero, no new S1/S2 tell introduced, preservation
   inventory diff clean. Same count with different colours is a
   re-skin, not an unslop — say so and iterate or escalate to the
   owner. Show both tables in the handoff.
7. **Real material beats decoration.** The fastest escape from most
   tells is supplying the real thing: real brand colours/fonts, real
   product captures, real numbers with sources, real photography.
   Missing fact/asset = exact-size blank slot or labelled placeholder,
   never invented proof (see `honest-promotions`,
   `imagery-and-proof-slots`, `brand-truth-verification`).
8. [Enhancement] **Screenshot proof at two widths.** Before/after
   captures at desktop and 375px accompany the tables; grep counts
   alone miss visual tells (identical cards, dead bands), screenshots
   alone miss copy/code tells. Both, or the audit is partial and
   labelled partial.
- **Direction five lines, then passes in order.** Before editing,
  write Product / Character (2-3 concrete words; clean, modern,
  sleek, minimal, premium banned as character) / World / Moments
  (1-2 rich places) / Signature (one detail, consistently), and
  stop on it. Fix passes run spacing, colour, icons, copy, type,
  layout, details, visuals, motion — copy before type/layout because
  headline length decides size, visuals last because they must fit a
  working screen; finish a pass across the whole screen before the
  next; render at most 3 times per run. No-slop verdict means say
  so, at most 3 refinements, never change a good screen to differ.
  Severity order decides what is in scope; pass order decides the
  sequence of fixing it.
- **Critique method integrity.** Record design judgment before
  seeing detector findings so the scanner never anchors taste; keep
  assessments isolated until synthesis. A single-context run declares
  itself degraded on line one. An empty scan reports what was
  scanned (files/URLs/viewports), never "clean". Every defect is its
  own numbered finding so the next run marks fixed/partly/still-open
  without altering old scores. Inapplicable heuristics are n/a with
  reason and the denominator renormalises. Persona walk (power user,
  first-timer, accessibility-dependent, stress tester, distracted
  mobile) through the primary action, exact failing elements named.
- **Fresh-context visual review and pre-emit critique.** Hero is
  reviewed before sections below exist, by a reviewer given only
  screenshots, direction lines, and material rows; first-word
  verdict recapture / rebuild / fix / ship, findings worst-first,
  builder scores fixes resolved/partial/unresolved on recapture.
  Pre-emit: score Philosophy/Hierarchy/Execution/Specificity/
  Restraint/Variety 1-5; below 3 forces revision, weakest axis and
  fix named, straight 5s name what was cut. Mirror test: would a
  neighbouring prompt get this exact combination?

Run the deterministic static tier first:
`node "<sads-skill-dir>/scripts/sads-slop-check.mjs" <path>` —
FAIL/WARN/NOTE grades stay separate, waivers need a concrete
`sads-waive: <rule> <reason>` line (boilerplate/reused rejected).
Manual counting still covers visual tells the script cannot see.

## The tell checklist

Detection: **G** = grep/code search, **V** = visual/screenshot,
**B** = both. Count instances per tell, not just present/absent.

| # | Tell | Sev | Detect | Fix direction (owning skill) |
|---|---|---|---|---|
| 1 | Fake stats, testimonials, logos, ratings, unsourced "10x" | S1 | B: grep numbers/claims, trace each to owner material | Remove or source it; blank slot if missing (`honest-promotions`) |
| 2 | Fake urgency: resetting countdown, invented stock/viewers | S1 | B: grep countdown/stock, reload test | Real deadline/stock or delete (`trust-and-ethics`) |
| 3 | Lorem/placeholder/fake success shipped as real | S1 | G: `lorem`, `placeholder`, TODO copy in UI | Real content or labelled slot; honest states (`ship-safely`) |
| 4 | Cream + orange default palette, one metallic or random italic headline word | S2 | V + G: palette literals vs brand tokens | Real brand colours/fonts first (`color-system`) |
| 5 | Purple/blue gradient default, gradient text, glow, neon, glass decoration | S2 | G: `background-clip:text`, gradient/glow count | Flat or one deliberate gradient (`gradient-color`) |
| 6 | Identical generic cards: same shadow/radius/padding, pastel icon tiles, coloured edge/accent bar on every card, 4-up feature grid | S2 | V: squint test; G: repeated card markup | Vary mass/composition; concrete content (`landing-hero-and-conversion`, `container-discipline`) |
| 7 | Card under card under card (nested containers) | S2 | V + DOM depth; padding math at 375px | Flatten: spacing, dividers, type (`container-discipline`) |
| 8 | Emoji/unicode glyphs as icons, sparkle glyph on every AI button; emoji + bold + vague feature rows | S2 | G: emoji range in markup | One real icon set, `currentColor` (`icon-system`) |
| 9 | Filler copy: unlock/elevate/seamless, era openers, "not just X, it's Y", adjective triplets | S2 | G: word list from `content-design` rule 11 | Concrete claim, sourced number, or delete (`content-design`) |
| 10 | Same generic CTA everywhere ("Get Started" × N) | S2 | G: count identical CTA labels | Verb + noun per action (`ux-microcopy-and-labels`) |
| 11 | Template hero: inert eyebrow pill, tiny uppercase label above every heading, fake "new"/"beta" badge, big-number block, numbered markers without sequence, dead first-screen band | S2 | V: first-screen capture, word count | Fact-carrying label or none; real subject (`landing-hero-and-conversion`) |
| 12 | Drawn browser chrome, device frame with fake UI, baked text/logos in hero image | S2 | V: inspect captures | Real capture, one frame max, no baked text (`imagery-and-proof-slots`) |
| 13 | Framework default palette/font; colour literals outside tokens | S2 | G: hex literals outside token block | Tokens from brand; loaded chosen font (`design-tokens`, `font-choice`) |
| 14 | Same fingerprint as last builds (hero/cards/footer rhythm) | S2 | B: fingerprint log compare, shared axes > 3 of 6 | Diverge axes deliberately (`anti-template-rotation`) |
| 15 | Perfect symmetric AI-clean surface on a brand/hero surface, no human layer | S3 | V: squint test | One material/texture system (`human-texture`) |
| 16 | Signal inflation: every surface bordered + filled + shadowed + rounded | S3 | V + G: radius/shadow literal count | Earn every signal; flatten (`container-discipline`, `elevation-shadow-system`) |
| 17 | Motion theatre: bounce/parallax in utility UI, typewriter text with no job, stacked signature effects | S3 | B: effect count per page, reduced-motion check | One effect max, utility stays calm (`motion-and-microinteractions`, `image-code-treatments`) |
| 18 | Dead-centre everything, centred body text, halves instead of thirds | S3 | V: alignment scan | Editorial composition where it fits (`rule-of-thirds-layout`, `alignment-edges`) |
| 19 | Em dashes in every paragraph, triplet density, pill/badge clutter | S3 | G: density counts per page | Thin to density, not zero (`content-design`) |
| 20 | Fake live status: blinking green dot / "all systems online" not wired to a real health source | S1 | B: trace the status value to its data source; break the service, watch it change | Wire to real health with stale/unknown state, or delete (`dashboard-overview`, `status-badges`) |
| 21 | Arrow glyph on every button regardless of action | S3 | G: count arrow glyphs vs buttons | Arrow only where it means go/next/external; label carries the action (`button-rules`) |

## Checklist

- [ ] Preservation inventory done before first edit
- [ ] Before table: tell / severity / evidence / instances / score
- [ ] Direction change? 2–3 previews shown, owner picked, recorded
- [ ] Fixes follow owning skills; worst severity first
- [ ] After table re-run; score dropped, S1 = 0, no new S1/S2
- [ ] Before/after screenshots desktop + 375px; preservation diff clean
- [ ] Effect stacking capped: ≤1 deliberate surface signature (no compounded glass+glow+em-dash+bento stack)

## Anti-patterns

- Recolouring the same template and calling it unslopped (count unchanged).
- Agent silently choosing the new direction; owner sees only the result.
- Deleting real content/wiring while chasing tells.
- Treating the checklist as a ban list: hunting one em dash while fake stats ship.
- Fixing S3 polish while an S1 fake testimonial stays.
- Claiming "looks premium now" with no before/after count.

## Verify

1. Before and after tables shown; weighted score after < before, S1 after = 0.
2. Direction preview record exists (options, recommendation, owner's pick) whenever palette/type/layout shape changed.
3. Preservation inventory diff shows only approved changes; nothing unnamed lost or unwired.
4. Grep evidence re-run for code tells (emoji, filler words, gradient text, literals) with hit counts before vs after.
5. Screenshots at desktop and 375px attached; no new identical-card/dead-band read; stacked trendy-tell combinations absent.

## Source

Owner request (Shahidul, 2026-12-25): central unslop system after
finding slop tells scattered across 20+ skills with no single audit,
no trigger mapping for owner phrases, and no before/after proof.
Tells consolidated from existing SADS skills (each row names its
owning skill; sources in `SOURCES.md`): `color-system` cream-orange
tell (Will Francis reel), `content-design` AI-copy tells (Den Kravchu
reel), `anti-template-rotation` dashboard fingerprint (Design Motion
reel), external gap-audit upgrades U1–U60 (Impeccable/Hallmark/Unslop,
credited in `SOURCES.md`); concrete tell instances (arrow on every
button, sparkle AI button, coloured card edge, fake live-status dot,
typewriter text, random italic word) from Braxton Bruzzy reel
2026-12-26, most of whose 15 signs were already rows 1/4/5/6/9/11/19. Severity weights, direction-preview rule,
Charles Liu AI-slop effect stacking cap (`#30` Card 2, extracted 2026-12-30).
