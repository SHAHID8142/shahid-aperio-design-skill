---
name: permission-prompts
description: Ask for system permissions at the moment of value — after the relevant action, with context, because the OS prompt is one real shot. Use when building or reviewing notification, camera, location, or contacts permission flows.
---

# Permission prompts

Your app gets one real shot at Allow. Spend it after the user understands why, not on first launch.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Push notification, camera, mic, location, contacts asks.
- Onboarding permission sequences.
- Reviewing low opt-in rates.

**Do NOT use when:** in-app access/roles (use `share-dialog-safety`) or onboarding questions (use `first-run-onboarding`).

## Rules

1. **Ask after the relevant action,** not up front. The user who just set a reminder understands notifications; the user who just installed understands nothing.
2. **Pre-prompt with context.** Explain in your own UI what the permission enables, then trigger the system prompt only on agreement — a declined pre-prompt preserves the one real shot.
3. **One permission at a time,** each tied to its feature moment; never a gauntlet on first run (see `first-run-onboarding`).
4. **Decline is survivable.** The feature degrades gracefully, with a quiet path to enable later in settings — no nagging loops. (Source partial; rules beyond timing are enhancements.)

- [Enhancement] Pre-prompt is a real dialog with focus management and Escape = decline.

## Checklist

- [ ] Prompt triggered by a relevant user action
- [ ] Context shown before the system prompt
- [ ] One permission per moment
- [ ] Decline path graceful, re-enable discoverable

## Anti-patterns

- All permissions requested on first launch.
- System prompt with no explanation.
- Nagging after decline until users uninstall.

## Verify

1. Fresh install: zero system prompts before a relevant user action
2. Pre-prompt explains value; declining it does not trigger the system prompt (one shot preserved)
3. After decline: feature degrades gracefully, settings path to enable exists, no nag loop

## Source

Design Motion reel, posted 2026-10-21, extracted 2026-12-19/20 from on-screen text in the browser (no transcript exists); see `SOURCES.md`. Source partial: timing rule read cleanly, later mistakes cropped; enhancements labelled.
