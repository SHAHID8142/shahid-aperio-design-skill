# AGENTS.md

This repository is a collection of Agent Skills distilled from reels and
shorts, for use in vibe-coded projects. It is harness-agnostic: skills live
in `skills/<name>/SKILL.md` and contain no agent-specific tooling.

## Catalog

- `sads` — the umbrella command. When the user says `SADS` or `/SADS`,
  route to the sub-skills below that match the task and apply them together,
  naming which ones were used.
- `search-bar-obvious` — use when building or reviewing any search field,
  command palette, filter box, or list search. Makes search instantly
  recognisable as search instead of looking like a generic text input.
- `rule-of-thirds-layout` — use when composing hero sections, placing a
  subject/face/product/horizon/divider in a frame, or splitting a section
  into columns. Subject on an intersection, 1/3 + 2/3 instead of 50/50,
  look room in the facing direction.
- `whitespace-proximity` — use when building or reviewing forms, headings,
  label/value rows, captions, or grouping. Related elements closer than
  unrelated ones; labels tight to fields, headings to their section.
- `alignment-edges` — use when building or reviewing layouts, forms, card
  lists, or tables. One main edge, exact or clearly offset, edges on the
  spacing grid, numbers right and text left.
- `toast-feedback` — use when building or reviewing toasts, snackbars,
  transient feedback, or delete/undo flows. Readable timers, one position,
  small stacks, Undo in the toast, blocking errors inline.
- `share-dialog-safety` — use when building or reviewing share dialogs,
  invites, permissions, or access settings. People and link access
  separated, role per person, owner locked, public access warned.
- `table-density` — use when building or reviewing data tables, lists,
  inboxes, or density settings. Coupled row/padding/font tokens, three
  presets, tables never forms, choice saved per user and per view.
- `icon-system` — use when choosing or reviewing UI icons or an icon
  library. One set per product, stroke matched to font weight, style
  means state, sizes on a grid, licence checked.
- `gradient-color` — use when building or reviewing gradients or colour
  ramps. Interpolate in OKLCH, choose the hue path, fall back to sRGB,
  check contrast across the whole gradient.
- `typography-scale` — use when setting type tokens, articles, or landing
  pages. One ratio scale, few sizes, 45–75 character lines, line height
  shrinking as size grows.
- `honest-promotions` — use when building or reviewing pricing, sales,
  countdowns, stock badges, or promo codes. Real reference prices,
  timers that end, stock counts that move.

- `status-badges` — use when building or reviewing status columns, badges, dashboard tables. Four meanings, tinted fill, icon per status, state not verb.
- `perceived-performance` — use when building or reviewing loading states, likes, toggles, lists. Optimistic updates for safe actions, skeletons matching content, visible rollback.
- `color-system` — use when building or reviewing palette proportions, greys, contrast. 60-30-10, accent counted, tinted greys, WCAG ratios checked.
- `form-inputs` — use when building or reviewing forms, search fields, checkout inputs. Visible label, 44px/16px, focus ring, 3:1 border, errors after blur.
- `button-rules` — use when building or reviewing buttons, CTAs, dialogs. 44px target, action labels, one primary, loading without jump, disabled explains why.
- `design-tokens` — use when building or reviewing design systems, theming, dark mode. Colour roles by job, spacing/type scales, nested radius, shadow elevation scale.
- `toolbar-choices` — use when building or reviewing toolbars, editor chrome, crowded menus. Hick's law: 3–5 daily tools, one accent, labels under icons, rare behind More.
- `money-screens` — use when building or reviewing banking, payments, wallets, transfer confirmation. Balance largest, signed transactions, confirmation repeats facts, explicit status.
- `table-row-actions` — use when building or reviewing table row actions and data grids. Three icons visible, rest in overflow, tooltips on every icon.
- `booking-calendar` — use when building or reviewing booking and scheduling pickers. Taken days unpickable, times per day, selection stated in words, timezone explicit.
- `data-grid-focus` — use when building or reviewing editable grids and row popups. Escape restores the same cell, arrows keep working, destructive dialogs default to Cancel.
- `font-choice` — use when building or reviewing choosing UI typefaces. Font from the product's world, actually loaded, one family two weights, tabular numbers.
- `dashboard-overview` — use when building or reviewing project/deployment overviews. Status dot plus word, last shipped, one primary, card actions in overflow.
- `billing-page` — use when building or reviewing subscription billing. Next charge first, card warnings, prorated changes, plain cancel.
- `blank-page` — use when building or reviewing editors and empty states. Focus in title, chrome on hover, one hint, starting points fold away.
- `first-run-onboarding` — use when building or reviewing signup and activation. One question, few steps, end at the core action, no tours.
- `mobile-layout` — use when building or reviewing responsive and phone layouts. Tables to cards under 640px, no iOS zoom, thumb targets, safe areas, 375px test.
- `permission-prompts` — use when building or reviewing system permission asks. After the relevant action, pre-prompt context, one real shot.
- `honest-charts` — use when building or reviewing dashboards and analytics charts. Bars from zero, labelled axes, annotated events.
- `tree-navigation` — use when building or reviewing file trees and hierarchies. 16px indent, guide lines, keyboard support, deep-link reveal.
- `ai-composer` — use when building or reviewing AI chat inputs. Focus ring, send wakes with content, grows with text, attachments in place, send becomes stop.
- `voice-recording` — use when building or reviewing voice notes and hold-to-act. Hold records, slide cancels, loud state, accessible alternative.
- `command-palette` — use when building or reviewing Cmd+K palettes and launchers. Cached results first, progress hairline, action bar, second palette.

- `app-shell-navigation` — use when building or reviewing app shells, sidebars, top navbars, breadcrumbs. Landmarks, skip link, aria-current, flat nav, mobile drawer/bottom tabs.
- `layout-grid-system` — use when building or reviewing page layout 768px to ultrawide. Container max-widths, breakpoint scale, grid tracks, no body overflow-x.
- `modals-and-drawers` — use when building or reviewing dialogs, confirmations, drawers, bottom sheets. Focus trap/restore, Escape, unsaved warnings, destructive defaults.
- `menus-and-popovers` — use when building or reviewing dropdown/overflow/context menus, popovers, tooltips. Pattern separation, collision positioning, APG keys, WCAG 1.4.13.

- `filtering-and-pagination` — use when building or reviewing faceted filters, sorting, chips, pagination/load-more, URL state sync.
- `form-flows-and-validation` — use when building or reviewing whole-form layout, grouping, wizards, error summaries, dirty-state save/discard.
- `tabs-and-disclosure` — use when building or reviewing in-page tabs, segmented controls, accordions, disclosures. APG keys, URL tab state.

- `error-and-recovery-states` — use when building or reviewing 404/403/500, error boundaries, offline, timeouts, session expiry. Isolated failures, three-part copy, recovery actions.
- `media-and-file-upload` — use when building or reviewing uploads and media rendering. Dropzone+picker, queue progress, CLS-proof images, alt/loading priorities.
- `motion-and-microinteractions` — use when building or reviewing UI transitions and micro-feedback. Duration/easing tokens, compositor properties, reduced motion.

## Rules for agents working in this repo

- One video lesson becomes one skill. Do not merge unrelated lessons.
- Rewrite instructions in your own words. Never paste a transcript, caption,
  or on-screen text verbatim into a skill.
- Log every source in `SOURCES.md` (creator, date, link, what was read).
  If part of a video could not be read, say so; do not invent its content.
- **Check the source before trusting it.** If a provided reel/short contains
  a mistake, a wrong or outdated claim, or incomplete information, do not
  copy it into a skill as-is. Flag the specific problem to the owner, propose
  what can be improved, enhanced, or added, and ask the owner what to do
  before finalising the skill. The owner's decision is recorded in
  `SOURCES.md` alongside the source.
- Every skill needs: when to use it, the rules, a checklist, anti-patterns,
  and verification steps that can be checked in a real build.
- If a new reel/short is similar to an existing skill, merge it into that
  skill as an enhanced version without asking the owner for permission
  (owner rule, 2026-12-19). Credit it as an additional source in
  `SOURCES.md` and record the merge there. Still flag mistakes or gaps in
  the delivery message; the no-ask rule covers the merge decision, not
  hiding problems.
- Every skill also carries `references/do-and-dont.md`: the explained
  reference version of the lesson — what to do, what not to do, why, and a
  good-vs-bad example where one fits. The skill says when and what; the
  reference explains how to design and how not to. `SKILL.md` links to it.
- Standards-based additions beyond a source lesson (WCAG, ARIA, browser
  behaviour, responsive edge cases) are marked `[Enhancement]` in the
  skill body, distinct from the original lesson. Never silently alter or
  fabricate claims attributed to source creators in `SOURCES.md`.
- Router discipline lives in `skills/sads/SKILL.md`: tiered catalog,
  3–6 skill context budget (max 8), conflict hierarchy, and reporting of
  applied/skipped skills and clash resolutions.
- Run `python3 scripts/check-skills.py` before committing. It must pass.
- Keep skill names kebab-case and identical to their folder names.
