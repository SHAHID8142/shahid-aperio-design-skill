---
name: mobile-ux-navigation-offline
description: Mobile navigation, gestures, safe areas, permissions and offline sync UX. Use for native or cross-platform app screens and flows.
---

# Mobile UX, navigation and offline

Tier 3 screen/flow skill. The failure this prevents: an agent treats a
mobile app as a narrow website — hover states nobody can hover, web
grids squeezed to 375px, a back button that exits mid-form, content
hidden under the notch or keyboard, and an offline spinner that never
ends. Mobile is its own platform: thumbs, gestures, OS navigation,
permissions that can be denied, and connectivity that comes and goes.
This skill owns the in-app experience; `mobile-app-build` owns the
whole-app/store map.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- Designing navigation, tabs, stacks, sheets, or gestures in a native
  or cross-platform (React Native/Expo/Flutter) app.
- A screen must survive notch/safe-area, keyboard, rotation, large
  text, or one-handed thumb use.
- Offline, flaky-network, sync, or queued-write behaviour is visible
  to the user.
- Permission denial (camera, location, notifications, photos) needs a
  working fallback path.

**Do NOT use when:** responsive web layout (use `mobile-layout`);
whole-app scope/store/release (use `mobile-app-build`); phone keyboard
types per field (use `mobile-keyboard-inputs`); web hover/menu
patterns (use `menus-and-popovers`); push strategy (use
`mobile-app-build` + `notifications-and-activity-feeds`).

## Rules

1. **Navigation follows the platform, not the website.** Bottom tabs
   for 3–5 top-level destinations, stack push/pop for depth, modal
   sheets for focused tasks. Android hardware/gesture back and iOS
   swipe-back both work everywhere and do the expected thing: back
   closes the sheet, pops the stack, never exits mid-form without
   warning. [Enhancement] Deep links land on the exact screen with a
   sane back stack, not a dead end.
2. **No hover, ever.** Nothing essential hides behind hover, right
   click, or precise pointer aim. Long-press may reveal extras only
   when the same action exists visibly elsewhere. Touch targets
   ≥44pt iOS / 48dp Android, spacing between destructive and common
   actions, primary action in thumb reach at the bottom.
3. **Safe areas and keyboard are layout inputs.** Content respects
   notch, home indicator, and status bar insets on every screen,
   including sheets and full-screen media. When the keyboard opens,
   the focused field and its submit action stay visible; forms
   scroll, never compress into unreadability. Test the smallest
   supported device, landscape where supported, and largest text
   size — truncation is a bug, not a style.
4. **Sheets and gestures have exits.** Bottom sheet: drag handle,
   swipe-down to dismiss, tap-outside where safe, and a visible
   close for destructive or form sheets. Swipe actions on rows show
   what they will do before commit; destructive swipe needs undo or
   confirm. Every gesture has a non-gesture equivalent for motor
   accessibility.
5. **Offline is a designed state per data type.** Decide and show:
   what reads from cache (with staleness label), what writes queue
   (with visible pending state), what is blocked offline (with plain
   reason). Queued writes survive app kill and retry idempotently;
   conflicts resolve by a named rule (server-wins, last-write, or
   ask) the user can understand. Airplane mode and flaky mode are
   both tested; an endless spinner is a failed state.
6. **Sync honesty beats fake success.** A record shows synced,
   pending, or failed — never a green tick for a write still on the
   device. Failed sync offers retry and keeps the user's data;
   silent data loss on logout, reinstall, or account switch is
   forbidden. [Enhancement] Show last-synced time where freshness
   matters (money, stock, bookings).
7. **Permissions: ask late, degrade gracefully.** Request at moment
   of use with a plain purpose; denial leaves a working path
   (photo picker instead of full library, manual entry instead of
   location, in-app inbox instead of push). Re-asking follows OS
   rules; a settings deep-link explains itself. Never block first
   value behind a permission wall.
8. **Lists perform on real hardware.** Virtualised long lists,
   stable row identity, pull-to-refresh with honest completion,
   skeleton or cached content instead of blank screens. Images sized
   for the device; a 4MB photo in a 80pt thumbnail is a data-cost
   bug for the user. Test on a low-end Android, not only the
   flagship simulator.
9. **Forms respect the phone.** Correct keyboard per field (see
   `mobile-keyboard-inputs`), autofill where the OS offers it,
   one primary action, errors inline and reachable, unsaved-change
   warning on back/swipe-away. Date/time pickers are native-feeling
   and timezone-explicit.
10. **State survives the OS.** Backgrounding, process death, and
    rotation restore the user's place: scroll position, draft text,
    selected tab, in-progress form. An app that resets to home after
    a phone call teaches users not to trust it.
11. **Dedicated mobile bottom tab bar (`#54` C5, `#57` C5).** Keep
    mobile bottom tab bars strictly for 3–5 top-level navigation
    destinations: **no embedded action buttons** inside tab slots and
    **no FAB overlapping or notching into the tab bar**. Place primary
    create/submit actions cleanly above the bar or in contextual
    headers with safe-area clearance (see `mobile-app-build`).
12. **Opaque full-viewport mobile nav drawer (`[Enhancement]`).**
    Mobile navigation drawers must use an opaque full-viewport sheet
    (`min-height: 100dvh`, `position: fixed; inset: 0`), a visible
    `Close` control (`>=44pt`), and an `Escape` key handler so
    underlying page content never peeks underneath (see
    `app-shell-navigation`).
13. **Expanding FAB action stacks (`#69` C10).** If an expanding FAB
    speed-dial stack is used, expose `aria-expanded` on the trigger,
    trap/manage focus cleanly inside the opened stack with an `Escape`
    and scrim dismiss path, return focus to the FAB on close, and keep
    all stack targets clear of bottom tab bars and safe-area insets.
14. **Contextual mobile app bars keep back affordance (`#73` C3).** On
    deep navigation stacks using contextual headers (search, filter,
    or multi-select mode), preserve a reachable back/exit affordance
    without colliding with OS edge-swipe back gestures.
- **Native idioms, translated never transplanted.** iOS: tab bar
  2-5 sections (never actions), large titles collapsing on scroll,
  semantic system colours/materials, grouped/inset settings lists,
  sheet vs full-screen modality with swipe-to-dismiss unless
  data-loss guard, 11pt floor / 17pt body. Android: navigation bar
  3-5 compact to rail/drawer expanded, predictive Back, edge-to-edge
  insets including IME, one FAB for one primary action, snackbar
  for transient feedback, Material colour roles, Dynamic Color with
  static fallback, sp units. Structure follows window-size classes,
  never device-model checks; multitasking can hand a phone-width
  window to a tablet; foldables tested folded/unfolded/tabletop;
  landscape restructures, orientation locked only when task demands.
  Verify with simulator/emulator captures per shipped device class,
  dark plus large type in the pass, settings restored after; state
  plainly that posture/gestures/performance need hardware.

## Checklist

- [ ] Tabs/stack/sheets follow platform; Android back + iOS swipe-back correct everywhere; bottom tab bar free of embedded actions or overlapping/notched FABs; expanding FAB stacks return focus on Esc/scrim close; contextual app bars retain reachable back/exit; mobile nav drawer uses opaque full-viewport sheet + Close + Escape
- [ ] No hover-dependent action; targets ≥44pt/48dp; primary action thumb-reachable
- [ ] Safe-area insets and keyboard keep field + submit visible; largest text tested
- [ ] Sheets/gestures dismissible with non-gesture equivalent; destructive has undo/confirm
- [ ] Offline per data type: cache/queue/blocked shown; queue survives kill; conflict rule named
- [ ] Sync state honest (synced/pending/failed + retry); no silent loss on logout
- [ ] Permission denial leaves a working fallback
- [ ] Long lists virtualised; tested on low-end device and flaky network
- [ ] Background/process-death restores place and drafts

## Anti-patterns

- Website squeezed into an app: hover menus, desktop grid, tiny links.
- Action buttons stuffed inside bottom tab slots or a FAB overlapping/notching the mobile tab bar.
- Transparent/semi-height mobile nav drawer letting underlying page text bleed through.
- Back button exits the app from a half-filled form, draft lost.
- Content under the notch; submit button hidden behind the keyboard.
- Green tick on an unsynced write; offline spinner with no queue.
- Permission wall on first launch; denial = dead screen.
- Testing only on a flagship simulator with perfect Wi-Fi.

## Verify

1. Walk every screen with Android back and iOS swipe-back: each does
   the expected thing, drafts warn before loss; verify bottom tab bar
   contains only navigation destinations with no embedded action
   buttons or overlapping/notched FAB; expanding FAB stacks manage focus/Esc/scrim and contextual headers preserve back/exit; open mobile nav drawer sits opaque full-viewport (`100dvh`) with Close + Escape exit.
2. Airplane mode: read cached data with staleness shown, queue a
   write, kill the app, reconnect — write lands once, state updates.
3. Deny each permission once: fallback path completes the job.
4. Smallest device + largest text + keyboard open: field and submit
   visible, nothing clipped by notch or home indicator.
5. Low-end Android, 1,000-row list: scroll stays smooth, images do
   not re-download on revisit.

## Source

Owner request (Shahidul, 2026-12-25) after external audit simulation:
no mobile-app archetype or mobile navigation/offline skill existed, so
agents forced web rules onto apps. Platform specifics (target sizes,
safe areas, back behaviour) are standard iOS/Android guidance;
offline/sync honesty rules marked [Enhancement] where they go beyond
platform docs. Whole-app/store rules stay in `mobile-app-build`.
Zander bottom tab bar discipline — no embedded actions or notched FABs (`#54` C5 + `#57` C5, 2026-12-30).
Field-test promotion (2026-12-30): opaque full-viewport (`100dvh`) mobile nav drawer with Close + Escape (`[Enhancement]`).
Zander Batch 9 & 10 deltas (`#69` C10 expanding FAB focus/dismiss stack, `#73` C3 contextual app bar back affordance, 2026-12-30).
