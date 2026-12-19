---
name: command-palette
description: Build command palettes and launchers that feel instant — cached results first, thin progress line not spinner, action bar naming the current action, second palette for item actions. Use when building or reviewing Cmd+K palettes, launchers, or global search.
---

# Command palette

It never shows a spinner. Cached results first, rows refresh in place, keys never move.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Cmd+K palettes, app launchers, global search.
- Keyboard-first tools.
- Reviewing search latency perception.

**Do NOT use when:** a plain in-page search field (use `search-bar-obvious`) or a toolbar of visible actions (use `toolbar-choices`).

## Rules

1. **Cached results show first,** refreshed in place as fresh results land; never an empty list while loading (see `perceived-performance`).
2. **Thin progress line, not a spinner.** Loading is a hairline; content stays put.
3. **Action bar names the current action** with the same keys in the same spot every time (Enter to run, Cmd+K for actions), so no tutorial is needed.
4. **Second palette for item actions:** Cmd+K on a selected item opens its action panel, keeping primary list clean (see `toolbar-choices`).
5. **Keyboard complete:** arrows, Enter, Escape restoring context (see `data-grid-focus`); mouse optional.

- [Enhancement] Palette is `role="dialog"` with `aria-modal`, input uses `aria-activedescendant`, options use `role="option"` with `aria-selected`.
- [Enhancement] `prefers-reduced-motion`: progress hairline and row refresh become instant, no shimmer.

## Checklist

- [ ] Stale results instant, refresh in place
- [ ] Progress hairline, no spinner, no empty flash
- [ ] Action bar labels current action and keys
- [ ] Item actions in second palette
- [ ] Full keyboard operation, Escape restores

## Anti-patterns

- Spinner over an empty list on every open.
- Results jumping as fresh data replaces layout.
- Actions hidden with no key hints.

## Verify

1. Open palette on throttled network: cached rows visible immediately, hairline progress, no spinner, no empty flash
2. Keyboard only: arrows move, Enter runs, Cmd+K opens item actions, Escape closes and focus returns to the invoking element
3. 375px viewport: palette fits without horizontal scroll; action bar keys remain visible

## Source

Design Motion reel, posted 2026-10-14, extracted 2026-12-19/20 from on-screen text in the browser (no transcript exists); see `SOURCES.md`. Source partial: decisions 1–4 read, fifth cropped.
