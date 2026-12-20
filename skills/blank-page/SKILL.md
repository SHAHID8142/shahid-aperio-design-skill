---
name: blank-page
description: Design blank-page and empty-editor states that invite writing — focus in title, chrome hidden until hover, one hint line, pale placeholder, starting points that fold away. Use when building or reviewing note/doc editors, empty states, or creation flows.
---

# Blank page

A blank page should never feel empty or broken. Focus, one hint, and starting points that disappear once writing begins.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Document/note editors and page creation.
- Empty states for content tools.
- Reviewing creation flows with dead blank screens.

**Do NOT use when:** empty list/search results (state design within the owning component skill) or onboarding (use `first-run-onboarding`).

## Rules

1. **Focus starts in the title.** The title is the first field; no separate Create step before writing.
2. **Chrome hidden until hover.** Icon, cover, and comment actions appear on hover; zero chrome at rest.
3. **One grey hint line teaches the command** (for example press '/' for blocks). One hint, not a tutorial overlay.
4. **Placeholder pale, gone on first keystroke.** Too bright and it looks already filled; it must read as invitation, not content — but never below 4.5:1 contrast — accessibility (hierarchy level 1) beats paleness (level 4); see `color-system`.
5. **Starting points fold away.** Table/board/list/template choices offered up front, disappearing on first keystroke into a clean page.

- [Enhancement] Hover-only chrome must also appear on `:focus-within` so keyboard users can reach it.

- [Enhancement] Full-page and widget error states follow `error-and-recovery-states`.

**External audit additions (2026-12-20):**
- [U13] Typed empty states — first-use, cleared, no-results, no-permission, failed — each with its own next action; never a bare 'no results'.

## Checklist

- [ ] Cursor in title on open, no create step
- [ ] Chrome invisible at rest, present on hover
- [ ] Single hint line for the key command
- [ ] Placeholder clearly not content, vanishes on typing
- [ ] Templates offered, then gone once writing starts

## Anti-patterns

- Blank page with no focus and no hint: is it broken?
- Toolbars and chrome crowding an empty page.
- Bright placeholder mistaken for real title.
- Template gallery permanently occupying the page.

## Verify

1. New page: cursor in title without clicking; chrome invisible at rest, appears on hover AND keyboard focus
2. First keystroke: placeholder and starting points gone; placeholder contrast ≥4.5:1 despite pale styling
3. 375px: hint line and starting points fit; reduced-motion removes fold-away animation

## Source

Design Motion reel, posted 2026-10-26, extracted 2026-12-19/20 from on-screen text in the browser (no transcript exists); see `SOURCES.md`. The source used one product as example; rules generalised.
