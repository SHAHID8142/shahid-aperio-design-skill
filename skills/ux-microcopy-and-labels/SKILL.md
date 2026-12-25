---
name: ux-microcopy-and-labels
description: Write UI copy, verb+noun buttons, blame-free errors, sentence case. Use when writing or reviewing any interface text.
---

# UX microcopy and labels

Verb plus noun, blame-free errors, one word per concept: copy that lets users act without decoding.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Buttons, headings, nav, helper text, errors, empty hints.
- Confirmation dialogs and formatting standards.
- Copy audits for consistency.

**Do NOT use when:** button sizing (use `button-rules`), error architecture (use `error-and-recovery-states`), discount math (use `honest-promotions`), or input anatomy (use `form-inputs`).

## Rules

1. **Verb + Noun labels.** "Save invoice", "Delete 3 drafts", "Send invite" — never bare Submit/OK/Yes/Confirm. Destructive button matches headline (see `button-rules`).
2. **Blame-free actionable errors.** What happened + exact fix ("Password needs at least 12 characters"), never scolding or raw codes as primary message (see `error-and-recovery-states`).
3. **Sentence case, short labels.** Headings/labels/nav/buttons sentence case; nav/tab labels 1–2 words; requirements in visible helper text, not placeholders.
4. **One vocabulary per concept.** Workspace OR Team OR Organization, never alternating; Remove/Archive/Delete mean different things, never synonyms.
5. **Unambiguous formatting.** `20 Dec 2026` not `12/06/26`; consistent currency; clean plurals (`1 invoice`/`2 invoices`); relative time paired with exact where precision matters.
6. **Explain disabled and irreversible.** One line adjacent: "Add at least one item before sending"; "Deletes invoice #1042 permanently. This cannot be undone."
7. **Cut filler.** "Invoice saved" not "Successfully saved!"; "Manage settings" not "Please click here to manage your settings".
8. **Action name survives the flow (Anthropic `frontend-design`
   audit, 2026-12-25).** The verb on the button is the verb in
   the confirmation: Publish → "Published", never Publish →
   "Success". Name things by what the user controls, not the
   implementation (notifications, not webhook config); errors
   and empty states give direction in the interface's voice,
   without apology or mood copy.
9. [Enhancement] Maintain a product glossary in the design system; new terms reviewed against it before shipping.

**External audit additions (2026-12-20):**
- [U6/U17/U18/U43] Say each fact once; a section closer restating its heading is filler. Banned copy tells: placeholder/buzzword names, filler openers, decoration text (rotated labels, scroll cues, version pills) without a fact; no exclamation marks in UI text, no greeting headline, short strings take no terminal period, hype lexicon banned; link text makes sense alone, accessible name starts with the visible label, progress is determinate only, never invented.

## Checklist

- [ ] Verb+noun buttons; destructive matches headline
- [ ] Errors blame-free with exact fix
- [ ] Sentence case; 1–2 word nav; helper text visible
- [ ] One term per concept product-wide
- [ ] Dates/numbers/plurals unambiguous
- [ ] Disabled/irreversible explained adjacent; filler cut

## Anti-patterns

- OK/Cancel dialog nobody can decode.
- "You entered an invalid value."
- Workspace/Team/Organization mixed randomly.
- 12/06/26 ambiguous dates.

## Verify

1. Read every button aloud: action + object clear without context
2. Trigger errors: plain cause + exact fix, no blame/codes
3. Grep product copy for synonym drift per concept
4. Dates/plurals/currency consistent across screens

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Additions beyond those standards are marked `[Enhancement]`.
Audit merge 2026-12-25: Anthropic `frontend-design` (Apache-2.0), attributed in `SOURCES.md`; own words, nothing copied.
