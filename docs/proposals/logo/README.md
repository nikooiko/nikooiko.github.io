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
