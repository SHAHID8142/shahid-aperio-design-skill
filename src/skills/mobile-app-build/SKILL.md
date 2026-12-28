---
name: mobile-app-build
description: Build mobile apps without traps in auth, offline, push, store review, or release. Use when starting or shipping an iOS/Android app.
---

# Mobile app build

Tier 3 screen/flow skill. A mobile app is a binary reviewed by two stores, killed by the OS, used offline, updated on the user's schedule. Agents build the happy-path 70% and skip auth checks, secrets, error states, privacy declarations and review readiness — where apps get rejected, breached or abandoned. [Store rule] = verified vs current Apple/Google policy summaries (2026); [Enhancement] = standards-based addition.

Explained version: [references/do-and-dont.md](references/do-and-dont.md).

## When to use

**Use when:**

- Starting a mobile app with an AI agent, choosing platform/stack, or
  scoping v1 for a non-coder owner.
- Building or auditing auth, offline/sync, push, permissions, payments,
  onboarding, or navigation in an app.
- Preparing an App Store / Google Play submission or fixing a rejection.
- Reviewing an AI-generated app before release (secrets, states, privacy).

**Do NOT use when:** laying out a responsive web page (use
`mobile-layout`), phone keyboard types per field (use
`mobile-keyboard-inputs`), generic app hardening (use
`app-security-hardening`), paywall screen design (use
`paywall-and-upgrade-flows`), or backend API shape (use
`rest-api-design` / `backend-for-frontend`). This skill is the
whole-app map; those own their slice.

## Rules

1. **Scope v1 to one job, one platform first.** [Enhancement] Name the
   single job, the first user, and what v1 refuses to do, in writing,
   before code. Agents add features because adding is easy; every added
   feature is a permission, a privacy declaration, and a review risk.
   Ship one platform (where your users are), learn, then port. A thin
   app that does one job completely beats a broad app of half-flows —
   and minimum-functionality / spam rules punish thin wrappers
   [Store rule: Apple 4.2/4.3, Play minimum functionality].
2. **Choose the stack for the owner, not the demo.** Cross-platform
   (React Native/Expo, Flutter) halves cost but adds a layer where
   release builds differ from dev builds; native costs double. Decide
   by: who maintains it, which device features are core (camera, BLE,
   background), and whether the owner can run the build pipeline.
   Record the choice and its exit cost; never let the agent silently
   pick and lock in.
3. **Auth is a server rule, not a login screen.** Every API/data rule
   checks identity and ownership server-side; hiding a button is not
   security. Plan the full lifecycle day one: sign-up, verify, reset,
   session expiry, sign-out everywhere, and **in-app account deletion**
   [Store rule: Apple 5.1.1(v), Play account-deletion requirement —
   both stores reject account apps without it]. If you offer social
   login on iOS, Sign in with Apple is required alongside it
   [Store rule: Apple 4.8]. Never force account creation before the
   user sees value unless the job requires it.
4. **Offline is a state, not an error.** Decide per data type: read
   cache, queued writes with conflict rule (last-write, server-wins, or
   ask), and what the UI shows while stale. Sync must survive app kill
   mid-upload (idempotent retries, see
   `payment-idempotency-and-ledger`). Test airplane mode, tunnel mode
   (flaky, not off), and clock skew. An app that spins forever offline
   reads as broken, not as "no connection".
5. **Push notifications are a privilege with a budget.** Ask permission
   after value is proven, never on first launch; explain the benefit
   first (see `permission-prompts`). Every push deep-links to the exact
   content, respects quiet hours/time zones, and has an in-app inbox
   fallback. Transactional and marketing pushes are different consents.
   [Enhancement] Plan token refresh, uninstall cleanup, and a kill
   switch; a runaway push loop is an uninstall wave.
6. **Permissions: ask late, justify plainly, degrade gracefully.**
   Request each permission at the moment of use with a purpose string
   that says why in user words [Store rule: Apple 5.1.1 purpose
   strings; Play sensitive-permission declarations]. Denied permission
   must still leave a working app (picker instead of full photo access,
   approximate instead of precise location). Requesting permissions the
   listing doesn't justify is a rejection cause on both stores.
7. **Payments follow store law, not preference.** Digital goods,
   features, and subscriptions unlocked in-app use store billing
   [Store rule: Apple 3.1.1/3.1.2, Play Billing policy]; physical goods
   and real-world services use your own payments. Subscriptions show
   price, period, trial terms, renewal, and restore-purchases clearly;
   verify receipts server-side, handle refunds/grace periods, and never
   trust a client-side "paid" flag. Regional/external-checkout
   exceptions change yearly — verify current policy before designing
   around them, never from memory.
8. **Design for review from day one.** [Store rule] The biggest
   rejection bucket is completeness (Apple 2.1: crashes, placeholder
   content, broken links, no working demo account, backend off during
   review). Keep: a reviewer demo account that always works, backend
   up during review, no placeholder text/lorem, working support and
   privacy URLs, screenshots showing the real app in use, specific
   review notes. Regulated categories (banking, health, gambling) must
   be submitted by the legal entity providing the service.
9. **Privacy declarations must match the binary.** Privacy policy linked
   in store metadata AND inside the app [Store rule: Apple 5.1.1, Play
   User Data]. App Privacy labels (Apple) and Data safety form (Play)
   cover your code **and every SDK** — analytics, crash, ads, push,
   sign-in SDKs collect identifiers even if you don't. A declaration
   that contradicts behaviour blocks updates or removes the app.
   Disclose third-party AI data sharing and get explicit permission
   where required [Store rule: Apple 5.1.2(i), 2025]. Inventory SDKs
   before filling any form; update forms when SDKs change.
10. **Secrets never ship in the app.** Anything in the binary is public:
    API keys, database admin keys, AI provider keys, signing material.
    [Enhancement] Secrets live on your server; the app calls your API,
    your API calls the provider. Public/publishable keys are the only
    exception and still need server-side rules behind them. Rotate any
    key that ever shipped; removing it from the next build does not
    un-leak it.
11. **Performance and battery are features.** Cold start under ~2s on a
    mid-range Android, lists virtualized, images sized to display,
    no polling where push/websocket fits, background work budgeted.
    Agents generate N+1 queries, unindexed tables, and full-size image
    loads that feel fine on demo data and die at real scale. Set a
    budget (see `web-performance-budget`) and test with 10k rows, not 10.
12. **Fragmentation is the real device lab.** Small/large screens,
    notches and punch-holes, gesture vs button navigation, old OS
    versions, low-RAM Android, foldables/tablets if claimed. Safe areas
    respected top and bottom; touch targets ≥44pt/48dp; text scales
    with system font size without clipping. "Works on my phone" is not
    a test result.
13. **Keyboard and input never cover the work.** Focused field scrolls
    above the keyboard, submit stays reachable, keyboard type matches
    the field (see `mobile-keyboard-inputs`), autofill/OTP codes work,
    and dismissing the keyboard never loses typed data. Test the
    longest form on the smallest phone with the largest font.
14. **Navigation follows platform grammar.** Tab bar for top-level
    destinations (3–5), stack for depth, modal for focused tasks,
    back always predictable, deep links land in context with a way
    home. Don't invent a hamburger-first IA on iOS or hide primary
    actions behind long-press. State survives rotation, backgrounding,
    and process death (see `state-management`).
15. **Onboarding earns the account.** Show value before sign-up walls,
    ask one thing per screen, allow skip, and make first-run empty
    states teach the first action (see `first-run-onboarding`,
    `blank-page`). Permission asks are sequenced by value, not dumped
    in a row. Measure activation, not downloads.
16. **Every screen has four states.** Loading (skeleton, not spinner
    soup), empty (why + first action), error (what happened + retry +
    data preserved), and offline/stale. Agents build the loaded state
    only; silent failures — action appears done but wasn't — are the
    most damaging AI-app failure mode. No dead ends, no fake success.
17. **Accessibility is not a v2 feature.** Screen-reader labels on every
    control, contrast ≥4.5:1 body text, dynamic type, reduced motion,
    colour never the only signal, focus order logical. Test with
    VoiceOver/TalkBack on the core flow before release (see
    `accessibility-audit`).
18. **Localization from the first string.** No hard-coded text in
    layouts, dates/numbers/currency by locale, plural rules, RTL
    mirroring (see `internationalization`, `rtl-bidi-layout`), and
    layout room for 30% longer text. Retrofitting i18n after screens
    are built costs more than building it in.
19. **Analytics and crash reporting, privacy-honest.** Crash reporting
    from the first test build (you cannot fix what you cannot see),
    analytics events named by user action not screen trivia, no
    personal data in logs/events, retention set. Every analytics SDK
    added is a privacy-label change (Rule 9) — decide the set once.
20. **Updates are a product surface.** Users run old versions for
    months: API stays backward-compatible, forced upgrade only for
    security/breaking change with a clear message, migrations tested
    from the oldest supported version, feature flags with kill switches
    for risky features. [Store rule] Target API/SDK levels rise yearly
    (Play target API, Apple SDK requirements) — calendar the deadline
    or updates get blocked.
21. **Backend cost has a ceiling before launch.** Estimate per-user cost
    (database, storage, bandwidth, AI calls, push, email/SMS), set
    spend alerts and hard caps, rate-limit sign-up/AI/upload endpoints,
    and cache aggressively. [Enhancement] An uncapped AI endpoint in a
    shipped app is a blank cheque for abusers; the bill is the outage.
22. **Test on real devices, release builds.** The build reviewers and
    users get is not the dev build: production env vars, minified/
    bytecode, no debugger. Test that exact build on a low-end Android
    and a current iPhone: fresh install, upgrade install, offline,
    denied permissions, expired session, restore purchase. Beta track
    (TestFlight / Play closed testing) before public release, staged
    rollout with halt criteria.
23. **Release is a checklist, not a button.** Version/build numbers,
    changelog in user words, store listing truthful (no features you
    don't have, no competitor trademarks in keywords), age rating
    questionnaire honest, support channel staffed, rollback/hotfix path
    known, review notes + demo account current. After release: watch
    crashes and reviews daily for two weeks; the first update is
    already planned.
24. **Native theme is a full contract (Compose/M3, issue #1).** (a) Unset `lightColorScheme`/`darkColorScheme` roles keep Material baseline purple — `SegmentedButton`/`FilterChip`/`TimePicker` leak off-brand. Set every container/`surfaceContainer*`/variant/outline/error role in both schemes or commit a generated scheme whole (dynamic colour: test on + off). (b) Outer `.clip()`/`.clickable()`/`animateContentSize()` around an elevated `Surface` in a list clips shadow corners into dark triangles: let `Surface(shape, onClick)` own shape+shadow+click, or choose flat deliberately (`shadowElevation = 0.dp` + 1.dp hairline) — never ban elevation globally. (c) `enableEdgeToEdge()` once in `onCreate` follows the system theme; re-sync system-bar style (`SystemBarStyle.dark`/`light` or current insets-controller flags, verify live for the project's version) on every in-app theme toggle. Detail + test: reference.

## Checklist

- [ ] V1 job, first user, refusals, and platform written down
- [ ] Auth lifecycle complete incl. in-app account deletion; server-side checks
- [ ] Offline/sync behaviour defined and tested (airplane + flaky)
- [ ] Push: late permission, deep links, inbox fallback, kill switch
- [ ] Permissions late, justified, graceful when denied
- [ ] Store billing for digital goods; receipts verified server-side
- [ ] Demo account, live backend, no placeholders, working URLs
- [ ] Privacy policy in metadata + app; labels/Data safety match SDKs
- [ ] No secrets in binary; leaked keys rotated
- [ ] Perf budget met on mid-range Android with realistic data volume
- [ ] Safe areas, targets, dynamic type, fragmentation pass
- [ ] Keyboard never covers field or submit; data survives dismiss
- [ ] Navigation platform-native; state survives process death
- [ ] Onboarding value-first; four states on every screen
- [ ] Accessibility core-flow pass with screen reader
- [ ] Strings externalized; locale formats; RTL checked if claimed
- [ ] Crash reporting live; analytics privacy-honest
- [ ] Old-version compatibility + forced-upgrade policy set
- [ ] Per-user cost estimated; spend caps and rate limits on
- [ ] Release build tested on real low-end + current devices
- [ ] Store listing truthful; staged rollout with halt criteria
- [ ] Native theme complete (rule 24): M3 roles light+dark, no purple leak, clean card corners, bar icons re-synced on toggle

## Anti-patterns

- Permission wall and push prompt on first launch, before any value is proven.
- API secret shipped in the binary; auth as a hidden button while the server trusts the client.
- Digital goods sold through own checkout to dodge store billing; no in-app account deletion.
- Privacy labels omitting SDK data; reviewer demo account broken or backend off during review.
- Happy-path only: no offline, empty, or error states; app killed mid-upload loses or duplicates work.
- Dev build tested on a flagship only; the release build on low-end Android never opened.
- M3 container roles left default (purple leak); outer clip around elevated surface (shadow corners); edge-to-edge set once despite in-app theme toggle.

## Verify

1. Fresh-install the release build on a real low-end Android and a current iPhone; complete the core job signed-out, signed-in, offline, and with every permission denied — no crash, no dead end, no fake success.
2. Sign in with the reviewer demo account from a clean device; every
   feature in the listing is reachable, purchases visible/restorable,
   account deletion works end-to-end.
3. List every SDK in the build; privacy labels/Data safety/privacy
   policy name the same data, purposes, and third parties; support and
   privacy URLs load publicly.
4. Search the shipped binary/repo for secrets; none present; server
   rejects unauthenticated and other-user data requests (test as user B
   against user A's ids).
5. Kill the app mid-upload and mid-purchase; relaunch shows correct
   state, no duplicate charge, no lost work; old-version client still
   works against the current API.
6. Rule 24 pass: system theme opposite, toggle in-app theme — bar icons readable, chips/segmented/time-picker on-brand, card corners clean scrolling, both modes.

## Source

Owner request (Shahidul, 2026-12-25); research 2026-12-25: Apple/Google review, privacy, billing and target-API policy summaries + AI-app failure patterns (full log in `SOURCES.md`). [Store rule] lines are summaries — verify current policy before submission. Rule 24: agent-feedback issue #1 (2026-12-27), checked vs Android Developers M3/shadows/SystemBarStyle docs.
