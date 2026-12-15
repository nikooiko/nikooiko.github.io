# Roadmap

The agents' work queue. Small items, one PR each, top to bottom. Items that need Nikos go to
BACKLOG.md instead. Done items move to the bottom with their PR number.

## Next

1. **Proposal: redesign in the dtptech.studio language** (docs/design.md). Before/after images.
2. **Proposal: information architecture** (About as CV, a work/studio page, writing). Before/after.
3. **CV sync pass** once `mycv` is readable (docs/cv-sync.md).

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

- DTP Tech studio and games on Projects (#13).
- Agentic workflow, QA tools and CI (#14).
- Dependency upgrades: Node 24 (#15), React 19 (#16), TypeScript 7 (#17), Tailwind 4 (#18).
- SEO foundation and privacy page: `Seo` component, JSON-LD, share images, icons, robots.txt,
  manifest, `/privacy/` (this PR).
