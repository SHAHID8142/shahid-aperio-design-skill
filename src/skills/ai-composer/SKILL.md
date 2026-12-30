---
name: ai-composer
description: Design premium AI chat composers — focus ring, growing input, attachments, send/stop. Use when building prompt boxes or assistants.
---

# AI composer

Five states, one component. A premium AI input is a state machine, not a text box with a button.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Chat/prompt composers for AI products.
- Message inputs with attachments and generation.
- Reviewing composer state handling.

**Do NOT use when:** standard form fields (use `form-inputs`) or search (use `search-bar-obvious`).

## Rules

1. **Focus uses a ring,** not a border swap, so layout never shifts (see `form-inputs`).
2. **Send wakes only with content.** Disabled/quiet when empty, active the moment text exists.
3. **Grows with multiline text, toolbar stays put.** The composer expands upward; actions remain anchored.
4. **Attachments upload in place** inside the composer with progress — no modal detour.
5. **While generating, send becomes stop.** Same position, clear stop affordance; partial output remains readable and copyable.
6. **Sticky-bottom streaming auto-scroll (`#35` C5).** Streamed AI responses auto-scroll only while pinned to the bottom; user scroll-up pauses auto-scroll immediately and reveals a "Jump to newest" control (see `ai-ux-patterns`).

- [Enhancement] Generation status via `aria-live`; Stop button labelled; streaming respects reduced-motion.

- [Enhancement] Standalone upload queues and media rendering follow `media-and-file-upload`.

## Checklist

- [ ] Focus ring without layout shift
- [ ] Send active only with content
- [ ] Multiline growth, anchored toolbar
- [ ] In-place attachment upload with progress
- [ ] Send becomes stop during generation
- [ ] Streaming auto-scrolls only when bottom-pinned; manual scroll-up pauses immediately and shows "Jump to newest"

## Anti-patterns

- Border thickening on focus, text jumping.
- Bright send button on an empty box.
- Attachment modal interrupting the thought.
- No way to stop generation.
- Fighting the user's scroll wheel by forcing viewport to the bottom during streaming.

## Verify

1. Focus ring without layout shift; send inactive when empty, active with content
2. Multiline paste: composer grows, toolbar anchored; attachment uploads in place with progress
3. Enter sends, Shift+Enter newline (stated in hint); while generating send becomes Stop; error state preserves draft
4. Stream scroll test: scroll up mid-stream to confirm auto-scroll pauses cleanly and "Jump to newest" re-pins to bottom.

## Source

Design Motion reel, posted 2026-10-16, extracted 2026-12-19/20 from on-screen text in the browser (no transcript exists); see `SOURCES.md`.
ReUI sticky-bottom streaming scroll + "Jump to newest" (`#35` C5, 2026-12-30).
