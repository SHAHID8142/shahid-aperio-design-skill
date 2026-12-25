# Reference: Error and recovery states — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why. Owner-curated from WAI-ARIA APG, WCAG 2.2 AA, Core Web Vitals, and production UI practice (2026-12-20), not from a reel.

## 1. Isolate failures.

**Do:** Component/widget error boundaries: one broken chart/feed/card shows a local recovery box, never white-screens the shell (see `app-shell-navigation`).

**Don't:** One broken widget white-screening the app.

**Why:** Failures isolated, explained in three parts, and recoverable: what failed, whether data is safe, one clear action. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Three-part error copy.

**Do:** (1) What failed in human language, (2) whether user data is safe ("Your draft is still saved locally"), (3) one clear recovery action. Technical details/error IDs in a collapsible or copyable code; never raw stack traces or bare HTTP codes as main copy.

**Don't:** "Error 500" as the entire message.

**Why:** Failures isolated, explained in three parts, and recoverable: what failed, whether data is safe, one clear action. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Retry guarded.

**Do:** Manual Retry shows loading (`aria-busy="true"`, stable width per `button-rules`) so double-clicks cannot spam failing endpoints.

**Don't:** Infinite spinner with no timeout or cancel.

**Why:** Failures isolated, explained in three parts, and recoverable: what failed, whether data is safe, one clear action. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Offline explicit.

**Do:** Persistent non-blocking banner (`role="status"`, `aria-live="polite"`); network-only actions disabled or queued; reconnection announced.

**Don't:** Session expiry redirect deleting a long form.

**Why:** Failures isolated, explained in three parts, and recoverable: what failed, whether data is safe, one clear action. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Cap indefinite loading.

**Do:** Beyond 8–15s, spinner/skeleton gains "Taking longer than usual" plus explicit Retry and Cancel.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Failures isolated, explained in three parts, and recoverable: what failed, whether data is safe, one clear action. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 6. Session expiry preserves work.

**Do:** 401 persists draft input locally and triggers inline/modal re-auth (see `modals-and-drawers`), never a destructive hard redirect wiping unsaved work.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Failures isolated, explained in three parts, and recoverable: what failed, whether data is safe, one clear action. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 7. 404/403 actionable.

**Do:** Primary navigation preserved where possible; escape paths Home/Search/Back; 403 explains missing permission and how to request access. Zero-match lists follow `filtering-and-pagination`.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Failures isolated, explained in three parts, and recoverable: what failed, whether data is safe, one clear action. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 8. Rule 8

**Do:** [Enhancement] Error boundaries report to monitoring with the same error ID shown to users, so support can correlate.

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Failures isolated, explained in three parts, and recoverable: what failed, whether data is safe, one clear action. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Bad vs Good

**Bad:**

```html
<div>Error 500: TypeError at render (stack…)</div>
```

**Good:**

```html
<section role="alert"><h2>This chart could not load</h2><p>Your other data is safe.</p><button aria-busy="false">Retry</button></section>
```

**Why the bad pattern fails:** Raw errors and white screens tell users nothing and cost them their work.

## Quick test

1. Break one widget (mock failure): local recovery box, shell and other widgets work
2. Go offline mid-task: banner appears, actions queue/disable, reconnect announced, work intact
3. Hang a request >15s: longer-than-usual notice with Retry/Cancel; double-click Retry sends one request
4. Expire session with unsaved draft: re-auth inline, draft restored; 404/403 keep navigation and escape paths

## External audit additions (2026-12-20)

**Do:** Apply the [U13] rule in `../SKILL.md` and prove it with its stated check.

**Don't:** Treat it as taste; if the check cannot be shown, it is not applied.

**Why:** Adopted from the Impeccable/Hallmark/Unslop gap audit, rewritten measurably; credits in `SOURCES.md`.
