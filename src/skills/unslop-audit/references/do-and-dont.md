# Reference: Unslop audit — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`.
Owner-requested 2026-12-25; tells consolidated from existing SADS
skills (owning skill named per tell in `../SKILL.md`), rewritten, not
copied. Severity weights and the before/after gate are [Enhancement].

## 1. Count before touching

**Do:** Run the tell checklist on the current surface first. Table:
tell, severity, evidence (grep hit count or screenshot observation),
instances, weighted score (S1=5, S2=2, S3=1).

**Don't:** Start restyling on "it looks AI-made" and declare victory
when it looks different.

**Why:** Different is not better. Without a before count, a re-skin
of the same template passes as a redesign and the owner pays twice.

## 2. Preservation before tells

**Do:** Inventory content, wiring, routes, data, analytics, and brand
marks that must survive, per `redesign-preservation`, before the
first edit.

**Don't:** Delete a working form, real testimonial, or brand colour
because it sat inside a sloppy layout.

**Why:** Slop is a read problem, not a content problem. Losing real
material to fix a look trades an asset for a mood.

## 3. Owner picks the direction

**Do:** When palette, type, layout shape, or material changes, show
2–3 named directions — anchor reference, axes, what each preserves,
fingerprint vs recent builds — recommend one with evidence, and let
the owner pick. Record the pick.

**Don't:** Silently choose a new direction and present the finished
result. Also don't preview directions for a single-tell fix (removing
a fake stat needs no beauty contest).

**Why:** The agent that produced the slop picking the replacement
alone produces the next slop. Direction is a taste/brand call; the
owner owns it, the agent owns the evidence.

## 4. Severity order, density judgement

**Do:** Fix S1 (fake proof/urgency/placeholder) to zero first, then
S2 template reads, then S3 clusters. Judge S3 by density: one em
dash is writing, em dashes in every paragraph is a tell.

**Don't:** Polish S3 details while an S1 fake testimonial ships, or
hunt every "seamless" to zero like a ban list.

**Why:** Dishonesty outranks taste. A checklist used as a ban list
creates a new mechanical style — slop with the signs flipped.

## 5. Before/after gate

**Do:** Re-run the identical audit after the fix. Pass = weighted
score strictly lower, S1 = 0, no new S1/S2, preservation diff clean,
screenshots at desktop and 375px. Show both tables.

**Don't:** Report "looks premium now" with no count, or compare
against a different surface than the one audited.

**Why:** The gate is the only thing separating unslop from opinion.
Same score, new colours = re-skin; say so plainly.

## 6. Named tells are instances, not bans

**Do:** Count concrete instances — arrow on every button, sparkle
glyph on the AI button, coloured edge bar on every card, tiny
uppercase label above every heading, typewriter text, one random
italic headline word — and judge them by density and job. A fake
live-status dot is different: if "all systems online" is not wired
to a real health source, it is S1 dishonesty, not decoration.

**Don't:** Ban arrows, italics, or uppercase labels outright, or
keep a green status dot because it "looks alive" while nothing
feeds it.

**Why:** Each instance is fine with a job; the cluster with no job
is the AI-made read. Fake status crosses from taste into lying.

## Bad vs Good

**Bad:** Owner says "এটা slop, redesign করো". Agent swaps cream/orange
for navy/teal, keeps identical cards, emoji icons, filler copy, and
the invented "10k+ happy customers", then reports "fresh premium
look done".

**Good:** Agent inventories what must survive, tables the tells,
shows three directions, owner picks, fixes worst-first in the owning
skills, re-audits, and reports the drop with evidence.

```text
before: S1 x1 (fake stat) + S2 x4 (palette, cards, emoji, filler)
        + S3 x3 (em-dash density, signal inflation, centred hero)
        score = 5 + 8 + 3 = 16
after:  S1 x0 + S2 x1 (cards varied, one row kept by owner choice)
        + S3 x1 (em dashes thinned, not zeroed)
        score = 0 + 2 + 1 = 3   -> gate PASS (16 -> 3, S1 = 0)
preservation diff: content/wiring/brand unchanged; screenshots
desktop + 375px attached
```

## Quick test

Ask: "Show me the before count, the direction options I picked from,
and the after count." If any of the three cannot be shown, the
unslop is not done yet — it is a claim.
