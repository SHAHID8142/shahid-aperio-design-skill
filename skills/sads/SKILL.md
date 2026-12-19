---
name: sads
description: Shahid Aperio Design Skill (SADS) — the umbrella command for this collection. Use whenever the user says SADS, /SADS, or asks to apply the Shahid Aperio design skills to a vibe-coded project, UI, or design review. Routes to the relevant sub-skills in this collection and applies their rules together.
---

# SADS — Shahid Aperio Design Skill

`SADS` is the owner's command for this whole collection. When the user
says **SADS** (or `/SADS`), do not treat it as a single rule. Treat it as:
"apply the Shahid Aperio design skills that fit this task, together."

For the explained do / don't version of applying this collection, read
[references/do-and-dont.md](references/do-and-dont.md). Every sub-skill
also carries its own `references/do-and-dont.md` — read it with the skill.

## When to use

- The user says `SADS`, `/SADS`, or "use SADS" in any agent or harness.
- The user asks for a design, UI, or UX pass on a vibe-coded project and
  this collection is installed.
- A task matches any sub-skill below, even if the user did not name it.

- `status-badges` — status columns, badges, dashboard tables. Four meanings, tinted fill, icon per status, state not verb.
- `perceived-performance` — loading states, likes, toggles, lists. Optimistic updates for safe actions, skeletons matching content, visible rollback.
- `color-system` — palette proportions, greys, contrast. 60-30-10, accent counted, tinted greys, WCAG ratios checked.
- `form-inputs` — forms, search fields, checkout inputs. Visible label, 44px/16px, focus ring, 3:1 border, errors after blur.
- `button-rules` — buttons, CTAs, dialogs. 44px target, action labels, one primary, loading without jump, disabled explains why.
- `design-tokens` — design systems, theming, dark mode. Colour roles by job, spacing/type scales, nested radius, shadow elevation scale.
- `toolbar-choices` — toolbars, editor chrome, crowded menus. Hick's law: 3–5 daily tools, one accent, labels under icons, rare behind More.
- `money-screens` — banking, payments, wallets, transfer confirmation. Balance largest, signed transactions, confirmation repeats facts, explicit status.

- `table-row-actions` — table row actions and data grids. Three icons visible, rest in overflow, tooltips on every icon.
- `booking-calendar` — booking and scheduling pickers. Taken days unpickable, times per day, selection stated in words, timezone explicit.
- `data-grid-focus` — editable grids and row popups. Escape restores the same cell, arrows keep working, destructive dialogs default to Cancel.

- `font-choice` — choosing UI typefaces. Font from the product's world, actually loaded, one family two weights, tabular numbers.
- `dashboard-overview` — project/deployment overviews. Status dot plus word, last shipped, one primary, card actions in overflow.
- `billing-page` — subscription billing. Next charge first, card warnings, prorated changes, plain cancel.
- `blank-page` — editors and empty states. Focus in title, chrome on hover, one hint, starting points fold away.
- `first-run-onboarding` — signup and activation. One question, few steps, end at the core action, no tours.
- `mobile-layout` — responsive and phone layouts. Tables to cards under 640px, no iOS zoom, thumb targets, safe areas, 375px test.
- `permission-prompts` — system permission asks. After the relevant action, pre-prompt context, one real shot.
- `honest-charts` — dashboards and analytics charts. Bars from zero, labelled axes, annotated events.
- `tree-navigation` — file trees and hierarchies. 16px indent, guide lines, keyboard support, deep-link reveal.
- `ai-composer` — AI chat inputs. Focus ring, send wakes with content, grows with text, attachments in place, send becomes stop.
- `voice-recording` — voice notes and hold-to-act. Hold records, slide cancels, loud state, accessible alternative.
- `command-palette` — Cmd+K palettes and launchers. Cached results first, progress hairline, action bar, second palette.

## Rules

1. **Route first, then apply.** Identify which sub-skills match the task,
   read each matching sub-skill in full, and apply their rules together.
   Never apply a sub-skill whose trigger does not match the task.
2. **Name what you applied.** In your reply, list the sub-skills you used
   by name, so the owner can see which lessons shaped the work.
3. **Conflicts:** a specific sub-skill rule beats a general one. If two
   sub-skills genuinely conflict, stop and ask the owner; do not silently
   pick one.
4. **No invention.** Sub-skills contain only lessons extracted from sources
   logged in `SOURCES.md`, rewritten in our own words. Do not add rules
   that are not in a sub-skill and present them as SADS rules.
5. **Verify, do not claim.** Every sub-skill has verification steps. Run
   them against the real build and report what you actually checked.

## Sub-skills in this collection

- `search-bar-obvious` — search fields, command palettes, filter boxes,
  and in-list search. Magnifier inside the field, placeholder naming the
  searchable objects, visible working shortcut, live results with
  highlighted matches, clear button, Escape clears before it closes.
- `rule-of-thirds-layout` — hero sections, image placement, column splits,
  faces/products/horizons/dividers in a frame. Subject on an intersection,
  1/3 + 2/3 splits instead of 50/50, look room in the facing direction,
  centered only when symmetry is the point.
- `whitespace-proximity` — forms, headings, label/value rows, captions,
  grouping. Labels tight to their field, headings closer to their section,
  captions closer to their image; space groups before boxes do.
- `alignment-edges` — layouts, forms, card lists, tables that look messy.
  One main edge, exact alignment or clear offset, edges on the spacing
  grid, numbers right and text left.
- `toast-feedback` — toasts, snackbars, transient feedback, delete/undo.
  Readable timers, one position, stack of three, Undo in the toast,
  blocking errors inline.
- `share-dialog-safety` — share dialogs, invites, permissions, access
  settings. People and link access separated, role per person, owner
  locked, Copy link primary, public access warned in place.
- `table-density` — data tables, lists, inboxes, density settings.
  Row height, padding, and font size move together; three presets;
  density for tables, never forms.
- `icon-system` — icon libraries, navigation, toolbars, icon-only
  controls. One set per product, stroke matched to font weight, one
  style per state, accessible names.
- `gradient-color` — gradients and colour ramps. Interpolate in OKLCH so
  complementary colours do not pass through grey; check the middle.
- `typography-scale` — type tokens, articles, landing pages. One ratio,
  few sizes, 45–75 character lines, max-width in ch on the text.
- `honest-promotions` — pricing, discounts, countdowns, stock badges.
  Real reference prices, timers that end, no fake urgency.

When new sub-skills are added to this repo, add them to this list in the
same commit, with their trigger in one line.

## Checklist

- [ ] Matching sub-skills identified and read in full
- [ ] Non-matching sub-skills left out, not applied by habit
- [ ] Applied sub-skills named in the reply
- [ ] Conflicts surfaced to the owner instead of silently resolved
- [ ] Each applied sub-skill's verification steps run on the real build

## Verify

After a SADS pass, re-read the checklist above against the finished work.
Confirm every claimed rule is visible in the build, every verification step
was actually run, and the reply names the sub-skills used. If a step could
not be run, say so plainly instead of claiming it passed.

## Source

Owner-defined umbrella command for this repository
(`shahid-aperio-design-skill`). No external source; sub-skill sources are
logged in `SOURCES.md` in the repo root.
