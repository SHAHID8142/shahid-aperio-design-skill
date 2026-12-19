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

**Use when:** the user says `SADS`, `/SADS`, or "use SADS"; asks for a
design, UI, or UX pass on a vibe-coded project with this collection
installed; or a task matches a sub-skill below even if unnamed.

**Do NOT use when:** the task has no UI/design surface (pure backend,
data, or copy-editing work), or the user names a different design system
that overrides this collection.

## Context budget

Load only directly matching sub-skills: **target 3 to 6 per task, max 8**.
Route by tier: foundations first for system-wide work, components for
widget work, screens/flows for page work — then pull in only the
neighbouring skills the task actually touches. Loading all 34 dilutes
every rule; a sharp subset applied fully beats the whole catalog skimmed.

## Rules

1. **Route first, then apply.** Identify matching sub-skills within the
   context budget, read each in full (with its reference), apply together.
   Never apply a sub-skill whose trigger does not match.
2. **Report routing.** State (a) which skills you applied, (b) which
   nearby skills you skipped and why, and (c) how you resolved any rule
   clash, naming the hierarchy level that decided it.
3. **No invention.** Sub-skills contain source lessons logged in
   `SOURCES.md`, rewritten in our own words, plus additions explicitly
   marked `[Enhancement]`. Do not present unmarked additions as SADS
   rules, and never alter claims attributed to source creators.
4. **Verify, do not claim.** Run each applied skill's verification steps
   against the real build and report what you actually checked; if a
   step could not be run, say so plainly.

## Conflict resolution hierarchy

When rules clash, the higher level wins; do not silently pick:

1. **Accessibility, security & data safety** — WCAG contrast, keyboard
   focus and restoration, ARIA names, `share-dialog-safety` access rules,
   Cancel-default on destructive actions.
2. **Mobile & input usability** — 44px targets on coarse pointers, 16px
   input text against iOS zoom, no 375px overflow, safe areas.
3. **Interaction clarity & honest UX** — `honest-charts`,
   `honest-promotions`, clear states, no fake urgency or silent failure.
4. **Visual polish & compact density** — `table-density`,
   `rule-of-thirds-layout`, spacing and composition preferences.

Worked examples: dense table rows yield to 44px touch targets on coarse
pointers (level 2 over 4); a pale editor placeholder still meets 4.5:1
(level 1 over 4); a specific sub-skill rule beats a general one only
within the same level. Genuine same-level conflicts go to the owner.

## Sub-skills in this collection

### Tier 1: Foundations

- `design-tokens` — use when building or reviewing design systems, theming, dark mode. Colour roles by job, spacing/type scales, nested radius, shadow elevation scale.
- `color-system` — use when building or reviewing palette proportions, greys, contrast. 60-30-10, accent counted, tinted greys, WCAG ratios checked.
- `gradient-color` — use when building or reviewing gradients or colour
- `typography-scale` — use when setting type tokens, articles, or landing
- `font-choice` — use when building or reviewing choosing UI typefaces. Font from the product's world, actually loaded, one family two weights, tabular numbers.
- `icon-system` — use when choosing or reviewing UI icons or an icon
- `whitespace-proximity` — use when building or reviewing forms, headings,
- `alignment-edges` — use when building or reviewing layouts, forms, card
- `rule-of-thirds-layout` — use when composing hero sections, placing a
- `mobile-layout` — use when building or reviewing responsive and phone layouts. Tables to cards under 640px, no iOS zoom, thumb targets, safe areas, 375px test.

- `app-shell-navigation` — use when building or reviewing app shells, sidebars, top navbars, breadcrumbs. Landmarks, skip link, aria-current, flat nav, mobile drawer/bottom tabs.

- `layout-grid-system` — use when building or reviewing page layout 768px to ultrawide. Container max-widths, breakpoint scale, grid tracks, no body overflow-x.

- `motion-and-microinteractions` — use when building or reviewing UI transitions and micro-feedback. Duration/easing tokens, compositor properties, reduced motion.

### Tier 2: Components & Interactions

- `button-rules` — use when building or reviewing buttons, CTAs, dialogs. 44px target, action labels, one primary, loading without jump, disabled explains why.
- `form-inputs` — use when building or reviewing forms, search fields, checkout inputs. Visible label, 44px/16px, focus ring, 3:1 border, errors after blur.
- `search-bar-obvious` — use when building or reviewing any search field,
- `command-palette` — use when building or reviewing Cmd+K palettes and launchers. Cached results first, progress hairline, action bar, second palette.
- `toolbar-choices` — use when building or reviewing toolbars, editor chrome, crowded menus. Hick's law: 3–5 daily tools, one accent, labels under icons, rare behind More.
- `toast-feedback` — use when building or reviewing toasts, snackbars,
- `status-badges` — use when building or reviewing status columns, badges, dashboard tables. Four meanings, tinted fill, icon per status, state not verb.
- `table-density` — use when building or reviewing data tables, lists,
- `table-row-actions` — use when building or reviewing table row actions and data grids. Three icons visible, rest in overflow, tooltips on every icon.
- `data-grid-focus` — use when building or reviewing editable grids and row popups. Escape restores the same cell, arrows keep working, destructive dialogs default to Cancel.
- `tree-navigation` — use when building or reviewing file trees and hierarchies. 16px indent, guide lines, keyboard support, deep-link reveal.
- `honest-charts` — use when building or reviewing dashboards and analytics charts. Bars from zero, labelled axes, annotated events.
- `booking-calendar` — use when building or reviewing booking and scheduling pickers. Taken days unpickable, times per day, selection stated in words, timezone explicit.
- `ai-composer` — use when building or reviewing AI chat inputs. Focus ring, send wakes with content, grows with text, attachments in place, send becomes stop.
- `voice-recording` — use when building or reviewing voice notes and hold-to-act. Hold records, slide cancels, loud state, accessible alternative.
- `perceived-performance` — use when building or reviewing loading states, likes, toggles, lists. Optimistic updates for safe actions, skeletons matching content, visible rollback.

- `modals-and-drawers` — use when building or reviewing dialogs, confirmations, drawers, bottom sheets. Focus trap/restore, Escape, unsaved warnings, destructive defaults.

- `menus-and-popovers` — use when building or reviewing dropdown/overflow/context menus, popovers, tooltips. Pattern separation, collision positioning, APG keys, WCAG 1.4.13.

- `filtering-and-pagination` — use when building or reviewing faceted filters, sorting, chips, pagination/load-more, URL state sync.

- `form-flows-and-validation` — use when building or reviewing whole-form layout, grouping, wizards, error summaries, dirty-state save/discard.

- `tabs-and-disclosure` — use when building or reviewing in-page tabs, segmented controls, accordions, disclosures. APG keys, URL tab state.

- `media-and-file-upload` — use when building or reviewing uploads and media rendering. Dropzone+picker, queue progress, CLS-proof images, alt/loading priorities.

### Tier 3: Screens & Flows

- `dashboard-overview` — use when building or reviewing project/deployment overviews. Status dot plus word, last shipped, one primary, card actions in overflow.
- `billing-page` — use when building or reviewing subscription billing. Next charge first, card warnings, prorated changes, plain cancel.
- `money-screens` — use when building or reviewing banking, payments, wallets, transfer confirmation. Balance largest, signed transactions, confirmation repeats facts, explicit status.
- `share-dialog-safety` — use when building or reviewing share dialogs,
- `blank-page` — use when building or reviewing editors and empty states. Focus in title, chrome on hover, one hint, starting points fold away.
- `first-run-onboarding` — use when building or reviewing signup and activation. One question, few steps, end at the core action, no tours.
- `permission-prompts` — use when building or reviewing system permission asks. After the relevant action, pre-prompt context, one real shot.
- `honest-promotions` — use when building or reviewing pricing, sales,

- `error-and-recovery-states` — use when building or reviewing 404/403/500, error boundaries, offline, timeouts, session expiry. Isolated failures, three-part copy, recovery actions.

When new sub-skills are added to this repo, add them to the correct tier
in the same commit, with their trigger in one line.

## Checklist

- [ ] Matching sub-skills identified within the 3–6 (max 8) budget
- [ ] Applied, skipped-nearby, and clash resolutions reported
- [ ] Each applied skill's verification steps run on the real build
- [ ] No unmarked rule presented as a source lesson

## Verify

1. Count loaded sub-skills: 3–6, never more than 8, each trigger-matched.
2. Reply names applied skills, skipped neighbours, and clash resolutions
   with hierarchy levels.
3. Every verification claim corresponds to a check actually run; unrun
   steps are stated as unrun.

## Source

Owner-defined umbrella command for this repository
(`shahid-aperio-design-skill`). No external source; sub-skill sources are
logged in `SOURCES.md` in the repo root.
