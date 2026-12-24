---
name: booking-system-build
description: Build a complete appointment booking system for a service business — owner interview and spec file, service-to-staff-to-time booking flow, database-enforced double-booking prevention, owner dashboard with row-level security, calendar/email automations, secrets handling, and a pre-launch security audit. Use when building or reviewing online booking for a salon, clinic, studio, tutor, repair shop, or any business that takes appointments.
---

# Booking system build

Tier 3 flow. A booking site is not a pretty page with a form; it is the
business itself, rebuilt in software. Model it on the real operation: the
front desk is the frontend visitors see, the appointment book is the
database that remembers, the back room is the backend checks nobody sees,
and the receptionist is the API carrying requests between them. Describe
only the front desk and you get a page that forgets everything on refresh.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside this skill.

## When to use

**Use when:**

- Building online appointment booking for a service business (salon, clinic,
  studio, tutor, trades, rentals-by-the-hour).
- Reviewing a booking build that loses bookings on refresh, double-books,
  leaks client data, or has no owner view.
- Adding staff calendars, reminders, cancellation, or time-off blocking to
  an existing booking flow.

**Do NOT use when:** picking the date/time slot UI alone (use
`booking-calendar`), generic screen states (use `state-management`), or a
general pre-launch hardening pass with no booking logic (use
`app-security-hardening`).

## Rules

1. **Interview the owner before building anything.** Capture services and
   prices, staff and who performs which service, opening hours, the feel
   the site should have, and tools already in use. Pin down the rules that
   break builds later: whether "anyone available" assignment is offered,
   cleanup/buffer time between appointments, and how far ahead clients may
   book (booking horizon).
2. **Persist the answers in a spec file, read every session.** The interview
   output lives in one durable spec the builder re-reads at the start of
   every work session, so decisions survive context resets and new
   contributors. Update the spec when the owner changes a rule; never let
   the code and the spec disagree silently.
3. **Build all three surfaces, not just the booking page.** The client flow
   runs service → staff → time → details; clients also get a manage/cancel
   page reached from their confirmation; the owner gets a dashboard to see,
   move, and cancel bookings. A flow with no way to cancel is unfinished.
4. **Test-book end to end, and check every page at phone size.** Make a real
   test booking, manage it, cancel it, and view every page — flow, manage
   page, dashboard — at a small phone width, where most clients will book.
5. **Reserve named photo slots; prefer real photos.** Plan image slots by
   name (hero, each service, each staff member) before filling them. Real
   photos of the actual place and people, shot in daylight, beat stock. If
   images are generated, keep light and colour consistent across the set so
   they read as one place.
6. **Secrets live in a private environment file, never shipped.** Keys and
   tokens go in a private env file that is never sent to visitors' browsers
   and never committed to the code repository.
   - [Enhancement] A private env file alone is not proof of safety: verify
     the file is actually ignored by version control and that secret
     scanning is on. A public/anon key is safe to expose only when
     row-level security policies are correct; a service-role or admin key
     must never reach client-side code under any circumstances.
7. **Prevent double-booking in the database, not the website.** The
   no-overlap rule is a database constraint, so it holds even when two
   clients tap the same slot at the same moment: the first save wins, the
   second is refused with a plain message that the time was just taken and
   to pick another. Buffer/cleanup time counts as occupied. A check in page
   code alone loses this race.
8. **Owner access is authenticated and row-level secured.** The owner logs
   in; row-level security ensures only the owner can read bookings. The
   owner can block time off from the dashboard. Verify while logged out
   that booking data is actually locked, not merely hidden in the UI.
9. **Automate every booking event.** On created, moved, and cancelled:
   add/move/remove the event on the assigned staff member's calendar, send
   the client a confirmation carrying their manage link, alert the owner,
   and send a day-before reminder. Automation endpoints authenticate with a
   shared secret. The booking is saved first; notification delivery retries
   until acknowledged, so a failed email never loses or duplicates the
   booking itself.
10. **One business account, one calendar per staff member, shared.** Each
    staff calendar is shared into the business account so the owner sees
    everyone at once, colour-coded per person.
11. **State the one-way sync limitation honestly.** Sync runs app →
    calendar only; edits made directly in the calendar do not flow back.
    Time off is therefore entered in the dashboard, and the owner is told
    this plainly rather than discovering it via a double-booking.
12. **Deploy like a business, not a demo.** Environment variables are set on
    the host, automation links point at the real domain (not a preview
    URL), and the site runs on the business's own domain.
13. **Security-audit AI-written code before launch, then re-test fixes.**
    Audit specifically for abuse of the booking endpoint — in the source
    build, the audit found unlimited fake bookings were possible. Example
    caps from that fix, to tune per business and not treat as standards:
    max 5 bookings per hour per connection, max 3 upcoming bookings per
    email/phone, plus an owner cancel button. Re-run the abuse cases after
    fixing; a fix that was not re-tested is a guess.
    - [Enhancement] If the audit itself is a third-party skill or tool,
      treat it as supply-chain risk: verify its source and licence and read
      what it will run before executing it against real credentials or data.
    - [Enhancement] Per-connection/IP caps punish shared networks (office,
      school, carrier NAT); pair them with per-email/phone caps and a
      human-recoverable path instead of a hard silent block.
14. [Enhancement] **Make time explicit.** Slots, confirmations, and
    reminders carry an explicit timezone (see `booking-calendar`); store
    instants unambiguously and render in the business's timezone, naming it
    for clients booking from elsewhere.
15. [Enhancement] **Decide the business policies the flow must enforce:**
    cancellation window and no-show policy, whether deposits are taken,
    and what the client is told at each step. Surface the policy before
    confirming, not after a dispute.
16. [Enhancement] **Cover the unglamorous essentials:** an accessible
    booking flow (keyboard path, labelled fields, announced errors), email
    deliverability (authenticated sending domain, tested inbox placement),
    backup/export of bookings the owner can actually restore from, and
    client-data privacy (collect only what the appointment needs, state
    retention, honour deletion requests).

## Checklist

1. Owner interviewed; services/prices/staff/hours/feel/tools, who-does-what,
   anyone-available, buffer time, and booking horizon recorded in a spec
   file that is re-read every session.
2. Client flow (service → staff → time → details), client manage/cancel
   page, and owner dashboard all built and test-booked at phone size.
3. Named photo slots filled with real daylight photos, or generated images
   with consistent light and colour.
4. Secrets in a private env file, never shipped to visitors or committed;
   ignore rules and secret scanning verified [Enhancement].
5. Double-booking prevented by a database constraint including buffer time;
   simultaneous-tap loser gets a clear "just taken, pick another" refusal.
6. Owner login plus row-level security; only the owner reads bookings;
   logged-out access verified locked; owner can block time off.
7. Created/moved/cancelled automations wired: per-staff calendar event,
   client confirmation with manage link, owner alert, day-before reminder;
   secret-authenticated endpoints; save-first with delivery retry.
8. One business account, one shared calendar per staff member, owner sees
   all colour-coded; one-way sync limitation stated to the owner.
9. Deployed on the business's own domain with host env vars set and
   automation links pointing at the real domain.
10. Pre-launch security audit done, abuse caps tuned, fixes re-tested.

## Anti-patterns

- Describing only the frontend: a handsome page that forgets bookings on
  refresh because no database or backend checks exist behind it.
- Checking slot availability in page code and trusting it — two simultaneous
  taps both pass the check and both book.
- Hiding the dashboard link instead of enforcing row-level security, so
  booking data is readable by anyone who asks the API directly.
- Committing the env file, or shipping an admin/service-role key to the
  browser because "the page needs it."
- Automations that can lose the booking: sending email first, saving second,
  or giving up after one failed delivery with no retry.
- Promising two-way calendar sync when only app → calendar exists, so staff
  block time in their calendar and still get booked.
- Launching AI-written booking code unaudited, leaving unlimited fake
  bookings open to anyone with a script.
- Stock-photo gloss that looks nothing like the real place, or generated
  images whose light and colour shift from slot to slot.
- [Enhancement] Copying example abuse caps as if they were standards, or
  IP-only limits that lock out every client behind one shared connection.

## Verify

1. Book, move, and cancel a test appointment at phone width; confirm each
   step persists after a hard refresh and appears correctly in the owner
   dashboard and the staff calendar.
2. Fire two bookings for the same slot (including its buffer) at the same
   moment: exactly one succeeds; the other is refused with the just-taken
   message, and the database holds one row.
3. Log out and attempt to read bookings through the API directly: refused.
   Log in as owner: bookings readable, time-off block removes those slots
   from the client flow.
4. Trigger created/moved/cancelled and check the calendar event, client
   confirmation with working manage link, owner alert, and day-before
   reminder; break delivery once and confirm retry until acknowledged,
   with the booking itself intact.
5. Search the shipped bundle and the repository history for secrets: none.
   Confirm automation links resolve on the real business domain.
6. Re-run the audit's abuse cases (bulk fake bookings beyond the tuned
   caps): refused, and legitimate booking still works.

## Source

Professor Glitch, Facebook reel
https://www.facebook.com/reel/1879261156447872/ posted 2026-12-20;
transcript read via connector 2026-12-24. A few automatic-transcription
garbles; no code was shown, so implementation details beyond the narrated
rules are not claimed from the source. The source's claim about hosting
plan terms was unverified and is not copied here. Additions beyond the
source lesson are marked [Enhancement].
