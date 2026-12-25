---
name: content-design
description: Design words as a system: voice, tone, terminology and patterns for errors, empty states and help. Use when copy is inconsistent.
---

# Content design

Content design is interface design with words. Users read the product to use it; when every screen speaks a different language, the product feels broken even when it works.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Copy differs screen to screen, or terms multiply for the same thing.
- Errors, empty states, and onboarding need repeatable patterns.
- Setting voice, tone, and reading level for a product.

**Do NOT use when:** single labels and button text (use `ux-microcopy-and-labels`) or marketing page copy alone (use `landing-hero-and-conversion`).

## Rules

1. **One vocabulary, enforced.** One term per concept everywhere: UI, help, emails, errors; a glossary owns the list (see `ux-microcopy-and-labels`).
2. **Voice is constant, tone flexes.** Personality stays recognisable; tone softens for errors and money, brightens for success (see `human-texture`).
3. **Write at the reader level.** Short sentences, plain words, reading age matched to audience; jargon only where the audience owns it.
4. **Patterns, not one-offs.** Error, empty, success, confirmation, and permission copy each follow a template: what happened, why, what next (see `error-and-recovery-states`, `blank-page`).
5. **Front-load meaning.** Headings and first lines carry the point; users scan, so the important word comes first (see `typography-scale`).
6. **Numbers and dates follow one style.** Format, units, and relative-versus-absolute time decided once, applied everywhere (see `internationalization`).
7. **Inclusive by default.** No gendered assumptions, no idioms that exclude, no blame; describe people the way they describe themselves.
8. **Content is designed with the layout.** Copy length, line breaks, and hierarchy are decided together, never poured into finished boxes (see `whitespace-proximity`).
9. **Help lives where the question occurs.** Inline hints first, contextual help second, docs last; consistent placement across pages (see `accessibility-audit`).
10. **Every string has an owner and a review path.** Copy changes go through the same review as code; stale help is a bug with a severity.
11. **Run the AI-copy tells pass before shipping marketing copy.** Search the page for the tells readers spot instantly: filler verbs (unlock / elevate / seamless), era openers ("in today's fast-paced world"), "not just X, it's Y" framing, adjective triplets with no evidence (fast, secure and scalable), multiplier claims with no source ("10x faster"), em dashes in every paragraph, and the same generic CTA label on every button. Each hit is rewritten to a concrete claim, a sourced number, or deleted; CTA labels name the action and outcome (see `ux-microcopy-and-labels`, `landing-hero-and-conversion`, `honest-promotions`). [Enhancement] Treat the list as a smell test, not a ban list: one em dash or one "seamless" in a page that otherwise says specific things is fine; density of tells is the signal.

- [Enhancement] Maintain a copy pattern library with approved examples per pattern; new screens compose, not invent.
- [Enhancement] Audit quarterly: search for banned terms, duplicate concepts, and reading-level drift.

- **Copy precision checks (taste-copywriting merge).** Read each
  label alone: it must name its action and object truthfully. A
  verb with two objects must fit both. Retry/error copy names the
  affected items and the smallest fix; when cause or result is
  unknown, say unknown — never assume success. Numbers: state the
  main finding, check the denominator, round once from raw counts,
  and explain when counts and rates move in opposite directions
  instead of showing only the flattering one.

## Anti-patterns

- One concept, three terms — workspace, project, space — across UI, help, and email.
- "Something went wrong" with no why and no next step; blame copy like "invalid input!"
- Copy poured into finished boxes at placeholder length; real strings overflow the layout.
- Clever headings that scan to nothing; idioms and jargon the audience does not own.
- Unedited AI copy shipped as-is: filler verbs, era openers, unsourced multipliers, identical generic CTAs.
- Stale help with no owner; strings changed in code without the glossary or pattern library.

## Verify

1. Same concept uses the same term in UI, help, email, and errors.
2. Error and empty copy follows the pattern: what, why, what next.
3. Reading level measured and within the agreed band.
4. Headings alone tell the story when scanned top to bottom.
5. Glossary and pattern library exist and new copy cites them.
6. AI-copy tells pass run on marketing pages: no unsourced multiplier, no filler-verb headline, CTA labels differ by action.

## Source

Owner-curated gap research, 2026-12-24 (SADS gap analysis): no existing skill covered this ground. Rules written from web standards and production UI practice, cross-linked to existing SADS skills. Rule 11 merged 2026-12-25 from a Den Kravchu Facebook reel (seven AI-copy tells on landing pages; caption+transcript read); density-not-ban framing marked [Enhancement].

## Checklist

1. One vocabulary, constant voice, flexible tone.
2. Repeatable patterns for error, empty, success, permission.
3. Plain language at the agreed reading level.
4. Copy owned, reviewed, and audited like code.
5. AI-copy tells pass before marketing copy ships.
Leonxlnx `taste-skill` audit 2026-12-25 @bada7b7 (MIT, attributed; own words, nothing copied): merged rule above.
