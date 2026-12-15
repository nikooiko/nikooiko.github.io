# Proposal: a mark for nikooiko.com

Nikos asked for a mark for this site, mainly for the favicon, made the way the studio made its
mark ("One stem", studio decision 0005). He finds the current 16 px pixel "N" a bit ugly.

## Method (the same as the studio's)

- Every direction is drawn on the studio's grid: 512 units, live area 96 to 416, one colour, plain
  geometric fills, stroke 64, paper `#f2eee6` on an ink `#1b1a17` tile with rounded corners.
- Each one is judged where it matters: as a 16 px and a 32 px favicon on light and dark browser
  tabs, rendered by Chromium. `finalists.png` and `dropped.png` show each one enlarged and at its
  real size.
- A design reviewer critiqued them independently, dropped the weak ones and proposed Bowed N.

## Finalists (`finalists.png`)

1. **Bowed N (recommended).** A capital N whose diagonal is a slice of a bowl: an arc band
   between two circles centred on the tile's top-right corner (radii 320 and 240). It is the
   studio's logic (straight stems plus one geometric curve) without copying T, D and P. The band
   swells to 80 at the stems, like a pen stroke. It reads as N at 16 px and looks like no other
   favicon.
2. **Arch n.** A lowercase n made from the studio's own bowl (radius 160, stroke 64, centred on
   the grid). Every edge falls on the 32 grid, so it is the crispest at 16 px. It can read as ∩.
3. **Plain N.** The safe option: very legible, but generic (Netflix, Notion).
4. **Pixel N.** The current favicon, for comparison.

## Dropped (`dropped.png`)

- **N in O:** reads as ® at 16 px.
- **oo** (the double o in nikooiko): reads as ∞ and has no N.
- **Sibling** (N sharing a stem with an O bowl, like the studio): reads as "ND".
- **Slab N:** a cleaner copy of the current one, and its serifs blur at 16 px.

## When Nikos picks one

Generate favicon.svg, favicon.ico (16 and 32), icon-192, icon-512, apple-touch-icon and a
maskable icon from the chosen SVG with `tools/make-images.mjs`. Then record the decision in
`docs/design.md`.

Files: `make-logos.py` (the generator, `python3 make-logos.py <out-dir>`), `sheet.mjs`
(the contact sheet, needs Playwright) and `svg/`.

## Round 2: NO (Nikolaos Oikonomou) (`no.png`)

Nikos chose Bowed N and asked whether the mark could combine N and O. These are built from Bowed N:

- **NO ligature (e):** the bowed diagonal lands on the O's left side, so N and O share a stem,
  the way T, D and P share one in the studio's mark. It reads as "NO" at 32 px and stays
  distinct at 16 px. This one is recommended.
- **Nested o (c):** a small o inside the N's upper counter, the way the studio nests P inside D.
  Together they look like "№", the numero sign, which is itself an N and o ligature. It is
  playful, but the o is about 2 px at 16 px.
- **Side by side (d):** N and O next to each other. It is the clearest, but it is just two
  letters, and it reads as the word "NO".
- Dropped: the N laid over the O read as Ø or a globe.

Every NO version can also be read as the English word "no". That matters most for (d), less for
the ligature (e).

## Round 3: the studio moved to "One line" (`one-line.png`)

The studio replaced One stem with One line (studio decision 0006): T, D and P drawn in one stroke
without lifting the pen. I checked whether this mark should follow.

- The **NO ligature (e)** already is one line: up the N's stem, the bowed diagonal down, up the
  shared stem, round the O and back to the stem. It follows the studio's new principle as it is.
- Drawing it literally as a 56-unit stroke (`ol-*`) puts spikes or bevels at the N's sharp turns,
  and the round-O variant reads as "lo". The filled versions stay.

## Round 4: the NO monogram brief (`round4/`)

Nikos wrote a brief: one geometric NO symbol where the letters interact, overlap, share structure
or use negative space. It takes the nested o as inspiration, should be minimal and editorial,
work in ink on paper and the inverse, and stay recognizable at 16 px. He attached a stock "NO
monogram" (a slash through N and O) as an example of letters interacting; it was not copied.

I explored 8 directions (`round4/make.py`). A design reviewer judged them independently and
refined the best two (`stem-a`, `fused-a`).

Finalists (`round4/finalists.png`):

1. **Shared stem (stem-a), recommended.** N and O share one stem, and the bowed diagonal lands on
   the O. It is the clearest "NO" at 16 px, and the structure really is shared. The heavier
   diagonal keeps it from reading as "10".
2. **Fused o (fused-a).** Bowed N with the o fused into the upper corner, touching the stem and
   the bow. It is the closest to the nested o and kin to the studio's bowls. At 16 px the o is a
   dot.
3. **Didone (7b).** A high-contrast N with the o seated in its corner, a nod to "№". It is
   editorial, but it can read as "Ni".
4. **Coin**, for comparison: the N cut out of a solid O. Very legible, but generic.

Dropped (`round4/dropped.png`):

- **Counter O:** reads as "R".
- **Orbit:** reads as "N9" or "Ng".
- **Slice:** reads as "N0" or "I/O", and it is close to the stock example.
- **Overlap:** reads as ⊘, the "prohibited" sign.

## Round 5: the slash (`round5/`)

Nikos prefers the stock example he attached, so this round follows its concept: a condensed N and
O, with the N's diagonal ending in one slanted cut that clips the O's top-left corner, and a thin
line continuing the cut. Every shape is drawn from scratch on our grid in our own proportions
(`round5/make.py`). The example itself is a stock design anyone can license, so copying it would
give Nikos a mark that is not his.

- **A, Slash:** the full concept: a cut plus a thin line.
- **B, Cut:** the cut only. It is the cleanest at 16 px, where the thin line turns to grey.
- **C, Round:** a rounder O.
- **D, Square:** tighter corners and heavier strokes, more editorial.

A practical option is to use A, C or D in the header and on avatars, and B as the 16 px favicon.

## Round 6: the cut as a border (`round6/`)

Nikos's note on B: the cut separates two sides, so everything left of it must be N and everything
right of it must be O. In B, the O's top-left corner reached past the cut, so the left side's top
read as more O rather than the end of the N. Now the O is clipped at the cut, and the N's diagonal
runs up to the cut, so the cut is the N's right edge.

- **B2:** B with the fix.
- **B3:** a steeper cut, so the O keeps more of its left side.
- **B4:** a cut leaning more, so the N's diagonal reads stronger.
- **B5:** a rounder O.

## Round 7: B-cut with a correct N (`round7/`)

Nikos prefers B-cut's look but its N was wrong: the piece left of the cut, at the top, was the
O's rounded corner. Now the N has all three parts: the left stem, the diagonal, and a right stem
that is also the O's left side. The cut runs through that shared stem. Left of the cut, the top
piece is the N's stem, square like its left stem; right of the cut, the O keeps its round corners.
Everything else is B-cut unchanged.

- **B7-cut:** stem corners match the N's left stem (radius 8).
- **B7-sharp:** square stem corners.
