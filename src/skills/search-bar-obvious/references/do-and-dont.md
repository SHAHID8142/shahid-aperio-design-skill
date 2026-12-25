# Reference: Search fields — what to do, what not to do

How to design a search field people recognise instantly, and how not to.
Read this with `../SKILL.md`: the skill says when and what, this reference
explains how and why.

## 1. Make it recognisable by shape

**Do:** Put a magnifier icon inside the field, on the left, and keep it
there in every state — empty, focused, filled.

**Don't:** Style search exactly like an email or name input and rely on a
label above it to explain what it is.

**Why:** People scan shapes before they read words. A plain rectangle
reads as "form field"; a magnifier inside a field reads as "search"
before a single word is read. If search looks like everything else,
users will not find it, and a search nobody finds does not exist.

**Example:** Good — a field with a magnifier, "Search invoices, people,
files", and a `Cmd+K` hint. Bad — an empty box labelled "Search" in the
same style as the email field beside it.

## 2. Name what can be searched

**Do:** Write the placeholder as the scope: the actual objects in this
product, such as "Search projects, clients, invoices".

**Don't:** Use the bare word "Search" as the placeholder, and don't let
the placeholder be the only label — it vanishes the moment typing starts.

**Why:** The placeholder is free teaching. Naming the objects tells users
what search can reach and invites the right query. A bare "Search" teaches
nothing, so users guess, fail, and stop trying.

## 3. Show a shortcut only if it works

**Do:** Show `Cmd+K` / `Ctrl+K` (or `/`) at the right edge of the field,
and wire it to focus or open search from anywhere on the page. On narrow
mobile widths, hide the hint rather than crowding the input.

**Don't:** Render a shortcut badge as decoration with no key handler
behind it, and don't steal `/` while the user is typing in another field.

**Why:** A working shortcut turns search into a habit for repeat users. A
fake one teaches users the interface lies, and a stolen keystroke while
typing elsewhere breaks trust in every other field.

## 4. Answer while they type

**Do:** Show live results after a short pause of about 150–200 ms,
highlight the matched letters in each result, and design the empty,
loading, and no-results states explicitly.

**Don't:** Wait for Enter with no feedback, fire a request on every
keystroke, or flash a blank panel while results load.

**Why:** Live results let users correct a query mid-thought; highlighting
makes scanning effortless. Silence until Enter feels broken, and a blank
flash reads as "nothing found" even when results are coming.

## 5. Clearing must be gentle

**Do:** Show a clear (×) button once text exists; clearing keeps focus in
the field. Escape clears the query first, and only a second Escape closes
the results.

**Don't:** Close everything and discard the query on the first Escape, or
make the clear button blur the field and reset unrelated filters.

**Why:** People clear to refine, not to abandon. Losing a typed query to
one Escape press punishes the exact behaviour search should encourage.

## Quick test

Cover every label on the screen. If you can point at the search field in
under a second, the design works. If you have to read to find it, it
doesn't — no matter how correct the code underneath is.

## Bad vs Good

**Bad:**

```html
<input placeholder="Search">
```

**Good:**

```html
<label class="sr-only" for="q">Search invoices</label><input id="q" type="search" placeholder="Search invoices, people, files">
```

**Why the bad pattern fails:** A bare placeholder field reads as a name/email input, so users never find search.
