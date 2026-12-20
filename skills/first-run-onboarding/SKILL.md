---
name: first-run-onboarding
description: Replace product tours with a guided first run — one question at a time, few steps, straight to the core action that activates users. Use when building or reviewing onboarding, signup flows, or activation.
---

# First-run onboarding

Every tour gets skipped. Build the first run instead: short, guided, ending at the core action.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Signup and onboarding flows.
- Activation improvement work.
- Reviewing tours, tooltips, and setup wizards.

**Do NOT use when:** permission asks (use `permission-prompts`) or feature tours/tooltips after activation.

## Rules

1. **Ask one question; every extra costs signups.** Company size and 'how did you hear about us' are crossed out — ask later, or never.
2. **Few steps, minutes not tours.** About three steps to first value (create account, add first item, set first goal in the source example).
3. **End at the core action.** Activation is completing the thing the product exists for; the first run is a runway to that action, not a feature slideshow.
4. **Progress is honest.** Show step position; allow skipping non-essential steps and resuming later without restarting.
5. **Measure activation, not completion.** A finished tour nobody remembers is worth less than one core action completed. (Source partially extracted; rules beyond the first are enhancements.)

- [Enhancement] Steps are real form semantics with labelled fields and error recovery, not tour overlays.

- [Enhancement] Credential screens (login/signup/reset/2FA) follow `auth-and-login-screens`.

**External audit additions (2026-12-20):**
- [U48] Hints are dismissible with a persistent don't-show-again; help is searchable and organised by task.

## Checklist

- [ ] One question per step, no survey questions
- [ ] About three steps to first value
- [ ] Flow ends at the core/activating action
- [ ] Skippable, resumable, progress shown
- [ ] Success measured by activation

## Anti-patterns

- Ten-slide tour before touching the product.
- Signup form asking marketing questions.
- Onboarding teaching features instead of doing the job.

## Verify

1. Count questions/steps to core action: one question per step, ~3 steps, no survey questions
2. Skip and resume work without restart; progress position shown
3. 375px and keyboard-only completion possible; success metric is core-action activation

## Source

Design Motion reel, posted 2026-10-24, extracted 2026-12-19/20 from on-screen text in the browser (no transcript exists); see `SOURCES.md`. Source partial: first piece read cleanly, remainder cropped; enhancements labelled in rules.
