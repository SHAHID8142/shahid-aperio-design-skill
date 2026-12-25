---
name: bangla-typography
description: Set Bengali text correctly — font loading, matra-safe leading, conjuncts, numerals, subsetting. Use when shipping Bangla UI or print.
---

# Bangla typography

Tier 1 foundation skill. The failure this prevents: Bangla text set
with Latin assumptions — line-height copied from English clips the
matra (headline stroke) and descenders, a font that never actually
loads falls back to a mismatched system face, conjuncts (যুক্তাক্ষর)
render broken or in a different weight, and the page ships looking
amateur to every Bangla reader while the agent reports "typography
done". Bangla is the owner's and his clients' first language; it gets
first-class rules, not a locale afterthought.

For the explained do / don't version — how to design it and how not to,
with reasons and examples — read
[references/do-and-dont.md](references/do-and-dont.md) alongside
this skill.

## When to use

**Use when:**

- Any UI, site, document, or print piece carries Bangla (Bengali
  script) text — headings, body, labels, invoices.
- Choosing/loading a Bangla font, setting leading, or auditing
  clipped matra/descenders and broken conjuncts.
- Mixed Bangla + English/number content (prices, dates, phone
  numbers) needs one coherent system.
- Font subsetting/performance for Bangla webfonts is in scope.

**Do NOT use when:** CJK scripts (use `cjk-typography`); RTL
mirroring (use `rtl-bidi-layout` — Bangla is LTR); locale formats,
plurals, translation workflow (use `internationalization`); Latin
scale decisions alone (use `typography-scale`).

## Rules

1. **Load a real Bangla family, prove it loaded.** Name a family with
   full Bengali coverage (e.g. Hind Siliguri, Noto Sans Bengali,
   Baloo Da 2 for display — verify current availability/licence at
   build time, never from memory) and verify the webfont actually
   downloads and renders: clean-profile load, font-display swap with
   a metric-close fallback, no silent system-font substitution.
   [Enhancement] Check the weights used exist in the family; a
   missing 600 synthesised by the browser smears conjuncts.
2. **Leading is matra-safe, not Latin-copied.** Bangla glyphs extend
   above the matra line and below the baseline (vowel signs, ঋ, ়,
   descenders). Body line-height starts around 1.7–1.9 and headings
   never below ~1.35–1.5 until visually proven unclipped; Latin
   1.1–1.25 heading leading clips Bangla. Overflow-hidden containers,
   fixed-height buttons/chips, and single-line truncation are checked
   with real Bangla strings, not lorem.
3. **Conjuncts and vowel signs render whole.** Test strings include
   common conjuncts and signs (ক্ষ, ত্র, জ্ঞ, ষ্ট, ঙ্ক, া ি ী ু ূ ৃ ে
   ৈ ো ৌ ং ঃ ঁ) at every size/weight used. Broken shaping (dotted
   circle, separated vowel sign, wrong ligature) means wrong font,
   wrong encoding (must be UTF-8, NFC-normalised), or text mangled by
   splitting code points in JS — never split Bangla strings by
   UTF-16 index for truncation/animation; segment by grapheme.
4. **One system for mixed script.** Bangla + Latin + digits share a
   deliberate pairing: Latin companion chosen for matching colour and
   x-height feel, sizes optically matched (Bangla often needs a
   slightly larger nominal size to read equal). Decide numeral system
   per surface — Bangla digits (০১২৩৪৫৬৭৮৯) or Latin digits — and
   apply consistently; prices, dates, phone numbers never mix systems
   inside one number. [Enhancement] Tabular alignment for money
   tables uses the digit set the font actually tabularises; verify,
   don't assume.
5. **No fake italic, careful weight.** Bangla has no true italic
   tradition; browser-synthesised oblique distorts matra and
   conjuncts. Emphasis by weight, colour, or size. Bold display
   weights are checked for conjunct counters filling in at small
   sizes; if counters close, size up or weight down.
6. **Letter-spacing near zero.** Tracking added for Latin labels
   breaks Bangla joining and matra continuity. Uppercase-style
   tracking tricks do not transfer; small labels get size/weight/
   colour hierarchy instead. Word spacing and justification: avoid
   justified Bangla body text (rivers + stretched gaps); left-aligned
   ragged right.
7. **Subset and performance.** Subset webfonts to Bengali + Latin
   basics actually used (unicode-range splitting so Latin-only pages
   don't pay for Bangla and vice versa), preload the primary weight,
   keep total font payload inside the performance budget (see
   `web-performance-budget`). Print: embed/outline per press
   requirements (see `print-design`); a missing-font substitution at
   press is a reprint.
8. **Real Bangla content in preview, always.** Previews, comps, and
   screenshots use real Bangla strings at real lengths — longest
   plausible headings, names with conjuncts, mixed prices — never
   English placeholder judged as if Bangla will fit. [Enhancement]
   Keep a small test-string set in the project (conjuncts, digits,
   long word, mixed sentence) and re-render it at every type change.

## Checklist

- [ ] Bangla family named, licence checked, proven downloading in clean profile
- [ ] Weights used exist; no synthetic bold/italic smearing conjuncts
- [ ] Body leading ~1.7–1.9, headings matra-safe, fixed-height containers checked with real strings
- [ ] Conjunct/vowel-sign test strings render whole at every size/weight
- [ ] UTF-8 NFC; no code-point splitting for truncation/animation (grapheme-safe)
- [ ] Mixed Bangla/Latin/digits optically matched; one numeral system per surface
- [ ] Letter-spacing ~0; no justified Bangla body text
- [ ] Subset by unicode-range; payload in budget; print embedding handled
- [ ] Preview judged with real Bangla content at real lengths

## Anti-patterns

- Latin line-height (1.1 headings) clipping matra and descenders.
- Declaring a Bangla font that never loads; silent fallback mismatch.
- Tracked-out Bangla labels; fake italic; justified body text.
- English placeholder preview approved, Bangla layout breaks later.
- Splitting strings by index for typing/truncation effects, tearing
  vowel signs from consonants.
- Mixing ১২৩ and 123 inside one price, date, or phone number.

## Verify

1. Clean-profile load: Bangla webfont downloads; disabling it shows a
   visibly different fallback (proving it was active).
2. Test-string set renders conjuncts/signs whole at smallest and
   largest sizes, every weight, no dotted circles.
3. Headings, buttons, chips with longest real Bangla strings: no
   clipped matra/descender, no overflow at 375px.
4. Mixed sentence (Bangla + English + price + date) reads as one
   system; numeral system consistent.
5. Font payload measured against budget; subset ranges correct.

## Source

Owner request (Shahidul, 2026-12-25) after external audit simulation:
Bangla typography (line-height, matra clipping, subsetting) was
uncovered while CJK/RTL had skills. Rules are standard Bengali-script
typesetting practice; numeric ranges are starting points to prove
visually per font, marked [Enhancement] where they are SADS
conventions rather than script requirements. Font examples must be
re-verified for availability/licence at build time.
