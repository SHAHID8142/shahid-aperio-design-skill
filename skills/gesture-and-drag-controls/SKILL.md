---
name: gesture-and-drag-controls
description: Build custom drag, slider, and scrub controls that survive interrupted gestures — pointer capture loss, cancellation, second pointers, and scroll-axis conflicts. Use when building custom sliders, drag handles, or scrubbers.
---

# Gesture and drag controls

Build custom drag, slider, and scrub controls that survive interrupted gestures — pointer capture loss, cancellation, second pointers, and scroll-axis conflicts..

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Custom sliders, drag handles, timeline scrubbers.

**Do NOT use when:** Standard inputs (`form-inputs`) or list reorder alone (`table-row-actions`).

## Rules

1. **Handle cancellation.** pointercancel, lost capture, and release outside all end the gesture cleanly and restore a usable state.
2. **Second pointer ignored.** A second touch during a drag never hijacks or resets the value.
3. **Respect the scroll axis.** Vertical page scroll over a horizontal control still scrolls; use touch-action deliberately.
4. **Keyboard parity.** Arrow keys adjust by a stated step, Home/End reach extremes, value announced to assistive tech.
5. **Value survives interruption.** Mid-drag value is either committed or reverted by a stated rule, never left half-applied.

6. [Enhancement] State the check result in handoff with the measured value, not an adjective.


- **Pull-to-refresh mechanics (merged from Design Motion reel, posted 2026-08-13):** threshold line before commit, resistance during pull, haptic at threshold, stretched-to-loading handoff without a jump, overshoot-settle on return, list never frozen. Motion framing in `motion-and-microinteractions`; [Enhancement] keep a button alternative for non-touch and reduced-motion users.


- **Dismiss by velocity (merged from Design Motion reel, posted 2026-10-03):** sheet dismiss reads flick speed first — velocity above threshold closes from anywhere; a slow drag must pass 50% distance. Distance-only dismiss feels stuck. Container rules in `modals-and-drawers`.


**Board drag decisions (merged from Design Motion reel, posted 2026-09-29, caption + browser watch 2026-12-24; cards 03/05 not frozen cleanly, narration complete).** One drag, five decisions. The drag preview lifts: scale about 1.03, deeper shadow, slight tilt (about 3°) signals "in your hand"; flat means not grabbed. The drop placeholder is exactly the card's size: the column opens once and nothing else moves — a thin line placeholder makes cards below jump on landing. Work-in-progress limits live on the column header (for example 4/4); hitting the limit turns the header amber, so the board says stop before a manager does. Finished columns collapse to a vertical label with a count; horizontal scroll is the failure mode — scrolling sideways means the board was lost. Swimlanes before a second board: split rows by team or priority over the same columns and flow; two boards means two truths. [Enhancement] Every drag outcome needs a non-drag path (menu/keyboard move) and the limit state must not be colour alone.

## Checklist

- [ ] Handle cancellation
- [ ] Second pointer ignored
- [ ] Respect the scroll axis
- [ ] Keyboard parity
- [ ] Value survives interruption

## Anti-patterns

- Drag that sticks after releasing outside the element.
- Control trapping page scroll on touch.

## Verify

1. Drag, scroll across, release outside, drag again — still works.
2. Keyboard-only adjustment reaches both extremes.
3. Handoff names the measured result for each check above.

## Source

Gap-audit adoption 2026-12-20, inspired by Impeccable (Apache-2.0) — gap-audit inspiration, rewritten; no endorsement. Rules rewritten in
SADS measurable format; no external text copied.
