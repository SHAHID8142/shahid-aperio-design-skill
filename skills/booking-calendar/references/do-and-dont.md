# Reference: Booking calendar — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Taken days cannot be picked.

**Do:** Unavailable dates are visibly disabled and inert — tapping one does nothing, and it must look like nothing will happen.

**Don't:** Taken days selectable, error only after submitting.

**Why:** The purple button is the easy part. The calendar behind it — blocked days, time list, stated selection — is the product. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Times listed for the chosen day.

**Do:** Picking a day reveals that day's available times; no separate hunt through a time field.

**Don't:** Date picked in one place, time typed blind in another.

**Why:** The purple button is the easy part. The calendar behind it — blocked days, time list, stated selection — is the product. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Selection stated in words.

**Do:** A line says exactly what was picked — day, date, time — before confirming, so mistakes are caught by reading, not by showing up wrong.

**Don't:** No summary of what was booked until after confirmation.

**Why:** The purple button is the easy part. The calendar behind it — blocked days, time list, stated selection — is the product. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Timezone explicit.

**Do:** Show whose timezone the times are in, especially for remote calls; convert or label, never assume.

**Don't:** Times with no timezone for a cross-region call.

**Why:** The purple button is the easy part. The calendar behind it — blocked days, time list, stated selection — is the product. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Light and dark both designed,

**Do:** with disabled/selected/today states distinguishable in each (see `color-system`, `status-badges`).

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** The purple button is the easy part. The calendar behind it — blocked days, time list, stated selection — is the product. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 6. Prefer a proven component to a from-scratch build

**Do:** when one fits the stack; booking logic (blocking, listing, confirming) is where hand-rolled calendars fail. Verify licence and accessibility before adopting.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** The purple button is the easy part. The calendar behind it — blocked days, time list, stated selection — is the product. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Quick test

Try to book a taken day: impossible. Pick a day and time: the summary line matches exactly. Switch theme and timezone context: states and times remain unambiguous.

## Bad vs Good

**Bad:**

```html
<button class="day taken">14</button> <!-- still clickable -->
```

**Good:**

```html
<button class="day" disabled aria-disabled="true">14</button>
```

**Why the bad pattern fails:** A selectable taken day fails only after submission, wasting the whole flow.
