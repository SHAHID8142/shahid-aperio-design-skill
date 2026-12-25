---
name: combobox-date-picker
description: Accessible combobox and date-picker components — ARIA pattern, full keyboard support, async option loading, typed date entry with calendar, constraints and timezone-safe values. Use when building searchable selects, autocomplete fields, or date and date-range inputs.
---

# Combobox and date picker

Tier 2 Components skill. The failure this prevents: a dropdown
that only works with a mouse, a date field that rejects the date
the user typed, a calendar that silently shifts a birthday by
one day across timezones, and an async list that shows results
for the previous keystroke. These two controls look simple and
fail in more ways than almost any other component — the pattern,
keyboard, and value rules below are the component.

For the explained do / don't version — how to design it and how not
to, with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- Searchable select/autocomplete over a list too long to scan
  (countries, customers, products, tags), single or multi-select.
- Date or date-range entry: typed input plus calendar popover,
  with min/max or disabled dates.
- Reviewing a custom dropdown/calendar for keyboard or screen-
  reader breakage.

**Do NOT use when:** a short fixed list fits a native select or
radio group (`form-inputs` — simpler is more accessible);
booking slots with availability and times (`booking-calendar`);
action menus (`menus-and-popovers` — menus do actions, comboboxes
choose values); global command launcher (`command-palette`);
whole-form layout and submit errors (`form-flows-and-validation`);
search ranking/results pages (`search-ux-deep`).

## Rules

1. **Earn the complexity.** Under roughly a dozen fixed options:
   native `<select>`, radios, or checkboxes. A combobox exists
   for long/searchable lists; a calendar popover exists to help
   choose, never to forbid typing. [Enhancement] If the user
   knows the value (their birth date, a known code), typed entry
   is primary and the picker is the helper — never the reverse.
2. **Follow the ARIA combobox pattern exactly.** Input with
   `role="combobox"`, `aria-expanded`, `aria-controls` pointing
   at the listbox, `aria-autocomplete` matching behaviour
   (`list` for filter-only); options with `role="option"` and
   `aria-selected`. [Enhancement] Pick one focus model and keep
   it: focus stays in the input with `aria-activedescendant`
   naming the highlighted option, or focus moves into the list —
   mixing models mid-interaction strands screen-reader users.
   Prefer a proven accessible component/library over hand-rolling;
   verify its pattern before adopting (see `booking-calendar`).
3. **Full keyboard, no mouse required.** Combobox: type to
   filter, ArrowUp/Down move highlight (wrapping or stopping —
   stated and consistent), Home/End jump, PageUp/PageDown move
   by a page in long lists, Enter chooses highlighted, Escape
   closes and restores the previous value, Tab closes and moves
   on without choosing a half-highlighted option. Calendar grid:
   arrows move by day/week, PageUp/PageDown by month (with Shift
   by year where supported), Home/End to week bounds, Enter/Space
   selects, Escape closes returning focus to the input.
   (See `keyboard-and-focus-system`.)
4. **Filtering is forgiving and honest.** Match case- and
   accent-insensitively, match on the words users type (name,
   code, synonym), highlight the matched part without breaking
   the option's accessible name. No results shows an explicit
   "No matches for 'xyz'" state — never an empty box, never
   silently keeping the previous list. [Enhancement] Keep the
   highlight on a sensible option as the list shrinks; if the
   highlighted option disappears, move to the first match and
   announce it, do not leave a phantom selection.
5. **Async options: debounce, cancel, never show stale.** Debounce
   typing, abort or ignore out-of-order responses (a slow reply
   for "ab" must not overwrite results for "abc"), show a loading
   state that does not collapse the list height, and an error
   state with retry that preserves what the user typed.
   [Enhancement] Announce result counts politely to screen
   readers ("5 suggestions available") via a live region, without
   reading the whole list aloud.
6. **Free text vs must-pick is stated and enforced kindly.** If
   only listed values are valid, say so in the hint, validate on
   blur/submit with the typed text preserved and an error that
   names the fix ("Choose a customer from the list") — never
   silently clear the field. If free text is allowed, choosing a
   suggestion is a shortcut, not a requirement, and the value
   submits as typed.
7. **Multi-select stays visible and removable.** Chosen values
   render as chips/tags inside or beside the field, each with a
   labelled remove button reachable by keyboard (Backspace in an
   empty input removes the last only if that is announced and
   undoable-by-retyping is obvious). Already-chosen options are
   marked/disabled in the list, not selectable twice.
8. **Date value is a date, not a timestamp.** Store and submit
   date-only values as an unambiguous date (ISO `YYYY-MM-DD`)
   with no timezone conversion — a picked 14 June is 14 June in
   every timezone. Only date-*time* values carry timezone, and
   then it is labelled (see `booking-calendar`). [Enhancement]
   Display format follows the user's locale, but the submitted
   value never depends on display parsing; ambiguous typed input
   (03/04) is interpreted by the stated locale format shown in
   the hint, and the parsed date is echoed back in words.
9. **Typed entry always works.** The date input accepts typing
   in the stated format, validates real calendar dates (31 Feb
   is an error, not a rollover to 3 Mar), preserves invalid text
   for correction, and explains the expected format with an
   example in the hint — not only in a placeholder that vanishes.
10. **Constraints explain themselves.** Min/max and disabled dates
    are visibly disabled *and* the reason is reachable ("Closed
    Sundays", "Bookings open 30 days ahead") — in the hint, an
    aria description, or on attempted selection. Typing a
    disabled/out-of-range date gives the same explanation, not a
    generic "invalid". Month navigation stops at the bounds
    instead of paging into emptiness.
11. **Range picking is two clear steps.** First pick sets start
    and is announced ("Start 14 June — now pick the end date");
    hovering/focusing previews the range; picking an end before
    the start swaps or restarts by a stated rule, never produces
    an inverted silent range. The chosen range is restated in
    words with night/day count where relevant, and both dates
    remain individually typeable/editable.
12. **Popover behaviour respects the page.** Opens without
    shifting layout, flips/shifts to stay in viewport, closes on
    Escape/outside click/selection, returns focus to the input,
    and never traps focus like a modal. On small screens it fits
    375px without horizontal scroll, targets are touch-sized,
    and the on-screen keyboard type matches the field (see
    `mobile-keyboard-inputs`). [Enhancement] Consider the native
    date input on mobile where the design allows — platform
    pickers beat custom calendars for known-date entry.
13. **Long lists stay fast.** Virtualise or cap rendered options
    for very long lists while keeping keyboard/aria positions
    truthful (`aria-setsize`/`aria-posinset` where virtualised);
    group options with labelled group headings when categories
    help scanning. Selecting never auto-submits the form or
    navigates away unless that is the stated job of the field.

## Anti-patterns

- Custom dropdown for 5 options; native select replaced for looks.
- Mouse-only: no arrow keys, Escape loses the typed value.
- `div` soup with click handlers and no combobox/listbox roles.
- Async results overwriting newer typing; empty box for no matches.
- Invalid typed value silently cleared instead of preserved + explained.
- Date stored as midnight timestamp, shifting a day by timezone.
- Calendar-only entry for a known date; typed format unstated.
- Disabled dates with no reason; range that can invert silently.
- Popover traps focus, overflows 375px, or shifts the page layout.
- Selecting an option auto-submits or navigates unexpectedly.

## Checklist

- [ ] Combobox only where list is long/searchable; native otherwise
- [ ] ARIA combobox/listbox pattern with one consistent focus model
- [ ] Full keyboard: arrows, Home/End, Enter, Escape restores, Tab exits
- [ ] Forgiving filter, match highlight, explicit no-matches state
- [ ] Async: debounced, stale replies ignored, loading/error states
- [ ] Must-pick vs free-text stated; invalid text preserved + explained
- [ ] Multi-select chips visible, keyboard-removable, no duplicates
- [ ] Date-only value timezone-safe; display locale, submit ISO
- [ ] Typed entry works; impossible dates error without rollover
- [ ] Min/max/disabled dates carry a reachable reason
- [ ] Range: announced steps, preview, restated in words
- [ ] Popover: no layout shift/trap, focus returns, fits 375px

## Verify

1. Keyboard-only test: complete both controls end to end —
   open, filter/navigate, choose, Escape-restore, Tab away —
   with visible focus/highlight at every step.
2. Screen-reader pass: expanded state, highlighted option,
   result count, chosen value, and constraint reasons announced.
3. Async test: type fast on a throttled connection — results
   always match the current text, never an earlier keystroke.
4. Date test: pick/type 14 June, change device timezone, reload —
   still 14 June; type 31 Feb — clear error, text preserved.
5. Constraint/range test: disabled date explains why by mouse,
   keyboard, and typing; end-before-start follows the stated
   rule and the range restates in words.
6. Mobile test: 375px, touch targets reachable, no horizontal
   scroll, keyboard type matches the field.

## Source

Owner request 2026-12-25 big-fixes: add the missing process and
backend skills SADS lacked, with standards-based rules. ARIA
combobox pattern, focus-model, live-region, virtualisation, and
native-mobile-picker specifics marked [Enhancement] follow the
WAI-ARIA Authoring Practices and WCAG-class guidance; verify the
chosen component library against that pattern before adopting.
No source creator is quoted.
