# Reference: UX microcopy and labels — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, and production UI practice (2026-12-20), not from a reel.

## 1. Verb + Noun labels.

**Do:** "Save invoice", "Delete 3 drafts", "Send invite" — never bare Submit/OK/Yes/Confirm. Destructive button matches headline (see `button-rules`).

**Don't:** OK/Cancel dialog nobody can decode.

**Why:** Verb plus noun, blame-free errors, one word per concept: copy that lets users act without decoding.

## 2. Blame-free actionable errors.

**Do:** What happened + exact fix ("Password needs at least 12 characters"), never scolding or raw codes as primary message (see `error-and-recovery-states`).

**Don't:** "You entered an invalid value."

**Why:** Verb plus noun, blame-free errors, one word per concept: copy that lets users act without decoding.

## 3. Sentence case, short labels.

**Do:** Headings/labels/nav/buttons sentence case; nav/tab labels 1–2 words; requirements in visible helper text, not placeholders.

**Don't:** Workspace/Team/Organization mixed randomly.

**Why:** Verb plus noun, blame-free errors, one word per concept: copy that lets users act without decoding.

## 4. One vocabulary per concept.

**Do:** Workspace OR Team OR Organization, never alternating; Remove/Archive/Delete mean different things, never synonyms.

**Don't:** 12/06/26 ambiguous dates.

**Why:** Verb plus noun, blame-free errors, one word per concept: copy that lets users act without decoding.

## 5. Unambiguous formatting.

**Do:** `20 Dec 2026` not `12/06/26`; consistent currency; clean plurals (`1 invoice`/`2 invoices`); relative time paired with exact where precision matters.

**Don't:** Skip this rule when inconvenient.

**Why:** Verb plus noun, blame-free errors, one word per concept: copy that lets users act without decoding.

## 6. Explain disabled and irreversible.

**Do:** One line adjacent: "Add at least one item before sending"; "Deletes invoice #1042 permanently. This cannot be undone."

**Don't:** Skip this rule when inconvenient.

**Why:** Verb plus noun, blame-free errors, one word per concept: copy that lets users act without decoding.

## 7. Cut filler.

**Do:** "Invoice saved" not "Successfully saved!"; "Manage settings" not "Please click here to manage your settings".

**Don't:** Skip this rule when inconvenient.

**Why:** Verb plus noun, blame-free errors, one word per concept: copy that lets users act without decoding.

## 8. Rule 8

**Do:** [Enhancement] Maintain a product glossary in the design system; new terms reviewed against it before shipping.

**Don't:** Skip this rule when inconvenient.

**Why:** Verb plus noun, blame-free errors, one word per concept: copy that lets users act without decoding.

## Bad vs Good

**Bad:**

```html
<button>OK</button> <p>You entered an invalid value.</p>
```

**Good:**

```html
<button>Delete 3 drafts</button> <p>Password needs at least 12 characters.</p>
```

**Why the bad pattern fails:** Generic labels and scolding errors force users to guess at the exact moment of commitment.

## Quick test

1. Read every button aloud: action + object clear without context
2. Trigger errors: plain cause + exact fix, no blame/codes
3. Grep product copy for synonym drift per concept
4. Dates/plurals/currency consistent across screens

## External audit additions (2026-12-20)

**Do:** Apply the [U6/U17/U18/U43] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
