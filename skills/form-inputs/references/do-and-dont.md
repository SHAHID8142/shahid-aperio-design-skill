# Reference: Form inputs — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Label outside the field, always visible.

**Do:** A placeholder disappears the moment typing starts, so it is not a label.

**Don't:** Placeholder doing the label's job.

**Why:** The component users touch most is often the one that looks cheapest. Six numbers fix it. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 2. 44px tall, 16px text.

**Do:** Below 16px, Safari on iPhone zooms the whole page on focus; 44px is a comfortable tap target.

**Don't:** 14px input text triggering iOS zoom on every tap.

**Why:** The component users touch most is often the one that looks cheapest. Six numbers fix it. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 3. Real focus ring.

**Do:** About 2px in the accent colour with an offset. A border that only changes shade is easy to miss, especially by keyboard.

**Don't:** Focus shown only by a slightly darker border.

**Why:** The component users touch most is often the one that looks cheapest. Six numbers fix it. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 4. Border at 3:1 at rest.

**Do:** A field users cannot see will not get clicked (see `color-system`).

**Don't:** Red border and error while the user is still typing.

**Why:** The component users touch most is often the one that looks cheapest. Six numbers fix it. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 5. Errors after blur, under the field, with an icon.

**Do:** The border turns red only after the user leaves the field, never while typing. Error text says how to fix it and is linked for assistive technology.

**Don't:** Email field with a plain text keyboard and no autofill.

**Why:** The component users touch most is often the one that looks cheapest. Six numbers fix it. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 6. Right type and autocomplete.

**Do:** `type=email`, `autocomplete=one-time-code`, and friends: the keyboard and autofill do half the work.

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** The component users touch most is often the one that looks cheapest. Six numbers fix it. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 7. Help text before errors.

**Do:** Format hints (for example date order) sit under the field before anything goes wrong, close to the field they describe (see `whitespace-proximity`).

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** The component users touch most is often the one that looks cheapest. Six numbers fix it. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## Quick test

Tab through the form: every field shows a clear focus ring. Tap each field on a phone: no page zoom, correct keyboard. Submit invalid data: errors appear after blur, under fields, readable by screen reader.

## Bad vs Good

**Bad:**

```html
<input placeholder="Email">
```

**Good:**

```html
<label for="email">Email</label><input id="email" type="email" autocomplete="email">
```

**Why the bad pattern fails:** A placeholder label disappears on typing, leaving users guessing what they filled.

## Merged: form mistakes (Design Motion, 2026-10-14)

**Do:** Keep labels visible or floating; validate on blur and clear on keystroke; style `:autofill` to match the surface; use `inputmode="numeric"` for codes.

**Don't:** Placeholder-only labels, first-keystroke errors, default pale-blue autofill blocks, `type="number"` for codes.

**Why:** Each mistake punishes the user mid-task — forgotten fields, premature scolding, broken dark surfaces, and mangled codes with lost leading zeros.

## Merged: floating label input (Ania Kubow, 2026-11-17)

**Do:** Float-and-shrink label on focus-within, centre-grow underline, persistent readable label when filled.

**Don't:** Placeholder-as-label, label disappearing after typing, animation as the only focus cue.

**Why:** The motion is delightful; losing the label costs memory and accessibility.

## External audit additions (2026-12-20)

**Do:** Apply the [U33/U34] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.

## Merged: dropdown overuse (Memorisely, 2026-11-02)

**Do:** Visible options for small sets, dropdown only when count/space demands, combobox for searchable lists.

**Don't:** Dropdown for 2–5 options users must compare.

**Why:** Hidden options cost a click and memory; visible options compare at a glance.
