# Reference: Tree navigation — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Indent each level 16px with guide lines,

**Do:** so depth and parentage trace visually four folders deep.

**Don't:** Flat indent where depth is guesswork.

**Why:** Four folders deep and still not lost: depth must be traceable at a glance. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Expanded/collapsed state unmistakable:

**Do:** chevron direction plus guide continuity; selected item distinct from hover.

**Don't:** No guides; parent of a deep item unfindable.

**Why:** Four folders deep and still not lost: depth must be traceable at a glance. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Keyboard navigable:

**Do:** arrows move, right/left expand and collapse, type-ahead jumps — trees are keyboard territory (see `data-grid-focus`).

**Don't:** Mouse-only tree.

**Why:** Four folders deep and still not lost: depth must be traceable at a glance. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Deep links reveal context:

**Do:** opening a deep item expands its ancestors and scrolls it into view, highlighted.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Four folders deep and still not lost: depth must be traceable at a glance. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Cap visible depth with search:

**Do:** beyond a few levels, offer filter/search rather than endless expanding. (Source partial; rules beyond indent/guides are enhancements.)

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Four folders deep and still not lost: depth must be traceable at a glance. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Quick test

Navigate four levels deep by keyboard alone, then open a deep link: ancestors expanded, item visible and highlighted.

## Bad vs Good

**Bad:**

```html
<ul><li>Folder<ul><li>File</li></ul></li></ul> <!-- no indent/guides -->
```

**Good:**

```html
<ul role="tree"><li role="treeitem" aria-expanded="true" style="--depth:2">…</li></ul>
```

**Why the bad pattern fails:** Without indent and guides, depth is guesswork and users get lost.
