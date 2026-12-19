---
name: tree-navigation
description: Build tree/folder navigation people can trace four levels deep — 16px indent per level, guide lines, clear expanded state, keyboard support. Use when building or reviewing file trees, nested menus, or category hierarchies.
---

# Tree navigation

Four folders deep and still not lost: depth must be traceable at a glance.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- File/folder trees, nested navigation, org charts.
- Category and settings hierarchies.
- Reviewing deep nesting usability.

**Do NOT use when:** flat menus/toolbars (use `toolbar-choices`) or breadcrumb-only navigation.

## Rules

1. **Indent each level 16px with guide lines,** so depth and parentage trace visually four folders deep.
2. **Expanded/collapsed state unmistakable:** chevron direction plus guide continuity; selected item distinct from hover.
3. **Keyboard navigable:** arrows move, right/left expand and collapse, type-ahead jumps — trees are keyboard territory (see `data-grid-focus`).
4. **Deep links reveal context:** opening a deep item expands its ancestors and scrolls it into view, highlighted.
5. **Cap visible depth with search:** beyond a few levels, offer filter/search rather than endless expanding. (Source partial; rules beyond indent/guides are enhancements.)

- [Enhancement] Follow ARIA tree pattern: `role="tree/treeitem/group"`, roving tabindex.

## Checklist

- [ ] 16px indent per level, guide lines present
- [ ] Expand/collapse and selection states clear
- [ ] Full keyboard operation
- [ ] Deep item opening reveals ancestors

## Anti-patterns

- Flat indent where depth is guesswork.
- No guides; parent of a deep item unfindable.
- Mouse-only tree.

## Verify

1. Indent 16px/level with guide lines; parentage traceable four levels deep
2. Keyboard: arrows move, Right/Left expand/collapse, type-ahead works; aria-expanded correct
3. Deep link expands ancestors and highlights item; empty folder state explicit; 375px indent does not crush labels

## Source

Design Motion reel, posted 2026-10-16, extracted 2026-12-19/20 from on-screen text in the browser (no transcript exists); see `SOURCES.md`. Source partial: rule 1 read cleanly; enhancements labelled.
