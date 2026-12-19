---
name: rule-of-thirds-layout
description: Compose layouts and images with the rule of thirds instead of dead-center 50/50 splits. Use when placing a hero image, subject, horizon, divider, face, or product in a frame, splitting a section into columns, or reviewing a layout that feels static or cut in half.
---

# Rule of thirds layout

A frame split evenly in half gives the eye no hierarchy: both sides claim
equal importance and the subject sits where nothing moves. Unequal thirds
fix that by deciding which side matters.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Hero sections, banners, cards, and image-led sections.
- Splitting a section into text and media columns.
- Placing a face, product, horizon, image edge, or divider in a frame.
- Reviewing a layout that feels static, flat, or "cut in half".

**Do NOT use when:** dense data UI or forms where alignment grids govern (use `alignment-edges`/`whitespace-proximity`).

## Rules

1. **Subject on an intersection.** Divide the frame 3×3. Put the main
   subject on one of the four intersections, not in the middle. Choose
   one primary intersection; competing focal points cancel each other out.
2. **Split 1/3 + 2/3, not 50/50.** In a two-part layout, give one side a
   third and the other two thirds. The unequal split tells the eye which
   side matters. Text usually lives in the larger 2/3, with a readable
   line length; media or a supporting element takes the 1/3.
3. **Horizontal lines at a third.** Horizons, image edges, and dividers
   sit at a third of the height. Avoid the halfway line unless symmetry
   is the deliberate point.
4. **Look room.** A face or product sits on a vertical third with the
   open two thirds in the direction it faces or points. Never trap a
   subject facing into the near edge.
5. **Portraits: eyes on the upper third.** For a person, the eye line
   near the upper horizontal third reads natural; eyes at half height
   leave dead space above the head.
6. **Mobile collapse is a decision, not an accident.** When the frame
   narrows, a 1/3 + 2/3 split stacks. Keep the subject first, preserve
   the look-room direction in the crop, and re-check the intersection
   placement in the stacked frame instead of inheriting the desktop crop.
7. **Convention, not law.** One single symmetric object gets centered.
   Centered hero type, logos, empty states, forms, and data tables are
   usually better symmetric. Thirds help when two or more elements share
   the frame and one must lead.

### Visual balance

8. **Balance weights, not element counts.** Visual weight grows with
   size, darkness, saturation, and distance from the centre (Arnheim,
   1954). One heavy block can outweigh five light ones.
9. **Accent as counterweight.** A small bright accent balances a grey
   block roughly three to four times its size. Use saturation instead of
   adding more mass.
10. **Lever rule.** Weight farther from the centre counts more: an
    element twice as far from centre needs about half the weight to
    balance the other side.
11. **Fold test.** Fold the screen in half mentally: neither half should
    carry more than about 60% of the dark mass. Put more mass in the
    lower half so the layout looks grounded, not top-heavy. Faces and
    text blocks carry extra weight beyond their area — count them heavy.
12. **Imbalance only on purpose.** Deliberate imbalance creates tension
    for editorial or campaign layouts; in product UI it reads as a bug.
    On mobile, recheck balance after stacking — a balanced desktop frame
    can tip when it becomes one column. In dark mode, bright areas gain
    weight and dark mass recedes; recheck there too.

- [Enhancement] Decorative imagery gets empty `alt=""`; informative imagery gets alt text naming the subject, so composition never carries meaning alone.

## Checklist

- [ ] Main subject on one chosen intersection, not dead center
- [ ] Two-part splits are 1/3 + 2/3, with the important side larger
- [ ] Horizons, image edges, and dividers at a third of the height
- [ ] Face/product has open space in the direction it faces
- [ ] Portrait eye line near the upper third
- [ ] Mobile stacked version re-checked, subject first, crop intentional
- [ ] Any centered element is centered on purpose (symmetry is the point)
- [ ] Fold test: neither half carries more than ~60% of the dark mass
- [ ] More mass in the lower half; accent used as counterweight
- [ ] Balance rechecked after mobile stacking and in dark mode

## Anti-patterns

- 50/50 text/media columns where neither side leads.
- Horizon or divider exactly at half height by default.
- Subject facing into the closest edge with no look room.
- Two subjects on opposite intersections competing as equals.
- Forcing thirds onto a symmetric logo, form, or data table.
- Desktop crop reused on mobile with the subject cut or centered by luck.
- Everything heavy on one side; screen visually tips over.
- Balancing element counts while one dark block outweighs the rest.

## Verify

1. Overlay a 3×3 grid on desktop and 375px screenshots: subject on/near chosen intersection, splits ≈1/3+2/3
2. Fold test: neither half carries >~60% of dark mass; more mass in lower half
3. Check dark mode separately: bright areas gain weight, balance still holds

## Source

Design Motion reel, posted 2026-12-18, extracted 2026-12-19 and rewritten
in our own words; see `SOURCES.md` in the repo root. The source's
"never at half" was softened to "avoid half unless symmetry is the point"
because the source itself treats thirds as a convention, not a law.
Responsive stacking, portrait eye line, single primary intersection, text
in the larger two thirds, and grid-overlay verification were added as
owner-approved enhancements.

Visual-balance rules merged from a second Design Motion reel (posted
2026-12-05) under the owner's standing merge rule, with face/text weight,
intentional-imbalance, mobile-stacking, and dark-mode guidance added.
