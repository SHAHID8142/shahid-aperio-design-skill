---
name: comp-before-build
description: Approve direction with comps before building — two variants, one axis, approval gate. Use when visual direction is contested.
---

# Comp before build

Approve direction with comps before building — two variants differing on one axis, an explicit approval gate, and reproduction checked at exact comp size..

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Direction approval, visual concept selection.

**Do NOT use when:** Full builds (`landing-hero-and-conversion`) or redesign scope (`redesign-preservation`).

## Rules

1. **Two comps, one axis.** Variants differ on a single named axis so the choice teaches something.
2. **Approval gate.** No production build starts until one comp is explicitly approved.
3. **Exact-size reproduction.** The build is compared side by side with the comp at identical dimensions.
4. **Name the divergence.** The largest remaining difference between comp and build is stated in handoff.

5. [Enhancement] State the check result in handoff with the measured value, not an adjective.
- **Comp as measured contract.** Before asset production, map every
  salient region with stable id/kind/note/box, split by what varies
  independently (frame plate, image, each moving part separately;
  separate text bounded separately). Medium follows the pixels:
  painted material (figure, photo, product object, texture) ships
  as a raster plate; text, controls, chrome, countable diagrams,
  and anything that must move/scale/respond stay semantic code.
  Drawing painted material in CSS/SVG silently deletes the approved
  design; dropping an image-native region is an owner scope decision,
  never silent flattening. A comp crop is reference, never a
  production asset; plates are made before page code at >=1.5x
  region size, alpha checked on light and dark grounds, provenance
  recorded with each shipping raster. Owner reviews plates and
  which regions code draws before page code, then the assembled
  first viewport. After three failed hero/responsive attempts, stop
  and put the current build in front of the owner.
- **Design-tool comps (Stitch/Figma MCP).** A generated screen
  (Google Stitch MCP) or an existing Figma frame (Figma MCP) is a
  comp source, not an approval bypass: two variants/one axis and the
  owner gate still apply, generated content/numbers are placeholders
  until verified, and the build is a native rebuild in project
  tokens — never shipped generated code. Tool choice, setup,
  security, and fallback: `component-reference` rule 12.
- **Comp prompt and judging.** Prompt carries only what the image
  model cannot know: surface kind and viewport, product and visitor
  job in plain words, real content (names, numbers with units,
  offer/state, next action by name), what leads, parts in reading
  order, frame or explicitly no nav. Leave sizes/positions/colours
  out unless owner-pinned. A reference contributes palette/type/
  component character, never its content. Judge the render alone:
  subject pointable, mode readable without caption, one dominant
  move, rest quiet at real reading size; poster-like renders are
  not comps. Comp at the surface's own viewport.

## Checklist

- [ ] Two comps, one axis
- [ ] Approval gate
- [ ] Exact-size reproduction
- [ ] Name the divergence

## Anti-patterns

- Five variants differing in everything at once.
- Treating a Stitch/generated screen as approved production design, or shipping its code/skin without the gate and native rebuild.
- Build drifting from the approved comp unchecked.

## Verify

1. Side-by-side at same dimensions exists.
2. Largest divergence named in handoff.
3. Handoff names the measured result for each check above.

## Source

Gap-audit adoption 2026-12-20, inspired by Hallmark (MIT) — gap-audit inspiration, rewritten; no endorsement. Rules rewritten in
SADS measurable format; no external text copied.
