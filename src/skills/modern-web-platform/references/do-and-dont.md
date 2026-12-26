# Modern web platform — do and don't

The browser is a moving target. Check what it does today before
rebuilding yesterday's workaround — and check who can actually run
today's feature before shipping it.

## Search before legacy

**Do:** look up current platform guidance (e.g. GoogleChrome's
`modern-web-guidance`, MDN, Baseline) before hand-rolling a dialog,
popover, scroll effect, or observer stack; log source and date.

**Don't:** write the workaround from training memory, or copy
guidance text into the repo where it goes stale.

**Why:** native features carry focus, keyboard, and accessibility
behaviour that recreations routinely get wrong, and guidance
changes faster than model memory.

## Baseline is the decision

**Do:** Widely Available = default; Newly Available = check the
declared browser target; Limited = enhancement only, page works
without it.

**Don't:** ship a Limited feature on a core path, or reject a
Widely Available feature out of habit.

**Why:** Baseline status is the shared, dated answer to "can our
users run this?" — guessing either way costs users or code.

## Small fallbacks, gated trials

**Do:** feature-detect (`@supports`, `CSS.supports()`, `in`
checks); keep fallbacks under ~50 lines with tests and a removal
trigger; declare origin trials in a `.mwgrc`-style gate with
expiry, owner, and exit plan.

**Don't:** sniff user agents, maintain a giant fallback forever,
or let trial code in without a gate entry.

**Why:** fallbacks and trials are temporary by definition; without
a budget and an expiry they become permanent unowned code.

## Native element map

**Do:** modal = `<dialog>` + `showModal()`; FAQ =
`<details>`/`<summary>`; search controls wrapped in `<search>`
(landmark only, results outside); formats via `<picture>` with
`<img>` fallback; cloned cards from `<template>`.

**Don't:** div-soup recreations of any of these, `show()` when
you need modal focus containment, or indexed content hidden
inside `<template>` where no-JS readers never see it.

**Why:** the platform elements ship backdrop, Esc, focus,
landmark, format selection, and inert cloning already tested;
recreations reintroduce the bugs they solved.

## Bad vs Good

```js
// Bad: UA sniff + hand-rolled popover, no fallback plan
if (navigator.userAgent.includes("Chrome")) { buildCustomPopover(); }

// Good: native feature, capability gate, tiny fallback
if ("popover" in HTMLElement.prototype) {
  el.setAttribute("popover", "auto"); // native focus/light-dismiss
} else {
  el.classList.add("popover-fallback"); // <50 lines, tested, dated
}
```

```css
/* Good: enhancement layered over a working base */
.card { position: static; }
@supports (animation-timeline: scroll()) {
  .card { animation: rise linear both; animation-timeline: view(); }
}
```

## Quick test

Name the newest platform feature you used. Pass = Baseline status
checked live today, feature-off path still completes the task,
fallback under ~50 lines, and any trial has a gate entry with a
future expiry. Anything else is memory, not verification.
