---
name: imagery-and-proof-slots
description: Plan imagery and proof slots: every slot real, empty slots capped, photo area budgeted. Use when composing image-led pages.
---

# Imagery and proof slots

Plan imagery and proof slots on marketing pages — every slot renders something real, empty slots capped, photo area budgeted, no two photo-led sections in a row..

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Marketing page imagery and proof placement.

**Do NOT use when:** Upload mechanics (`media-and-file-upload`) or hero copy (`landing-hero-and-conversion`).

## Rules

1. **Slots always render.** Each slot shows a user image, a credited stand-in, or the built product — never a grey void.
2. **Cap empty slots at five.** More than five unresolved imagery slots means the page is not ready to build.
3. **Photo area budget.** Photography occupies at most one third of page area; type and proof carry the rest.
4. **No photo-led adjacency.** Two consecutive photo-led sections collapse into a gallery; vary section composition.
5. **Proof near claims.** Screenshots, logos, and quotes sit beside the claim they support, not in a distant strip.

6. [Enhancement] State the check result in handoff with the measured value, not an adjective.
- **Generated visual workflow.** Prompt order: subject, setting,
  light/palette, style, composition, exclusions, format at 2x. Show
  prompt, model, and size; ask on cost even when told to just do it;
  generate in parallel with early passes; change the prompt rather
  than reroll; save into project assets, never a temp URL; no-tool
  fallback is an exact-size empty slot; prompt lives in the report,
  not on the page. Grain in the prompt bakes checker pattern — add
  grain in code. Object moments use exact page-colour background and
  named angle; straight-on device with HTML overlay rotated together
  so text stays real; same-story data across elements.

- **Inspect supplied material before layout (taste-skill merge).**
  Contact-sheet the actual assets uncropped, with filename and
  dimensions: check extremes of shape/scale, choose sequence, mark
  details worth a closer crop. For film, sample start, end, and
  picture-change frames before picking a poster; play the clip to
  verify the moment. Mark the keep-rectangle (subject that must
  survive) as percentages of the original, then test that crop at
  every shipped size: frame size and `object-position` are chosen
  together, and empty grey in the test means the frame shape is
  wrong, not that the photo needs stretching. Private/client
  previews stay local, never uploaded for inspection.

## Checklist

- [ ] Slots always render
- [ ] Cap empty slots at five
- [ ] Photo area budget
- [ ] No photo-led adjacency
- [ ] Proof near claims

## Anti-patterns

- Placeholder boxes shipped as design.
- Photo wall with no readable argument.

## Verify

1. Slot count and photo-area share measured at desktop width.
2. No two adjacent sections are photo-led.
3. Handoff names the measured result for each check above.

## Source

Gap-audit adoption 2026-12-20, inspired by Hallmark (MIT) — gap-audit inspiration, rewritten; no endorsement. Rules rewritten in
SADS measurable format; no external text copied.
Leonxlnx `taste-skill` audit 2026-12-25 @bada7b7 (MIT, attributed; own words, nothing copied): merged rule above.
