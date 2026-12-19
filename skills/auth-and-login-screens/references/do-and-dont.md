# Reference: Auth and login screens — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, and production UI practice (2026-12-20), not from a reel.

## 1. Password managers native.

**Do:** Semantic `<form>`, exact `autocomplete` (`username`, `email`, `current-password`, `new-password`, `one-time-code`). Never block paste on password/confirm/OTP (see `form-inputs`).

**Don't:** Paste blocked on password field.

**Why:** Password managers welcome, paste never blocked, errors helpful without enumerating accounts.

## 2. Show/hide toggle.

**Do:** `<button type="button" aria-pressed aria-label="Show password">`, ≥44px touch; never permanently hidden with no peek.

**Don't:** "No account with that email" enumeration leak.

**Why:** Password managers welcome, paste never blocked, errors helpful without enumerating accounts.

## 3. Requirements upfront.

**Do:** Password rules under the field on sign-up/reset, updating live as satisfied — never hidden rules revealed by rejection.

**Don't:** OTP boxes that reject pasted codes.

**Why:** Password managers welcome, paste never blocked, errors helpful without enumerating accounts.

## 4. No account enumeration.

**Do:** "Email or password is incorrect"; "If an account exists for that email, we sent a reset link." Forgot-password visible, email not retyped.

**Don't:** Hidden password rules revealed after submit.

**Why:** Password managers welcome, paste never blocked, errors helpful without enumerating accounts.

## 5. Effortless OTP.

**Do:** Paste whole 6-digit code in one action (single `inputmode="numeric"` + `autocomplete="one-time-code"`, or segmented boxes splitting paste and stepping back on Backspace); real resend cooldown ("Resend code in 30s").

**Don't:** Skip this rule when inconvenient.

**Why:** Password managers welcome, paste never blocked, errors helpful without enumerating accounts.

## 6. Methods separated.

**Do:** SSO/OAuth/Passkey grouped apart from email+password with explicit divider ("or continue with email"); one primary path; subtle "Last used" cue when known.

**Don't:** Skip this rule when inconvenient.

**Why:** Password managers welcome, paste never blocked, errors helpful without enumerating accounts.

## 7. Focused screen.

**Do:** Single column 400–440px, clear Sign in/Create account switch, visible escape link home (see `button-rules`).

**Don't:** Skip this rule when inconvenient.

**Why:** Password managers welcome, paste never blocked, errors helpful without enumerating accounts.

## 8. Rule 8

**Do:** [Enhancement] Caps-lock warning on password fields; magic-link screens state expiry and offer resend with cooldown.

**Don't:** Skip this rule when inconvenient.

**Why:** Password managers welcome, paste never blocked, errors helpful without enumerating accounts.

## Bad vs Good

**Bad:**

```html
<input type="password" onpaste="return false">
```

**Good:**

```html
<form><input autocomplete="current-password"><button type="button" aria-pressed="false" aria-label="Show password">Show</button></form>
```

**Why the bad pattern fails:** Blocking paste and leaking account existence punish legitimate users and help attackers.

## Quick test

1. Password manager fills and submits; paste works in every field
2. Wrong password and unknown-email reset give enumeration-safe copy
3. Paste 6-digit OTP: fills completely; resend shows cooldown
4. Keyboard: toggle reachable, aria-pressed flips; 375px column fits, escape link visible

## Merged: combined sign-up form (Zander)

**Do:** One email-first form for log-in and sign-up, social option, code step, legal microcopy under the button.

**Don't:** Placeholder-only fields, confirm-password + username up front, separate log-in/sign-up forms with cross-links.

**Why:** Every extra field and fork costs completion; one path serves both user kinds.
