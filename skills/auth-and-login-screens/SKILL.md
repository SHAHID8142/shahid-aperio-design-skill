---
name: auth-and-login-screens
description: Design sign-in, sign-up, password reset, magic-link, OTP/2FA, passkey/OAuth, and re-auth screens that support password managers and never leak account existence. Use when building or reviewing authentication screens.
---

# Auth and login screens

Password managers welcome, paste never blocked, errors helpful without enumerating accounts.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Sign-in/sign-up/reset/magic-link/OTP/passkey screens.
- Re-authentication prompts.
- Reviewing login friction or enumeration leaks.

**Do NOT use when:** input anatomy (use `form-inputs`), wizard layout (use `form-flows-and-validation`), button sizing (use `button-rules`), activation (use `first-run-onboarding`), or 401 draft preservation (use `error-and-recovery-states`).

## Rules

1. **Password managers native.** Semantic `<form>`, exact `autocomplete` (`username`, `email`, `current-password`, `new-password`, `one-time-code`). Never block paste on password/confirm/OTP (see `form-inputs`).
2. **Show/hide toggle.** `<button type="button" aria-pressed aria-label="Show password">`, ≥44px touch; never permanently hidden with no peek.
3. **Requirements upfront.** Password rules under the field on sign-up/reset, updating live as satisfied — never hidden rules revealed by rejection.
4. **No account enumeration.** "Email or password is incorrect"; "If an account exists for that email, we sent a reset link." Forgot-password visible, email not retyped.
5. **Effortless OTP.** Paste whole 6-digit code in one action (single `inputmode="numeric"` + `autocomplete="one-time-code"`, or segmented boxes splitting paste and stepping back on Backspace); real resend cooldown ("Resend code in 30s").
6. **Methods separated.** SSO/OAuth/Passkey grouped apart from email+password with explicit divider ("or continue with email"); one primary path; subtle "Last used" cue when known.
7. **Focused screen.** Single column 400–440px, clear Sign in/Create account switch, visible escape link home (see `button-rules`).
8. [Enhancement] Caps-lock warning on password fields; magic-link screens state expiry and offer resend with cooldown.

- **One combined log-in-or-sign-up form, email-first.** Strip confirm-password/username fields; a single email field with a real visible label and example placeholder (clear control when filled), social button above an "or" divider, passwordless verification-code step with resend helper text, primary button named for the action ("Continue with email"), and terms/privacy microcopy directly under the button with linked policies. Same structure in light and dark (merged from Zander reel, date not visible, on-screen extracted; audio unread). [Enhancement] Passwordless codes need paste/autofill support, expiry messaging, and a fallback for users without inbox access.

- **Login pre-launch checklist (the bouncer test).** Forgot-password present, reset links expire, email verification, show-password toggle, social sign-in option, identical error for wrong email or wrong password (merged from Mindset Affiliates reels, 2026-12-21 and 2026-12-25, transcript-extracted). Before real users arrive, also prove the door itself: wrong guesses are limited (see `login-bot-defence`), admin/owner accounts require a second code (see `backend-auth-rbac`), and a common or breached password such as the literal word for password is rejected at sign-up and reset. [Enhancement] Run the bouncer test as a scripted check: repeated wrong passwords throttle, an admin without the second code cannot enter, an expired reset link fails, and a breached password is refused.

## Checklist

- [ ] Autocomplete exact; paste never blocked
- [ ] Show/hide toggle aria-pressed, 44px
- [ ] Requirements upfront, live-updating
- [ ] Enumeration-safe copy; recovery visible
- [ ] OTP paste-whole + resend cooldown
- [ ] Methods separated; 400–440px focused column

## Anti-patterns

- Paste blocked on password field.
- "No account with that email" enumeration leak.
- OTP boxes that reject pasted codes.
- Hidden password rules revealed after submit.

## Verify

1. Password manager fills and submits; paste works in every field
2. Wrong password and unknown-email reset give enumeration-safe copy
3. Paste 6-digit OTP: fills completely; resend shows cooldown
4. Keyboard: toggle reachable, aria-pressed flips; 375px column fits, escape link visible

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Additions beyond those standards are marked `[Enhancement]`.
