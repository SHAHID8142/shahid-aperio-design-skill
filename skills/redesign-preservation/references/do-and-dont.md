# Reference: Redesign preservation — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`.
Adopted 2026-12-20 from the external-skills gap audit; inspiration
credited in `../SKILL.md` Source and `SOURCES.md`, rewritten, not copied.

## 1. Triage scope first.

**Do:** Classify heavy, light, or no redesign before touching files; state what will and will not change.

**Don't:** Restyle that silently drops a working form endpoint.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 2. Audit before editing.

**Do:** List current content, wiring, routes, and brand assets; the audit precedes the first edit.

**Don't:** Rewriting copy during a visual-only pass.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 3. Preserve by default.

**Do:** Copy, data wiring, analytics, and brand marks survive unless the brief names them for change.

**Don't:** Restyle that silently drops a working form endpoint.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 4. Light means light.

**Do:** A light pass shows no palette, typeface, or layout-structure diff in the inventory comparison.

**Don't:** Rewriting copy during a visual-only pass.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## 5. Before/after diff.

**Do:** Ship an inventory diff proving nothing unnamed was lost, renamed, or unwired.

**Don't:** Restyle that silently drops a working form endpoint.

**Why:** Measurable in a browser, DOM, or keyboard check; vague intent fails review.

## Bad vs Good

**Bad:** Shipping the anti-pattern above and calling it done.

**Good:** Applying rule 1, then proving it with the first Verify step
in `../SKILL.md` before handoff.

```text
check: rule 1 measured -> pass/fail with value
```

## Quick test

Audit list timestamp precedes first edit. If that cannot be shown, the rule is not applied yet.
