# Diagram design — do and don't

A diagram is a claim about relationships. Keep it small enough to
verify at a glance, or write the paragraph instead.

## One question, capped size

**Do:** title the diagram with the question it answers; cap it at
9 nodes and 12 arrows; split overview/detail past the cap.

**Don't:** draw the whole system in one frame, or keep true-but-
off-question boxes because they were effort to place.

**Why:** readers hold a handful of elements at once; past the cap
they stop reading structure and start pattern-matching spaghetti.

## Paragraph test

**Do:** draft the paragraph first; draw only when branching,
loops, layers, or parallelism carry meaning words tangle.

**Don't:** diagram a linear three-step point, or decorate a
section that was already clear.

**Why:** a needless diagram costs maintenance and still has to be
explained by the paragraph next to it.

## Geometry and labels

**Do:** grid-snap nodes, equal gaps, orthogonal arrows, noun
nodes, verb-phrase arrows, every decision exit labelled, meaning
surviving greyscale.

**Don't:** free-place boxes, cross arrows over nodes/labels, or
encode meaning in colour alone.

**Why:** sloppy geometry reads as sloppy thinking; colour-only
meaning dies in print and for colour-blind readers.

## Bad vs Good

```text
Bad (14 nodes, unlabelled, crossing):
  [Client]->[Agent]->[DB]->[Queue]->[Worker]->[Email]->...
      ^__________|___________|____________|  (arrows everywhere)

Good (5 nodes, 5 arrows, one question):
  "How does an order reach the press?"
  [Order placed] --pays--> [Payment confirmed] --queues-->
  [Press job] --prints--> [Quality check] --passes--> [Dispatch]
                                   |
                                   +--fails--> back to [Press job]
```

## Quick test

Count: nodes ≤9, arrows ≤12. Cover the title and ask a fresh
reader where it starts, ends, and branches — five seconds, no
narration. Print it greyscale at final size. Pass = all three,
plus a text equivalent that stands alone.
