---
name: motion-and-microinteractions
description: Design UI motion with tokens, fast exits, press feedback, reduced motion. Use when building transitions or hover/press feedback.
---

# Motion and microinteractions

Fast, functional, interruptible: motion confirms action, never delays it.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Transitions, hover/press/focus feedback, overlay enter/exit.
- Motion tokens for a design system.
- Reviewing jank, bounce, or reduced-motion gaps.

**Do NOT use when:** skeleton/optimistic loading (use `perceived-performance`), button loading width (use `button-rules`), or toast timers (use `toast-feedback`).

## Rules

1. **Compositor properties only.** Animate `transform` and `opacity` (`clip-path`/`filter` sparingly); never layout properties (`width/height/top/left/margin/padding`) that force reflow.
2. **Duration tokens.** 100–150ms micro state changes (hover, checkbox, switch, press); 150–200ms small overlays (tooltips, popovers, dropdowns); 200–300ms larger surfaces (modals, drawers, panels — see `modals-and-drawers`, `menus-and-popovers`); rarely exceed 400ms for routine UI. Tokens stored per `design-tokens`.
3. **Easing matches intent.** `ease-out` entering/responding, `ease-in` exiting, `ease-in-out` repositioning; no exaggerated elastic bounce on utility/data interfaces. Default enter/respond token: strong ease-out `cubic-bezier(0.16, 1, 0.3, 1)` (fast start, gentle settle; merged from NextGOC reel, posted 2026-12-25). [Enhancement] `linear` is banned for UI response — it reads robotic — but stays correct for constant-rate motion: spinners, progress bars, marquees.
4. **Exits faster than enters.** Roughly 75–85% of enter duration, so dismissal feels immediate and never delays the next interaction.
5. **Reduced motion unconditional.** `@media (prefers-reduced-motion: reduce)`: no sliding/zooming/parallax/looping; instant or ≤150ms opacity crossfade; essential loading/progress feedback stays visible.
6. **Interruptible, tactile + no layout shift (`#31` Card 9, emil merge).** Hover-off or re-click mid-transition reverses from current position, never snaps, restarts, or locks input. Button press uses subtle `:active` `scale(0.97)` feedback; entrance reveals may use subtle `scale(0.95–0.97)` -> `1` with opacity (never `scale(0)` pop-in), disabled/crossfaded under `prefers-reduced-motion` `[Enhancement]`. Reserve space for entering content; treat motion-caused layout shift as a CLS defect.
7. **Never gate function behind entrance theatre.** No slow staggered page-load animations blocking reading/navigation on functional app screens.
8. [Enhancement] Motion tokens named by purpose (`--motion-micro`, `--motion-overlay`, `--motion-surface`) with easing tokens paired.

- **Transition vs animation:** Transitions wait for hover/click/class (A->B once/back); animations run standalone or loop via keyframes (`Html Css Js Developers`, 2026-12-09). Use `@supports` for CSS scroll-driven/view transitions so engines without support keep working; gate `scroll-behavior: smooth` inside `@media (prefers-reduced-motion: no-preference)`.
- **Panel micro-motions:** Row hover background fade (~200ms), toggle knob slide (~250ms transform) with slight overshoot (`cubic-bezier(0.34, 1.56, 0.64, 1)`), and 1s saving opacity pulse (~0.6 midpoint) using transform/opacity only (`Devpulseco`).
- **JS-off safety & motion budget:** Reveal-hidden states only under a JS-added class; entrance capped at <=1 reveal, stagger <=6 items (40–60ms), rise 6–12px, <=3 primitives/page, loops paused offscreen/hidden. Hover is one signal (no uniform lift/image-zoom on cards, no hover moving neighbours); no parallax/custom cursor/pulsing dots in utility UI (one scoped showcase effect on marketing uses `image-code-treatments` with static fallback). Reduced motion swaps to a meaningful static state, never a blank kill (`[U7/U11/U36/U37/U47]`).
- **Premium micro-motion set:** Pulse to confirm success; expand the same element instead of swapping; cross-fade icons; rubber-band scroll edges; stage focus by dimming surroundings; drop animation budget as frequency of use rises (`Heyyali`, 2026-12-18).
- **Pull-to-refresh (`Design Motion`, 2026-08-13):** Weighted resistance until threshold, continuous handoff into loader, threshold haptic, live scrolling during refresh, and `[Enhancement]` non-gesture refresh path + error state + reduced-motion non-overshoot + duplicate-pull lock (`gesture-and-drag-controls`).
- **Signature confirmations (`Motion Ui Interface`, 2026-11-04):** Rare moments only (cart arc, pill->spinner->tick via `transform`/`clip-path` never `width`, swipe tilt, badge bump/tick on confirmed success only, reduced-motion instant state). Pick at most one per surface.
- **Named motion vocabulary (`Charles Liu`, 2026-12-28):** Use names to ask/apply effects cleanly: velocity-lean drag, flipping chevron, morphing icon, overshoot toggle, stacking banners, diagonal badge pop, ease-out resize, reasoning scroll, dot-reveal loading. `[Enhancement]` No looping rainbow hue-rotation in utility UI; contrast and reduced-motion hold everywhere; animated button fills (hover/press sweeps or expanding fills, `#69` C12) must preserve readable label contrast across intermediate frames, not only rest and end states; stacking banners stay reachable/dismissible (`toast-feedback`).

- **Scroll choreography implementation.** Never on body text; no
  element carries both entrance and scroll pattern; static end-state
  in base CSS, choreography only inside
  `@supports (animation-timeline: view())` plus no-preference plus
  min-width 40rem; `animation` shorthand resets timeline/range so
  declare after it; linear is correct for scrub; counts as one of
  three motion primitives. Pinned chapters use a named view-timeline
  on the track (stuck children cannot self-drive). JS fallback is
  reveal-once IntersectionObserver, never a scroll listener/polyfill.

- **Name transitioned properties; origin is meaning (Vercel
  `web-design-guidelines` audit, 2026-12-25).** Never
  `transition: all` — list properties explicitly, or unrelated
  changes animate by accident. Set `transform-origin` from
  where the element grows (popover from its trigger corner);
  SVG transforms go on a `<g>` wrapper with
  `transform-box: fill-box; transform-origin: center`.

- **Preview the actual difference (taste-skill merge).** For a
  visual choice, each labelled option previews its real effect
  (not an icon of it); choosing restores prior choice, focus, and
  scroll position on cancel/return. Animate the affected object,
  keep a carried subject recognisable between sections, and check
  the transition halfway and in reverse — resting states alone
  hide the break. Native scroll, keys, and touch stay native.

- **Animation spec before code; smoothness verified, not vibed
  (owner rule, 2026-12-29).** No animation is coded from "make it
  smooth". First write the spec, one line per animation: trigger,
  property (transform/opacity only, rule 1), from → to, duration
  token, easing token, delay/stagger, interrupt behaviour, reduced-
  motion replacement, and what it communicates (state change,
  spatial relation, confirmation — decoration alone fails). Owner
  approves the spec with the comp where direction is contested.
  Then verify smoothness with evidence: run on a real device /
  throttled CPU (4× slowdown), record or profile the interaction,
  check frame budget (no dropped frames / long tasks during the
  animation, no layout thrash), trigger it 5× including mid-flight
  interruption and reverse, and check the halfway state and the
  return trip, not just rest states. Jank found = fix the cause
  (layout property, oversized blur/shadow, main-thread work,
  too many simultaneous animations) — never mask it by lengthening
  duration. [Enhancement] Native: prefer platform motion primitives
  (Compose `animate*AsState`/`AnimatedContent`, SwiftUI `withAnimation`,
  CSS transitions) over hand-rolled frame loops; hand-rolled loops
  are where uneven timing hides.
- **3-layer motion attention hierarchy, `clip-path` reveals & shared containers (`#53` C1, `#50` C7, `#45` C12):**
  - Layer motion into 3 priorities: (1) primary focal change moves cleanly, (2) secondary elements follow briefly, (3) ambient chrome stays still — never animate every element simultaneously (`#53` C1).
  - Expand/reveal video and media cards with a `clip-path` or masked window rather than scaling the media element itself (`#50` C7, avoids distortion and reflow).
  - Expand cards/tiles into detail views with shared-element / container-transform continuity (`#45` C12), using a simple fade/instant state under `prefers-reduced-motion`.
## Checklist

- [ ] Only transform/opacity animated (clip/filter sparing)
- [ ] Durations within token bands, ≤400ms routine UI
- [ ] Easing by intent; exits 75–85% of enters
- [ ] Reduced-motion: no slide/zoom/parallax/loop, ≤150ms fades
- [ ] Interruptible transitions reverse from current position; :active feedback present; motion causes zero layout shift (space reserved)
- [ ] No staggered entrance gating app screens
- [ ] Every animation specced before code (trigger/property/from-to/duration/easing/interrupt/reduced-motion/purpose)
- [ ] Smoothness verified on throttled/real device: frame budget held, 5× trigger incl. mid-flight interrupt + reverse
- [ ] Named effects (overshoot, morph, badge pop, stacking) fire on real state change only; no looping hue/decoration in utility UI
- [ ] 3-layer motion hierarchy respected (primary focal first, ambient chrome still); media reveals via `clip-path`/mask; card->detail uses shared-element continuity (fade fallback on reduced-motion)

## Anti-patterns

- Animating width/height/top, jank on every interaction.
- 600ms elastic bounce on a settings toggle.
- Exit slower than enter; UI feels sticky.
- Parallax/looping motion ignoring reduced-motion.
- "Make it smooth" coded without a spec, then tuned by owner
  correction three or four times; jank masked by longer durations.

## Verify

1. DevTools Performance: transitions show no layout thrash; frame rate holds during overlay enter/exit
2. Measure durations: micro 100–150ms, overlay 150–200ms, surface 200–300ms, exits faster
3. Enable reduced-motion: sliding/zoom/loop gone, fades ≤150ms, progress still visible
4. Interrupt mid-transition (hover off, re-click): reverses cleanly from current position, input never locked
5. Layout-shift test: trigger every animation with content around it; surrounding elements do not move (shift measured, not eyeballed)
6. Spec test: every animation has its one-line spec; profile/record
   on throttled CPU or real device — no dropped frames or long tasks
   during it, interrupt + reverse clean, halfway state correct.
7. Named-effect test: trigger each named effect; it fires only on its real state change, stays in duration bands, label contrast holds through intermediate fill frames, and reduced-motion replaces it with instant state
8. Hierarchy & reveal test: primary focal motion leads while ambient chrome stays still; media cards reveal via `clip-path` without stretching; card-to-detail container transform degrades cleanly to fade under reduced motion.

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Core Web Vitals, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Rules grounded in the WAI-ARIA Authoring Practices Guide, WCAG 2.2 AA, Core Web Vitals, and production frontend practice; additions beyond those standards are marked `[Enhancement]`.
Starred-repo audit merge 2026-12-25, own words: emil interrupt/layout-shift discipline folded into rule 6 (test side in `testing-qa-automation`). Licence not stated in audit brief; no text/code copied.
Audit merge 2026-12-25: Vercel `web-design-guidelines` (MIT, repo README), attributed in `SOURCES.md`; own words, nothing copied.
Leonxlnx `taste-skill` audit 2026-12-25 @bada7b7 (MIT, attributed; own words, nothing copied): merged rule above.
Charles Liu reel, posted 2026-12-28 (named motion vocabulary + `#31` Card 9 tactile `0.97` `:active` / `0.95–0.97` entrance scale, never `scale(0)`). Reel credits David Feldman and Jakub Antalik as inspiration.
Batch 1B additions (2026-12-30): Memorisely shared-element container-transform (`#45` C12), Ania Kubow `clip-path` media card reveal (`#50` C7), Zander 3-layer motion attention hierarchy (`#53` C1) & animated fill mid-frame contrast check (`#69` C12).
