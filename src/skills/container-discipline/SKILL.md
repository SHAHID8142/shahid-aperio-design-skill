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

1. **Nesting budget: two visible containers deep, maximum.** Count only
   containers the eye can see — a border, a filled background, a shadow,
   or a rounded outline. Page → section → content is fine. Page → card →
   card → card is not. If a third visible layer seems needed, one of the
   outer layers loses its border/fill and becomes plain layout.
   - [Enhancement] Invisible layout wrappers (grid/flex divs with no
     border, fill, shadow, or padding of their own) do not count against
     the budget; the budget is about visible frames, not DOM depth.
2. **Every container must earn its signals.** Border, background, shadow,
   radius, and padding are five separate claims; a group rarely needs all
   five. Before adding one, name what it buys: separation from siblings,
   clickability, elevation above the page, or a distinct object identity.
   "It looks like a card" is not a reason.
3. **One strong signal per level.** If the outer container has a border
   and shadow, inner groups get spacing and a heading — not another
   border. If inner items are true cards, the outer wrapper is flat:
   no border, no shadow, no fill change.
4. **Flatten with spacing first.** Proximity groups more cheaply than
   boxes (see `whitespace-proximity`): tight gaps inside a group, a gap
   2–3× larger between groups, and a heading that sits close to what it
   labels. Most nested cards disappear when the spacing scale is used
   honestly.
5. **Flatten with dividers second.** A hairline between rows or groups
   separates without enclosing. Lists, settings rows, table-like groups,
   and form sections usually need dividers, not a card per row. A divider
   costs 1px; a card costs border + radius + padding on all four sides.
6. **Flatten with typography third.** A clear heading size/weight step,
   a small overline label, or muted secondary text can mark a group
   boundary with zero pixels of chrome. If removing the border makes the
   group unreadable, fix the type hierarchy before restoring the box.
7. **Background tint is a step, not a stack.** One tint step (page →
   subtle panel) reads as grouping. Tint inside tint inside tint reads as
   mud and forces text-contrast re-checks at every level. Never nest a
   filled surface inside a filled surface of a similar value; if both
   need fills, the inner one is the only card and the outer goes flat.
8. **Padding compounds — do the math.** Each padded layer removes its
   padding from both sides. Three layers at 16/16/12px padding on a
   375px phone leave 375 − 2×(16+16+12) = 287px for content: 23% of the
   screen spent on frames. Before nesting, compute the innermost content
   width at 375px; if frames take more than ~15% of it, flatten a layer.
   - [Enhancement] The same math applies vertically: nested vertical
     padding pushes the first real content below the fold on phones.
     Check where content starts, not just how wide it is.
9. **Mobile pays double.** On desktop a nested card wastes space; on a
   phone it also forces text to wrap sooner, tap targets to shrink, and
   tables to scroll. At small widths, drop the outermost container's
   border/radius/padding first (full-bleed section), keep inner grouping
   by divider and spacing. Never solve mobile crowding by shrinking
   inner padding below comfortable reading margins.
10. **Card vs section vs panel vs list-row — pick by job:**
    - **Card:** one distinct, self-contained object the user can act on,
      open, compare, or reorder (a product, a post, a task). Cards repeat
      as siblings; a card inside a card almost never passes this test.
    - **Section:** a named region of a page (heading + content). Sections
      are separated by space and headings, not borders.
    - **Panel:** a working surface that holds controls or data as one
      tool (a chart with its filters, a form block). One panel per tool;
      groups inside it use dividers and labels.
    - **List-row:** one item in a homogeneous set. Rows share one
      container (or none) and divide by hairlines; a bordered card per
      row is the classic agent mistake.
11. **Dashboard pattern:** one panel per widget, flat inside. KPI numbers,
    mini-lists, and legends inside a widget get spacing and dividers, not
    sub-cards. A grid of identical bordered stat cards inside a bordered
    dashboard panel is two claims for one grouping — drop the outer
    panel border or the inner card borders (see `dashboard-overview`).
12. **Form and settings pattern:** group fields with a heading, spacing,
    and at most one divider; do not wrap each field group in a card
    inside a card-shaped form. Settings pages are lists: rows with
    hairlines inside one flat section per topic. Save the single visible
    container for the whole form/panel, if it needs one at all.
13. **Radius and shadow follow the budget too.** Nested rounded corners
    need concentric radii (outer radius = inner radius + gap, see
    `design-tokens`); mismatched nested radii are a tell of accidental
    nesting. Shadows belong to the topmost floating layer only
    (`elevation-shadow-system`); a shadowed card inside a shadowed panel
    claims two elevations for one surface.
14. **Detection checklist — run it on your own output.** Before shipping
    generated UI, count: (a) the deepest stack of visible bordered/filled
    surfaces — over 2 fails; (b) elements carrying border + radius +
    shadow + fill all at once — each must justify all four; (c) repeated
    siblings each individually bordered where a shared container with
    dividers would do; (d) innermost content width at 375px after all
    padding. Fix by removing the weakest container, not by shrinking
    padding everywhere.
    - [Enhancement] A quick mechanical pass helps: outline every element
      with a border or non-page background in the browser/devtools and
      look at the frame count before looking at the content.
15. **Seamless is the default; card/hairline must pass a necessity
    test (owner rule, 2026-12-29).** Content sits on the screen
    background and blends with it — the native-app feel — unless a
    surface earns separation. Separate in this order, stopping at the
    first step that reads clearly: (1) spacing/proximity, (2)
    typography (size/weight/colour step, overline label), (3) one
    background tint step, (4) hairline divider, (5) card. A hairline
    is justified only when spacing + type cannot separate (dense
    homogeneous rows, adjacent tappable rows needing a boundary);
    a card only for a distinct actionable object (rule 10) or a
    truly floating layer. Banning cards then spraying hairlines
    everywhere is the same failure in thinner form: if every group
    needs a line, the spacing/type system is broken — fix that.
    Before adding either, state in one line what breaks without it;
    "structure" / "looks empty" fails the test. [Enhancement]
    Native idiom check: compare against the platform's own apps
    (Settings, Mail, Files) — they separate mostly by space, type,
    and background, with lines/cards as the exception.
    - Negative-reference examples (illustrations for any project,
      not dedicated bans — judge each surface by the necessity
      test): **transparent visual boxed in a card** — a cutout
      illustration/product/object asset with no background of its
      own sits directly on the screen background, grouped by
      spacing; a card only if it must crop/clip, supply a backdrop
      the asset needs for legibility, or bind visual + caption +
      actions into one tappable object. **Hairline spray in
      lists** — no line under every row/group when icon, title,
      meta, and spacing already separate them; a hairline only
      where dense homogeneous tappable rows would otherwise blur
      into each other. **Card-on-card** — section card → group
      card → row card; keep at most the one level that is a real
      object, flatten the rest. **Hero surface justified** — one
      primary summary/hero panel carrying distinct state, data,
      or actions may be a real surface; that justification covers
      that panel only and never licences boxing every section
      below it — its inner content stays flat.
16. **Exceptions are real but narrow.** A modal/dialog over a page is a
    genuine second layer (it floats; see `modals-and-drawers`). A selected
    or dragging state may add a border/ring temporarily. Media cards in a
    feed, kanban cards on a board, and map pins/cards are distinct
    objects whose card-ness is the point. An exception justifies one extra
    layer for that object — not a general licence to nest.

## Checklist

1. Deepest visible container stack is 2 or fewer everywhere.
2. Each container can name what its border/fill/shadow/radius/padding buys.
3. Inner groups inside a container use spacing, dividers, or type — not
   another bordered box.
4. No tint-inside-similar-tint; at most one background step per region.
5. Innermost content width computed at 375px; frames take ≤ ~15%.
6. Cards are distinct actionable objects; rows share one container with
   hairlines; sections are heading + space.
7. Dashboard widgets and form/settings groups are flat inside their panel.
8. Nested radii concentric; shadow only on the topmost floating layer.
9. Detection checklist run on the generated output before shipping.
10. Seamless default: separation tried spacing → type → tint before
    any hairline/card; each hairline/card names what breaks without it.
11. No transparent/cutout visual boxed by reflex; any hero surface
    is the one justified panel, flat inside, sections below unboxed.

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
