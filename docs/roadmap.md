# Roadmap

The agents' work queue. Small items, one PR each, top to bottom. Items that need Nikos go to
BACKLOG.md instead. Done items move to the bottom with their PR number.

## Next

1. **CV sync pass** against `mycv/CV.md` (docs/cv-sync.md).

## Later

- Timeline durations ("Present (3 yrs 11 mos)") are computed at render time, so the client
  re-renders when the month changes after a build (hydration mismatch). Compute after mount.
- Travel map: 177 country paths are keyboard tab stops with no focus style and no action; set
  `tabIndex={-1}` (the flag buttons already cover keyboard use).
- React's automatic JSX runtime: tried with the SVG plugin removal (#34); the build passes but the
  pages stop hydrating (the dark theme never applies, and smoke did not notice). Find the cause,
  and teach smoke to check that the stored theme is applied.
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
- Upgrades: GitHub Actions to their latest majors, playwright, npm audit fixes (#32).
- Redesign in the dtptech.studio language, with the "Cut" mark in the header (#20).
- Information architecture: Home with Now and latest articles, a /cv/ page, Home, CV, Projects,
  Articles navigation (#21).
- `gatsby-plugin-react-svg` removed; flags are plain images, no critical audit finding left (#34).
