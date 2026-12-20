---
name: brand-truth-verification
description: Theme work for a real brand from fetched truth, never memory — pull the live homepage and same-origin styles with SSRF guards, extract values mechanically, and cache with a date. Use when designing for an existing brand.
---

# Brand truth verification

Theme work for a real brand from fetched truth, never memory — pull the live homepage and same-origin styles with SSRF guards, extract values mechanically, and cache with a date..

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Brand-matched design work, client theming.

**Do NOT use when:** Token architecture (`design-tokens`) or palette invention (`color-system`).

## Rules

1. **Never theme from memory.** Brand colours, type, and logo come from the live site or owner files, not recall.
2. **Fetch safely.** Homepage plus same-origin CSS only, with SSRF guards on redirects and private addresses.
3. **Extract mechanically.** Values are parsed from fetched CSS, not eyeballed from screenshots.
4. **Date the cache.** Brand spec records fetch date; values older than 90 days are refetched before reuse.

5. [Enhancement] State the check result in handoff with the measured value, not an adjective.

## Checklist

- [ ] Never theme from memory
- [ ] Fetch safely
- [ ] Extract mechanically
- [ ] Date the cache

## Anti-patterns

- Approximate brand hex invented from memory.
- Logo redrawn instead of sourced.

## Verify

1. Brand spec shows fetched values with a date.
2. Zero memory-sourced hex values in the spec.
3. Handoff names the measured result for each check above.

## Source

Gap-audit adoption 2026-12-20, inspired by Hallmark (MIT) — gap-audit inspiration, rewritten; no endorsement. Rules rewritten in
SADS measurable format; no external text copied.
