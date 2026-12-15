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
- **Design review** (no blockers) applied:
  - Secondary actions use the dtptech call to action (underlined text, arrow that moves on hover):
    Download CV, Read full article, Visit links, Back to About. Only "Connect on LinkedIn" stays a
    filled button.
  - "In development" is a hairline mono status label (no amber pill, no pulse); game kickers and
    the concept art caption are mono; REMANENCE gets its deep blue-black frame.
  - Heading rhythm: page titles one step larger, more space between About sections.
  - Header: theme toggle next to the wordmark on mobile, 44px tap targets, nav underline that grows
    on hover (none with reduced motion).
  - Articles: grid aligned to the page edge, category chips as mono labels; hobbies aligned to the
    hairline; leftover stone and shadow classes replaced; studio logo visible in dark mode.
- **Open questions for Nikos:** keep the narrow column, or move to dtptech's wide editorial grid?
  Keep one filled button ("Connect on LinkedIn") or make it a text link too?
