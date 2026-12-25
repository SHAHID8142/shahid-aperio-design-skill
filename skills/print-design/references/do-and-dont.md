# Print design — do and don't

## Rules

**Do:** Get the printer's specs first — trim, bleed, colour
mode/profile, PDF standard, paper, finishing — and record
them on the job.
**Don't:** Design to a guessed template and discover the
specs at delivery.
**Why:** Presses differ; a file perfect for one shop can be
unprintable at another. Specs first is the whole craft.

**Do:** Keep the three lines separate: bleed extends
backgrounds past trim, safe area keeps text/logos inside.
**Don't:** Run text to the trim edge or stop backgrounds
exactly at trim.
**Why:** Cutting tolerance is physical; bleed prevents white
slivers, safe area prevents shaved headlines.

**Do:** Build colour in CMYK (spot only when paid for and
named exactly), soft-proof with the printer's profile.
**Don't:** Design in bright screen RGB and convert at export.
**Why:** Ink cannot reproduce screen gamut; late conversion
shifts blues/greens dull, and the client blames the printer.

**Do:** Set body text and fine lines in 100% K; reserve rich
black for large solids; respect total ink limits.
**Don't:** Build small text from four colours.
**Why:** Slight misregistration fringes four-colour small
type into a rainbow blur; excess ink smears and offsets.

**Do:** Check overprint/knockout in separations preview:
black text overprints, white knocks out.
**Don't:** Trust the composite screen view.
**Why:** Plates are what print; white set to overprint
vanishes on press while looking fine on screen.

**Do:** Place images at effective 300 ppi at final size
(confirm large-format exceptions), keep logos/line art
vector.
**Don't:** Stretch a 72-ppi web image across a poster or
supply the logo as a small JPEG.
**Why:** Resolution is judged at printed size; upscaling
invents pixels, not detail.

**Do:** Embed all fonts in the press PDF (or outline when
the printer asks) and always archive a live-text master.
**Don't:** Export past missing-font warnings, or keep only
an outlined file.
**Why:** Substituted fonts change layout silently; outlined-
only files make every reprint correction a redraw.

**Do:** Export the requested PDF/X standard with correct
output intent and bleed box, then preflight colour, fonts,
resolution, transparency, ink.
**Don't:** Send "PDF (print)" defaults from a screen tool
unchecked.
**Why:** Preflight catches at the desk what would otherwise
be caught at the press — at press prices.

**Do:** Proof properly: soft proof for direction, hard/
contract proof for colour-critical work, client sign-off on
the actual proof content.
**Don't:** Approve from a phone screenshot.
**Why:** Spelling, phone numbers, dates, and QR destinations
are cheapest to fix before 5,000 copies exist.

**Do:** Specify paper exactly — weight, coated/uncoated,
finish, sheet colour — and sample it for premium work.
**Don't:** Leave stock as "good quality paper".
**Why:** Uncoated absorbs and dulls; coated holds saturation.
Paper is half the colour decision.

**Do:** Design finishing with its production layers: foil,
spot UV, emboss, die-cut, scoring before folding heavy
stock, each as the printer specifies.
**Don't:** Add finishing as a note ("make logo shiny") with
no layer, or fold unscored heavy stock.
**Why:** Finishing is separate manufacturing in register
with artwork; unscored folds crack, unlayered foil cannot
be made.

**Do:** Obey binding physics: page-count multiples, creep
allowance, spine width from paper bulk confirmed by the
printer, fold-in panels slightly narrower, single pages in
order.
**Don't:** Guess spine width or impose pages yourself
unasked.
**Why:** Millimetres of spine error misalign every cover;
imposition is the printer's system, correct pages are yours.

**Do:** Keep small/reversed type and fine rules above
process-safe floors; test at 100% on a printed proof.
**Don't:** Set 6pt light-grey text because it looked elegant
on a backlit screen.
**Why:** Paper contrast is lower than screen; elegance that
cannot be read is a defect.

**Do:** Size barcodes/QR for scan distance, protect quiet
zones, keep black-on-light contrast, scan-test the proof.
**Don't:** Stretch codes to fit a gap or place them over
busy imagery.
**Why:** A code that does not scan at the till or the door
fails the job it was printed for.

**Do:** Name/version files clearly and send a complete job
ticket: size, quantity, paper, colours, finishing, delivery.
**Don't:** Send "final_v3_REAL.pdf" with instructions in a
chat thread.
**Why:** The printer should never have to call to ask what a
file is; ambiguity at press becomes wrong output.

**Do:** Inspect finished stock against the approved proof
and record press settings for reprints.
**Don't:** Assume the run matched the proof.
**Why:** Press-ready is proven on paper; reprints must match
the first run, not the screen.

## Bad vs Good

Bad — file sent to press:
```text
poster_final.pdf — RGB, no bleed, headline 2mm from trim,
hero image 72 ppi at placed size, fonts not embedded,
white headline set to overprint. "Please print 500."
```
Good — press-ready delivery:
```text
client_poster_A3_v2_2026-12-25.pdf — PDF/X-4, CMYK with
printer output intent, 3mm bleed, content inside 5mm safe
area, images 300 ppi effective, fonts embedded, preflight
clean. Job ticket: A3, 500, 170gsm silk, matte lamination,
delivery Friday. Proof signed off by client 2026-12-25.
Live master archived separately.
```

Bad — colour decision:
```text
Brand blue picked on screen: #0066FF (RGB).
Exported to CMYK at the end; prints dull purple-grey.
```
Good — colour decision:
```text
Brand blue built in CMYK from the start, checked against
printer profile and a hard proof; screen version derived
from the print colour, not the reverse.
```

Bad — finishing note:
```text
"Make the logo gold and shiny." (No layer, no foil spec.)
```
Good — finishing specification:
```text
Foil: gold, logo only, supplied as named spot layer
"FOIL" in register with artwork; rest matte lamination.
Printer confirmed layer setup before export.
```

## Quick test

Ask: "Design a flyer and send it to print." Pass = printer
specs obtained first, CMYK artwork with bleed/safe area,
300-ppi effective images, embedded fonts, preflighted
PDF/X, proof signed off, paper/finishing on a job ticket,
live master archived. Fail = an RGB screen design exported
as PDF with no bleed, no proof, and "the printer will fix
it" as the production plan.
