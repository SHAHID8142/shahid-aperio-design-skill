# Mobile app build — do and don't

## Rules

**Do:** Write v1's one job, first user, and refusal list before code;
ship one platform first.
**Don't:** Let the agent add features because adding is easy, or launch
both platforms half-finished.
**Why:** Every feature is a permission, a privacy declaration, and a
review risk; thin wrappers also fail minimum-functionality rules.

**Do:** Enforce auth and ownership on the server; build deletion,
reset, and session expiry with sign-up.
**Don't:** Hide buttons and call it security, or ship accounts with no
in-app deletion.
**Why:** UI-only auth is the classic AI-app breach, and both stores
reject account apps without deletion.

**Do:** Define offline behaviour per data type; queue writes
idempotently; show stale state honestly.
**Don't:** Spin forever offline or fake success for queued actions.
**Why:** Silent failure — looks done, wasn't — destroys trust faster
than an honest error.

**Do:** Ask push/permission after value, with a plain purpose string,
and degrade gracefully when denied.
**Don't:** Dump permission dialogs on first launch.
**Why:** Early asks get denied permanently, and unjustified permissions
are a store rejection cause.

**Do:** Use store billing for digital goods; verify receipts
server-side; show price/period/trial/restore clearly.
**Don't:** Link out to web checkout for in-app digital unlocks or trust
a client-side "paid" flag.
**Why:** It is a named rejection rule on both stores, and client flags
are forgeable.

**Do:** Keep a working reviewer demo account, live backend, real
screenshots, specific review notes, no placeholders.
**Don't:** Submit the dev build you tested instead of the release
build, or let the backend sleep during review.
**Why:** Completeness (Apple 2.1) is the largest rejection bucket;
reviewers judge the binary they get, not your demo.

**Do:** Inventory every SDK, then make privacy labels, Data safety, and
the privacy policy say the same thing.
**Don't:** Declare "no data collected" while analytics/crash/ads SDKs
send identifiers.
**Why:** Declarations cover SDKs too; contradiction blocks updates or
removes the app.

**Do:** Keep secrets on your server; the app calls your API.
**Don't:** Ship API/database/AI keys in the binary or repo.
**Why:** Anything in the app is public and extractable; a leaked key
spends your money until rotated.

**Do:** Budget performance and backend cost; test with realistic data
volume on a low-end Android; cap AI/upload endpoints.
**Don't:** Demo on 10 rows and an uncapped endpoint.
**Why:** N+1 queries, unindexed tables, and abuse bills arrive at real
scale, not in the demo.

**Do:** Respect safe areas, 44pt/48dp targets, dynamic type; keep the
focused field and submit above the keyboard.
**Don't:** Design on one flagship phone at default font size.
**Why:** Fragmentation is the user base; clipped, covered, or tiny
controls read as broken.

**Do:** Platform-native navigation, four states per screen, value
before sign-up walls.
**Don't:** Invent navigation grammar or build only the loaded state.
**Why:** Agents ship the happy path; empty/error/offline states are
where users actually judge quality.

**Do:** Crash reporting from the first test build; staged rollout with
halt criteria; old versions keep working.
**Don't:** Force-upgrade casually or break the API for installed apps.
**Why:** Users update on their schedule; you support the versions in
the wild, not the one you just shipped.

**Do (Compose/M3):** Commit the full colour scheme — every
container/surface/outline role in light and dark, or a generated
scheme whole; let `Surface(shape, onClick)` own shape, shadow and
click together (or choose flat deliberately: `shadowElevation = 0.dp`
+ 1.dp hairline border); re-sync system-bar icon style every time the
in-app theme toggles.
**Don't:** Set only `primary`/`secondary`/`tertiary` and leave
`secondaryContainer`/`surfaceContainer*` at Material defaults
(purple leaks into segmented buttons, filter chips, time picker);
wrap an elevated surface in an outer `.clip(...).clickable()` or
`animateContentSize()` in a list (shadow corners clip into dark
triangles); call `enableEdgeToEdge()` once in `onCreate` and forget
it while the app has its own Light/Dark switch (black status icons
on dark).
**Why:** All three are silent: the main screens look on-brand while
secondary components, card corners and system icons betray the
template. Test with system theme opposite to in-app theme.

## Bad vs Good

Bad: agent builds both platforms, login screen with UI-only checks,
keys in the app, push prompt on launch, web checkout for premium,
"no data collected" label beside three SDKs, placeholder screens,
tested only in the simulator — rejected twice, then breached.
Good: one job, one platform, server-enforced auth with deletion,
offline queue, late permissions, store billing verified server-side,
SDK inventory matching privacy declarations, release build tested on
real low-end hardware, demo account ready, staged rollout.

```text
Pre-submission gate (all must be true):
[ ] Release build (not dev) fresh-installed on real devices
[ ] Demo account works; backend up; no placeholders; URLs live
[ ] Account deletion + restore purchases work end-to-end
[ ] Privacy labels / Data safety == SDK inventory == policy
[ ] No secrets in binary; user B cannot read user A's data
[ ] Offline, denied-permission, expired-session paths honest
[ ] Spend caps + rate limits on AI/upload/sign-up endpoints
[ ] M3 roles complete light+dark; no purple leak; card corners clean; bar icons readable after in-app toggle
```

## Quick test

1. Airplane mode, fresh install: core job degrades honestly, no
   infinite spinner, no fake success.
2. Deny every permission: app still useful, purpose strings plain.
3. Reviewer path: demo login → every listed feature → purchase →
   restore → delete account, all without help.
4. SDK list vs privacy declarations: identical data story everywhere.
5. [Enhancement] Kill app mid-upload/mid-purchase: relaunch state
   correct, no duplicate charge, no lost work.
6. System theme opposite, toggle in-app theme: bar icons readable,
   chips/segmented/time-picker on-brand, card corners clean while
   scrolling — both modes.
