# Reference: AI composer — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Focus uses a ring,

**Do:** not a border swap, so layout never shifts (see `form-inputs`).

**Don't:** Border thickening on focus, text jumping.

**Why:** Five states, one component. A premium AI input is a state machine, not a text box with a button. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Send wakes only with content.

**Do:** Disabled/quiet when empty, active the moment text exists.

**Don't:** Bright send button on an empty box.

**Why:** Five states, one component. A premium AI input is a state machine, not a text box with a button. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Grows with multiline text, toolbar stays put.

**Do:** The composer expands upward; actions remain anchored.

**Don't:** Attachment modal interrupting the thought.

**Why:** Five states, one component. A premium AI input is a state machine, not a text box with a button. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Attachments upload in place

**Do:** inside the composer with progress — no modal detour.

**Don't:** No way to stop generation.

**Why:** Five states, one component. A premium AI input is a state machine, not a text box with a button. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. While generating, send becomes stop.

**Do:** Same position, clear stop affordance; partial output remains readable and copyable.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Five states, one component. A premium AI input is a state machine, not a text box with a button. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Quick test

Type, paste multiline, attach a file, generate, stop: each state transitions in place without layout jump or modal.

## Bad vs Good

**Bad:**

```html
<textarea></textarea><button>Send</button> <!-- always active -->
```

**Good:**

```html
<textarea aria-label="Message"></textarea><button disabled>Send</button> <!-- wakes with content -->
```

**Why the bad pattern fails:** An always-active send and modal attachments break the writing flow.
