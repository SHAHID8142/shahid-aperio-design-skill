# AI UX patterns — do and don't

**Do:** Make AI inspectable, approvable, and reversible; show sources and scope.

**Don't:** Let AI silently send, delete, or publish, then report success in confident prose.

**Why:** One irreversible AI mistake costs more trust than a hundred helpful answers earn.

## Bad vs Good

Bad: agent emails 400 customers, no preview, no undo, summary says "Done!".
Good: draft list previewed, approval required, send logged, recall offered.

```text
ai action: scope -> preview -> approve -> execute -> log -> undo
```

## Quick test

1. Ask a factual question: sources open to the exact passage.
2. Trigger a consequential action: approval shows exact result first.
3. Undo an AI edit: original restored completely.

## Harness loop

**Do:** Route every agent action through context → propose → policy
gate → tool → verify, with the gate as deterministic code checking
permissions and limits before any tool runs.
**Don't:** Give the model direct tool access and rely on the prompt
to behave; one mass-delete proposal then executes unchecked.
**Why:** The model is probabilistic; authorisation must not be.

```text
Bad:  model -> delete_all() tool        (prompt said "be careful")
Good: model proposes -> gate: scope/limit check -> blocked + logged
      model proposes -> gate: in scope -> tool -> verify -> accept
```
