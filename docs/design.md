# Design

## Reference: dtptech.studio

DTP Tech (`dtp-tech-lp/dtptech.studio`, `src/styles.css`) sets the visual language. This site
follows it so that Nikos's personal site and his company read as one family, while staying a
personal, more compact site.

The language, as shipped on dtptech.studio (December 2026):

- **Paper and ink.** Background `#f2eee6` (paper), secondary `#e9e3d8`, text `#1b1a17` (ink),
  muted `#5c5851`, hairlines `rgb(27 26 23 / 0.14)`. No pure white, no pure black.
- **Type.** Display and headings in **Newsreader** (serif, regular weight, tight tracking, italics
  in muted ink for emphasis). The italic is the second voice of a two-part line, where it carries
  meaning ("Things I *build.*"). Names stay in one voice: "Nikos Oikonomou", never with the
  surname in italic (Nikos, 2026-12-15). Body and UI in **Schibsted Grotesk**. Labels, indices and metadata in
  **IBM Plex Mono**, small. All self-hosted WOFF2, `font-display: swap`.
- **Layout.** Editorial: big serif headlines, generous whitespace, hairline rules between rows,
  numbered indices (`01`, `02`), content aligned to a left edge rather than centered cards.
- **Links and CTAs.** Underlined text links with an arrow, not filled buttons. Nav links get an
  underline that grows on hover.
- **Imagery.** Artwork leads; concept art is labelled as such. Game sections can take their own
  palette (warm dark paper for Shuttered Hearth, deep blue-black for REMANENCE).
- **Motion.** Subtle, eased (`cubic-bezier(.2,.7,.2,1)`), and none with `prefers-reduced-motion`.
- **Quality bar.** WCAG 2.1 AA, no overflow at 320px, no third-party requests.

## The mark: "Cut"

Chosen by Nikos on 2026-12-15 (B7-sharp, after seven rounds in PR #26). An N and an O on the
studio's 512 grid (live area 96 to 416), split by one slanted cut:

- Left of the cut is only N: its left stem, its diagonal, and the top of its right stem. Right of
  the cut is only O. The N's right stem is the O's left side, and the cut runs through it.
- The N is square-cornered; the O is round (outer radius 62, stroke 60). The cut runs from
  (230, 416) to (292, 96), 22 units wide.
- `tools/make-logo.py` writes `static/favicon.svg` (ink tile, rounded) and `docs/brand/`:
  `mark.svg` (paper on ink), `mark-light.svg` (ink on paper), `mark-ink.svg` and
  `mark-paper.svg` (no tile, for the header) and `mark-maskable.svg`.
  `tools/make-images.mjs` rasterises `favicon.ico` (16, 32, 48), the app icons and
  `docs/brand/avatar-dark.png` and `avatar-light.png` (1024 px, for GitHub and social profiles).
- At 16 px the cut softens to a grey line, but the mark still reads as NO.

## The studio's mark

DTP Tech's mark is "One line" (studio decision 0006, approved by Nikos on 2026-12-15; it replaces
"One stem", 0005): T, D and P drawn as one 56-unit stroke without lifting the pen, paper on an
ink tile, on a 512 grid with a live area of 96 to 416. The Projects page shows it from
`src/images/projects/dtp/dtptech-icon.png`, a copy of the studio's `src/icon-512.png`. When the
studio changes its mark, copy the new icon here.

## This site today

In the dtptech.studio language since #20 (2026-12-15): paper and ink, Newsreader, Schibsted
Grotesk and IBM Plex Mono, hairlines, text links with arrows, and the "Cut" mark alone in the
header. Keep new UI in this language.

**One frame.** From 1024px the header and footer are `max-w-5xl` on every page, so the navigation
never moves between pages. The CV and Articles fill that frame; text pages (Home, Projects, Privacy)
keep the `max-w-2xl` reading column centered in it.

## Dark mode

dtptech.studio is light only. This site keeps light and dark. Dark is "ink paper": warm near-black
background, paper-colored text, same hierarchy.

## Browser support

Tailwind CSS 4 needs Safari 16.4+, Chrome 111+ and Firefox 128+ (it uses `@property`,
`color-mix()` and oklch). Older browsers get degraded styles. Tailwind adds vendor prefixes itself,
so there is no autoprefixer.
