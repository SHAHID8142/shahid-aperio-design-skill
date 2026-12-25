---
name: diagram-design
description: Design clear diagrams — one question, capped nodes and arrows, paragraph test, snapped geometry, text equivalent.
---

# Diagram design

Tier 1 foundation skill. Necessity Test: charts have
`honest-charts`/`data-visualization-deep` and page structure has
`information-architecture`, but nothing owns node-and-arrow
diagrams (flows, architecture, state, process). The failure this
prevents: the spaghetti diagram — forty boxes, crossing arrows,
labels colliding — that an agent generates to look thorough and
nobody can read, where one honest paragraph or three small
diagrams would have taught the thing.

For the explained do / don't version, read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- Drawing a flow, architecture, state, sequence, or process
  diagram for docs, a proposal, a screen, or a handoff.
- Reviewing a generated diagram (Mermaid/SVG/canvas) for
  readability before it ships.
- Deciding whether a diagram should exist at all.

**Do NOT use when:** quantitative charts (use `honest-charts` or
`data-visualization-deep`); site/app structure planning (use
`information-architecture`); screen layout geometry (use
`layout-grid-system`); icons/illustration (use `icon-system`).

## Rules

1. **One diagram, one question.** Write the question the diagram
   answers as its title ("How does an order reach the press?").
   Elements that do not help answer it are deleted, however true
   they are. Two questions = two diagrams.
2. **Paragraph test first.** Draft the explanation as a short
   paragraph. If the paragraph is clearer than the sketch, ship
   the paragraph. A diagram earns its place only when spatial
   relationships (branching, loops, layers, parallel paths) carry
   meaning words would tangle.
3. **Hard caps: at most 9 nodes, at most 12 arrows.** [Enhancement]
   Past the cap, split into an overview diagram plus detail
   diagrams, or collapse a subgraph into one labelled node that
   links to its own diagram. Caps are counted, not estimated;
   the count goes in the review note.
4. **One reading direction.** Flow runs one way (left-to-right or
   top-to-bottom) with entry and exit obvious. Feedback loops are
   drawn as clearly routed return paths, not arrows pointing
   everywhere. Decision nodes have every exit labelled.
5. **Snapped geometry.** Nodes sit on a grid: aligned edges,
   equal gaps, consistent node sizes per type, arrows orthogonal
   (right-angle routes) where the tool allows. No arrow crosses a
   node, no label sits on a line, arrowheads touch their target
   and point one way. Diagonal spaghetti is a defect, not a style.
6. **Labels carry the meaning.** Nodes are nouns, arrows are
   verb phrases ("approves", "sends PDF to"). Colour never
   encodes meaning alone — pair it with shape, label, or legend;
   the diagram must survive greyscale print. A legend appears
   only when symbols are not self-evident.
7. **Text equivalent always.** Every shipped diagram carries alt
   text or an adjacent ordered list that conveys the same paths
   (screen readers, print, search). If the equivalent cannot be
   written, the diagram's logic is not understood yet.
8. **Check at final size.** Review rendered at the size and
   medium it ships (doc width, slide, A4 print): smallest label
   legible, arrows distinguishable, no clipped text. Zoomed-in
   editing views hide every readability failure.

## Checklist

- [ ] Title states the one question; off-question elements deleted
- [ ] Paragraph test done; diagram beats the paragraph or is cut
- [ ] Nodes ≤9 and arrows ≤12, counted; split/collapse past the cap
- [ ] Single reading direction; decision exits all labelled
- [ ] Grid-snapped nodes, equal gaps, orthogonal arrows, no crossings over nodes/labels
- [ ] Noun nodes, verb arrows; colour never the only encoding; greyscale-safe
- [ ] Alt text / ordered-list equivalent written
- [ ] Reviewed at final rendered size and medium

## Anti-patterns

- The everything diagram: whole system, forty nodes, unreadable
  at any size, kept because deleting feels like losing work.
- Diagram as decoration for a point one sentence makes.
- Unlabelled arrows and decision exits ("yes/no" missing).
- Colour-only meaning that dies in print or for colour-blind
  readers; rainbow node fills with no legend.
- Free-placed boxes, uneven gaps, arrows crossing labels —
  geometry slop that reads as thinking slop.

## Verify

1. Count nodes and arrows in the shipped file: ≤9 and ≤12, or a
   split overview/detail pair exists.
2. Five-second test: a fresh reader states the flow's entry,
   exit, and main branch after one look, without narration.
3. Greyscale/print preview: every distinction survives without
   colour; smallest label legible at final size.
4. Text equivalent read alone conveys the same paths, including
   decision branches and loops.
5. Paragraph test on record: the paragraph draft exists and the
   reason the diagram beat it is one sentence.

## Source

Starred-repo audit, 2026-12-25: cathrynlavery's diagram-design
skill (MIT — credited here, rules rewritten in SADS's own words,
nothing copied). Node/arrow caps, paragraph test, and geometry
discipline distilled from that audit; exact cap numbers and the
five-second test are [Enhancement] SADS conventions. Necessity
Test: distinct trigger (node-arrow diagram), distinct verification
(counts + five-second + greyscale), distinct domain (diagram
geometry) — charts and IA skills do not cover it.
