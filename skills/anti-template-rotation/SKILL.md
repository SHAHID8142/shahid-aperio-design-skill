---
name: anti-template-rotation
description: Stop consecutive builds looking identical — log a design fingerprint per build and limit shared axes against recent work. Use when producing multiple sites or pages for different clients or briefs.
---

# Anti template rotation

Stop consecutive builds looking identical — log a design fingerprint per build and limit shared axes against recent work..

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Multi-site production, template-drift control.

**Do NOT use when:** Single-page composition (`page-shape-vocabulary`) or tokens (`design-tokens`).

## Rules

1. **Fingerprint every build.** Record structure, type pairing, palette family, hero shape, section rhythm, and motion style in one line.
2. **Rotation limit.** A new build shares at most three of six axes with each of the last three builds.
3. **Deliberate divergence.** When a brief forces similarity, name the shared axes and vary the rest harder.
4. **Log lives with the work.** The fingerprint log is checked before design starts, not reconstructed after.

5. [Enhancement] State the check result in handoff with the measured value, not an adjective.


- **Dashboard slop fingerprint (merged from Design Motion reel, posted 2026-09-08):** gradient header/button/chart, pastel icon tiles, four identical shadowed cards, placeholder greeting copy. Treat the set as a banned fingerprint for dashboards; fixes live in `dashboard-overview`.

## Checklist

- [ ] Fingerprint every build
- [ ] Rotation limit
- [ ] Deliberate divergence
- [ ] Log lives with the work

## Anti-patterns

- Same hero, cards, and footer rhythm on every client site.
- Rotation claimed with no log.

## Verify

1. Fingerprint strings compared against last three builds.
2. Shared axes per prior build counted at three or fewer.
3. Handoff names the measured result for each check above.

## Source

Gap-audit adoption 2026-12-20, inspired by Hallmark (MIT) — gap-audit inspiration, rewritten; no endorsement. Rules rewritten in
SADS measurable format; no external text copied.
