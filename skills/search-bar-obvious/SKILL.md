---
name: search-bar-obvious
description: Make a search field instantly recognisable as search instead of a generic text input. Use when building or reviewing any search bar, filter box, or in-list search in a web or app UI.
---

# Search Bar Obvious

A search field that looks like an email or name field will be missed.
Users should recognise search by its shape before reading a single word.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Building a search bar, filter input, or list search.
- Reviewing a UI where search exists but users do not find or use it.
- Auditing form-heavy screens where search blends into other inputs.

**Do NOT use when:** a Cmd+K launcher or action palette (use `command-palette`), or a generic form field (use `form-inputs`).

## Rules

1. **Magnifier inside, on the left.** Put a search icon inside the field at
   the leading edge. It is the shape cue that separates search from every
   other text input. Keep it visible in empty, focused, and filled states;
   do not swap it away when text appears.
2. **Placeholder names the scope.** Say what can be searched — the actual
   objects in this product, e.g. "Search invoices, people, files". Never
   use the bare word "Search" as the placeholder, and never rely on the
   placeholder as the only label for accessibility.
3. **Show the shortcut, and make it real.** Display the keyboard shortcut
   at the trailing edge of the field (`Cmd+K` / `Ctrl+K`, or `/`) and wire
   it to focus or open search from anywhere on the page. A shortcut hint
   that does nothing is worse than none. Do not steal `/` while the user is
   typing in another field.
4. **Results as you type.** Update results live after a short debounce of
   about 150–200 ms — fast enough to feel instant, slow enough to avoid a
   request per keystroke. Highlight the matched letters or terms in each
   result so scanning is effortless. Handle empty, loading, and no-results
   states explicitly; never flash a blank panel.
5. **Clear button, then Escape order.** Once the field contains text, show
   a clear (×) button that empties the query and keeps focus in the field.
   Pressing Escape clears the query first; pressing it again closes the
   results. Do not close everything on the first Escape and lose the query.

- **Search opens as a dedicated sheet on mobile.** Full-screen, one task,
  instead of an inline form competing with promos and tabs. (Source
  partially extracted from on-screen text; see SOURCES.md.)

- [Enhancement] Search input carries an accessible name (`aria-label` or associated label); results container uses `role="listbox"`/`aria-live` so result counts are announced.

- [Enhancement] Faceted filtering and result paging follow `filtering-and-pagination`.

## Checklist

- [ ] Magnifier icon inside the field, leading edge, always visible
- [ ] Placeholder names searchable objects, not just "Search"
- [ ] Shortcut hint shown at trailing edge and works from anywhere
- [ ] Live results after ~150–200 ms debounce, matches highlighted
- [ ] Empty / loading / no-results states designed, not blank
- [ ] Clear button appears only when text is present, keeps focus
- [ ] Escape clears first, closes second
- [ ] Accessible name on the field (label or `aria-label`), visible focus ring

## Anti-patterns

- Search styled identically to email/name inputs, distinguished only by a
  label above it.
- Placeholder that says only "Search", or disappears with no other cue.
- Shortcut badge rendered as decoration with no key handler behind it.
- Search that only runs on Enter with no live feedback.
- First Escape closing the panel and discarding the typed query.
- Clear button that also blurs the field or resets unrelated filters.

## Verify

1. Screenshot: magnifier visible inside field in empty, focused, and filled states
2. Type a query: results appear after 150–200ms debounce with matches highlighted; clear button present
3. Press the shown shortcut from outside the field: focus lands in search; shortcut does not fire while typing in another input
4. Escape once clears query, Escape again closes results; 375px viewport shows no overflow and shortcut hint hidden

## Source

Distilled from a Design Motion reel posted 2026-12-19:
https://facebook.com/reel/1481098980892516/
Rewritten in our own words; see SOURCES.md in the repo root.

Full-screen search sheet merged from a Design Motion reel (posted 2026-10-25), extracted from on-screen text in the browser; source was partial, remaining decisions not readable and not invented.
