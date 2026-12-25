# Combobox and date picker — do and don't

## Rules

**Do:** Use a native select/radios for short fixed lists, and a
combobox only when the list is long or searchable.
**Don't:** Replace a 5-option select with a custom dropdown for
looks.
**Why:** The native control is keyboard-, screen-reader-, and
mobile-correct for free; every custom control must re-earn that.

**Do:** Implement the ARIA combobox pattern — `role="combobox"`,
`aria-expanded`, `aria-controls`, listbox/options with
`aria-selected` — with one consistent focus model.
**Don't:** Build clickable `div`s that look like a dropdown.
**Why:** Looks are not semantics; without the pattern a screen
reader announces a text box and silence where the options are.

**Do:** Support the full keyboard: arrows, Home/End, PageUp/
PageDown, Enter to choose, Escape to close and restore the
previous value, Tab to leave without half-choosing.
**Don't:** Require a mouse, or let Escape erase what was typed.
**Why:** Keyboard users are not an edge case to patch later;
losing typed text on Escape punishes the safest key on the board.

**Do:** Filter forgivingly (case/accent-insensitive, matched
part highlighted) and show an explicit "No matches for 'xyz'".
**Don't:** Show an empty box, or keep yesterday's list when
nothing matches.
**Why:** An empty box reads as "broken"; a stale list lets users
pick a value that does not match what they typed.

**Do:** Debounce async fetching, ignore out-of-order replies,
keep list height stable while loading, preserve typed text on
error with a retry.
**Don't:** Let a slow reply for "ab" overwrite results for "abc".
**Why:** Stale-result races pick the wrong customer/product —
a data error created purely by network timing.

**Do:** State whether free text is allowed; if must-pick,
validate with typed text preserved and an error naming the fix.
**Don't:** Silently clear an unmatched value on blur.
**Why:** Silent clearing makes users retype and guess; preserved
text plus a named fix lets them correct in seconds.

**Do:** Show multi-select choices as labelled, keyboard-removable
chips and mark already-chosen options in the list.
**Don't:** Hide chosen values inside a count ("3 selected") with
no way to see or remove one.
**Why:** What cannot be seen cannot be checked; duplicate picks
and mystery selections follow.

**Do:** Store date-only values as ISO dates with no timezone
conversion; display in the user's locale and echo the parsed
date back in words.
**Don't:** Store a picked day as a midnight timestamp.
**Why:** Midnight UTC is still yesterday in Dhaka's morning and
tomorrow elsewhere — birthdays and booking days shift by a day.

**Do:** Always allow typing the date in a stated format with an
example hint; reject impossible dates (31 Feb) with the text
preserved.
**Don't:** Force calendar-only picking for a known date, or roll
31 Feb over to 3 Mar.
**Why:** Typing a known birth date beats paging back 30 years;
silent rollover books the wrong day with total confidence.

**Do:** Give disabled/out-of-range dates a reachable reason, by
mouse, keyboard, and typed entry alike; stop month navigation
at the bounds.
**Don't:** Grey out days with no explanation and a generic
"invalid date" for typing one.
**Why:** Unexplained refusal reads as a bug; a reason ("Closed
Sundays") turns it into information.

**Do:** Range picking in two announced steps with preview, a
stated end-before-start rule, and the final range restated in
words with day count.
**Don't:** Allow a silently inverted range.
**Why:** An inverted range passes casual inspection and fails
at checkout, delivery, or the hotel desk.

**Do:** Popover that fits 375px, never traps focus, closes on
Escape/outside click, and returns focus to the input.
**Don't:** A modal-like calendar that shifts layout and strands
focus at the top of the page.
**Why:** Losing your place after picking a date makes a long
form feel broken even when every value is correct.

## Bad vs Good

Bad — div soup, mouse-only, timestamp date:

```html
<div class="dropdown" onclick="toggle()">Choose customer</div>
<div class="options"><div onclick="pick(7)">Rahim Traders</div></div>
<input type="text" placeholder="Date"> <!-- stored as midnight UTC -->
```

Good — pattern, keyboard, date-only value:

```html
<label for="customer">Customer</label>
<input id="customer" role="combobox" aria-expanded="false"
  aria-controls="customer-list" aria-autocomplete="list"
  aria-describedby="customer-hint">
<p id="customer-hint">Type to search, arrow keys to choose.</p>
<ul id="customer-list" role="listbox" hidden>
  <li role="option" aria-selected="false">Rahim Traders</li>
</ul>

<label for="delivery">Delivery date</label>
<input id="delivery" inputmode="numeric"
  aria-describedby="delivery-hint" value="15/06/2026">
<p id="delivery-hint">Format DD/MM/YYYY. Closed Sundays.
  Chosen: Monday, 15 June 2026.</p> <!-- submits 2026-06-15 -->
```

## Quick test

1. Keyboard only: open, filter, arrow, Enter, reopen, Escape —
   previous value restored, focus visible throughout.
2. Type a no-match string: explicit no-matches message, no
   stale options.
3. Throttle the network and type fast: results match the final
   text only.
4. Pick a date, switch timezone, reload: same calendar day.
5. Type 31 Feb and a disabled Sunday: specific errors, text kept.
6. At 375px: popover fits, no horizontal scroll, focus returns
   to the input on close.
