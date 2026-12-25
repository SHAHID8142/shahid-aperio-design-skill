---
name: existing-project-token-sync
description: Extract an existing project's tokens and components before adding sections. Use when working inside a site or app that already exists.
---

# Existing project token sync

Tier 1 foundation skill. The failure this prevents: SADS lands in an
existing site, the agent builds a new section with its own colours,
fonts, radii, and button style — the section looks fine alone and
foreign on the page — or worse, "fixes" the whole site's tokens
unasked. Authority hierarchy already says project conventions outrank
reel tips; this skill makes that mechanical: extract what the project
already uses, record it, build inside it, and change it only as an
explicit, propagated decision.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- Adding a section, page, or component to an existing site/app.
- First SADS use in an old project (old-project scan), before any
  visual work.
- A redesign/unslop pass must preserve brand while fixing tells.
- Two parts of a project visibly disagree (two button styles, drifted
  greys) and someone must name the canonical set.

**Do NOT use when:** greenfield project with no existing design
(define tokens with `design-tokens`); changing the whole design
system on purpose (owner-approved redesign — use
`redesign-preservation` + `design-system-governance`); extracting a
third-party brand's identity (use `brand-truth-verification`).

## Rules

1. **Extract before building — mandatory in old projects.** Before
   the first section/component edit, scan and record: CSS variables /
   Tailwind or theme config, font families and weights actually
   loaded, type scale in use, colour values with their roles, spacing
   rhythm, radius/shadow values, breakpoints, button/input/card
   patterns, icon set. Sources in order: token/theme files, global
   CSS, component library, then rendered pages. [Enhancement] Write
   the result to `docs/DESIGN-SYNC.md` (or the project's existing
   design doc) with file paths as evidence — memory of a scan is not
   a scan.
2. **Name the canonical set, flag the drift.** Where the project
   disagrees with itself (three greys, two radii, a stray font),
   list each variant with where it appears and how often. The most
   used / token-file value is canonical by default; drift is reported
   to the owner, not silently unified and not copied into new work.
3. **Build inside the extracted system.** New section uses the
   project's tokens, fonts, spacing, and existing components first
   (component sourcing order: existing components → project primitive
   library → new). A value not in the system needs a reason recorded
   in the gate report; "SADS foundations prefer it" is not a reason —
   project conventions outrank generic rules.
4. **Missing token = extend, don't invent parallel.** If the section
   genuinely needs a value the system lacks (a warning colour, a
   larger display size), add it to the token source in the project's
   naming grammar, use it, and record the addition. Hard-coded hex/px
   in the new section while tokens exist is a gate failure.
5. **Match behaviour, not just looks.** Hover/focus states, motion
   timing, loading skeletons, error presentation, and density follow
   the existing product. A new section with different focus rings or
   animation feel reads as foreign even with identical colours.
6. **Screenshot the seam.** Verification includes the new section
   rendered between its real neighbours (header above, next section
   below) at desktop and 375px. Judged alone, everything matches;
   judged at the seam, drift shows. [Enhancement] Compare against an
   existing section side by side: same heading rhythm, same button,
   same card padding logic.
7. **Changing the system is a separate, approved chunk.** If
   extraction reveals the system itself is the problem (inaccessible
   contrast, slop tells everywhere), say so with evidence and propose
   a token-change chunk with propagation (token source → components →
   preview → docs, old-value grep = zero). Never restyle by stealth
   inside a section chunk.
8. **Keep the sync record current.** Token additions/changes update
   `docs/DESIGN-SYNC.md` in the same chunk. A stale sync record sends
   the next agent back to guessing — the exact failure this skill
   exists to prevent.

## Checklist

- [ ] Tokens/components extracted and recorded with file-path evidence before visual edits
- [ ] Canonical values named; drift variants listed with locations, reported not copied
- [ ] New work uses project tokens/components; no hard-coded values where tokens exist
- [ ] Missing values added to token source in project grammar, recorded
- [ ] States/motion/density match existing product behaviour
- [ ] Seam screenshot: new section between real neighbours, desktop + 375px
- [ ] System-level problems proposed as separate chunk, never stealth-restyle
- [ ] Sync record updated same chunk

## Anti-patterns

- New section in SADS-default colours/fonts on a branded site.
- "While I'm here" global token cleanup inside a section fix.
- Copying the drifted variant because it was nearest in the file.
- Extracting from memory of the homepage instead of token files.
- Approving the section alone, never rendered between neighbours.

## Verify

1. `docs/DESIGN-SYNC.md` (or project design doc) exists, values trace
   to named files, dated this engagement.
2. Grep the new section for hex/px/font literals outside token
   references: near zero, each exception justified in gate report.
3. Seam screenshots desktop + 375px: heading rhythm, button, spacing
   indistinguishable in system from neighbouring sections.
4. Drift list delivered to owner; no drift silently unified or copied.
5. Any token change shows propagation proof (old value grep = zero in
   current files) or an explicit separate-chunk proposal.

## Source

Owner request (Shahidul, 2026-12-25) after external audit simulation:
existing-project section work lacked a mandatory token-extraction step,
so new sections could look foreign or trigger stealth restyles.
Builds on the authority hierarchy (project conventions outrank reel
tips) and `redesign-preservation`; extraction record and seam-check
specifics marked [Enhancement].
