# Bangla typography — do and don't

Bangla is not Latin with different letters. The matra, vowel signs
above and below, and conjuncts need room and a real font.

## Leading

**Do:** body line-height around 1.7–1.9; headings start ~1.35–1.5 and
tighten only after visual proof nothing clips; test fixed-height
buttons/chips with the longest real string.

**Don't:** copy Latin heading leading (1.1) or set `overflow:hidden`
heights from English mockups.

**Why:** glyphs rise above the matra and drop below the baseline.
Latin leading shears both off, and every Bangla reader sees it
instantly.

## Font reality

**Do:** load a full-coverage Bangla family, verify download in a clean
profile, use weights that exist, subset by unicode-range.

**Don't:** declare a family that 404s, synthesise bold/italic, or ship
the full font for three labels.

**Why:** silent fallback swaps in a mismatched face with different
metrics — layout shifts, conjuncts change shape, brand feel dies.

## Shaping safety

**Do:** UTF-8 NFC text, grapheme-safe truncation/animation, test
strings with ক্ষ ত্র জ্ঞ ষ্ট and vowel signs at every size/weight.

**Don't:** split strings by UTF-16 index, add letter-spacing to Bangla
labels, or justify body text.

**Why:** vowel signs are separate code points joined by shaping.
Splitting or tracking tears them from their consonants.

## Bad vs Good

```css
/* Bad: Latin assumptions on Bangla */
h1 { font-family: Inter, sans-serif; line-height: 1.1; letter-spacing: .02em; }
.chip { height: 28px; overflow: hidden; font-style: italic; }

/* Good: matra-safe, real family, proven loaded */
h1 { font-family: "Hind Siliguri", "Noto Sans Bengali", sans-serif;
     line-height: 1.45; letter-spacing: 0; }
body { line-height: 1.8; }
.chip { min-height: 32px; padding-block: 4px; } /* grows, never clips */
```

## Quick test

Render: ক্ষত্রিয় জ্ঞান ষ্টেশন — মূল্য ১,২৫০ টাকা — ২৫ ডিসেম্বর ২০২৬.
Conjuncts whole, matra unclipped, digits one system, price readable.
If any part breaks, typography is not done, whatever the Latin looks
like.
