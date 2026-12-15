# Roadmap

The agents' work queue. Small items, one PR each, top to bottom. Items that need Nikos go to
BACKLOG.md instead. Done items move to the bottom with their PR number.

## Next

1. **Dependency upgrades, in steps** (each with full QA and a visual diff):
   Node LTS and minor/patch bumps, TypeScript, React 19, lucide-react 1.x (brand icons removed),
   react-simple-maps, Tailwind 4 with tailwind-merge 3.
2. ~~**SEO foundation**~~ (in progress, PR "SEO foundation and privacy page"): one `Seo` component (title, description, canonical, Open Graph, Twitter/X
   cards, theme color), JSON-LD (`Person`, `ProfilePage`, `WebSite`, `Organization` for DTP Tech,
   `VideoGame` for the games, `Blog`/`ItemList` for articles), share image, `robots.txt`,
   web manifest and icons. Owner data requests go to BACKLOG.
3. **Privacy page**: what the site does and does not collect (nothing; GitHub Pages hosting logs).
4. **Proposal: redesign in the dtptech.studio language** (docs/design.md). Before/after images.
5. **Proposal: information architecture** (About as CV, a work/studio page, writing). Before/after.
6. **CV sync pass** once `mycv` is readable (docs/cv-sync.md).

## Later

- Timeline durations ("Present (3 yrs 11 mos)") are computed at render time, so the client
  re-renders when the month changes after a build (hydration mismatch). Compute after mount.
- Travel map: 177 country paths are keyboard tab stops with no focus style and no action; set
  `tabIndex={-1}` (the flag buttons already cover keyboard use).
- Replace `gatsby-plugin-react-svg` (its loader breaks with React's automatic JSX runtime), then
  switch to the automatic runtime.
- Framework: Gatsby 5 supports Node up to 24, while Node 26 is the current LTS. Decide before Node 24
  leaves support (April 2028) whether to stay, or move to Astro or Next.js static export.
- Experience copy: fewer bold/underlined fragments, outcome-first bullets matching the CV.
- Skills section derived from the CV stacks.
- Articles: reading time, category filter.
- Print stylesheet for the About page.
- README refresh.

## Done

- Agentic workflow, QA tools and CI (this PR).
- DTP Tech studio and games on Projects.
