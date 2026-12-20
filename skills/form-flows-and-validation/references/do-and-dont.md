# Reference: Form flows and validation — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, and production UI practice (2026-12-20), not from a reel.

## 1. Single column, capped width.

**Do:** Default one column at 60–75ch (~560–680px); side-by-side only tightly coupled pairs (First/Last, City/ZIP, Expiry/CVC), stacked under 640px (see `alignment-edges`, `whitespace-proximity`).

**Don't:** Two-column form zig-zagging the eye on desktop and mobile.

**Why:** One column, grouped sections, errors summarised with jump links, and no typed value ever lost. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Group or wizard at 8+ fields.

**Do:** Titled sections, or multi-step wizard with progress ("Step 2 of 4: Shipping"), clicks back to completed steps, values preserved across steps (see `first-run-onboarding`).

**Don't:** Errors only as red borders; submit fails silently at page bottom.

**Why:** One column, grouped sections, errors summarised with jump links, and no typed value ever lost. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Optionality labelled consistently.

**Do:** Mostly required → mark optional "(Optional)"; mostly optional → mark required with text/explained asterisk; never colour alone.

**Don't:** Server error wiping every typed field.

**Why:** One column, grouped sections, errors summarised with jump links, and no typed value ever lost. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Clear-on-fix.

**Do:** Per-field blur validation (see `form-inputs`) paired with errors vanishing as soon as the value is corrected.

**Don't:** Navigating away discarding edits without warning.

**Why:** One column, grouped sections, errors summarised with jump links, and no typed value ever lost. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Submit error summary.

**Do:** On failed submit, concise summary at top (`role="alert"` or focused container) with jump links to each invalid field; focus moves to summary or first invalid input.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** One column, grouped sections, errors summarised with jump links, and no typed value ever lost. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 6. No duplicates, no lost values.

**Do:** Stable-width loading button `aria-busy="true"`; all typed values preserved on server/network error; blocking failures inline near submit, never auto-dismissing toast.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** One column, grouped sections, errors summarised with jump links, and no typed value ever lost. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 7. Dirty-state protection.

**Do:** Edit/settings forms show Save/Discard bar (sticky bottom on long pages) when changes exist; warn before discarding on navigation/close.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** One column, grouped sections, errors summarised with jump links, and no typed value ever lost. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 8. Rule 8

**Do:** [Enhancement] Wizard step changes update URL/history so Back moves a step, not out of the flow.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** One column, grouped sections, errors summarised with jump links, and no typed value ever lost. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Bad vs Good

**Bad:**

```html
<form class="grid-2col">…12 fields, errors as red borders…</form>
```

**Good:**

```html
<form style="max-width:65ch"><div role="alert"><a href="#email">Email is invalid</a></div>…</form>
```

**Why the bad pattern fails:** Scattered layout and silent failure make users retype, guess, and abandon.

## Quick test

1. Submit invalid: summary focused with jump links; fixing a field clears its error immediately
2. Wizard: complete step, go back, values intact; refresh mid-flow preserves entries
3. Double-submit on slow network: one submission, values preserved on forced error
4. Edit settings, navigate away: unsaved warning; 375px pairs stack, Save/Discard reachable

## Merged: fixed submit (Design Motion, 2026-10-14)

**Do:** Reserve error-message space under fields and show a top summary linking to broken fields.

**Don't:** Let three inline errors shove the submit button down the page.

**Why:** Users aim at where the button was; a jumping submit makes them chase it and miss.

## External audit additions (2026-12-20)

**Do:** Apply the [U19] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
