# Design system governance — do and don't

**Do:** Treat components as products with owners, versions, changelogs, and migration paths.

**Don't:** Publish a library, accept every variant request, and delete things silently.

**Why:** Teams fork systems they cannot trust; predictable change is what makes one system cheaper than twelve copies.

## Bad vs Good

Bad: Button has 40 boolean props, three teams copied it, v2 renamed everything without notes.
Good: finite named variants, owner reviews changes, major bump ships with codemod and deadline.

```text
component: owner | version | status | variants | replacement
```

## Quick test

1. Pick any component: owner, version, and status are findable in one minute.
2. Find a deprecated item: replacement and removal date are stated.
3. Check adoption coverage number exists and has an owner.
