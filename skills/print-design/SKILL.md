---
name: print-design
description: Press-ready print design from a senior graphic designer's field practice: printer specs first, CMYK and spot colour, bleed, trim, safe area, effective resolution, embedded or outlined fonts, PDF/X preflight, proofing and sign-off, paper and finishing choices. Use for anything that will be printed commercially, not web pages printed at home.
---

# Print design — press-ready, no rework at press

Tier 1 skill (Foundations). The failure this prevents: a
beautiful screen design sent to press in RGB with no bleed,
72-ppi images, missing fonts, and text 2mm from the trim edge
— returned by the printer, or worse, printed wrong at the
client's cost. The owner's premium promise is fully
press-ready files: no rework at press, no problems for the
client. Print is a physical manufacturing process; design for
the machine, the paper, and the knife, not only the eye.

For the explained do / don't version — how to design it and how
not to, with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- Business cards, flyers, brochures, posters, packaging,
  labels, banners, books/booklets, calendars, signage —
  anything produced by a commercial printer or large-format
  shop.
- Preparing, checking, or fixing press-ready files; choosing
  paper, finishing, or print method; reviewing a proof.
- Converting a screen/brand design into a printable artefact
  without colour or layout surprises.

**Do NOT use when:** web pages, invoices, or receipts printed
from a browser (`print-and-invoice-views` — @media print,
A4/Letter, ink-friendly CSS; this skill is commercial press);
on-screen brand/palette invention (`color-system`); choosing
screen typefaces (`font-choice`); HTML email (`email-design`).

## Rules

1. **Printer specs before design.** Ask the printer first:
   trim size, bleed amount, colour mode/profile, PDF standard,
   paper options, finishing, minimum quantities, turnaround.
   Specs differ by shop and machine; a file perfect for one
   press can be wrong for another. Record the specs on the
   job; never design to a guessed template.
2. **Bleed, trim, safe area — three different lines.** Trim is
   the final cut size. Bleed (commonly 3mm / 0.125in on every
   side; confirm per Rule 1) extends background colour/images
   past trim so cutting tolerance never shows white edges.
   Safe area (commonly 3–5mm inside trim) keeps text, logos,
   and faces away from the knife. Backgrounds bleed; content
   stays safe. [Enhancement]
3. **Design in CMYK for process print, not RGB.** Screen RGB
   is brighter than ink can reproduce; converting at export
   shifts blues, greens, and oranges dull or dirty. Build
   colour in CMYK from the start, check the printer's ICC
   profile/output intent, and soft-proof the conversion.
   Spot colour (for example Pantone) only when the job pays
   for the extra plate/ink — and named exactly as the
   printer expects.
4. **Blacks are engineered.** Body text and fine lines: 100%
   K only, so misregistration cannot fringe small type.
   Large solid black areas: rich black (a CMYK build agreed
   with the printer) for depth. Total ink coverage stays
   within the printer's limit for the paper — excess ink
   smears, offsets, and dries badly on uncoated stock.
5. **Overprint and knockout are deliberate.** Black text over
   colour usually overprints; white/reversed text must knock
   out and never be set to overprint (it disappears).
   Check separations/overprint preview before export — what
   the composite view shows is not always what plates print.
6. **Resolution at final size.** Raster images commonly
   300 ppi effective at placed size for offset/quality print
   (large-format viewed from distance may accept less —
   confirm with the shop). A 300-ppi file scaled to 200%
   prints at 150. Logos and line art stay vector. Never
   upscale a small image and call it print-ready; source a
   better original or redesign around it.
7. **Fonts embedded or outlined — and a live master kept.**
   Press PDF embeds all fonts (subset is fine) or, when the
   printer asks, text converted to outlines. Outlining
   destroys editability and text search, so the editable
   master with live text and linked assets is always kept
   and archived separately. Missing-font warnings are fixed,
   never exported past.
8. **Export the PDF standard the printer asked for.**
   Commonly PDF/X-1a or PDF/X-4 with the correct output
   intent, bleed box set, crop marks offset outside bleed
   (only if requested — many digital workflows want none).
   Preflight the file: colour spaces, image resolution,
   font embedding, bleed, transparency, total ink. A file
   that fails preflight does not leave the studio.
9. **Proof like money depends on it — it does.** Soft proof
   (calibrated screen, correct profile) for layout/colour
   direction; hard/contract proof for colour-critical work.
   Client sign-off on the actual proof (content, spelling,
   numbers, dates, phone, QR destination) before plating/
   production. After sign-off, changes are a new version and
   a new proof — never silent edits to an approved file.
10. **Paper is a design decision.** Stock weight (gsm),
    coated vs uncoated, gloss/matte/silk, texture, and colour
    of the sheet itself change colour, contrast, and feel.
    Uncoated absorbs ink (duller, more dot gain); coated
    holds detail and saturation. Specify the exact stock on
    the job ticket; check a physical sample for premium work.
11. **Finishing is designed, not decorated afterwards.**
    Lamination (matte/gloss/soft-touch), spot UV, foil,
    emboss/deboss, die-cutting, folding (scoring first on
    heavy stock to prevent cracking), binding. Each finish
    needs its own production layer/file as the printer
    specifies (for example foil/spot-UV as a named spot
    layer), with registration to the artwork checked.
12. **Folds, binding, and page count obey physics.** Booklets:
    page count in multiples the binding requires, creep/
    shingling allowed for thick saddle-stitched work, spine
    width calculated from paper bulk for perfect binding
    (printer calculates/confirms — never guessed). Fold
    panels sized so the fold-in panel is slightly narrower.
    Imposition is the printer's job; supplying correct
    single pages in order is yours, unless told otherwise.
13. **Small type and fine lines have floors.** [Enhancement]
    Body text rarely below 7–8pt in print, reversed-out text
    larger and bolder than black-on-white equivalents, fine
    rules at weights the process can hold (hairlines vanish
    or break up). Contrast on paper is lower than on screen —
    light grey small text is a readability risk, tested on a
    printed proof at 100%.
14. **Codes must scan on paper.** Barcodes at specified size
    with quiet zones intact, correct colour/contrast (black
    bars on white/light ground), never stretched. QR codes
    sized for scan distance, high contrast, tested from the
    printed proof with a phone — and the destination checked
    live before the run, not after.
15. **Files named, versioned, delivered complete.** Clear
    naming (client_job_size_version_date), press PDF plus
    editable master archived, linked images/fonts packaged
    where the workflow needs them, job ticket stating size,
    quantity, paper, colours, finishing, delivery. The
    printer should never have to call to ask what a file is.
16. **Check the physical result.** Inspect first copies/
    finished stock against the approved proof: colour,
    trim, fold, finish registration, quantity. Record what
    the press actually did (profile, stock, settings) so a
    reprint matches. Press-ready is proven on paper, not
    asserted from the screen.

## Checklist

- [ ] Printer specs obtained and recorded before design
- [ ] Trim size exact; bleed on all sides; content in safe area
- [ ] CMYK (or named spot) built in, profile/output intent set
- [ ] Text 100% K; rich black only large areas; ink limit kept
- [ ] Overprint/knockout checked in separations preview
- [ ] Images 300 ppi effective at placed size; logos vector
- [ ] Fonts embedded (or outlined per printer); live master kept
- [ ] PDF/X as requested; preflight clean; bleed box correct
- [ ] Proof reviewed; client sign-off on content + colour
- [ ] Paper specified exactly (gsm, coated/uncoated, finish)
- [ ] Finishing layers/files per printer; registration checked
- [ ] Page count, folds, spine per binding; single pages in order
- [ ] Small/reversed type and fine lines above safe floors
- [ ] Barcode/QR size, quiet zone, contrast; scan-tested on proof
- [ ] Naming/versioning clear; job ticket complete
- [ ] Finished stock inspected against approved proof

## Anti-patterns

- RGB artwork exported to CMYK at the last minute; brand
  blue prints purple-grey and nobody proofed it.
- No bleed: white slivers on trimmed edges; headline 2mm
  from trim, shaved by the knife.
- 72-ppi web images stretched across a poster; logo supplied
  as a small JPEG instead of vector.
- Fonts not embedded, printer substitutes a lookalike;
  outlined-only file with no editable master for reprints.
- White text set to overprint — invisible on press.
- Guessing spine width, fold panels, or finishing layers
  instead of asking the printer; foil layer misregistered.
- Approving from a phone screenshot; spelling/phone/QR
  errors discovered after 5,000 copies.

## Verify

1. Preflight test: press PDF passes preflight — CMYK/spot
   only, fonts embedded, images at effective resolution,
   bleed box present, no RGB or missing assets.
2. Geometry test: at 100% with trim/bleed/safe guides on,
   backgrounds extend to bleed, no text/logo crosses safe
   area, fold/spine measurements match printer specs.
3. Separation test: overprint preview and plates checked —
   black text overprints, white knocks out, spot/finishing
   layers appear as their own plates in register.
4. Proof test: printed proof at final size read end-to-end
   (spelling, numbers, dates), colours compared to intent,
   QR/barcode scan-tested from the paper.
5. Sign-off test: client approval recorded against the exact
   file version sent to press; finished stock checked
   against that proof on delivery.

## Source

Owner request (Shahidul, 2026-12-25): new skill in the
owner-requested gap set, Tier 1 Foundations. Owner is a
Senior Graphic Designer with 15+ years of field experience;
the press-ready, no-rework-at-press standard is his stated
premium promise. Technical values (bleed, resolution, PDF/X,
ink and type floors) are common trade practice, marked
[Enhancement] where they are judgement defaults — the
printer's own specs for the job always override them.
Distinct from `print-and-invoice-views` (browser printing).
No source creator is quoted or paraphrased.
