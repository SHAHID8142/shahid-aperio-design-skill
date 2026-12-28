# Reference: Motion and microinteractions — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, Core Web Vitals, and production UI practice (2026-12-20), not from a reel.

## 1. Compositor properties only.

**Do:** Animate `transform` and `opacity` (`clip-path`/`filter` sparingly); never layout properties (`width/height/top/left/margin/padding`) that force reflow.

**Don't:** Animating width/height/top, jank on every interaction.

**Why:** Fast, functional, interruptible: motion confirms action, never delays it. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Duration tokens.

**Do:** 100–150ms micro state changes (hover, checkbox, switch, press); 150–200ms small overlays (tooltips, popovers, dropdowns); 200–300ms larger surfaces (modals, drawers, panels — see `modals-and-drawers`, `menus-and-popovers`); rarely exceed 400ms for routine UI. Tokens stored per `design-tokens`.

**Don't:** 600ms elastic bounce on a settings toggle.

**Why:** Fast, functional, interruptible: motion confirms action, never delays it. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Easing matches intent.

**Do:** `ease-out` entering/responding, `ease-in` exiting, `ease-in-out` repositioning; no exaggerated elastic bounce on utility/data interfaces.

**Don't:** Exit slower than enter; UI feels sticky.

**Why:** Fast, functional, interruptible: motion confirms action, never delays it. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Exits faster than enters.

**Do:** Roughly 75–85% of enter duration, so dismissal feels immediate and never delays the next interaction.

**Don't:** Parallax/looping motion ignoring reduced-motion.

**Why:** Fast, functional, interruptible: motion confirms action, never delays it. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Reduced motion unconditional.

**Do:** `@media (prefers-reduced-motion: reduce)`: no sliding/zooming/parallax/looping; instant or ≤150ms opacity crossfade; essential loading/progress feedback stays visible.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Fast, functional, interruptible: motion confirms action, never delays it. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 6. Interruptible + tactile.

**Do:** Hover-off or re-click mid-transition reverses cleanly, never snaps or locks input; subtle `:active` press feedback.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Fast, functional, interruptible: motion confirms action, never delays it. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 7. Never gate function behind entrance theatre.

**Do:** No slow staggered page-load animations blocking reading/navigation on functional app screens.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Fast, functional, interruptible: motion confirms action, never delays it. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 8. Rule 8

**Do:** [Enhancement] Motion tokens named by purpose (`--motion-micro`, `--motion-overlay`, `--motion-surface`) with easing tokens paired.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Fast, functional, interruptible: motion confirms action, never delays it. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Bad vs Good

**Bad:**

```html
.panel { transition: width .6s cubic-bezier(.68,-0.55,.27,1.55); }
```

**Good:**

```html
.panel { transition: transform 240ms ease-out, opacity 240ms ease-out; } @media (prefers-reduced-motion: reduce){ .panel{transition:opacity 120ms linear} }
```

**Why the bad pattern fails:** Layout-property animation with bounce janks, delays, and can make motion-sensitive users ill.

## Quick test

1. DevTools Performance: transitions show no layout thrash; frame rate holds during overlay enter/exit
2. Measure durations: micro 100–150ms, overlay 150–200ms, surface 200–300ms, exits faster
3. Enable reduced-motion: sliding/zoom/loop gone, fades ≤150ms, progress still visible
4. Interrupt mid-transition (hover off, re-click): reverses cleanly, input never locked

## Merged: transition vs animation (Html Css Js Developers, 2026-12-09)

**Do:** Transitions for state changes triggered by the user; keyframe animations for autonomous loops (spinners, loaders).

**Don't:** Looping keyframes for hover states, or transitions for infinite loaders.

**Why:** The trigger defines the tool; mixing them creates motion that starts/stops at the wrong moments.

## Merged: scroll-driven + view transitions (Html Css Js Developers, 2026-12-13)

**Do:** Native scroll timelines and view transitions behind `@supports`, with usable fallbacks.

**Don't:** Assume every browser, or gate content behind the animation.

**Why:** The source claim 'every major browser' overstates support; progressive enhancement keeps the effect without breaking other engines.

## Merged: five small motions (Devpulseco)

**Do:** Hover fade, knob slide, overshoot easing, staggered fade-up entrance, saving pulse — transform/opacity only.

**Don't:** Instant state snaps on interactive rows/toggles, or silent saving states.

**Why:** A correct but static panel feels dead; small compositor-cheap motion signals responsiveness.

## External audit additions (2026-12-20)

**Do:** Apply the [U7/U11/U36/U37/U47] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.

## Merged: premium micro-motion (Heyyali, 2026-12-18)

**Do:** Success pulse, expand-in-place, blur icon morph, rubber-band edges, mask reveals, dim-to-focus, less motion on frequent actions.

**Don't:** Text-only confirmation, element swaps, hard icon cuts, everything loud at once.

**Why:** Continuity cues make state changes feel physical and premium.


## Merged: pull-to-refresh (Design Motion, 2026-08-13)

**Do:** Threshold + resistance + haptic at the commit point, continuous handoff into loading, list stays scrollable.

**Don't:** Refresh on any small tug; frozen list; jump cut from stretched to spinner.

**Why:** The gesture must feel like a commitment the app then honours.

## Merged: six confirmation micro-interactions (Motion Ui Interface, 2026-11-04)

**Do:** One signature confirmation per surface — cart flight + badge bump, pill→spinner→tick morph, staggered rows, finger-following swipe tilt, card flip with midpoint lift, bell swing that settles. Transform/opacity only; success cues fire on confirmed success.

**Don't:** Copy showcase timings into routine UI (500ms flight, 760ms bell), animate pill width, stagger a whole list, or stack all six on one screen.

**Why:** Small moments set perceived quality, but the reel's numbers are demonstration values. Frequent actions need the 100–400ms bands above; reduced motion gets instant badge/tick/state instead of flight, swing, or flip.

## Merged: default ease-out token (NextGOC, 2026-12-25)

**Do:** Enter/respond with `cubic-bezier(0.16, 1, 0.3, 1)` — fast start, gentle settle.

**Don't:** `linear` on UI response; it reads robotic. [Enhancement] Linear stays for constant-rate motion only: spinners, progress, marquees.

**Why:** Objects decelerate into place; constant speed never settles.

## Merged: interrupt and layout shift (emil, starred-repo audit 2026-12-25)

**Do:** reverse interrupted transitions from their current position; reserve space so entering content never pushes neighbours; measure shift instead of eyeballing it.

**Don't:** restart from the beginning on re-click, lock input until motion ends, or animate size/position in ways that shove surrounding layout.

**Why:** users interrupt constantly; a snap, lock, or jump reads as broken even when the animation itself is pretty.

## Merged: named motion vocabulary (Charles Liu, 2026-12-28)

**Do:** Name the effect when briefing an agent — overshoot toggle, morphing icon, flipping chevron, stacking banners, diagonal badge pop, velocity-lean drag, reasoning scroll, dot-reveal loading. Each name maps to one job and one real state change.

**Don't:** Stack named effects for show, loop hue-rotation rainbow text in utility UI, pop a badge with no new count, or let velocity lean leave the item tilted after drop.

**Why:** A shared name communicates intent in one word; the guardrails keep the effect a state signal, not decoration. [Enhancement] Reduced motion replaces every named effect with instant state; duration bands in `../SKILL.md` still apply.

```css
/* Good: overshoot on the knob only, transform-only, reduced-motion safe */
.toggle-knob { transition: transform 250ms cubic-bezier(0.34, 1.56, 0.64, 1); }
@media (prefers-reduced-motion: reduce) { .toggle-knob { transition: none; } }
/* Bad: looping hue cycle on a label — decoration, contrast risk, never settles */
```
