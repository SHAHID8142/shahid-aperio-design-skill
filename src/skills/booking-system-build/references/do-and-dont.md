# Booking system build — do and don't

**Do:** Model the app on the business. Front desk = frontend, appointment
book = database, back room = backend checks, receptionist = API. Interview
the owner first and persist the answers in a spec file that is re-read
every session.

**Don't:** Describe only the page you want to see. A frontend with no
appointment book behind it forgets every booking on refresh.

**Why:** Bookings are records with rules — who, what, when, how long,
what buffer — not form submissions. The database and backend checks are
the product; the page is the counter it is sold over.

## The owner interview

**Do:** Ask about services and prices, staff and who performs which
service, opening hours, the feel of the place, and tools already in use —
plus the rule questions: is "anyone available" offered, how much
cleanup/buffer time sits between appointments, and how far ahead clients
may book.

**Don't:** Start building and discover mid-build that only one stylist does
colour, or that every appointment needs ten minutes of cleanup.

**Why:** These answers are the data model. Guessing them produces a flow
that has to be rebuilt; writing them into a spec file means every later
session starts from the same truth.

## Double-booking

**Do:** Enforce no-overlap as a database constraint, buffer time included.
Two clients tap the same slot at once: the first save wins, the second is
refused with a plain "that time was just taken — pick another" message.

**Don't:** Check availability in the page, see the slot free, and then save.
Both simultaneous clients pass that check.

**Why:** Availability checks race; constraints don't. The refusal message
matters too — a clear explanation keeps the second client booking another
time instead of leaving.

## Who can read bookings

**Do:** Owner login plus row-level security so only the owner reads booking
rows; owner blocks time off from the dashboard; verify logged out that the
data is locked at the API, not just unlinked in the UI.

**Don't:** Hide the dashboard route and call it private, or ship an
admin/service-role key to the browser.

**Why:** Client names, phone numbers, and appointment patterns are private
data. Anything the browser can read, anyone can read.

- [Enhancement] A public/anon key is only as safe as the row-level policies
  behind it; verify the env file is ignored by version control and secret
  scanning is on, rather than trusting that a private file stays private.

## Automations

**Do:** On created, moved, and cancelled: add/move/remove the staff
calendar event, email the client a confirmation with their manage link,
alert the owner, and remind the client the day before. Authenticate the
automation endpoint with a shared secret. Save the booking first; retry
delivery until acknowledged.

**Don't:** Send notifications before saving, or fire once and forget.

**Why:** The booking is the record of truth. A dead email service must
delay a confirmation, never lose or duplicate an appointment.

## Calendars and honest limits

**Do:** One business account, one calendar per staff member, shared so the
owner sees everyone colour-coded. Tell the owner plainly that sync is
one-way, app → calendar, so time off is entered in the dashboard.

**Don't:** Imply staff can block time in their own calendar app and have
the booking page respect it, when nothing reads it back.

**Why:** A silently broken expectation becomes a double-booking in front of
a real client. A stated limitation becomes a habit.

## Photos, deployment, audit

**Do:** Reserve named photo slots (hero, services, staff); fill them with
real daylight photos of the actual place, or generated images with
consistent light and colour. Deploy on the business's own domain with env
vars set on the host and automation links pointing at the real domain.
Security-audit AI-written code before launch and re-test every fix.

**Don't:** Launch on a preview URL with automation links pointing at it,
stock photos of someone else's salon, or unaudited booking endpoints.

**Why:** In the source build, the audit found unlimited fake bookings were
possible; example caps (max 5 bookings/hour/connection, max 3 upcoming per
email/phone, owner cancel button) closed it. Those numbers are examples to
tune, not standards.

- [Enhancement] Audit tools and third-party skills are supply-chain risk:
  verify source and licence and read what will run before pointing them at
  real credentials. Per-connection/IP caps also punish shared networks
  (office, school, carrier NAT), so pair them with per-email/phone caps.

## Bad vs Good

Bad: a beautiful booking page, availability checked in page code, bookings
in browser storage, no owner view, secrets in the repo, launched unaudited.
Good: owner interview in a spec file, service → staff → time → details flow
plus manage page and owner dashboard, database constraint against overlap,
row-level security verified logged out, save-first automations with retry,
one-way sync stated honestly, audited and re-tested before launch.

## Quick test

1. Test-book at phone size; refresh hard — booking persists; manage and
   cancel from the confirmation link.
2. Two simultaneous bookings, same slot: one wins, one gets the just-taken
   refusal; buffer time blocks the neighbouring slot.
3. Logged out, query bookings via the API: refused. Owner time-off block
   removes slots from the client flow.
4. Created/moved/cancelled each update the staff calendar and notify client
   and owner; failed delivery retries, booking intact.
5. No secrets in bundle or repo history; links resolve on the real domain;
   bulk fake bookings hit the tuned caps.

## Bad vs Good

Bad: booking page checks availability in the browser; two clients tap the same slot and both save.
Good: database constraint refuses the second save with a just-taken message and fresh alternatives.

```
tap slot -> insert booking (unique staff+time) -> saved + confirmation
         -> conflict -> "just taken, pick another" + open slots
```
