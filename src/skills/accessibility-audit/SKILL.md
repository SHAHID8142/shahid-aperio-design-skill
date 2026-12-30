---
name: accessibility-audit
description: Audit screens against WCAG 2.2 AA — keyboard, focus, contrast, target size, extremes. Use when shipping or fixing accessibility.
---

# Accessibility audit

Accessibility is not a checklist added at the end. It is whether a person using a keyboard, screen reader, zoom, or one hand can finish the same task. Audit the task, not just the page.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Shipping or reviewing any user-facing screen or flow.
- A user, client, or legal requirement names WCAG 2.2 AA or the European Accessibility Act.
- Fixing keyboard traps, invisible focus, contrast failures, or screen-reader dead ends.

**Do NOT use when:** styling one component in isolation (use that component skill plus `keyboard-and-focus-system`), or colour choices alone (use `color-system`).

## Rules

1. **Walk the whole task by keyboard only.** Tab order follows reading order, every action reachable, no trap, Escape exits overlays and returns focus (see `keyboard-and-focus-system`, `modals-and-drawers`).
2. **Focus is always visible and never obscured.** Focus indicator contrasts against its background and sticky headers, banners, or chat buttons never fully hide the focused element (WCAG 2.4.11).
3. **Contrast passes with numbers, not eyes.** Text 4.5:1, large text and UI boundaries 3:1, checked in light, dark, hover, disabled-exempt, and placeholder states (see `color-system`).
4. **Targets are big enough.** Minimum 24x24 CSS px by WCAG 2.5.8, 44px on touch; spacing counts, cramped icon rows fail (see `button-rules`, `mobile-layout`).
5. **Dragging always has a click alternative.** Reorder, sliders, maps, and kanban also work by single taps or buttons (WCAG 2.5.7, see `gesture-and-drag-controls`).
6. **Names, roles, and states are exposed.** Every control has an accessible name, native elements first, ARIA only when no native element fits; state changes are announced (see `state-management`).
7. **Never ask twice.** Information already entered in a process is prefilled or selectable, not re-typed (WCAG 3.3.7 redundant entry, see `form-flows-and-validation`).
8. **Login needs no memory test.** Paste and password managers work, no puzzle-only gate, codes can be pasted whole (WCAG 3.3.8, see `auth-and-login-screens`, `mobile-keyboard-inputs`).
9. **Help sits in the same place.** Contact, chat, and FAQ help keep a consistent position across pages (WCAG 3.2.6, see `footer-and-site-chrome`).
10. **Colour is never the only signal.** Status, errors, and required fields also use icon, text, or shape (see `status-badges`, `form-inputs`).
11. **Test the extremes.** 320px width, 200% zoom, long translated strings, empty and huge data, slow network, RTL; layout survives all of them.
12. **Audio/video carries text.** Captions for video, transcripts for audio/podcasts, audio description or text alternative where visuals carry meaning; auto-captions reviewed for names/numbers before shipping.
13. **Automate, then go manual.** axe or Lighthouse catches the mechanical third; keyboard walk and a screen-reader pass catch the rest. Report findings by user impact with the WCAG criterion named.
14. **Preserve `:visited` link distinction (`#31` C3).** Keep distinct `:visited` styling on content, documentation, archive, and search-result links where revisit history aids orientation and reduces redundant clicks.
15. **Semantic values for animated counters & progress (`#39` C7).** Keep the real final semantic value in the DOM / `aria-valuenow` rather than firing noisy per-tick screen-reader announcements during rollups, and honour `prefers-reduced-motion`.

- [Enhancement] Keep an audit log per release: criterion, screen, severity, fix, retest date; regressions reopen the same line.
- [Enhancement] Seed an accessibility test page with every component in every state so audits start from one place.

## Anti-patterns

- Axe/Lighthouse clean declared "accessible" with no keyboard walk or screen-reader pass.
- `outline: none`, or focus hidden behind a sticky header, banner, or chat button.
- ARIA labels sprinkled on clickable `div`s instead of native buttons and links.
- Contrast checked only in the default light state; placeholder, hover, and dark states fail.
- Drag-only reorder, paste-blocked login, and information re-typed that the flow already has.
- Stripping `:visited` distinction on docs/search/content links so users cannot tell already-opened links apart.

## Verify

1. Complete the primary task keyboard-only with visible, unobscured focus throughout.
2. Run axe/Lighthouse: zero critical or serious violations, warnings triaged in writing.
3. Check contrast numbers for text, boundaries, focus, and placeholders in both themes.
4. At 320px and 200% zoom, no content or action is lost, clipped, or overlapped.
5. Drag-only actions, redundant entry, and login memory tests are absent or have alternatives.
6. Content/search/docs links show clear `:visited` styling after visiting a link; animated counters expose final semantic values / `aria-valuenow` without per-tick announcement spam and respect `prefers-reduced-motion`.

## Source

Owner-curated gap research, 2026-12-24 (SADS gap analysis): no existing skill covered this ground. Rules written from web standards and production UI practice, cross-linked to existing SADS skills.
Charles Liu `:visited` link distinction (`#31` C3) and Html Css Js semantic counter/progress values (`#39` C7), 2026-12-30.

## Checklist

1. Keyboard task walk passed, focus visible and never obscured.
2. Contrast and target-size numbers recorded, not eyeballed.
3. Names, roles, states, and announcements verified with a screen reader.
4. WCAG 2.2 additions checked: 2.4.11, 2.5.7, 2.5.8, 3.2.6, 3.3.7, 3.3.8.
5. Extremes tested and findings ranked by user impact.
6. Content/search `:visited` states preserved and readable; animated counters/progress expose static final DOM/`aria-valuenow` values cleanly.
