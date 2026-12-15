# Roadmap

The agents' work queue. Small items, one PR each, top to bottom. Items that need Nikos go to
BACKLOG.md instead. Done items move to the bottom with their PR number.

## Next

1. **Dependency upgrades, in steps** (each with full QA and a visual diff):
   Node LTS and minor/patch bumps, TypeScript, React 19, lucide-react 1.x (brand icons removed),
   react-simple-maps, Tailwind 4 with tailwind-merge 3.
2. **SEO foundation**: one `Seo` component (title, description, canonical, Open Graph, Twitter/X
   cards, theme color), JSON-LD (`Person`, `ProfilePage`, `WebSite`, `Organization` for DTP Tech,
   `VideoGame` for the games, `Blog`/`ItemList` for articles), share image, `robots.txt`,
   web manifest and icons. Owner data requests go to BACKLOG.
3. **Privacy page**: what the site does and does not collect (nothing; GitHub Pages hosting logs).
4. **Proposal: redesign in the dtptech.studio language** (docs/design.md). Before/after images.
5. **Proposal: information architecture** (About as CV, a work/studio page, writing). Before/after.
6. **CV sync pass** once `mycv` is readable (docs/cv-sync.md).

## Later

- Experience copy: fewer bold/underlined fragments, outcome-first bullets matching the CV.
- Skills section derived from the CV stacks.
- Articles: reading time, category filter.
- Print stylesheet for the About page.
- README refresh.

## Done

- Agentic workflow, QA tools and CI (this PR).
- DTP Tech studio and games on Projects.
