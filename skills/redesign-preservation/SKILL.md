---
name: redesign-preservation
description: Redesign existing screens without destroying what works — scope triage, audit before editing, preserve content, wiring, and brand unless explicitly named, and diff before against after. Use when redesigning or restyling an existing page or app.
---

# Redesign preservation

Redesign existing screens without destroying what works — scope triage, audit before editing, preserve content, wiring, and brand unless explicitly named, and diff before against after..

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Redesigns, restyles, and visual refreshes of existing work.

**Do NOT use when:** Greenfield builds (`landing-hero-and-conversion`) or single-component fixes.

## Rules

1. **Triage scope first.** Classify heavy, light, or no redesign before touching files; state what will and will not change.
2. **Audit before editing.** List current content, wiring, routes, and brand assets; the audit precedes the first edit.
3. **Preserve by default.** Copy, data wiring, analytics, and brand marks survive unless the brief names them for change.
4. **Light means light.** A light pass shows no palette, typeface, or layout-structure diff in the inventory comparison.
5. **Before/after diff.** Ship an inventory diff proving nothing unnamed was lost, renamed, or unwired.

6. [Enhancement] State the check result in handoff with the measured value, not an adjective.

## Checklist

- [ ] Triage scope first
- [ ] Audit before editing
- [ ] Preserve by default
- [ ] Light means light
- [ ] Before/after diff

## Anti-patterns

- Restyle that silently drops a working form endpoint.
- Rewriting copy during a visual-only pass.

## Verify

1. Audit list timestamp precedes first edit.
2. Inventory diff shows only approved changes.
3. Handoff names the measured result for each check above.

## Source

Gap-audit adoption 2026-12-20, inspired by Unslop by Damir Sokolovsky (CC BY 4.0) and Hallmark (MIT) — gap-audit inspiration, rewritten; no endorsement. Rules rewritten in
SADS measurable format; no external text copied.
