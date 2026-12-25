# Reference: Toast feedback — what to do, what not to do

How to design toasts people actually read, and how not to. Read this
with `../SKILL.md`: the skill says when and what, this reference explains
how and why.

## 1. Give reading time

**Do:** Keep a toast at least 4 seconds, plus about 1 second per 10
words. Pause the timer on hover, on keyboard focus inside the toast, and
while the tab is hidden.

**Don't:** Use a fixed two-second timer for every message, or let the
timer run in a background tab.

**Why:** A toast competes with whatever the user was doing. Reading
takes time, noticing takes time before that, and a toast that expires
unseen teaches users that feedback in this app cannot be trusted.

**Example:** Good — "Invoice sent to 3 clients" stays 5 seconds and
waits while hovered. Bad — the same message flashes for 2 seconds while
the user is looking at the keyboard.

## 2. One position, never over the next action

**Do:** Pick one position for the whole app — bottom center on mobile,
bottom right on desktop — and keep it clear of the primary button.

**Don't:** Move toasts between corners per screen, or drop one on top of
the button the user wants next.

**Why:** A consistent position becomes peripheral habit: users glance
there without searching. Covering the next action turns feedback into an
obstacle at the exact moment of flow.

## 3. Stack three at most

**Do:** Show at most three toasts, newest on top, and queue or merge the
rest.

**Don't:** Let events pile into a tall column of toasts.

**Why:** Three messages can be scanned; ten become a log, and nobody
reads a log. Past three, the stack itself is the message — and the
message is "this app is noisy".

## 4. Undo inside the toast

**Do:** Put an Undo button inside the toast for undoable deletes, give
5–8 seconds to use it, and keep the toast stable while the user is
interacting with it.

**Don't:** Delete instantly with no way back, or let Undo expire while
the pointer is travelling toward it.

**Why:** Undo converts a destructive action into a safe one, which is
what lets users move fast. An Undo that vanishes mid-reach is worse than
none: it proves the app offered rescue and withdrew it.

## 5. Blocking errors stay inline

**Do:** Keep errors that stop the user next to the field or action that
failed, until fixed.

**Don't:** Announce a form error only in a disappearing toast.

**Why:** A blocking error is a task, not an event. It must remain
visible while the user fixes it; a toast that leaves takes the
instructions with it.

## 6. Announce, don't interrupt

**Do:** Give the toast container `role="status"` so screen readers
announce the message politely, without moving focus.

**Don't:** Steal keyboard focus to the toast, or leave it silent for
assistive technology.

**Why:** Feedback must reach everyone, but focus theft breaks the task
in progress. A live region delivers the message in the background, the
same way a toast does visually.

## 7. Merge repeats

**Do:** When the same message fires again, update the toast on screen
and add a count.

**Don't:** Stack identical copies.

**Why:** "Saved ×3" is one fact; three "Saved" toasts are clutter that
pushes other messages out of the stack.

## 8. Toast only what needs a toast

**Do:** Reserve toasts for outcomes the screen does not already show,
and honour reduced-motion settings for the entrance animation.

**Don't:** Toast every routine success the interface already confirms
inline.

**Why:** Each unnecessary toast spends the user's attention budget.
When everything announces itself, nothing is heard — including the one
message that mattered.

## Quick test

Fire a toast, look away for two seconds, then read it. If you cannot
finish reading before it leaves, neither can your users. Then switch
tabs mid-toast and come back: it should still be there, waiting.

## Bad vs Good

**Bad:**

```html
<div class="toast" onclick="dismiss()">Saved</div>
```

**Good:**

```html
<div role="status" class="toast">Saved <button>Undo</button></div>
```

**Why the bad pattern fails:** An unlabelled, unpausable toast vanishes before slow readers or keyboard users can act.
