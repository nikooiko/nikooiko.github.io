# Proposal: redesign in the dtptech.studio language

- **PR:** proposal, not auto-merged (label `proposal`). Needs Nikos.
- **Why:** dtptech.studio is the company site; the personal site should read as part of the same
  family (docs/design.md).
- **What changed (look only, no content or structure changes):**
  - Colours: paper `#f2eee6`, paper-2 `#e9e3d8`, ink `#1b1a17`, muted `#5c5851`, warm hairlines.
    Dark mode becomes "ink paper": the same palette inverted on warm near-black.
  - Type: Newsreader for headings (regular weight, tight tracking, italic surname in muted ink),
    Schibsted Grotesk for body, IBM Plex Mono for navigation, labels and the footer. All
    self-hosted (`src/fonts`).
  - Header: serif wordmark on the left, mono navigation with an underline for the current page.
  - Cards and panels: shadows and rounded boxes replaced by hairline rules (projects, hobbies,
    articles). Hard-coded stone colours replaced by theme tokens, so both themes follow the palette.
- **Kept:** layout widths, every text, the timeline, the map, both themes.
- **QA:** typecheck, build, check, smoke (axe in both themes at 320 to 1280px) green.
  Before/after images in `docs/proposals/redesign/`.
- **Open questions for Nikos:** buttons stay filled (dtptech uses underlined text links); the
  site keeps the narrow column rather than dtptech's wide editorial grid. Both are easy to change.
