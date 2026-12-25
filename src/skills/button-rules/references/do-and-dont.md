# Reference: Button rules — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Tap target at least 44px tall,

**Do:** even if the visible button looks smaller. Padding counts; the finger does not aim at pixels.

**Don't:** Submit, OK, Yes as labels for consequential actions.

**Why:** Six rules, most buttons break all six. Target, label, hierarchy, loading, focus, disabled — in that order. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 2. Label says the action.

**Do:** Create workspace, not Submit. The label is the promise; vague labels make users hesitate.

**Don't:** Three primary-coloured buttons competing.

**Why:** Six rules, most buttons break all six. Target, label, hierarchy, loading, focus, disabled — in that order. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 3. One primary button per screen.

**Do:** Cancel and secondary actions go ghost or quiet so the eye knows where to land.

**Don't:** Button shrinking to spinner width and shifting the layout.

**Why:** Six rules, most buttons break all six. Target, label, hierarchy, loading, focus, disabled — in that order. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 4. Loading keeps the width.

**Do:** Swap the label for a spinner in place, ignore the second click, and prevent double-submit. Layout must not jump (see `perceived-performance`).

**Don't:** Double-submit creating duplicates.

**Why:** Six rules, most buttons break all six. Target, label, hierarchy, loading, focus, disabled — in that order. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 5. Focus ring stays visible

**Do:** for keyboard users. Never ship `outline: none` without a replacement ring.

**Don't:** Grey disabled button with no hint what unlocks it.

**Why:** Six rules, most buttons break all six. Target, label, hierarchy, loading, focus, disabled — in that order. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 6. Disabled says why.

**Do:** Name your workspace first — a disabled button with an explanation nearby, or better, keep it enabled and explain on tap when the reason is not obvious.

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** Six rules, most buttons break all six. Target, label, hierarchy, loading, focus, disabled — in that order. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 7. Destructive actions look destructive

**Do:** and sit apart from the primary path, with confirmation naming the consequence (see `share-dialog-safety`).

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** Six rules, most buttons break all six. Target, label, hierarchy, loading, focus, disabled — in that order. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## Quick test

Tab to every button and confirm the focus ring. Double-click the primary during a slow request: one submission only. Read labels alone: each must say what happens.

## Bad vs Good

**Bad:**

```html
<button onclick="submit()">Submit</button>
```

**Good:**

```html
<button class="primary" aria-busy="false">Create workspace</button>
```

**Why the bad pattern fails:** 'Submit' promises nothing specific, so users hesitate or double-submit.

## External audit additions (2026-12-20)

**Do:** Apply the [U32/U38/U42] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
