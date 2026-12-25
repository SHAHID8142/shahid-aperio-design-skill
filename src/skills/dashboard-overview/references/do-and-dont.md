# Reference: Dashboard overview — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Status is a dot plus one word.

**Do:** Ready, Building, Error — not fully coloured cards that read as many alarms (see `status-badges`).

**Don't:** Every card tinted by status, grid screaming.

**Why:** Expensive-feeling dashboards are quiet: status whispers, one action leads, and cards carry no icon walls. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Show last shipped, not created.

**Do:** Commit, branch, and relative time answer the question users actually bring.

**Don't:** Created dates nobody needs, shipped info missing.

**Why:** Expensive-feeling dashboards are quiet: status whispers, one action leads, and cards carry no icon walls. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. One primary action.

**Do:** Add New leads; search, sort, and view controls stay quiet. Four competing primaries means none.

**Don't:** New/Import/Deploy/Upgrade all primary.

**Why:** Expensive-feeling dashboards are quiet: status whispers, one action leads, and cards carry no icon walls. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Mono for copyable values,

**Do:** sans for prose (see `font-choice`).

**Don't:** Icon wall on every card.

**Why:** Expensive-feeling dashboards are quiet: status whispers, one action leads, and cards carry no icon walls. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Per-card actions in overflow.

**Do:** Visit, logs, settings behind "..."; a grid of cards with zero visible icons stays scannable (see `table-row-actions`).

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Expensive-feeling dashboards are quiet: status whispers, one action leads, and cards carry no icon walls. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 6. Decide overview screens before code.

**Do:** The overview is the product's front door; its hierarchy is a design decision, not an emergent accident.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Expensive-feeling dashboards are quiet: status whispers, one action leads, and cards carry no icon walls. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Quick test

Blur the overview: one primary should stand out, status readable as dots. Count visible icons per card: near zero. Check each card answers what shipped last and when.

## Bad vs Good

**Bad:**

```html
<div class="card error-bg">…4 primary buttons, icon wall…</div>
```

**Good:**

```html
<div class="card"><span class="dot dot-error"></span> Error · main · 1h ago <button aria-label="More actions">…</button></div>
```

**Why the bad pattern fails:** Alarm-coloured cards and competing primaries make the overview unreadable at a glance.

## External audit additions (2026-12-20)

**Do:** Apply the [U14/U15/U52/U58] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.


## Merged: AI-dashboard tells (Design Motion, 2026-09-08)

**Do:** One flat accent, numbers as heroes without pastel icon tiles, one primary metric, hairline borders with shadow reserved for overlays, period-named tabular numbers with sparklines.

**Don't:** Purple-blue gradients everywhere; four identical floating cards; greeting-plus-badge placeholder copy.

**Why:** Slop is decoration standing where hierarchy should be; each fix returns meaning to colour, size, and shadow.
