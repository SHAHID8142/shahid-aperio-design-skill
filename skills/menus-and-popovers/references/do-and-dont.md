# Reference: Menus and popovers — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, and production UI practice (2026-12-20), not from a reel.

## 1. Separate the patterns.

**Do:** Tooltip = short non-interactive label only, never buttons/links/critical instructions. Popover = rich interactive container, Tab navigation, Escape/outside-click dismiss. Menu = discrete actions, `role="menu"`/`menuitem`, Arrow-key navigation.

**Don't:** Interactive content inside a tooltip.

**Why:** Tooltip, popover, menu: three patterns, three keyboard models. Mixing them is where generated UI breaks. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Collision-aware positioning.

**Do:** Auto-flip vertical/horizontal, shift within viewport with ≥8px edge padding; never clipped by `overflow: hidden` ancestors (portal where needed).

**Don't:** Menu navigable only by mouse; Escape does nothing.

**Why:** Tooltip, popover, menu: three patterns, three keyboard models. Mixing them is where generated UI breaks. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Trigger contract.

**Do:** `aria-expanded` + `aria-controls` on the trigger; ArrowDown/Up, Home/End, Enter/Space, Escape closes and returns focus to trigger.

**Don't:** Menu clipped by card overflow or viewport edge.

**Why:** Tooltip, popover, menu: three patterns, three keyboard models. Mixing them is where generated UI breaks. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Grouping and danger.

**Do:** Related actions grouped with subtle dividers; destructive actions at the bottom, separated; unavailable items disabled with clear context, never silent failure.

**Don't:** Delete at top of menu beside Edit.

**Why:** Tooltip, popover, menu: three patterns, three keyboard models. Mixing them is where generated UI breaks. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Comfortable items.

**Do:** 32–40px height on desktop pointers, ≥44px on coarse touch; left-aligned labels, optional right-aligned shortcut hints.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Tooltip, popover, menu: three patterns, three keyboard models. Mixing them is where generated UI breaks. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 6. Tooltips per WCAG 1.4.13.

**Do:** Appear on hover AND keyboard `:focus-visible`, remain hoverable without vanishing, dismiss on Escape without moving the pointer.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Tooltip, popover, menu: three patterns, three keyboard models. Mixing them is where generated UI breaks. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 7. Rule 7

**Do:** [Enhancement] Type-ahead in menus (first-letter jump) per APG; submenu, if any, opens on ArrowRight and closes on ArrowLeft.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Tooltip, popover, menu: three patterns, three keyboard models. Mixing them is where generated UI breaks. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Bad vs Good

**Bad:**

```html
<div class="tooltip"><button>Delete</button></div>
```

**Good:**

```html
<button aria-haspopup="menu" aria-expanded="false" aria-controls="m">…</button><div role="menu" id="m">…</div>
```

**Why the bad pattern fails:** Interactive tooltips and mouse-only menus exclude keyboard users and clip off-screen.

## Quick test

1. Keyboard only: open menu, arrows/Home/End move, Enter activates, Escape closes with focus on trigger
2. Open menu near each viewport edge: flips/shifts, ≥8px padding, fully visible
3. Tab to tooltip trigger: tooltip shows on focus, Escape dismisses, pointer can hover tooltip without it vanishing
4. 375px touch: items ≥44px, menu fits width, destructive separated at bottom

## External audit additions (2026-12-20)

**Do:** Apply the [U31] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.

## Merged: tooltip rules (Design Motion, 2026-12-22)

**Do:** 400–600ms open, 100ms close, no delay between neighbours, label+shortcut, 6–8px offset with flip, ≤240px.

**Don't:** Instant open on pass-through, essential info tooltip-only, sentence-length tooltips.

**Why:** Instant tooltips flicker and obstruct; delayed label-only tooltips inform without getting in the way.
