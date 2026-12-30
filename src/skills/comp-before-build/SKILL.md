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
- **Taste calibration gate (`#56`).** If `docs/TASTE.md` exists (from
  `component-reference` Love-vs-Pass calibration), read and apply its
  owner-approved Do/Avoid rules before drafting comps or previews, and
  supply `docs/TASTE.md` to the Isolated Critic when judging renders.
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

- **Mandatory screenshot loop — the agent judges its own render
  before the owner sees it (owner rule, 2026-12-29).** Building a
  screen/section is not done when code compiles. Loop until clean
  or 3 passes, whichever first: (1) render at the real viewport
  (device/emulator/browser, light + dark where both ship);
  (2) screenshot; (3) judge the screenshot against the approved
  comp, the negative references (`component-reference` rule 13),
  and container discipline (card/hairline necessity) — name each
  defect found, in writing; (4) fix; (5) re-screenshot and confirm
  each named defect is gone and no new one appeared. Only then
  show the owner, with the final screenshot as evidence. Claiming
  "done" from code alone, or making the owner the first person to
  see the render, fails the gate. [Enhancement] Animation is
  judged from a recording/profile, not a still
  (`motion-and-microinteractions` spec + smoothness verify); a
  screenshot cannot prove motion. If no render path exists in the
  harness, say so plainly and hand over the exact launch step —
  never fake the loop.
- **Unobstructed, full-page & state captures (preview & visual chunks).**
  - *Disable dev chrome:* turn off/hide framework dev toolbars or overlays
    (e.g., Astro `astro-dev-toolbar`, Next.js dev indicator) before capturing
    so overlays never obscure text, hex codes, or controls.
  - *Full-page + `1:1` viewport crops + state evidence:* never submit
    viewport-only clipped screenshots for multi-section previews or pages, and
    never rely solely on compressed full-page strips where typography or muted
    contrast cannot be read. Capture: (1) full-page desktop (`1440px` wide,
    full document height), (2) **1–2 readable `1:1` viewport crops** (e.g.,
    `1440×900` hero/slice and component band) verifying typography, focus rings,
    and WCAG `>= 4.5:1` contrast on muted/secondary descriptions, (3) full-page
    mobile (`390px` wide, verifying `scrollWidth <= innerWidth` without masking
    via `body`/`html { overflow-x: hidden }`), and (4) key interactive states
    (opened mobile menu drawer, active tab/filter/error state).
  - *Stale-evidence hygiene:* overwrite/clear superseded screenshots (or version
    filenames cleanly) before handing paths to the Critic or owner so old
    captures never mix into a review.
## Checklist

- [ ] Two comps, one axis
- [ ] Approval gate
- [ ] `docs/TASTE.md` applied to comps/preview and Critic review (when present)
- [ ] Exact-size reproduction
- [ ] Name the divergence
- [ ] Screenshot loop run: unobstructed full-page 1440/390 + 1–2 readable `1:1` viewport crops + interactive-state captures judged (no stale files mixed in) → fixed → re-screenshotted
- [ ] Owner shown final fresh full-page, `1:1` crop, and state screenshots (overflow unmasked), not code claims

## Anti-patterns

- Five variants differing in everything at once.
- Treating a Stitch/generated screen as approved production design, or shipping its code/skin without the gate and native rebuild.
- Build drifting from the approved comp unchecked.
- Owner is the first to see the render; agent shipped from code
  alone and owner corrections become the QA loop.
- Clipped viewport-only screenshots, framework dev toolbars covering rendered UI, or `body`/`html { overflow-x: hidden }` masking mobile horizontal overflow.

## Verify

1. Side-by-side at same dimensions exists.
2. Largest divergence named in handoff.
3. Handoff names the measured result
4. Fresh unobstructed full-page 1440px desktop, `1:1` readable viewport crops (verifying type/focus/muted `>=4.5:1` contrast), 390px mobile, and interactive-state screenshots attached (zero stale captures, zero `overflow-x: hidden` masking); defect loop items confirmed resolved.
5. When `docs/TASTE.md` exists, verify comp and Critic check cite compliance with its Do/Avoid rules.

## Source

Gap-audit adoption 2026-12-20, inspired by Hallmark (MIT) — gap-audit inspiration, rewritten; no endorsement. Rules rewritten in
SADS measurable format; no external text copied.
Josh Blatchford taste calibration (GitHub `#56`, extracted 2026-12-30): `docs/TASTE.md` read-before-comp and Critic-review gate.
