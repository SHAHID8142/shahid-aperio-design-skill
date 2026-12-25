# Reference: Color system — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. 60-30-10.

**Do:** About 60% neutral background, 30% secondary for cards and sidebar, 10% accent — and the accent is for the one action on the screen.

**Don't:** Three colours at equal weight on one screen.

**Why:** Two colours that match turn cheap when a third arrives at the same size. Ratio first, then contrast numbers — the eye test is not the checker. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 2. Shrink or drop the third colour.

**Do:** Colours at equal weight compete; the accent earns attention by being rare.

**Don't:** Accent on every button, link, badge, and icon.

**Why:** Two colours that match turn cheap when a third arrives at the same size. Ratio first, then contrast numbers — the eye test is not the checker. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 3. Count your accent.

**Do:** If the primary colour sits on more than about three elements per screen, nothing stands out anymore.

**Don't:** Light grey body text that passes the eye and fails the checker.

**Why:** Two colours that match turn cheap when a third arrives at the same size. Ratio first, then contrast numbers — the eye test is not the checker. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 4. Tint your greys.

**Do:** Mix roughly 4% of the accent hue into neutrals so the screen feels warm or cool on purpose, not by accident.

**Don't:** Black-at-50% text whose contrast depends on what is behind it.

**Why:** Two colours that match turn cheap when a third arrives at the same size. Ratio first, then contrast numbers — the eye test is not the checker. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 5. Blur test.

**Do:** Blur the screen: three flat zones in 60-30-10 proportion, not confetti.

**Don't:** Placeholder text too faint to read.

**Why:** Two colours that match turn cheap when a third arrives at the same size. Ratio first, then contrast numbers — the eye test is not the checker. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 6. Contrast ratios, checked not eyeballed.

**Do:** Body text 4.5:1; large text (24px, or 19px bold) 3:1; icons and input borders 3:1; placeholders 4.5:1 because they are still text. Light grey on white near 2:1 fails on a phone in sun.

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** Two colours that match turn cheap when a third arrives at the same size. Ratio first, then contrast numbers — the eye test is not the checker. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 7. Solid greys per theme.

**Do:** Not black at 50% opacity — transparency changes with every background it crosses.

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** Two colours that match turn cheap when a third arrives at the same size. Ratio first, then contrast numbers — the eye test is not the checker. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## 8. Text on images needs a scrim,

**Do:** checked at the brightest spot behind the words. Disabled controls and logos are the recognised exemptions; everything else passes.

**Don't:** Skip this rule when it is inconvenient; inconsistency is what users notice.

**Why:** Two colours that match turn cheap when a third arrives at the same size. Ratio first, then contrast numbers — the eye test is not the checker. This rule is one of the decisions that separates a screen that feels considered from one that feels generated; applied consistently it becomes invisible, and skipped it becomes the thing users complain about without naming.

## Quick test

Run a contrast checker on body, placeholder, icon, and border colours against their actual backgrounds. Blur a screenshot and confirm three zones. Count accent elements per screen.

## Bad vs Good

**Bad:**

```html
color: rgba(0,0,0,.5); /* on white ≈ 3.9:1, varies by bg */
```

**Good:**

```html
color: #595959; /* solid grey, 7:1 on white */
```

**Why the bad pattern fails:** Transparent text changes contrast with every background it crosses.

## Merged: 2+1 colour rule (Strategy Fox, 2026-12-20)

**Do:** Two workhorse colours plus one unexpected accent.

**Don't:** Every colour playing it safe at equal weight.

**Why:** Safe-everywhere palettes are invisible; one rule-breaking accent is what stops the scroll.

## Merged: colour signal budget (Memorisely, 2026-11-19)

**Do:** Neutral chrome, two surface colours, accent reserved for the one signal that matters.

**Don't:** Coloured avatar backgrounds, primary-coloured nav icons, rainbow sections.

**Why:** Attention follows colour; competing signals cancel each other.

## External audit additions (2026-12-20)

**Do:** Apply the [U2/U26/U40] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.


## Merged: grey scale construction (Design Motion, 2026-12-23)

**Do:** 9–11 OKLCH-spaced steps, one job per step, secondary text proven 4.5:1 on its darkest surface, dark mode remapped (900/800/100) not flipped.

**Don't:** One-off greys outside the scale; equal hex jumps that bunch at one end; alpha greys on flat surfaces (alpha is only for borders over photos/colour).

**Why:** A constructed ramp stays even in both themes; guessed greys drift into near-twins and contrast failures.
