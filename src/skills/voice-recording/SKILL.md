---
name: voice-recording
description: Design voice recording gestures, hold to record, slide to cancel. Use when building voice notes or hold-to-act controls.
---

# Voice recording

Hold to record, slide to cancel: a gesture model users learn in one try and trust with one thumb.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Voice notes and audio messages.
- Hold-to-act controls generally.
- Reviewing recording gesture safety.

**Do NOT use when:** general audio playback or hold-to-confirm destructive actions (use `button-rules` + confirmation).

## Rules

1. **Press-and-hold records,** with immediate visual and haptic confirmation that recording started.
2. **Slide to cancel** while holding, with the cancel target and progress unmistakable; releasing on cancel discards without sending.
3. **Recording state is loud:** elapsed time, waveform/level, and how to cancel or lock hands-free.
4. **Release sends only when intended:** short accidental taps do not send empty clips; minimum duration and undo/send-delay protect mistakes (see `toast-feedback`).
5. **Accessible alternative exists:** tap-to-toggle recording for users who cannot hold-and-slide. (Source partial; rules beyond the gesture model are enhancements.)
6. **Low-latency streaming voice pipeline (`#15` item 16).** Conversational voice pipelines stream STT + VAD endpointing directly into sentence-chunked TTS playback instead of waiting for full-utterance completion (see `perceived-performance`).

- [Enhancement] Recording state announced (`aria-live`), elapsed time in text, haptics where available.

## Checklist

- [ ] Hold records with instant confirmation
- [ ] Slide-to-cancel clear while holding
- [ ] Time/level/cancel visible while recording
- [ ] Accidental taps cannot send
- [ ] Toggle alternative for accessibility
- [ ] Conversational pipelines stream STT + VAD into sentence-chunked TTS playback

## Anti-patterns

- Recording with no visible state.
- Cancel undiscoverable mid-hold.
- Empty clips sent by pocket taps.

## Verify

1. Hold: recording state loud (time, level, cancel hint) within 100ms; slide-to-cancel unmistakable
2. Accidental tap (<300ms) sends nothing; release after slide-cancel discards
3. Tap-to-toggle alternative works without hold/slide; permission denial state explained
4. Conversational pipeline check: TTS audio begins on first complete sentence chunk while STT/generation continues.

## Source

Design Motion reel, posted 2026-10-14, extracted 2026-12-19/20 from on-screen text in the browser (no transcript exists); see `SOURCES.md`. Source partial: gesture model read cleanly; enhancements labelled.
The Faction Group LLC Batch 3 streaming STT+VAD+chunked TTS (`#15` item 16, 2026-12-30).
