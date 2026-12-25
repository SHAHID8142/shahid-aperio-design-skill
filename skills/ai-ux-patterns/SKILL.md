---
name: ai-ux-patterns
description: Design trustworthy AI — copilots, streaming, citations, confidence, approval, undo. Use when adding AI chat or automation.
---

# AI UX patterns

AI output is probabilistic; the interface must make it inspectable, correctable, and reversible. Trust comes from control, not from confidence theatre.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Adding AI chat, copilot, generation, summarisation, or agents.
- AI acts on user data: edits, sends, deletes, purchases.
- Users cannot tell what the AI did, why, or how to undo it.

**Do NOT use when:** the chat input component alone (use `ai-composer`) or generic loading states (use `perceived-performance`).

## Rules

1. **Show what the AI used.** Sources, files, and context behind an answer are visible and openable; citations link to the exact passage.
2. **Confidence is calibrated, not decorative.** Uncertainty is stated in words where it matters; never fake precision percentages.
3. **Streaming shows progress honestly.** Tokens stream with a stop control; partial output is marked partial until complete (see `state-management`).
4. **Human approves consequential actions.** Sending, deleting, paying, or publishing through AI requires explicit approval showing the exact result first (see `share-dialog-safety`).
5. **Every AI action is undoable.** Edits keep before/after, bulk changes list affected items, undo window is generous (see `toast-feedback`).
6. **Scope is visible and bounded.** Users see what the AI can access and change; permissions are granted per scope, revocable anytime (see `permission-prompts`).
7. **Errors admit limits.** Refusals and failures explain what happened and offer a manual path; never hallucinate a success state (see `error-and-recovery-states`).
8. **Generated content is labelled.** AI-written text, images, and summaries are marked where provenance matters to readers.
9. **Editing beats regenerating.** Users can fix a passage in place; regenerate keeps their edits unless they choose otherwise.
10. **Cost and latency are surfaced.** Expensive or slow operations say so before running; quotas never surprise mid-task (see `paywall-and-upgrade-flows`).
11. **Feedback improves visibly.** Thumbs, corrections, and reports have a stated effect; silent feedback buttons erode trust.

- [Enhancement] Keep an AI action log per user: what ran, on what, approved by whom, undo available until when.
- [Enhancement] Red-team prompts in QA: injection, leakage, and confident wrongness tested like security bugs (see `app-security-hardening`).
- **AI security boundary.** Prompt injection alone is not a finding;
  require a code-level boundary failure. A guardrail prompt is not
  a boundary — only deterministic checks count. Indirect injection
  via RAG/ingested content, cross-tenant retrieval/cache bleed (ACL
  filter in query and every cache key), persistent memory poisoning
  (provenance: who writes, preference vs policy), and role confusion
  in prompt assembly/compaction are audit surfaces.
- **Tool agency.** Tool-argument injection into sinks: schema is
  parsing, not authorization; handlers re-check requester and
  resource. Approval binds exact normalized tool + args + amount +
  expiry; retry/resume cannot mutate an approved action. MCP and
  sub-agents get least authority, metadata never grants capability,
  tool identity binds to the authenticated connection, definitions
  are pinned and re-approved on change. Workspace-supplied agent
  config/hooks must not execute or widen permissions before a trust
  decision. Generated code runs sandboxed; context sent to
  providers is field-allowlisted with retention stated. [Enhancement]

## Anti-patterns

- Decorative citations linking to a homepage, not the passage; fake "94% confident" precision.
- AI sends, deletes, or pays with no exact preview to approve and no undo or before/after.
- Streaming with no stop control; partial output presented as the final answer.
- Invisible scope: AI reads everything, permissions granted once and never revocable.
- Regenerate wiping the user's edits; failures hallucinating success; feedback buttons that vanish into silence.

## Verify

1. Answer shows sources; citations open the exact passage.
2. Consequential AI action requires approval with exact preview.
3. AI edit can be undone and before/after compared.
4. Streaming can be stopped; partial output marked partial.
5. Scope and permissions visible, revocable, and honoured.

## Source

Owner-curated gap research, 2026-12-24 (SADS gap analysis): no existing skill covered this ground. Rules written from web standards and production UI practice, cross-linked to existing SADS skills.

## Checklist

1. Sources, confidence, and scope visible.
2. Approval before consequence, undo after.
3. Streaming honest, errors admit limits.
4. Generated content labelled, feedback has effect.
