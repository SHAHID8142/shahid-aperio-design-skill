---
name: form-flows-and-validation
description: Design whole-form layout, grouping, wizards, error summaries and dirty-state protection. Use when building complete forms or checkout.
---

# Form flows and validation

One column, grouped sections, errors summarised with jump links, and no typed value ever lost.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Whole-form layout and field grouping.
- Multi-step wizards and checkout flows.
- Edit/settings save-discard behaviour.

**Do NOT use when:** individual input specs (use `form-inputs`), button sizing/loading (use `button-rules`), or toast rules (use `toast-feedback`).

## Rules

1. **Single column, capped width.** Default one column at 60–75ch (~560–680px); side-by-side only tightly coupled pairs (First/Last, City/ZIP, Expiry/CVC), stacked under 640px (see `alignment-edges`, `whitespace-proximity`).
2. **Group or wizard at 8+ fields.** Titled sections, or multi-step wizard with progress ("Step 2 of 4: Shipping"), clicks back to completed steps, values preserved across steps (see `first-run-onboarding`).
3. **Optionality labelled consistently.** Mostly required → mark optional "(Optional)"; mostly optional → mark required with text/explained asterisk; never colour alone.
4. **Clear-on-fix.** Per-field blur validation (see `form-inputs`) paired with errors vanishing as soon as the value is corrected.
5. **Submit error summary.** On failed submit, concise summary at top (`role="alert"` or focused container) with jump links to each invalid field; focus moves to summary or first invalid input.
6. **No duplicates, no lost values.** Stable-width loading button `aria-busy="true"`; all typed values preserved on server/network error; blocking failures inline near submit, never auto-dismissing toast.
7. **Dirty-state protection.** Edit/settings forms show Save/Discard bar (sticky bottom on long pages) when changes exist; warn before discarding on navigation/close.
8. [Enhancement] Wizard step changes update URL/history so Back moves a step, not out of the flow.
9. **Neutral form chrome & decision-first ordering (`#40` C12).** Keep complex multi-field forms visually neutral until the primary CTA (no decorative multi-colour accents per section) and order fields around the user's natural first decision rather than raw database column order.

- **Reserve error space; the submit button never moves.** Inline errors appearing under fields must not push the submit button down (a 90px jump in the source example). Reserve message space under fields, pair with the top error summary linking to each broken field (merged from Design Motion form-mistakes reel, 2026-10-14).

- [Enhancement] Auth-specific flows (OTP, enumeration-safe errors, password managers) follow `auth-and-login-screens`.

**External audit additions (2026-12-20):**
- [U19] An unwired form never prints success: it states nothing was sent, and handoff names the missing endpoint.

## Checklist

- [ ] Single column 60–75ch; pairs only, stacked <640px
- [ ] 8+ fields grouped or wizard with progress + preserved values
- [ ] Optionality consistent, never colour alone
- [ ] Clear-on-fix; submit summary with jump links + focus move
- [ ] Duplicate-submit prevented; values preserved on error
- [ ] Save/Discard bar + unsaved-changes warning
- [ ] Complex forms stay visually neutral until primary CTA and sequence fields by user decision order, not DB schema order

## Anti-patterns

- Two-column form zig-zagging the eye on desktop and mobile.
- Errors only as red borders; submit fails silently at page bottom.
- Server error wiping every typed field.
- Navigating away discarding edits without warning.
- Rainbow/over-styled field chrome competing with the primary CTA or fields ordered by backend table columns.

## Verify

1. Submit invalid: summary focused with jump links; fixing a field clears its error immediately
2. Wizard: complete step, go back, values intact; refresh mid-flow preserves entries
3. Double-submit on slow network: one submission, values preserved on forced error
4. Edit settings, navigate away: unsaved warning; 375px pairs stack, Save/Discard reachable
5. Visual hierarchy check: form fields sit neutral behind the single primary CTA in user-decision sequence.

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Rules grounded in the WAI-ARIA Authoring Practices Guide patterns, WCAG 2.2 AA criteria, and production frontend practice; additions beyond those standards are marked `[Enhancement]`.
Memorisely neutral form hierarchy & decision-first ordering (`#40` C12, 2026-12-30).
