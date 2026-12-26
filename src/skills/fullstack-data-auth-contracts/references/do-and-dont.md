# Full-stack data and auth contracts — do and don't

The contract is the skeleton. Screens are clothes. Clothes first,
skeleton later, means re-tailoring everything.

## Lock before screens

**Do:** write entities, RBAC matrix, state transitions, and API/IPC
examples in `docs/CONTRACT.md`; get owner approval in plain words;
record the lock version in BUILD-STATE before the first UI chunk.

**Don't:** build the invoice screen, then discover staff must not see
profit, paid invoices must not edit, and customers belong to branches.

**Why:** each late rule rewrites forms, queries, and permissions in
chunks already approved. The same rule costs one table row before
code and a migration plus re-test after.

## Matrix, not boolean

**Do:** roles × actions × resources, deny by default, destructive
cells (delete, refund, export, role change) named explicitly.

**Don't:** one `is_admin` flag and hidden buttons as the permission
system.

**Why:** a boolean cannot express "manager approves, staff creates,
nobody deletes paid records" — so the real rules leak into scattered
conditionals nobody can audit.

## State machine, not status string

**Do:** transition table with guards, side effects, terminal states,
and an audit entry per move.

**Don't:** let any screen set any status value it likes.

**Why:** illegal moves (Paid → Draft, Void → Paid) corrupt money
history silently. The table makes them rejected requests instead.

## Monolith first, split on proof

**Do:** ship one modular application; write the split trigger in the
contract ("extract payments only if its deploy cadence or load
provably diverges").

**Don't:** start with five services for a small app because it might
grow — every boundary adds network failure, deployment, and
monitoring work from day one.

**Why:** a monolith's pain (coupled deploys, team collisions) is
visible and measurable when it arrives; microservice complexity is
paid immediately whether the scale ever comes or not.

## Bad vs Good

```text
Bad (screens first):
Chunk 1: invoice list + form (status = free dropdown)
Chunk 4: "staff must not delete; paid invoices locked; branch-wise data"
         -> schema change, API change, form change, re-approve chunks 1-3

Good (contract lock):
Roadmap -> Contract Lock: entities + ERD, RBAC matrix, invoice states
Draft->Sent->Paid/Void, API examples, money/time/delete rules
Owner approves plain-words summary -> Preview -> chunks build against it
Later change = Pivot: contract version bump + impact list + approval
```

## Quick test

Hand the contract to a fresh agent with no chat history. If it can
answer "who may void a sent invoice, what happens to stock, and what
does the API return on a second void attempt" from the file alone,
the lock is real. If it must guess, the contract is decoration.
