---
name: media-and-file-upload
description: Design upload queues and stable media, per-file progress, retry, CLS-proof images. Use when building uploads, galleries, or avatars.
---

# Media and file upload

Constraints stated upfront, every file accounted for in the queue, and no image ever shifts the layout.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Drag-drop/picker uploads, multi-file queues.
- Image/video rendering, avatars, galleries.
- Reviewing CLS, broken images, or upload failures.

**Do NOT use when:** AI composer attachments (use `ai-composer`), input borders (use `form-inputs`), or grid columns (use `layout-grid-system`).

## Rules

1. **Never drag-drop alone.** Every dropzone pairs with a keyboard-focusable picker (`<input type="file">` wired to a semantic button/label); drag-enter/leave handled without child-element highlight flicker.
2. **Constraints upfront.** Accepted formats, max size, max count inside/beneath the dropzone ("PDF, PNG, JPG up to 10 MB, max 5 files"); client-side validation BEFORE network upload, invalid files fail immediately with specific reason.
3. **Itemised queue.** Thumbnail or type icon, filename truncated without losing extension, human-readable size, determinate progress (`role="progressbar"`, `aria-valuenow`), per-file Cancel/Retry/Remove at ≥44px touch targets (see `button-rules`).
4. **Failures stay visible.** Failed files remain in queue with inline reason and single-click Retry; succeeded files never cleared by a neighbour's failure.
5. **Zero CLS media.** Explicit `width`/`height` or CSS `aspect-ratio` on every image/thumbnail/video embed; `object-fit: cover` (contain for logos/documents). Skeletons per `perceived-performance`.
6. **Broken media falls back cleanly.** Neutral fallback, never the browser broken-image icon; avatars fall back to high-contrast initials (see `avatar-system`), never a grey silhouette.
7. **Loading priorities deliberate.** Below-fold `loading="lazy"`; hero/LCP eager with `fetchpriority="high"`; purposeful alt (`alt=""` decorative, concise description informative).
8. [Enhancement] Upload progress and completion announced politely (`aria-live`) without stealing focus.
9. **Pre-signed direct-to-object-storage uploads (`#26` C14).** Use short-lived pre-signed direct-to-storage URLs with server-enforced size and MIME constraints rather than proxying large file uploads through app servers (see `rest-api-design`).

- [Enhancement] Product gallery/card image ratios follow `product-cards-and-pdp`.

- **`object-fit: cover` stops image stretching.** Fill the box and crop cleanly; pair with `aspect-ratio` so space is reserved before load (merged from Html Css Js Developers reel, 2026-12-13). [Enhancement] Cover crops content — never use it where edges carry meaning (charts, documents, faces at frame edge); use contain there.

**External audit additions (2026-12-20):**
- [U12/U22/U23/U56/U58] Responsive images with srcset/sizes, picture for art direction, hero under 2MB, WebP/AVIF at 2x; no stock URL from memory, licensed photos credited, paid stock banned, uniform treatment, captions state facts; video autoplay only muted+playsinline+poster, captions present, loops over 5s get a pause control and pause on hover/focus/off-screen/reduced-motion; grain added in code not baked into prompts; no geometric mask faking a photo contour.


**Start uploading before submit (merged from GadirLabs reel, posted 2026-12-24).** Begin uploading photos/videos while the user is still filling the form, so most of the wait is gone by the time they press share/post. [Enhancement] Uploads started early need an orphan policy: abandoned forms delete or expire their uploads, the user can remove a file and its upload, and nothing becomes public before the explicit submit — uploading early is transport, not consent to publish.


**Upload details that reassure (merged from Hamza Jilani reel, posted 2026-12-10, Arabic transcript read 2026-12-24).** Dragging a file over the dropzone gets a visible response before release — border change, highlight, and changing text together — or the user hesitates. Progress shows percentage and time remaining, not a bare spinner, so the user can decide to wait or leave. A stalled upload keeps its file and offers retry beside it, resuming from where it stopped instead of restarting at zero. Thumbnail, type, and size confirm the right file arrived (filename alone does not). Many files at once: each file owns its progress and retry; one failure never stops the rest. [Enhancement] Percentage is the primary signal and ETA is labelled approximate (estimates lie); resume needs server-side chunk support, not just UI; drag-over signals must not rely on colour alone.

## Checklist

- [ ] Dropzone + keyboard picker; no drag flicker
- [ ] Constraints stated; pre-upload validation with reasons
- [ ] Queue: thumb, name+ext, size, progressbar, 44px controls
- [ ] Failures visible with Retry; successes preserved
- [ ] Aspect-ratio reserved, CLS-safe; broken-media fallback
- [ ] Lazy below fold, LCP eager, alt purposeful
- [ ] Large binary uploads use short-lived pre-signed direct-to-storage URLs with enforced size/MIME limits

## Anti-patterns

- Drag-only upload, keyboard users excluded.
- Size limit discovered after a 50MB upload fails.
- Failed file silently vanishing from queue.
- Images popping in and shoving content (CLS).

## Verify

1. Keyboard only: open picker, select files, cancel/retry/remove each queue item
2. Upload oversize/wrong-type file: immediate specific rejection, no network call
3. Break an image URL: neutral fallback, layout unchanged; DevTools CLS < 0.1
4. 375px: queue controls ≥44px, filenames truncate keeping extension, progress readable
5. Direct-upload check: signed URL expires quickly, enforces exact size/MIME ceiling, and streams straight to object storage without buffering through app workers.

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Core Web Vitals, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Rules grounded in the WAI-ARIA Authoring Practices Guide, WCAG 2.2 AA, Core Web Vitals, and production frontend practice; additions beyond those standards are marked `[Enhancement]`.
Harun R. Rayhan Batch 2 pre-signed direct uploads (`#26` C14, 2026-12-30).
