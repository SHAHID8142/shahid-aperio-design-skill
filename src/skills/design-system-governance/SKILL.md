---
name: design-system-governance
description: Govern a design system: component APIs, versioning, deprecation, docs and adoption. Use when a library drifts or forks.
---

# Design system governance

A design system without governance becomes twelve design systems. Tokens and components are the easy half; ownership, versioning, and deprecation decide whether it survives contact with teams.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- A component library exists but teams fork, copy, or ignore it.
- Deciding component APIs, variants, and breaking-change policy.
- Documenting, versioning, or deprecating components and tokens.

**Do NOT use when:** defining the tokens themselves (use `design-tokens`) or one component spec (use that component skill).

## Rules

1. **Every component has an owner.** Named person or team answers questions, reviews changes, and owns deprecation; unowned components rot.
2. **API before pixels.** Props, variants, states, and slots are designed as a contract; visual tweaks never silently change behaviour (see `state-management`).
3. **Variants are finite and named.** If a variant cannot be named in the docs, it does not ship; one-off overrides are the fork factory.
4. **Versioning is semantic and communicated.** Breaking changes bump major, ship with migration notes and codemods where possible, never surprise consumers.
5. **Deprecation has a date and a path.** Deprecated means marked, warned in tooling, replacement named, removal scheduled; silent deletion breaks trust.
6. **Documentation shows usage, not just props.** Do and do-not examples, accessibility notes, content guidance, and live examples per component (see `content-design`).
7. **Contribution model is explicit.** Anyone may propose; acceptance criteria, review SLA, and quality bar are written down before the first external contribution.
8. **Accessibility is part of done.** No component ships without keyboard, focus, name, and contrast verified (see `accessibility-audit`).
9. **Adoption is measured.** Coverage of product surfaces using system components is tracked; low adoption is a system bug, not a team failure.
10. **Tokens and components version together.** A token rename is a breaking change with the same ceremony as a component API change (see `design-tokens`).

- [Enhancement] Publish a changelog users actually read: what changed, who is affected, what to do, by when.
- [Enhancement] Run a quarterly drift audit: forked components and one-off overrides counted and scheduled for merge-back.


- **The design document is the contract (merged from Design Motion reel, posted 2026-11-04):** identity decisions live as written rules in one document every screen is checked against, in both themes; a supplied existing system keeps its tokens. Token mechanics in `design-tokens`.

11. **Deprecation lifecycle, advisory by default (Addy Osmani audit).**
   Every observable behaviour is a commitment someone may depend on,
   documented or not — design removal at design time. Default to
   advisory deprecation (marked, replacement named, migration guide);
   compulsory removal only when maintenance cost/risk justifies it,
   and then the owner of the old thing supplies tooling, docs, and
   support — announcing and abandoning consumers is not migration.
   Patterns: strangler (new path grows beside old, traffic shifts
   gradually), adapter (old surface translated to new core), flag-
   gated cutover. Remove only after measured usage is zero (or the
   agreed date + notice passed), in its own change.
12. **No zombie components.** Unowned, unmaintained, still-shipped
   pieces get exactly two futures: assign an owner and maintain, or
   deprecate with a concrete plan and date. Limbo is the defect;
   adoption/usage numbers (rule 9) decide which future.
13. **Downstream token/brand delivery format (`#5` Lesson 4).** Ship tokens
   and design rules in machine- and human-readable formats together
   (`DESIGN.md` / `tokens.json` in W3C DTCG shape + framework CSS/theme
   exports + concise AI-agent consumption rules) so downstream teams and
   coding agents consume the exact same palette, spacing, and type without
   drifting back to defaults.
14. **Design-file pre-handoff hygiene (`#63` C8).** Lint design source
   files for missing/detached styles and tokens before engineering handoff;
   never run destructive hidden-layer cleanup blindly on a production file
   (hidden layers often hold component states/variants — duplicate or
   scope the selection first).

## Anti-patterns

- Unnamed variants and one-off overrides forked team by team.
- Breaking prop change shipped as a patch release with no migration notes.
- Deprecated component silently deleted, with no replacement named and no removal date.
- Documentation that is a props table only: no do/do-not usage, no accessibility behaviour.
- Unowned components rotting in place; adoption unmeasured and low use blamed on product teams.

## Verify

1. Every component lists owner, version, status, and replacement if deprecated.
2. A breaking change ships with migration notes before consumers upgrade.
3. Docs show do and do-not usage plus accessibility behaviour per component.
4. Adoption coverage is measured and trending up.
5. No unnamed variants or silent overrides exist in product code.

6. Lifecycle test: pick a deprecated component; usage is measured,
   replacement + guide exist, removal date/condition is written, and
   no consumer is forced without tooling/support.
7. Token delivery test: downstream app/agent imports the exported token
   pack (`DESIGN.md` / `tokens.json` / CSS vars) directly with zero manual
   hex/px translation.
8. Design-file handoff test: pre-handoff lint reports zero missing/detached styles, and no destructive hidden-layer deletion ran un-scoped on the production design file.

## Source

Owner-curated gap research, 2026-12-24 (SADS gap analysis): no existing skill covered this ground. Rules written from web standards and production UI practice, cross-linked to existing SADS skills.
Addy Osmani `agent-skills` re-audit 2026-12-25 @702dac3 (MIT, attributed; own words, nothing copied): merged rule above.
AyzZthedesinger brand-tool/token delivery format (GitHub `#5` Lesson 4) and Memorisely pre-handoff lint/hidden-layer guard (`#63` C8), 2026-12-30.

## Checklist

1. Ownership, API contract, finite named variants.
2. Semantic versioning, dated deprecation with a path.
3. Usage documentation and explicit contribution model.
4. Adoption and drift measured on a schedule.
5. Deprecation advisory-first with migration path; zombie pieces owned or scheduled for removal.
6. Downstream token/brand delivery bundle machine-readable and consumer-tested.
7. Design source files linted before handoff; hidden-layer cleanup duplicated/scoped, never blind.
