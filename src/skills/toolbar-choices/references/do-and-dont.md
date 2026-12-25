# Reference: Toolbar choices — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Keep 3–5 daily tools visible.

**Do:** Count what people tap, not what was shipped. Decision time grows with every doubling of equal options.

**Don't:** Twelve equal icons in a row, all shipped, none prioritised.

**Why:** Find the crop tool. That pause is Hick's law: the more equal choices shown, the longer people take to pick one. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 2. One action gets the accent.

**Do:** The rest stay quiet so the eye lands on the first try.

**Don't:** Icon-only toolbar with mystery glyphs.

**Why:** Find the crop tool. That pause is Hick's law: the more equal choices shown, the longer people take to pick one. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 3. A word under every icon.

**Do:** A label turns a guess into a glance (see `icon-system`).

**Don't:** Every tool accent-coloured, so none stands out.

**Why:** Find the crop tool. That pause is Hick's law: the more equal choices shown, the longer people take to pick one. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 4. Rare tools behind More.

**Do:** Rotate, flip, stickers stay one tap away, never in the way. The More menu itself is grouped and searchable when long.

**Don't:** Rare tools occupying prime space daily tools need.

**Why:** Find the crop tool. That pause is Hick's law: the more equal choices shown, the longer people take to pick one. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 5. Group what is left by job.

**Do:** Edit, then Adjust: two short groups read faster than one long row.

**Don't:** Tools reshuffling between screens or sessions.

**Why:** Find the crop tool. That pause is Hick's law: the more equal choices shown, the longer people take to pick one. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 6. Experts get shortcuts.

**Do:** Keyboard shortcuts skip the menu entirely; show them in tooltips so they are discoverable.

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** Find the crop tool. That pause is Hick's law: the more equal choices shown, the longer people take to pick one. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 7. Order by frequency, stable over time.

**Do:** Do not reshuffle tools by context so often that muscle memory never forms; personalisation must be predictable.

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** Find the crop tool. That pause is Hick's law: the more equal choices shown, the longer people take to pick one. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## Quick test

Time a new user finding the three most common tools: seconds, not hunting. Count visible equal choices; above five needs justification. Check tooltips teach the shortcuts.

## Bad vs Good

**Bad:**

```html
<div class="toolbar">12 unlabelled icons, all accent-coloured</div>
```

**Good:**

```html
<div role="toolbar" aria-label="Edit">4 labelled tools, 1 accent, More ▾</div>
```

**Why the bad pattern fails:** Twelve equal choices maximise decision time (Hick's law) before any tap.
