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
