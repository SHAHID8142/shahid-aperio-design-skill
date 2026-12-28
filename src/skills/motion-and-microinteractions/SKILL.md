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
6. **Interruptible + tactile; no layout shift (emil merge).** Hover-off or re-click mid-transition reverses cleanly from its current position, never snaps, restarts, or locks input; subtle `:active` press feedback. Animation never moves surrounding layout: reserve space for entering content, animate transform/opacity over layout properties, and treat motion-caused shift as a defect measured like CLS.
7. **Never gate function behind entrance theatre.** No slow staggered page-load animations blocking reading/navigation on functional app screens.
8. [Enhancement] Motion tokens named by purpose (`--motion-micro`, `--motion-overlay`, `--motion-surface`) with easing tokens paired.

- **Transition vs animation: trigger decides.** A transition waits for hover/click/class change and goes A→B once and back; an animation starts on its own, loops, and moves through keyframe steps. Hover means transition; spinner/loader means animation (merged from Html Css Js Developers reel, 2026-12-09, caption-extracted).

- **Scroll-driven animations and view transitions are CSS-native now.** Progress bars tied to scroll position and page-change transitions without JS libraries (merged from Html Css Js Developers CSS-2026 reel, 2026-12-13). [Enhancement] Support is uneven (scroll-driven animations and view transitions not yet in every engine): feature-detect with `@supports` and keep the no-animation fallback fully usable; reduced-motion rules still apply.

- **Five small motions make a panel feel alive.** Hover fade on rows (background transition ~200ms), toggle knob slide (~250ms transform), slight overshoot easing for tactile controls (`cubic-bezier(0.34, 1.56, 0.64, 1)`), staggered entrance (fade-up ~400ms, ~80ms stagger), and a saving pulse (opacity ~0.6 at midpoint, 1s) so work-in-progress is visible. Animate transform/opacity only (merged from Devpulseco reel, date not visible, on-screen extracted).

- **`scroll-behavior: smooth` for anchor glides — reduced-motion gated.** Anchor links glide instead of jumping, but only inside `@media (prefers-reduced-motion: no-preference)` (merged from Html Css Js Developers reel, 2026-12-13, which itself flagged reduced motion).

**External audit additions (2026-12-20):**
- [U7/U11/U36/U37/U47] Content visible with JS off — reveal-hidden states only under a JS-added class; entrance capped at one reveal, stagger ≤6 items at 40–60ms, rise 6–12px, ≤3 motion primitives per page, loops pause offscreen/hidden; hover is one signal — no identical lift/scale on every card, no image zoom on hover, no hover on non-interactive elements, hover never moves neighbours; no parallax, custom cursor, or pulsing dot in utility/app UI (one scoped showcase effect on a marketing surface may use the `image-code-treatments` catalogue with its static fallback), infinite loops only for loaders/one ≤4s/one ambient ≥8s, scroll choreography one pattern with static end-state default; no flashing above threshold, reduced-motion keeps a meaningful state alternative instead of a global kill.

- **Premium micro-motion set.** Pulse to confirm success (feel it, don't just say "saved"); expand the same element instead of swapping it so the eye never loses it; cross-fade icons with blur (hard swap reads as glitch); rubber-band past scroll edges (hard stop feels broken); mask/wipe reveals over plain fades; stage focus by dimming the rest; animation budget falls as frequency of use rises (merged from Heyyali reel, 2026-12-18, transcript-extracted).


**Pull-to-refresh (merged from Design Motion reel, posted 2026-08-13, on-screen text read 2026-12-24; no numeric thresholds returned).** Refresh triggers only after the pull passes a clear threshold; the pull has resistance so the gesture feels weighted; the stretched state hands off directly into the loading indicator as one continuous motion; haptic feedback fires at the threshold, before release; on return, a small overshoot then settle; the list never freezes during refresh — scrolling stays live. Framing: a pull is a promise, the gesture commits the app to actually refreshing. [Enhancement] Provide a non-gesture refresh path (button/menu) and an error state when refresh fails; respect reduced-motion by removing overshoot; guard against a second pull while already refreshing. Gesture mechanics: `gesture-and-drag-controls`.

**Six confirmation micro-interactions (merged from Motion Ui Interface reel, posted 2026-11-04, caption read 2026-12-25; no transcript returned, on-screen motion not read).** Small moments carry perceived quality: (1) add-to-cart item arcs toward the cart and the badge bumps on arrival; (2) submit control morphs pill → spinner → tick as one continuous shape; (3) list rows arrive staggered; (4) swipe-dismiss follows the finger with a slight tilt, then flicks away; (5) card flip turns through with a small lift at the midpoint; (6) notification bell swings and settles. [Enhancement] Guardrails, because the reel's showcase numbers clash with the rules above: the 500ms flight and 760ms bell exceed the ≤400ms routine band, so treat them as rare confirmation moments, never routine feedback, and shorten on frequent actions; never animate the submit pill's width (260→64px in the reel) — morph with `transform`/`clip-path` and fade the label, per rule 1 and `button-rules`; stagger stays ≤6 rows at 40–60ms (the reel's 70ms is a ceiling, not a target) and never gates reading; swipe tilt/flip lift are transform-only, interruptible, with a non-gesture path (`gesture-and-drag-controls`); badge bump and tick fire only on confirmed success, not on tap; reduced motion replaces flight/swing/flip with an instant badge/tick/state change. Pick at most one signature confirmation per surface; stacking all six is theatre.
- **Named motion vocabulary — ask by name, apply by job (Charles Liu reel, posted 2026-12-28).** Naming the effect ("give this toggle an overshoot") gets the intended motion from an agent faster than describing physics. Vocabulary: velocity-lean drag (dragged item tilts more the faster it moves), flipping chevron (disclosure arrow rotates as panel opens), morphing icon (menu↔close shapes transform, not swap), overshoot toggle (knob passes then settles — already rule above), stacking banners (new banner on top, older shrinks/fades behind), diagonal badge pop (badge slides from corner + pops, host icon still), ease-out resize (fast start, slow settle — rule 3), reasoning scroll (streaming AI text advances in small steps, edges fade), dot-reveal loading (dots blink out of sync, content fades in). [Enhancement] Guardrails: hue-rotation rainbow cycling from the reel is decoration only — never on text/controls, never looping in utility UI, contrast holds at every hue, reduced-motion stops it; velocity lean is transform-only, capped, settles flat on drop, non-drag path exists (`gesture-and-drag-controls`); stacking banners cap visible stack, older ones stay reachable/dismissible (`toast-feedback`); badge pop fires only on real new count; dot-reveal is a loading state, not a skeleton replacement (`perceived-performance`); every named effect still obeys duration bands + reduced-motion rule 5. Pick names to communicate, not to stack effects.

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
7. Named-effect test: trigger each named effect; it fires only on its real state change, stays in duration bands, and reduced-motion replaces it with instant state

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Core Web Vitals, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Rules grounded in the WAI-ARIA Authoring Practices Guide, WCAG 2.2 AA, Core Web Vitals, and production frontend practice; additions beyond those standards are marked `[Enhancement]`.
Starred-repo audit merge 2026-12-25, own words: emil interrupt/layout-shift discipline folded into rule 6 (test side in `testing-qa-automation`). Licence not stated in audit brief; no text/code copied.
Audit merge 2026-12-25: Vercel `web-design-guidelines` (MIT, repo README), attributed in `SOURCES.md`; own words, nothing copied.
Leonxlnx `taste-skill` audit 2026-12-25 @bada7b7 (MIT, attributed; own words, nothing copied): merged rule above.
Charles Liu reel, posted 2026-12-28 (caption + full transcript read via connector; on-screen text not separately read): named motion vocabulary merged above; hue-rotation guardrails [Enhancement]. Reel credits David Feldman and Jakub Antalik as inspiration.
