---
name: mobile-keyboard-inputs
description: Match phone keyboards to each field, email, phone, decimal, or calculator. Use when building mobile forms, checkout, or login.
---

# Mobile keyboard inputs

On mobile the keyboard is half the input. The field must tell the phone what kind of data it wants, so the right keys appear: @ and . for email, digits for phone, decimal point for money, operators for calculation.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Any form used on a phone: login, signup, checkout, payment, search, settings, data entry.
- Fields for email, phone, money, quantity, codes, dates, URLs, or calculation.
- Reviewing a form where every field opens the same full letter keyboard.

**Do NOT use when:** desktop-only admin tools with no mobile use, or styling the field itself (use `form-inputs`).

## Rules

1. **Declare the data kind on every field.** Combine `type`, `inputmode`, and `autocomplete`; the browser picks the keyboard from these, never from the label text.
2. **Email gets the email keyboard.** `type="email" inputmode="email" autocomplete="email"` shows @ and .com keys and offers saved addresses.
3. **Phone gets the phone pad.** `type="tel" inputmode="tel" autocomplete="tel"` shows digits, +, *, # — never the letter keyboard.
4. **Money and decimals get the decimal pad.** `inputmode="decimal"` shows digits with a decimal point; keep `type="text"` so formatting, commas, and currency symbols stay under your control.
5. **Whole numbers and codes get the numeric pad.** `inputmode="numeric"` for quantity, PIN, OTP, postal code; codes stay text so leading zeros survive (see `form-inputs`).
6. **Calculation fields get a calculator keypad.** Browsers have no calculator keyboard, so a field that accepts expressions (price × qty, discount %, measurements) ships its own keypad: digits, `.`, `+ − × ÷`, `%`, backspace, clear, equals — large keys, live result preview, and the system keyboard suppressed only while the keypad is open, with a visible way back to typing.
7. **Search and URL get their keyboards.** `type="search" enterkeyhint="search"`, `type="url" inputmode="url"` with / and . keys.
8. **Set the enter key label.** `enterkeyhint` = `next` between fields, `done`/`go`/`send`/`search` on the last action, so the keyboard's corner key says what happens.
9. **Autofill does half the typing.** Correct `autocomplete` tokens (`email`, `tel`, `one-time-code`, `cc-number`, `postal-code`, `username`, `current-password`) let the phone fill the field in one tap.
10. **Never use `type="number"` for codes, phone, or money.** Spinners, letter E, scroll-changing values, and lost leading zeros; use `inputmode` on a text field instead.
11. **Keyboard must not bury the field.** Focused field and its error stay visible above the keyboard; use scroll-margin / visual-viewport aware layout, and the primary action stays reachable (see `mobile-layout`).
12. **Test on a real phone keyboard.** iOS and Android differ (decimal separator, @ placement); verify each field opens the intended pad on both.

- [Enhancement] Suppress autocapitalize/autocorrect on email, username, code, and URL fields (`autocapitalize="none" autocorrect="off" spellcheck="false"`).

- **IME composition Enter is not submit (ui-ux-pro-max merge).**
  For custom Enter shortcuts, guard composition first
  (`isComposing`/keyCode 229): the Enter that confirms a composed
  character (Bangla, CJK, accented input) must never submit, send,
  or advance the form. Keep newline/modifier policy explicit and
  always provide a visible submit button so composition users are
  not trapped.

## Anti-patterns

- `type="number"` for OTP, phone, or money: spinners, letter E, leading zeros lost.
- Email field opening the letter keyboard with no @ key; phone field with no tel pad.
- Missing `autocomplete` tokens, so OTP codes cannot autofill and addresses cannot be offered.
- Keyboard burying the focused field, its error, or the submit action; dismissing it loses typed data.
- Autocorrect mangling email, username, and code fields; enter key labelled return when it searches or sends.

## Verify

1. Tap each field on iOS and Android: email shows @ keys, phone shows phone pad, money shows decimal pad, codes show numeric pad.
2. Calculation field opens the calculator keypad, result previews live, and typing fallback is reachable.
3. Enter key label matches next/done/search/send; focused field, error, and primary action stay visible above the keyboard.
4. Autofill offers saved email/phone/code in one tap; no field uses `type="number"` for codes, phone, or money.

## Source

Owner request from Shahidul, 2026-12-24: the phone keyboard should adapt to the input field's function. Standards-based rules (HTML inputmode/enterkeyhint/autocomplete) written for this skill.

## Checklist

1. Every field declares type + inputmode + autocomplete matching its data.
2. Email shows @ keyboard, phone shows phone pad, money shows decimal pad.
3. Calculation fields open a calculator keypad with live result and a way back to typing.
4. Enter key label matches the action (next/done/search/send).
5. No `type="number"` on codes, phone, or money; leading zeros preserved.
6. Focused field, error, and primary action visible above the keyboard on iOS and Android.
nextlevelbuilder `ui-ux-pro-max-skill` audit 2026-12-25 @ec6f956 (MIT, attributed; own words, nothing copied): merged rule above.
