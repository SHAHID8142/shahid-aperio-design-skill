# Mobile UX, navigation and offline — do and don't

A phone app is not a narrow website. Thumbs, OS back gestures,
permissions, and dead zones are the platform.

## Platform navigation

**Do:** bottom tabs for top-level places, stack for depth, sheets for
focused tasks; Android back and iOS swipe-back tested on every screen.

**Don't:** hamburger-everything web nav, hover menus, or a back button
that exits from a half-filled form.

**Why:** users navigate by muscle memory from every other app. Fighting
the platform reads as broken, however pretty the screens are.

## Offline honesty

**Do:** cached reads labelled stale, queued writes shown pending,
failed sync with retry, conflict rule named in plain words.

**Don't:** green tick for a write still on the device, or an endless
spinner in a tunnel.

**Why:** users act on what the app claims. A fake success on money,
stock, or a booking creates real-world damage; an honest pending state
creates patience.

## Permission denial

**Do:** ask at moment of use, explain plainly, keep a fallback that
completes the job (picker, manual entry, in-app inbox).

**Don't:** permission wall on first launch; denial leaves a dead end.

**Why:** denial is a normal user choice, often permanent. The app that
still works earns the second chance; the wall earns an uninstall.

## Bad vs Good

```text
Bad (web rules on mobile):
- Hover dropdown for account actions; 32px targets; content under notch
- Submit hidden behind keyboard; back exits, draft lost
- Offline: spinner forever, then "something went wrong", write lost

Good (platform rules):
- Bottom tabs + stack; sheet with handle and visible close; 48dp targets
- Safe-area insets; field + submit ride above keyboard; draft restored
- Offline: cached list labelled "updated 2h ago", write queued as
  Pending, syncs once on reconnect, failure offers Retry
```

## Quick test

Airplane mode on, create a record, kill the app, reopen, reconnect.
If the record appears exactly once and its state told the truth the
whole time, offline is designed. Anything else is a demo.
