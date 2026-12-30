---
name: table-density
description: Design table density presets as coupled row, padding, font tokens. Use when building data tables, lists, or density settings.
---

# Table density

Shrinking the font is not density. A table wasting half the screen is
fixed by moving row height, padding, and font size together — or not
at all.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Data tables, list views, inboxes, admin grids, invoice/order lists.
- Adding a density setting (comfortable / compact / dense).
- Reviewing a table that shows too few rows or feels cramped.

**Do NOT use when:** forms (never density-controlled) or phone layouts under 640px (use `mobile-layout` card collapse).

## Rules

1. **Couple the tokens.** A density preset changes row height, cell
   padding, and font size together as one token set. Changing only one
   produces tall rows full of empty air around tiny text, or tight rows
   strangling large text.
2. **Three presets, no slider.** Offer comfortable, compact, and dense.
   Nobody wants to drag a slider to find a readable table; three named
   choices cover real preferences and can each be designed properly.
3. **Density belongs to tables and lists, never forms.** Forms keep
   comfortable targets and readable type at every setting. A cramped
   form is harder to tap and harder to read, and form errors cost more
   than table rows.
4. **Save per user and per view.** The same person wants a dense invoice
   table and a comfortable inbox in one app. Persist the choice per user
   and per view, not as one global setting.
5. **Default from the pointer.** Touch screens start comfortable, mouse
   starts compact — a finger needs a taller row than a cursor. Even the
   densest preset keeps interactive row actions at ≥44px on coarse pointers (hierarchy level 2 over density, level 4)
   and text at a readable minimum; density never overrides zoom or
   text-scaling settings.
6. **Density changes spacing, not structure.** Columns, alignment,
   sticky headers, and row actions stay put across presets; only the
   coupled tokens move. Switching density must not lose scroll position,
   selection, or the row being read. Use middle-truncation for long
   filenames/IDs/hashes in table cells (see `typography-scale`).
7. **Row details in a sticky-header side drawer (`#35` C2).** Open
   table-row details in a sticky-header side drawer over the table so
   scroll position, active filters, and pagination state stay intact on
   close (see `modals-and-drawers`).
8. **Pin both sticky header and leading column (`#35` C7).** Wide
   horizontally scrollable data tables pin BOTH the sticky header row
   and the sticky leading identity column, with subtle scroll-edge
   separation cues while scrolling.

- [Enhancement] Density presets are tokens (`--row-h`, `--cell-pad`, `--cell-font`); components never hard-code density values.

- [Enhancement] Filtering, sorting, and pagination state follow `filtering-and-pagination`.

**External audit additions (2026-12-20):**
- [U57] Row states recognisable without colour alone — pass a greyscale screenshot test.

## Checklist

- [ ] Each preset couples row height + padding + font size as tokens
- [ ] Exactly three named presets, no continuous slider
- [ ] Forms unaffected by density setting
- [ ] Choice persisted per user and per view
- [ ] Default chosen by pointer type; touch targets stay usable
- [ ] Text scaling / zoom still respected at densest preset
- [ ] Switching density preserves scroll, selection, and structure
- [ ] Row details open in sticky-header side drawer preserving filters/scroll/page; wide tables pin header + leading column with scroll cues

## Anti-patterns

- Font-size-only "density" leaving tall empty rows.
- A slider with fifty unnamed stops nobody can reproduce.
- One global density forced on every view and every user.
- Dense preset shrinking tap targets below usable size.
- Density setting that also cramps forms and dialogs.
- Navigating away from a table to inspect a row and losing scroll/filter state; sticky column omitted on wide multi-column grids.

## Verify

1. Switch comfortable/compact/dense: row height, padding, font size change together; scroll position and selection survive
2. Coarse-pointer check: interactive row targets remain ≥44px in every preset, including dense
3. 200% zoom in dense: no clipped text; reload: choice persists per user and per view
4. Row detail & wide-scroll check: opening/closing row drawer restores scroll/filter/page state; horizontal + vertical scroll keeps header and leading column pinned with visible scroll-edge cues.

## Source

Design Motion reel, posted 2026-12-06, extracted 2026-12-19 and rewritten
in our own words; see `SOURCES.md` in the repo root. Target-size and
text-scaling floors, and density preserving scroll/selection/structure,
were added as enhancements under the owner's standing enhanced-version
rule.
Design Motion `#22` C9 cross-ref (`typography-scale`) and ReUI sticky-header row drawer + dual sticky axes (`#35` C2 & C7, 2026-12-30).
