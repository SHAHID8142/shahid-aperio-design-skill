---
name: booking-calendar
description: Design booking calendars — taken days unpickable, times per day, timezone explicit. Use for appointment or date-time pickers.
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

- **Temporal for date/time when supported (`#62` C3).** Prefer `Temporal` (`PlainDate`, `ZonedDateTime`) explicit immutable date/time types over legacy `Date` arithmetic for booking logic; Baseline Newly Available (live verified Dec 2026: Chrome/Edge 144+, Firefox 139+, Safari 27.3+), so still feature-detect or polyfill when supporting older browsers (reject overstated "every browser natively" claims).
- **Per-day cell pricing & range/month selection (`#68` C3).** When supporting variable pricing, render optional compact per-day rates inside calendar grid cells with clear single/range/month selection states, `tabular-nums`, readable contrast on selected/disabled days, and full keyboard nav (hide or truncate cleanly rather than overflowing narrow 375px viewports).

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
3. No-times-left day shows explicit empty state; 375px calendar (including optional per-day cell pricing and range/month selection) fits cleanly with `tabular-nums`, contrast, and keyboard navigation intact.

## Source

ReUI reel, posted 2026-12-18, extracted 2026-12-19 and rewritten in our own words; see `SOURCES.md` in the repo root. The source promoted a specific component; rules are generalised here with no endorsement. Timezone and licence guidance added as enhancements.
Live MDN/Baseline check (2026-12-30, `#62` C3): updated `Temporal` note to Baseline Newly Available with feature-detection/polyfill boundary; Zander Batch 8 (`#68` C3, 2026-12-30): per-day cell pricing and range/month selection states.
