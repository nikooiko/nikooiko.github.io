# CLAUDE.md

Read [AGENTS.md](AGENTS.md) first: it holds the workflow, the rules and what needs the owner.
This file adds commands and architecture notes.

## Commands

```bash
npm run develop        # Dev server (http://localhost:8000)
npm run build          # Production build (postbuild copies public-extra/ into public/)
npm run serve          # Serve the production build
npm run clean          # Clear the Gatsby cache
npm run typecheck      # TypeScript, no emit
npm run check          # Static checks on public/ (no browser)
npm run smoke          # Browser checks on public/ (axe, overflow, cookies, outside requests)
npm run qa             # typecheck + build + check + smoke: run before every PR
node tools/screens.mjs <dir> [scale]          # Full-page screenshots of every page
node tools/visual-diff.mjs <before> <after> <diff> [maxPercent]
npm run fetch:articles # Owner only: pulls Medium RSS into src/data/articles.json
```

In Claude cloud sessions: `NODE_USE_ENV_PROXY=1 npm run build` and
`CHROMIUM_PATH=/opt/pw-browsers/chromium npm run smoke`.

## Writing style rules

- **No em dashes (—)** anywhere on the site. Use a colon, comma, or rewrite the sentence instead.

## Architecture

**Gatsby 5 static site.** Pages are in `src/pages/`, components in `src/components/`.

### Data flow for articles

Articles come from Medium. `npm run fetch:articles` pulls the RSS feed and writes
`src/data/articles.json`. At build time Gatsby's GraphQL layer reads that JSON
(`gatsby-transformer-json`) and `gatsby-plugin-remote-images` downloads and optimizes the images,
so visitors never load anything from Medium. `articles.tsx` queries it with a page query.

### Styling system

- Tailwind CSS 4, configured in CSS (`src/styles/global.css`: `@theme`, `@custom-variant dark`);
  there is no `tailwind.config.js`. PostCSS uses `@tailwindcss/postcss`.
- Theme colors are CSS variables (HSL) in `src/styles/global.css` under `:root` and `.dark`.
- shadcn/ui components live in `src/components/ui/` and use those variables.
- `ThemeProvider.tsx` manages light/dark/system via React context and `localStorage` (`ui-theme`).

### Path aliases

`@/` maps to `src/`, configured in `tsconfig.json` and `gatsby-node.ts` (webpack alias).

### Image imports

Image imports (`.png`, `.jpg`, `.webp`, `.svg`) resolve to URLs, declared in
`src/types/images.d.ts`; render them with `<img>`. Inline SVG that needs `currentColor` is
written as a component (see `BrandMark.tsx`). Flags are in `src/images/countries/`, tech logos in
`src/images/technologies/`, project art in `src/images/projects/`.

### Deployment

Pushing to `master` runs `.github/workflows/gatsby.yml`, which builds and deploys to GitHub Pages.
`.github/workflows/ci.yml` runs the quality gates on every pull request.
