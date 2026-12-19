# Reference: Permission prompts — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Ask after the relevant action,

**Do:** not up front. The user who just set a reminder understands notifications; the user who just installed understands nothing.

**Don't:** All permissions requested on first launch.

**Why:** Your app gets one real shot at Allow. Spend it after the user understands why, not on first launch. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Pre-prompt with context.

**Do:** Explain in your own UI what the permission enables, then trigger the system prompt only on agreement — a declined pre-prompt preserves the one real shot.

**Don't:** System prompt with no explanation.

**Why:** Your app gets one real shot at Allow. Spend it after the user understands why, not on first launch. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. One permission at a time,

**Do:** each tied to its feature moment; never a gauntlet on first run (see `first-run-onboarding`).

**Don't:** Nagging after decline until users uninstall.

**Why:** Your app gets one real shot at Allow. Spend it after the user understands why, not on first launch. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Decline is survivable.

**Do:** The feature degrades gracefully, with a quiet path to enable later in settings — no nagging loops. (Source partial; rules beyond timing are enhancements.)

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Your app gets one real shot at Allow. Spend it after the user understands why, not on first launch. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Quick test

Fresh install: no permission prompts until a feature needs one. Decline each: app remains usable, path back exists.

## Bad vs Good

**Bad:**

```html
onLaunch: requestNotifications(); requestLocation();
```

**Good:**

```html
onSetReminder: showContext(); if (agreed) requestNotifications();
```

**Why the bad pattern fails:** Asking up front spends the one system prompt before users know why.
