# Mobile keyboard inputs — do and don't

**Do:** Tell the phone what each field wants; the keyboard adapts to the data.

```html
<input type="email" inputmode="email" autocomplete="email" enterkeyhint="next">
<input type="tel" inputmode="tel" autocomplete="tel" enterkeyhint="next">
<input type="text" inputmode="decimal" autocomplete="off" enterkeyhint="done">
<input type="text" inputmode="numeric" autocomplete="one-time-code">
```

**Don't:** Leave every field as plain text, or use `type="number"` for phone/codes/money.

```html
<input type="text" placeholder="Email">
<input type="number" placeholder="Phone">
```

**Why:** The right pad removes key-hunting and wrong characters; `type="number"` adds spinners, accepts E, changes on scroll, and eats leading zeros.

## Calculation fields

**Do:** Ship a calculator keypad (digits, `.`, `+ − × ÷`, `%`, backspace, clear, equals) with live result preview for expression fields like price × qty.

**Don't:** Open the letter keyboard and make users hunt for × and ÷ in symbol pages.

**Why:** No browser offers a calculator keyboard; expression entry on a letter keyboard is slow and error-prone, while a keypad matches the task.

## Bad vs Good

Bad: plain text field for email, `type="number"` for phone — letter keyboard, spinners, lost leading zeros.
Good: declared type + inputmode + autocomplete per field; calculator keypad for expression fields.

## Quick test

1. Tap each field on iOS and Android: email shows @, phone shows pad, money shows decimal point.
2. Calculation field opens keypad, result updates live, typing fallback reachable.
3. Enter key reads next/done/search as appropriate; field and CTA stay above keyboard.
