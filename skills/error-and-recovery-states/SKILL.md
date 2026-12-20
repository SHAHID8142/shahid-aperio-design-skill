---
name: error-and-recovery-states
description: Design full-page errors, widget error boundaries, offline handling, timeouts, and session-expiry recovery that preserve user work and offer one clear next action. Use when building or reviewing 404/403/500 pages, network failure, or loading that can hang.
---

# Error and recovery states

Failures isolated, explained in three parts, and recoverable: what failed, whether data is safe, one clear action.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- 404/403/500 pages and widget/section error boundaries.
- Offline, timeout, and session-expiry handling.
- Reviewing white screens and raw error dumps.

**Do NOT use when:** blank canvases (use `blank-page`), field validation (use `form-inputs`), submit summaries (use `form-flows-and-validation`), toasts (use `toast-feedback`), or optimistic rollback (use `perceived-performance`).

## Rules

1. **Isolate failures.** Component/widget error boundaries: one broken chart/feed/card shows a local recovery box, never white-screens the shell (see `app-shell-navigation`).
2. **Three-part error copy.** (1) What failed in human language, (2) whether user data is safe ("Your draft is still saved locally"), (3) one clear recovery action. Technical details/error IDs in a collapsible or copyable code; never raw stack traces or bare HTTP codes as main copy.
3. **Retry guarded.** Manual Retry shows loading (`aria-busy="true"`, stable width per `button-rules`) so double-clicks cannot spam failing endpoints.
4. **Offline explicit.** Persistent non-blocking banner (`role="status"`, `aria-live="polite"`); network-only actions disabled or queued; reconnection announced.
5. **Cap indefinite loading.** Beyond 8–15s, spinner/skeleton gains "Taking longer than usual" plus explicit Retry and Cancel.
6. **Session expiry preserves work.** 401 persists draft input locally and triggers inline/modal re-auth (see `modals-and-drawers`), never a destructive hard redirect wiping unsaved work.
7. **404/403 actionable.** Primary navigation preserved where possible; escape paths Home/Search/Back; 403 explains missing permission and how to request access. Zero-match lists follow `filtering-and-pagination`.
8. [Enhancement] Error boundaries report to monitoring with the same error ID shown to users, so support can correlate.

**External audit additions (2026-12-20):**
- [U13] Failed and no-permission states are typed distinctly from empty states, each naming its own recovery action (see `blank-page`).

## Checklist

- [ ] Widget failures isolated; shell survives
- [ ] Three-part copy; details collapsible, no stack traces
- [ ] Retry aria-busy, double-click safe
- [ ] Offline banner + queued/disabled actions + reconnect notice
- [ ] 8–15s timeout notice with Retry/Cancel; 401 preserves drafts
- [ ] 404/403 keep nav + escape paths; 403 explains access request

## Anti-patterns

- One broken widget white-screening the app.
- "Error 500" as the entire message.
- Infinite spinner with no timeout or cancel.
- Session expiry redirect deleting a long form.

## Verify

1. Break one widget (mock failure): local recovery box, shell and other widgets work
2. Go offline mid-task: banner appears, actions queue/disable, reconnect announced, work intact
3. Hang a request >15s: longer-than-usual notice with Retry/Cancel; double-click Retry sends one request
4. Expire session with unsaved draft: re-auth inline, draft restored; 404/403 keep navigation and escape paths

## Source

Owner-curated (Web Standards: WAI-ARIA APG, WCAG 2.2 AA, Core Web Vitals, Production UI), added 2026-12-20. Not sourced from a reel or short; no creator credit applies. Rules grounded in the WAI-ARIA Authoring Practices Guide, WCAG 2.2 AA, Core Web Vitals, and production frontend practice; additions beyond those standards are marked `[Enhancement]`.
