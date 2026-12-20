---
name: booking-calendar
description: Design booking calendars that work — taken days unpickable, times listed for the chosen day, selection stated in words, timezone explicit, light and dark. Use when building or reviewing appointment booking, scheduling pickers, or date-time selection.
---

# Booking calendar

The purple button is the easy part. The calendar behind it — blocked days, time list, stated selection — is the product.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Appointment, call, class, or rental booking flows.
- Date-time pickers with availability.
- Reviewing calendars that allow impossible bookings.

**Do NOT use when:** general date entry in forms (use `form-inputs`) or event-calendar display without booking.

## Rules

1. **Taken days cannot be picked.** Unavailable dates are visibly disabled and inert — tapping one does nothing, and it must look like nothing will happen.
2. **Times listed for the chosen day.** Picking a day reveals that day's available times; no separate hunt through a time field.
3. **Selection stated in words.** A line says exactly what was picked — day, date, time — before confirming, so mistakes are caught by reading, not by showing up wrong.
4. **Timezone explicit.** Show whose timezone the times are in, especially for remote calls; convert or label, never assume.
5. **Light and dark both designed,** with disabled/selected/today states distinguishable in each (see `color-system`, `status-badges`).
6. **Prefer a proven component to a from-scratch build** when one fits the stack; booking logic (blocking, listing, confirming) is where hand-rolled calendars fail. Verify licence and accessibility before adopting.

- [Enhancement] Calendar grid uses `role="grid"`, arrow-key navigation, and `aria-selected` on the chosen day.

- **Temporal for date/time when supported.** Prefer the Temporal API's explicit date/time types over legacy Date arithmetic for booking logic; feature-detect and fall back, checking browser support before production (merged from Html Css Js Developers JS-2026 reel, 2026-12-18; rest of that reel skipped as language features, not UI rules).

## Checklist

- [ ] Unavailable days disabled and visibly inert
- [ ] Available times listed per chosen day
- [ ] Chosen slot stated in words before confirm
- [ ] Timezone labelled with the times
- [ ] States distinguishable in light and dark

## Anti-patterns

- Taken days selectable, error only after submitting.
- Date picked in one place, time typed blind in another.
- No summary of what was booked until after confirmation.
- Times with no timezone for a cross-region call.

## Verify

1. Taken day cannot be selected by mouse, touch, or keyboard; disabled state visible in light and dark
2. Pick day → times list → summary line states day/date/time/timezone before confirm
3. No-times-left day shows explicit empty state; 375px calendar fits without horizontal scroll

## Source

ReUI reel, posted 2026-12-18, extracted 2026-12-19 and rewritten in our own words; see `SOURCES.md` in the repo root. The source promoted a specific component; rules are generalised here with no endorsement. Timezone and licence guidance added as enhancements.
