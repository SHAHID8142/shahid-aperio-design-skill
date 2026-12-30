---
name: container-discipline
description: Stop card-under-card nesting — spend borders, backgrounds, shadows and padding once. Use when auditing cards, panels or dashboards.
---

# Container discipline

Tier 1 foundation. A container is a claim: "this is one thing, separate
from its neighbours." Agents make that claim too often — a card inside a
panel inside a section inside a page, each with its own border, radius,
shadow, and padding — until half the screen is frames and the content
sits in a shrinking tunnel. This skill budgets containers the way
`design-tokens` budgets colour: spend the strong signals once, group the
rest with spacing, dividers, and type.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Building any screen that groups content: dashboards, settings, forms,
  detail pages, feeds, marketing sections.
- Auditing a UI that feels boxed-in, cramped, or "card under card" —
  nested bordered surfaces eating width and height.
- Deciding whether a group needs a card, a section, a panel, or just a
  heading and space.
- Reviewing agent-generated UI before shipping it (see the detection
  checklist in the rules).

**Do NOT use when:** setting the page grid, tracks, or breakpoints (use
`layout-grid-system`), shadow direction and elevation values (use
`elevation-shadow-system`), dashboard content and chart choices (use
`dashboard-overview`), product card anatomy and PDP layout (use
`product-cards-and-pdp`), or the token values themselves (use
`design-tokens`). This skill decides *whether* a surface exists; those
decide how it is built.

## Rules

1. **Nesting budget: two visible containers deep.** Count visible frames only (border, fill, shadow, rounded outline). Page -> section -> content passes; page -> card -> card -> card fails — drop one layer's chrome. `[Enhancement]` Layout-only grid/flex wrappers do not count.
2. **Every container must earn its signals.** Border, fill, shadow, radius, and padding are five separate claims. Name what a frame buys (sibling separation, clickability, elevation, distinct object identity) — "looks like a card" fails.
3. **One strong signal per level.** Outer border/shadow -> flat inner groups (spacing + heading). True inner cards -> flat outer wrapper.
4. **Flatten with spacing first.** Tight gaps inside a group, 2–3x gaps between groups, close label proximity (`whitespace-proximity`).
5. **Divider / rule-line budget (second resort).** A hairline separates dense homogeneous/tabular rows without enclosing boxes, **not** every section. Drop repetitive 1px horizontal rules wherever vertical spacing (`24–48px+`) or weight contrast already separates groups; reserve hairlines strictly for true tabular indexes and major structural breaks.
6. **Flatten with typography third.** Type size/weight steps, overlines, and muted metadata separate groups cleanly with zero chrome.
7. **Background tint is a step, not a stack.** At most one subtle tint step per region; nested tints muddy mud and break contrast.
8. **Padding compounds — do the math.** Compute innermost width at 375px; if nested frame padding steals `> ~15%` width (or stacked vertical padding pushes first content off screen `[Enhancement]`), flatten a layer.
9. **Mobile pays double.** Under 640px, drop outer borders/padding first (full-bleed section, divider/space grouping) — never starve inner reading margins.
10. **Card vs section vs panel vs list-row:** **Card** = distinct actionable/comparable object; **Section** = heading + space; **Panel** = tool/widget surface with dividers inside; **List-row** = shared container + hairlines only where needed.
11. **Dashboard pattern:** one flat widget panel (`dashboard-overview`); never bordered stat-cards inside bordered panels.
12. **Form and settings pattern:** topic headings + spacing + at most one section divider; rows share one flat section.
13. **Concentric radii & topmost shadows:** outer radius = inner radius + gap (`design-tokens`); shadows sit on the topmost floating layer only (`elevation-shadow-system`).
14. **Self-audit metrics:** verify max visible stack `<= 2`, justify all-four-signal cards, replace bordered homogeneous siblings with shared rows, and verify 375px content width (`[Enhancement]` inspect with outline CSS toggle).
15. **Seamless default + necessity test (owner rule, 2026-12-29).** Content blends directly with the screen ground unless separation fails without it. Follow the ladder: spacing -> type -> single tint step -> hairline -> card, stopping at the first clear step (matching native Settings/Mail/Files idioms `[Enhancement]`). Hairline spray across spaced groups fails just like card-boxing; name what breaks before adding a hairline or card. Negative illustrations (adapt per surface): never card-box a transparent cutout that needs no backdrop; never hairline-spray spaced icon+meta rows; never stack card-on-card; one justified hero/summary panel keeps its inner groups flat.
16. **Narrow real exceptions.** Floating modals (`modals-and-drawers`), drag/select rings, and distinct media/kanban objects earn their frame — without licensing nested wrapping elsewhere.

## Checklist

1. Visible container depth `<= 2` everywhere; every border/fill/shadow/radius justified.
2. Separation stops at spacing/type/tint before adding hairlines or cards (divider budget enforced: drop 1px rules where `24–48px+` spacing or weight suffices).
3. No tint stacks; 375px content width keeps frames `<= ~15%`; nested radii concentric; shadows on topmost floating layer only.
4. No card-on-card, boxed transparent visuals, or hairline spray.

## Anti-patterns

- Card under card under card: every group wrapped because wrapping is the
  default move, until content sits in a padded tunnel.
- The bordered stat-card grid inside a bordered dashboard panel.
- A card per settings row / list item, each with radius and shadow.
- Border + fill + shadow + radius on every level, five claims repeated
  at each depth.
- Solving the crowding by shrinking padding and font size instead of
  removing a frame.
- Tint stacks that force contrast re-checks and still look muddy.
- Hairline spray: cards banned, so every group gets a divider line —
  same boxing reflex, thinner. Fix spacing/type instead.
- A transparent/cutout visual placed inside a card it does not need,
  or one justified hero panel used as licence to box every section.
- [Enhancement] "Glass"/blur panels nested inside panels, where each
  layer also costs compositing performance on low-end phones.

## Verify

1. Outline test: highlight every bordered/filled surface on the screen;
   the deepest stack is ≤2 and no region shows frames within frames
   within frames.
2. Removal test: delete the weakest container's border/fill in devtools;
   grouping still reads from spacing, dividers, and headings. If it does,
   the container was decoration — remove it for real.
3. Measure innermost content width at 375px viewport; frames consume
   ≤ ~15% and first content is not pushed below the fold by stacked
   vertical padding.
4. Scan repeated siblings: list/settings rows share one container with
   hairlines; true cards are distinct objects, not rows in disguise.
5. Necessity test: hide every hairline and card border; groups that
   still read from spacing/type lose the line/box for real. Each
   survivor names what breaks without it.
6. [Enhancement] Check nested radii are concentric and only the topmost
   layer carries a shadow; re-check text contrast on any tinted surface.

## Source

Owner rule 2026-12-29: seamless native blend is the default;
card/hairline only when truly needed (separation ladder + necessity
test, rule 15) — field failure: agent card-boxed every section of a
mobile app, then sprayed hairlines when cards were banned. Owner
follow-up same day: the negative-reference examples in rule 15
(transparent visual boxed, hairline spray, card-on-card, justified
hero surface) are generalised from field screenshots and must stay
globally usable illustrations, never project-specific templates.
Owner request (Shahidul, 2026-12-25): agents very often produce
card-under-card nesting that wastes space; create a robust skill against
it. Rules beyond the literal request — nesting budget numbers, padding
math, detection checklist, pattern guidance — are marked [Enhancement]
where they add specifics, and the rest is the owner's concept developed
into working rules.
