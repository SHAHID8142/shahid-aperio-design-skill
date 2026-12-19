---
name: dashboard-overview
description: Design dashboard overview screens that feel calm and expensive — status as dot plus word, last-shipped info, one primary action, mono for copyable values, per-card actions in overflow. Use when building or reviewing project lists, deployment dashboards, or admin overviews.
---

# Dashboard overview

Expensive-feeling dashboards are quiet: status whispers, one action leads, and cards carry no icon walls.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

- Project/deployment/app overview grids.
- Admin home screens with many cards.
- Reviewing overviews that read as alarms.

## Rules

1. **Status is a dot plus one word.** Ready, Building, Error — not fully coloured cards that read as many alarms (see `status-badges`).
2. **Show last shipped, not created.** Commit, branch, and relative time answer the question users actually bring.
3. **One primary action.** Add New leads; search, sort, and view controls stay quiet. Four competing primaries means none.
4. **Mono for copyable values,** sans for prose (see `font-choice`).
5. **Per-card actions in overflow.** Visit, logs, settings behind "..."; a grid of cards with zero visible icons stays scannable (see `table-row-actions`).
6. **Decide overview screens before code.** The overview is the product's front door; its hierarchy is a design decision, not an emergent accident.

## Checklist

- [ ] Status dot + word, no alarm-coloured cards
- [ ] Last-shipped commit/branch/time shown
- [ ] Exactly one primary action; controls quiet
- [ ] Copyable values in mono
- [ ] Card actions in overflow menus

## Anti-patterns

- Every card tinted by status, grid screaming.
- Created dates nobody needs, shipped info missing.
- New/Import/Deploy/Upgrade all primary.
- Icon wall on every card.

## Verify

Blur the overview: one primary should stand out, status readable as dots. Count visible icons per card: near zero. Check each card answers what shipped last and when.

## Source

Design Motion reel, posted 2026-11-01, extracted 2026-12-19/20 from on-screen text in the browser (no transcript exists); see `SOURCES.md`. The source used one vendor's dashboard as example; rules generalised, no endorsement.
