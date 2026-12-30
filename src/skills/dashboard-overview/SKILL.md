---
name: dashboard-overview
description: Design calm dashboard overviews: status dot plus word, last-shipped info, one primary action. Use when reviewing admin overviews.
---

# Dashboard overview

Expensive-feeling dashboards are quiet: status whispers, one action leads, and cards carry no icon walls.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Project/deployment/app overview grids.
- Admin home screens with many cards.
- Reviewing overviews that read as alarms.

**Do NOT use when:** analytics chart design (use `honest-charts`) or table status columns (use `status-badges`).

## Rules

1. **Status is a dot plus one word.** Ready, Building, Error — not fully coloured cards that read as many alarms (see `status-badges`).
2. **Show last shipped, not created.** Commit, branch, and relative time answer the question users actually bring.
3. **One primary action.** Add New leads; search, sort, and view controls stay quiet. Four competing primaries means none.
4. **Mono for copyable values,** sans for prose (see `font-choice`).
5. **Per-card actions in overflow.** Visit, logs, settings behind "..."; a grid of cards with zero visible icons stays scannable (see `table-row-actions`).
6. **Decide overview screens before code.** The overview is the product's front door; its hierarchy is a design decision, not an emergent accident.

- [Enhancement] Status dot is decorative (`aria-hidden`); the word carries meaning for screen readers.

- [Enhancement] Card overflow menus follow `menus-and-popovers`; page frame follows `app-shell-navigation`.

**External audit additions (2026-12-20):**
- [U14/U15/U52/U58] Stat cards are label + figure + compared change only — no sparkline or icon filler, every delta states its comparison basis; every data region ships loading/empty/error/full states, tables before cards; no big-number hero block.


**AI-dashboard tells (merged from Design Motion reel, posted 2026-09-08, caption + browser watch 2026-12-24; narration complete, tell cards 02–05 not frozen cleanly).** Five tells, five fixes. Gradient on header, button, and chart fill: generated UI paints gradients where it has nothing to say — one flat accent so colour means something (see `gradient-color`, `color-system`). Icons in pastel tiles, a colour per card: decoration, not information — drop the tiles, the number is the hero. Four identical cards, same size and badge: no hierarchy is a spreadsheet with padding — one primary metric big, the rest secondary, the eye lands once. Large corners and drop shadow on everything: when every card floats, nothing does — hairline borders, tighter radius on smaller parts, shadow only on what opens above the page (see `elevation-shadow-system`). Placeholder copy and shapeless numbers: name the period, use tabular digits, a sparkline instead of a percentage badge (see `honest-charts`). Flagged: the source's auto-fix plugin claim is promotional and unverified, not repeated.

- **Reconcile after filtering (taste-skill merge).** Pair every
  answer with its evidence and every edit with its visible effect;
  group label, value, and unit at reading size. After any filter,
  totals reconcile with the visible rows (or the difference is
  labelled), and count-vs-share views state which denominator
  each uses — a share can fall while the count rises.
7. **KPI metric weight & size over muted label (`#65` C10).** Clearly separate each KPI figure's weight and size from its muted secondary label so values scan first and labels never compete with primary numbers.

## Checklist

- [ ] Status dot + word, no alarm-coloured cards
- [ ] Last-shipped commit/branch/time shown
- [ ] Exactly one primary action; controls quiet
- [ ] Copyable values in mono; KPI metric values clearly outweigh muted secondary labels
- [ ] Card actions in overflow menus

## Anti-patterns

- Every card tinted by status, grid screaming.
- Created dates nobody needs, shipped info missing.
- New/Import/Deploy/Upgrade all primary.
- Icon wall on every card.

## Verify

1. One primary action; search/sort/view controls visually quiet; status = dot + word; KPI values scan clearly before muted labels
2. Each card shows last-shipped commit/branch/relative time; per-card actions in overflow, ~0 visible icons
3. Empty and loading states designed; 375px cards stack without overflow; keyboard reaches every card action

## Source

Design Motion reel, posted 2026-11-01, extracted 2026-12-19/20 from on-screen text in the browser (no transcript exists); see `SOURCES.md`. The source used one vendor's dashboard as example; rules generalised, no endorsement.
Leonxlnx `taste-skill` audit 2026-12-25 @bada7b7 (MIT, attributed; own words, nothing copied): merged rule above.
Zander KPI value vs muted label hierarchy (`#65` C10, 2026-12-30).
