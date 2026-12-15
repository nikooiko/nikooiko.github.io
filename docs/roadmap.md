# Roadmap

The agents' work queue. Small items, one PR each, top to bottom. Items that need Nikos go to
BACKLOG.md instead. Done items move to the bottom with their PR number.

## Next

1. **Proposal: redesign in the dtptech.studio language** (PR #20, waiting for Nikos). When it
   goes ahead, put the "Cut" mark in the header, the way the studio now shows its mark alone
   (studio PR #4): inline `docs/brand/mark-ink.svg` with the viewBox cropped to `96 96 320 320`,
   `fill="currentColor"`, about 28 px high (24 px on phones), a link of at least 44 by 44 px named
   "Nikos Oikonomou, home". The share images keep the name.
2. **Proposal: information architecture** (PR #21, waiting for Nikos).
3. **CV sync pass** once `mycv` is readable (docs/cv-sync.md).

## Later

- Timeline durations ("Present (3 yrs 11 mos)") are computed at render time, so the client
  re-renders when the month changes after a build (hydration mismatch). Compute after mount.
- Travel map: 177 country paths are keyboard tab stops with no focus style and no action; set
  `tabIndex={-1}` (the flag buttons already cover keyboard use).
- Replace `gatsby-plugin-react-svg` (its loader breaks with React's automatic JSX runtime, and its
  `svg-react-loader` carries the one critical `npm audit` finding), then switch to the automatic
  runtime. Next up.
- Framework: Gatsby 5 supports Node up to 24, while Node 26 is the current LTS. Decide before Node 24
  leaves support (April 2028) whether to stay, or move to Astro or Next.js static export.
- Experience copy: fewer bold/underlined fragments, outcome-first bullets matching the CV.
- Skills section derived from the CV stacks.
- Articles: reading time, category filter.
- Print stylesheet for the About page.
- README refresh.

## Done

- DTP Tech studio and games on Projects (#13).
- Agentic workflow, QA tools and CI (#14).
- Dependency upgrades: Node 24 (#15), React 19 (#16), TypeScript 7 (#17), Tailwind 4 (#18).
- SEO foundation and privacy page: `Seo` component, JSON-LD, share images, icons, robots.txt,
  manifest, `/privacy/` (#19).
- BACKLOG proposal items (#22). Original favicon restored (#23).
- VP of Engineering, years computed from the experience dates, monthly rebuild (#24).
- The studio's mark on Projects: One stem (#25), then One line (#27).
- The site's own mark, "Cut", for the favicon, icons and avatars (#28; proposal rounds in #26).
- Share images carry a content hash in their URL (#29).
- Upgrades: GitHub Actions to their latest majors, playwright, npm audit fixes (this PR).
