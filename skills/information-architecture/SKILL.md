---
name: information-architecture
description: Organise content and navigation so people can predict where things live: sitemap, labelling, wayfinding, breadcrumbs, mega menus, and depth-versus-breadth trade-offs. Use when planning a site, app structure, docs, or reorganising a confusing navigation.
---

# Information architecture

Information architecture is the promise that things are where users expect them. When it fails, no visual polish saves the product; people simply cannot find anything.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Planning a new site, app, docs set, or dashboard structure.
- Users cannot find features, or navigation has grown by accretion.
- Naming sections, writing labels, or designing breadcrumbs and mega menus.

**Do NOT use when:** the visual shell itself (use `app-shell-navigation`) or a single page layout (use `page-anatomy-by-job`).

## Rules

1. **Group by user task, not org chart.** Sections mirror what people came to do, never internal team names (see `ux-laws`).
2. **Labels are predictions.** A label must let a first-time user guess what is behind it; clever names fail, plain nouns win (see `ux-microcopy-and-labels`).
3. **Breadth beats depth.** Prefer more top-level choices with clear labels over deep nesting; every extra level costs orientation.
4. **One home per item, many paths to it.** Each thing lives in one canonical place; search, cross-links, and shortcuts provide other routes (see `search-ux-deep`).
5. **Wayfinding is always visible.** Current section, breadcrumb path, and page title agree; users can answer where am I, where can I go, how do I get back (see `app-shell-navigation`).
6. **Breadcrumbs show hierarchy, not history.** They mirror the structure, every crumb is a link except the current page, and they never replace primary navigation.
7. **Mega menus earn their size.** Use them only when the catalogue is genuinely wide; group columns with headings, keep the full menu keyboard-operable (see `menus-and-popovers`).
8. **Test with card sorting and tree testing.** Let users group and find before building; five users finding the wrong home is data, not opinion.
9. **URLs mirror the architecture.** Path segments match section names, stay stable, and remain readable when shared (see `state-management`).
10. **Empty sections are deleted, not hidden.** A category with one item merges upward; navigation never advertises dead ends (see `blank-page`).
11. **Growth has a rule.** Decide in advance where the next ten features would live; if nowhere fits, the architecture, not the feature, is wrong.

- [Enhancement] Keep a living sitemap document with owner per section; navigation changes update it in the same commit.
- [Enhancement] Run a yearly findability audit: top twenty tasks, timed, first-click success recorded.

## Anti-patterns

- Navigation mirroring the org chart, labelled with internal team names.
- Clever section labels a first-time user cannot predict; five levels of nesting.
- The same item with two canonical homes whose copies drift apart.
- Breadcrumbs showing click history instead of hierarchy, current page linking to itself.
- Empty categories advertised in nav; a mega menu for six links that traps the keyboard.

## Verify

1. Five first-time users find the top tasks from labels alone, first click correct.
2. Every page shows current section and breadcrumb path that matches the URL.
3. No item has two canonical homes; cross-links point to the one home.
4. Card-sort or tree-test evidence exists for major groupings.
5. Navigation survives 320px and long translated labels without truncation hiding meaning.

## Source

Owner-curated gap research, 2026-12-24 (SADS gap analysis): no existing skill covered this ground. Rules written from web standards and production UI practice, cross-linked to existing SADS skills.

## Checklist

1. Sections grouped by user task with predictive plain labels.
2. Breadth over depth, one home per item, many paths to it.
3. Wayfinding visible: section, breadcrumbs, title, URL agree.
4. Findability tested with real users before and after changes.
