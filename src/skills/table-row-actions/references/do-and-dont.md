# Reference: Table row actions — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Icons for familiar actions.

**Do:** View, edit, delete are spotted at a glance as icons and take far less width than labels. Unfamiliar or destructive-but-rare actions keep words.

**Don't:** Eight text buttons per row squeezing data columns out.

**Why:** Eight labelled buttons in every row push the data out of view. Three icons and one menu fit everything. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Three main actions visible, rest in overflow.

**Do:** Keep the three most-used actions in the row; move the remainder into a "..." menu. Nothing is lost, and actions gain a clear order.

**Don't:** Eight icons per row with no hierarchy.

**Why:** Eight labelled buttons in every row push the data out of view. Three icons and one menu fit everything. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Tooltip on every icon,

**Do:** showing its name on hover, plus an accessible name for keyboard and screen-reader users (see `icon-system`).

**Don't:** Icon actions with no tooltip or accessible name.

**Why:** Eight labelled buttons in every row push the data out of view. Three icons and one menu fit everything. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Pin the action column

**Do:** when the table scrolls horizontally, so actions never scroll out of reach.

**Don't:** Delete beside Edit with equal weight and no confirmation.

**Why:** Eight labelled buttons in every row push the data out of view. Three icons and one menu fit everything. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Verify by hovering.

**Do:** Screenshot or inspect every tooltip; an icon whose tooltip is missing or wrong is a guessing game.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Eight labelled buttons in every row push the data out of view. Three icons and one menu fit everything. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 6. Destructive action separated

**Do:** inside the overflow menu, styled as destructive, with confirmation (see `button-rules`).

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Eight labelled buttons in every row push the data out of view. Three icons and one menu fit everything. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Quick test

Count visible actions per row and check data columns still fit without horizontal scroll at target width. Hover or focus every icon and confirm its name appears.

## Bad vs Good

**Bad:**

```html
<td><button>View</button><button>Edit</button><button>Delete</button>…×8</td>
```

**Good:**

```html
<td class="pinned"><button aria-label="View">👁</button>…<button aria-label="More actions">…</button></td>
```

**Why the bad pattern fails:** Eight labelled buttons per row push the actual data out of view.

## External audit additions (2026-12-20)

**Do:** Apply the [U38] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
