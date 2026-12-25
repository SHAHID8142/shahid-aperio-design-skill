# Chunked build workflow — do and don't

## Rules

**Do:** Write the roadmap and check existing project docs before code.
**Don't:** Start building from the brief in one leap.
**Why:** Wrong assumptions found in a document cost minutes; found in a
finished site they cost the piece-by-piece fixing the owner hates.

**Do:** Ask all missing-info questions once, grouped, with a recommended
default each; record answers and defaults.
**Don't:** Invent content, prices, audience, or deploy target silently.
**Why:** Invented facts ship as if real, and the owner discovers them
last.

**Do:** Lock the contract first where the archetype requires it
(full-stack/api/desktop-webview/mobile), then show real components —
framework `/_preview` route, static HTML file only for static sites,
contract/command/host/device preview for non-web — owner refines and
approves there. Existing project: extract its tokens/components first
(`existing-project-token-sync`).
**Don't:** Ask the owner to approve descriptions of a design, build UI
before Contract Lock, or preview in static HTML then convert to
components (drift).
**Why:** A non-coder judges what he can see; rendered real components
beat paragraphs, and approved preview code must be production code.

**Do:** On mid-build requirement change, Pivot: records + impact +
approval before code. On shared token/helper/schema/auth change, run
full tests + earlier-chunk smoke in the same chunk.
**Don't:** Change code while records describe the old plan, or verify
only the current chunk after a shared change.
**Why:** The next session trusts the record; shared changes break
approved chunks silently.

**Do:** Reuse approved components as-is in the real site.
**Don't:** Redesign during assembly or invent a second button on page
three.
**Why:** Approval must mean something, or every section reopens every
decision.

**Do:** Build one section at a time in page order, finished completely:
frontend, backend, CMS, polish, responsive, states.
**Don't:** Build all sections shallowly, or one section as a pretty demo
with fake data.
**Why:** One finished, judgeable thing at a time is the whole workflow;
half-sections hide their missing halves.

**Do:** Audit, verify by rendering, and try to break the chunk before
reporting.
**Don't:** Report "done" from reading your own code.
**Why:** Agents believe their code; rendering and break attempts produce
evidence.

**Do:** Stop at the approval gate and wait.
**Don't:** Start the next section "while waiting" or scaffold it.
**Why:** The barrier protects owner attention and prevents unapproved
work compounding.

**Do:** Loop corrections inside the chunk; propagate component changes
to preview and approved uses; after two rounds show rendered options.
**Don't:** Guess a third time, or silently edit approved sections.
**Why:** Repeated guessing wastes the owner's rounds; silent edits break
trust in every earlier approval.

**Do:** Keep roadmap + build state file current at every gate.
**Don't:** Hold the plan only in chat memory.
**Why:** Sessions and agents change; the file is how work resumes
without restarting or re-leaping.

**Do:** Name exceptions: tiny fixes fast-tracked, waivers recorded with
risk.
**Don't:** Let one waiver become the project default, or waive
accessibility/security/law floors for speed.
**Why:** Exceptions that swallow the rule recreate the one-leap trap.

## Bad vs Good

Bad: "Build me a cleaning shop website" → agent ships twelve pages,
backend, booking form, invented prices and testimonials overnight;
owner spends days fixing navbar, then hero, then forms, each fix
breaking another page; approved nothing, trusts nothing.
Good: roadmap + questions first; component preview approved; navbar
built complete (responsive, states, CMS menu), audited, break-tested,
gate report, owner approves; hero next, reusing approved components;
every section finished once, in order, with a state file tracking it.

```text
Chunk gate (all must be true before reporting):
[ ] Section complete: frontend + backend + CMS + polish + responsive
[ ] States honest: loading / empty / error, placeholders labelled
[ ] Components match approved preview (or variant re-approved)
[ ] Rendered + audited + try-to-break attempted, evidence noted
[ ] Nothing of the next section built
[ ] State file updated; gate report sent; STOPPED for approval
```

## Spec before code (SDD)

**Do:** Write the chunk spec first: user, normal case, invalid
input, constraints, out-of-scope, verification. Pause between
specify → plan → tasks → implement for owner review.
**Don't:** Start coding from "make a product filter" and let the
agent guess URL sync, empty state, server vs client, invalid
input handling.
**Why:** Guesses made silently in code cost rework; decisions made
visibly in a spec cost one review. Prototype/disposable work is
the exception, not the product path.

## Quick test

1. Ask "what is the current chunk and its status?" — roadmap/state file
   answer it without chat archaeology.
2. Diff a shipped button/card against the approved preview: identical,
   or variant approval on record.
3. Empty the CMS for the current section: honest empty state, no fake
   content, no crash.
4. Check the next section: not built, not scaffolded, awaiting its gate.
5. [Enhancement] New session test: a fresh agent resumes at the correct
   gate from the state file alone.
