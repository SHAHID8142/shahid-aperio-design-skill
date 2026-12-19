---
name: toolbar-choices
description: Design toolbars and menus people can scan — Hick's law, 3-5 daily tools, one accent action, word under every icon, rare tools behind More, grouped by job, shortcuts for experts. Use when building or reviewing toolbars, editor chrome, navigation, or crowded action rows.
---

# Toolbar choices

Find the crop tool. That pause is Hick's law: the more equal choices shown, the longer people take to pick one.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Editor, dashboard, and app toolbars.
- Navigation with too many equal items.
- Reviewing screens where users hunt for common actions.

**Do NOT use when:** per-row table actions (use `table-row-actions`) or navigation hierarchy (use `tree-navigation`).

## Rules

1. **Keep 3–5 daily tools visible.** Count what people tap, not what was shipped. Decision time grows with every doubling of equal options.
2. **One action gets the accent.** The rest stay quiet so the eye lands on the first try.
3. **A word under every icon.** A label turns a guess into a glance (see `icon-system`).
4. **Rare tools behind More.** Rotate, flip, stickers stay one tap away, never in the way. The More menu itself is grouped and searchable when long.
5. **Group what is left by job.** Edit, then Adjust: two short groups read faster than one long row.
6. **Experts get shortcuts.** Keyboard shortcuts skip the menu entirely; show them in tooltips so they are discoverable.
7. **Order by frequency, stable over time.** Do not reshuffle tools by context so often that muscle memory never forms; personalisation must be predictable.

- [Enhancement] Toolbar uses `role="toolbar"` with arrow-key navigation between tools.

- [Enhancement] More-menu behaviour follows `menus-and-popovers`.

## Checklist

- [ ] 3–5 primary tools visible, chosen by usage
- [ ] One accent action; the rest quiet
- [ ] Every icon labelled with a word
- [ ] Rare tools behind More, grouped by job
- [ ] Shortcuts for experts, shown in tooltips
- [ ] Order stable enough for muscle memory

## Anti-patterns

- Twelve equal icons in a row, all shipped, none prioritised.
- Icon-only toolbar with mystery glyphs.
- Every tool accent-coloured, so none stands out.
- Rare tools occupying prime space daily tools need.
- Tools reshuffling between screens or sessions.

## Verify

1. Count visible equal choices: 3–5 daily tools, one accent, word under every icon
2. Rare tools behind More (grouped); shortcuts shown in tooltips and working
3. Keyboard: roving tabindex or tab order reaches every tool; 375px toolbar does not overflow

## Source

Design Motion reel, posted 2026-11-13, extracted 2026-12-19 and rewritten in our own words; see `SOURCES.md` in the repo root. Hick's law checked correct. Searchable More menu and stable-order guidance added as enhancements under the owner's standing enhanced-version rule.
