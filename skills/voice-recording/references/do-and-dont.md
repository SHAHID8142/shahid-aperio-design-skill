# Reference: Voice recording — what to do, what not to do

How to design this well, and how not to. Read this with `../SKILL.md`: the skill says when and what, this reference explains how and why.

## 1. Press-and-hold records,

**Do:** with immediate visual and haptic confirmation that recording started.

**Don't:** Recording with no visible state.

**Why:** Hold to record, slide to cancel: a gesture model users learn in one try and trust with one thumb. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 2. Slide to cancel

**Do:** while holding, with the cancel target and progress unmistakable; releasing on cancel discards without sending.

**Don't:** Cancel undiscoverable mid-hold.

**Why:** Hold to record, slide to cancel: a gesture model users learn in one try and trust with one thumb. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 3. Recording state is loud:

**Do:** elapsed time, waveform/level, and how to cancel or lock hands-free.

**Don't:** Empty clips sent by pocket taps.

**Why:** Hold to record, slide to cancel: a gesture model users learn in one try and trust with one thumb. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 4. Release sends only when intended:

**Do:** short accidental taps do not send empty clips; minimum duration and undo/send-delay protect mistakes (see `toast-feedback`).

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Hold to record, slide to cancel: a gesture model users learn in one try and trust with one thumb. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## 5. Accessible alternative exists:

**Do:** tap-to-toggle recording for users who cannot hold-and-slide. (Source partial; rules beyond the gesture model are enhancements.)

**Don't:** Skip this rule when inconvenient; inconsistency is what users notice.

**Why:** Hold to record, slide to cancel: a gesture model users learn in one try and trust with one thumb. Applied consistently this becomes invisible; skipped, it becomes the friction users feel without naming.

## Quick test

Record, slide-cancel, record-and-send, accidental tap: each outcome matches intention, state visible throughout.

## Bad vs Good

**Bad:**

```html
<button onmousedown="record()" onmouseup="send()">🎤</button>
```

**Good:**

```html
<button aria-label="Hold to record voice message">🎤</button> <!-- + toggle alternative -->
```

**Why the bad pattern fails:** Hold-only recording with no cancel path sends pocket recordings.
