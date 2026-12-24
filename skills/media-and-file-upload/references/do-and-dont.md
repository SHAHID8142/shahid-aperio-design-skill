# Reference: Media and file upload — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, Core Web Vitals, and production UI practice (2026-12-20), not from a reel.

## 1. Never drag-drop alone.

**Do:** Every dropzone pairs with a keyboard-focusable picker (`<input type="file">` wired to a semantic button/label); drag-enter/leave handled without child-element highlight flicker.

**Don't:** Drag-only upload, keyboard users excluded.

**Why:** Constraints stated upfront, every file accounted for in the queue, and no image ever shifts the layout. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Constraints upfront.

**Do:** Accepted formats, max size, max count inside/beneath the dropzone ("PDF, PNG, JPG up to 10 MB, max 5 files"); client-side validation BEFORE network upload, invalid files fail immediately with specific reason.

**Don't:** Size limit discovered after a 50MB upload fails.

**Why:** Constraints stated upfront, every file accounted for in the queue, and no image ever shifts the layout. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Itemised queue.

**Do:** Thumbnail or type icon, filename truncated without losing extension, human-readable size, determinate progress (`role="progressbar"`, `aria-valuenow`), per-file Cancel/Retry/Remove at ≥44px touch targets (see `button-rules`).

**Don't:** Failed file silently vanishing from queue.

**Why:** Constraints stated upfront, every file accounted for in the queue, and no image ever shifts the layout. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Failures stay visible.

**Do:** Failed files remain in queue with inline reason and single-click Retry; succeeded files never cleared by a neighbour's failure.

**Don't:** Images popping in and shoving content (CLS).

**Why:** Constraints stated upfront, every file accounted for in the queue, and no image ever shifts the layout. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Zero CLS media.

**Do:** Explicit `width`/`height` or CSS `aspect-ratio` on every image/thumbnail/video embed; `object-fit: cover` (contain for logos/documents). Skeletons per `perceived-performance`.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Constraints stated upfront, every file accounted for in the queue, and no image ever shifts the layout. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 6. Broken media falls back cleanly.

**Do:** Neutral fallback, never the browser broken-image icon; avatars fall back to high-contrast initials or neutral silhouette.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Constraints stated upfront, every file accounted for in the queue, and no image ever shifts the layout. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 7. Loading priorities deliberate.

**Do:** Below-fold `loading="lazy"`; hero/LCP eager with `fetchpriority="high"`; purposeful alt (`alt=""` decorative, concise description informative).

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Constraints stated upfront, every file accounted for in the queue, and no image ever shifts the layout. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 8. Rule 8

**Do:** [Enhancement] Upload progress and completion announced politely (`aria-live`) without stealing focus.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Constraints stated upfront, every file accounted for in the queue, and no image ever shifts the layout. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Bad vs Good

**Bad:**

```html
<div class="dropzone">Drop files</div><img src="hero.jpg">
```

**Good:**

```html
<label class="dropzone">PDF, PNG, JPG up to 10 MB, max 5<input type="file" multiple accept=".pdf,.png,.jpg"></label><img src="hero.jpg" width="1600" height="900" fetchpriority="high" alt="…">
```

**Why the bad pattern fails:** Drag-only, constraint-free uploads and unreserved images fail users before content even arrives.

## Quick test

1. Keyboard only: open picker, select files, cancel/retry/remove each queue item
2. Upload oversize/wrong-type file: immediate specific rejection, no network call
3. Break an image URL: neutral fallback, layout unchanged; DevTools CLS < 0.1
4. 375px: queue controls ≥44px, filenames truncate keeping extension, progress readable

## External audit additions (2026-12-20)

**Do:** Apply the [U12/U22/U23/U56/U58] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.


## Merged: upload details (Hamza Jilani, 2026-12-10)

**Do:** Drag-over triple signal before release; percentage + approximate time left; per-file retry that resumes; thumbnail/type/size confirmation.

**Don't:** Silent dropzone; bare spinner for a long upload; one failed file cancelling nine good ones; restart-from-zero after a stall at 90%.

**Why:** Uploading is anxious waiting; visible state and resumability turn it into a decision the user controls.
