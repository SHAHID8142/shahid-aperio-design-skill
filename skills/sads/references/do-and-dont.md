# Reference: SADS — what to do, what not to do

How to apply this collection well, and how not to. Read this with
`../SKILL.md`: the skill says when and what, this reference explains how
and why.

## 1. Route before applying

**Do:** When the user says `SADS`, first identify which sub-skills match
the task, read each matching skill and its `references/do-and-dont.md`,
then apply them together.

**Don't:** Apply every sub-skill to every task, or apply a skill from
memory of its title without reading it.

**Why:** Each skill is one lesson with a specific trigger. Applying a
lesson outside its trigger creates the very design problems the
collection exists to prevent — for example, forcing rule-of-thirds
composition onto a symmetric form.

## 2. Name what you used

**Do:** In your reply, list the sub-skills you applied by name, and note
any rule you deliberately did not apply and why.

**Don't:** Present the result as generic good taste, or claim SADS rules
shaped work they never touched.

**Why:** The owner built this collection lesson by lesson. Naming the
skills makes the work auditable, shows which lessons are earning their
place, and lets the owner correct a wrong application.

## 3. Specific beats general, conflicts get asked

**Do:** When two rules overlap, follow the more specific one. When two
sub-skills genuinely conflict, stop and ask the owner.

**Don't:** Silently pick a winner, average two conflicting rules into a
compromise neither skill asked for, or invent a new rule and present it
as a SADS rule.

**Why:** A silent choice hides a real design decision. The collection
only contains lessons the owner approved, including approved
enhancements; anything beyond that is the agent's opinion and must be
labelled as such.

## 4. Verify in the real build

**Do:** Run each applied skill's verification steps against the actual
build — screenshots, grid overlays, keyboard tests — and report what you
actually checked.

**Don't:** Claim a rule is satisfied because the code looks right, or
report a check as passed when it could not be run.

**Why:** These lessons came from watching designs fail in use, not in
code. A search field can be technically present and still invisible;
only the rendered result proves the lesson landed.

## Quick test

After a SADS pass, the owner should be able to answer three questions
from your reply alone: Which skills were applied? What changed because
of them? What was verified, and how? If any answer is missing, the pass
is not finished.

## Bad vs Good

**Bad:**

```text
SADS applied: all 34 skills loaded; conflicts resolved silently.
```

**Good:**

```text
SADS applied: table-density, table-row-actions, mobile-layout, status-badges.
Skipped nearby: honest-charts (no chart), toolbar-choices (no toolbar).
Clash: dense rows vs 44px targets -> 44px wins on coarse pointers (hierarchy level 2 over 4).
```

**Why the bad pattern fails:** Loading everything dilutes every rule and hides which lessons shaped the work.
