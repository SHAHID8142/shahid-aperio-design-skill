---
name: research-and-testing
description: Plan usability tests and UX analytics so decisions rest on evidence. Use when validating a design or deciding what to measure.
---

# Research and testing

Opinion scales badly. Research turns arguments about screens into evidence about tasks: can people finish, how fast, where do they fail, and what will we change.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Validating a new flow, redesign, or navigation before building.
- Auditing usability of an existing product.
- Deciding which UX metrics to instrument per flow.

**Do NOT use when:** visual critique alone (use `ux-laws`) or accessibility conformance (use `accessibility-audit`).

## Rules

1. **Start from a decision.** Every study names the decision it informs; research without a decision is entertainment.
2. **Tasks, not tours.** Participants attempt realistic goals with realistic data; never ask do you like it, watch whether it works.
3. **Five users find most problems.** Small rounds, fix, retest; breadth across segments beats depth in one segment.
4. **Recruit the actual audience.** Skill, language, device, and assistive technology match production; colleagues are not participants.
5. **Measure task success first.** Completion, time, errors, and first-click correctness; satisfaction scores come after behaviour.
6. **Heuristic evaluation is structured.** Two or more evaluators, named heuristics, severity by impact and frequency, findings merged and deduplicated (see `ux-laws`).
7. **Instrument the funnel you designed.** Each flow emits start, step, error, abandon, and complete events with the same names as the screens (see `state-management`).
8. **Analytics show where, research shows why.** A drop-off number triggers a test or interview, never a redesign by guesswork.
9. **Report by impact, not by screen.** Findings ranked by task blocked, users affected, and fix cost; every finding has an owner and a retest.
10. **Close the loop.** Fixes are retested with the same tasks; the before and after numbers travel together.

- [Enhancement] Keep a research repository: study, tasks, findings, decisions, retest results, searchable by flow.
- [Enhancement] Add a five-user test to the definition of done for major flows, budgeted like QA.

- **Catalogue/guidance search discipline (ui-ux-pro-max merge).**
  Querying any design catalogue, guidance base, or component
  library: one dominant intent per query (2-5 meaningful terms
  plus one constraint — product, platform, or interaction),
  verify the top result's identity and fit for this product and
  platform before applying it, retry once narrower/explicit when
  empty or off-topic, then stop. No verified match = say so and
  label general guidance as fallback; never persist or present
  unverified catalogue output as a match, and never put private
  project data in the query.

## Anti-patterns

- "Do you like it?" opinion tours instead of participants attempting realistic tasks.
- Colleagues and friends as participants, on the wrong device, language, or assistive technology.
- Satisfaction score as the headline while task completion quietly fails.
- Analytics drop-off answered with a redesign by guesswork, never asking why.
- Findings listed by screen, unranked, with no owner and no retest; fixes never re-run on the same tasks.

## Verify

1. Study plan names the decision, tasks, participants, and success measures.
2. Findings ranked by impact with owners and retest dates.
3. Funnel events exist for start, step, error, abandon, complete.
4. Fixes retested on the same tasks with before/after numbers.
5. Repository entry filed where the next team will find it.

## Source

Owner-curated gap research, 2026-12-24 (SADS gap analysis): no existing skill covered this ground. Rules written from web standards and production UI practice, cross-linked to existing SADS skills.

## Checklist

1. Decision-first studies, realistic tasks, real audience.
2. Behaviour measured before opinion collected.
3. Heuristics and analytics combined, neither alone.
4. Findings owned, fixed, and retested.
nextlevelbuilder `ui-ux-pro-max-skill` audit 2026-12-25 @ec6f956 (MIT, attributed; own words, nothing copied): merged rule above.
