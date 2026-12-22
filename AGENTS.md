# AGENTS.md

How this site is built and changed. Every agent (Claude Code session, subagent, scheduled run)
follows this file. The owner, Nikos, gives direction and context; agents do the work, review it
and ship it.

## What this site is

`nikooiko.com`: the personal site of Nikos Oikonomou. It is three things at once:

1. **A living CV.** The /cv/ page is the CV, and the PDF is printed from it (see [CV](#cv)).
2. **A writing archive.** Articles come from Medium (`src/data/articles.json`).
3. **A portfolio** of the studio (DTP Tech Studio, `dtptech.studio`) and side projects.

DTP Tech is Nikos's company. Its site (`dtp-tech-lp/dtptech.studio`) is the design reference:
this site follows its visual language (see [docs/design.md](docs/design.md)).

## The loop

Work moves in small increments. One concern per pull request.

1. **Pick** the next item from [docs/roadmap.md](docs/roadmap.md) (or the task you were given).
2. **Branch** from `master`: `claude/<short-topic>`.
3. **Build it**, keeping the diff small and focused.
4. **QA locally**: `npm run qa` (typecheck, build, static checks, browser smoke tests; in Claude
   cloud sessions `NODE_USE_ENV_PROXY=1 CHROMIUM_PATH=/opt/pw-browsers/chromium npm run qa`).
   For visual changes also take before/after screenshots (`node tools/screens.mjs <dir>`) and,
   for refactors and upgrades that should not change the look, compare them with
   `node tools/visual-diff.mjs before after diff`.
5. **Review** with the reviewer subagents in `.claude/agents/`, in parallel, on the diff:
   - `qa-reviewer`: correctness, accessibility, SEO, privacy, performance.
   - `design-reviewer`: for any visual change, with screenshots.
   - `content-reviewer`: for any change to copy, and always for CV or history content.
   Fix what they find, or note why not.
6. **Journal**: add an entry in `journal/` (see [journal/README.md](journal/README.md)).
7. **Open the PR** with the template, push, and wait for CI (`.github/workflows/ci.yml`).
8. **Merge** (squash) when CI is green and the reviewers have no open blocking findings.
   Pushing to `master` deploys to GitHub Pages (`.github/workflows/gatsby.yml`).
9. **Update** [BACKLOG.md](BACKLOG.md) (owner items) and [docs/roadmap.md](docs/roadmap.md).

### Which PRs merge without the owner

Everything merges on its own **except**:

- **Proposals** (label `proposal`, title starts with `Proposal:`): redesigns, new information
  architecture, removing a page, changing the site's positioning. Open them with before/after
  screenshots, add a BACKLOG item asking Nikos to look, and leave them open.
- **CV or history changes that the CV does not back up** (new roles, dates, titles, numbers,
  claims). If the CV says it, the site may say it. If not, ask in BACKLOG.
- Anything that needs data only Nikos has (accounts, handles, photos, legal details): ask in
  BACKLOG, ship what does not depend on it.

## Rules

### Writing

- **No em dashes (—)**, anywhere a visitor can read, metadata included. Use a colon, a comma, or
  rewrite. `tools/check.mjs` enforces it.
- Site copy is English. BACKLOG.md is written in Greek for Nikos.
- Plain, specific, first person on personal pages. No buzzword stacks, no invented numbers.

### CV

- There is one CV: the /cv/ page. `npm run cv:pdf` prints it to `public/CV.pdf` after every build
  (CI and deploy), so "Download as PDF" can never drift from the page. There is no PDF in the repo.
- Its content lives in `src/components/about/ExperienceSection.tsx`, `EducationSection.tsx`,
  `src/components/Summary.tsx` (shared with Home) and `src/data/cv.ts` (headline, contact, expertise,
  technologies). Contact is LinkedIn only: no email or phone on the site.
- Never add, remove or reword a role, date, title or quantified claim without Nikos's word.
- The old CV repo `nikooiko/mycv` is retired; it is history, not a source.

### Dates and numbers

- The experience dates in `src/components/about/ExperienceSection.tsx` are fixed facts. Anything
  that depends on time is computed from them, never typed: years of experience come from
  `src/lib/career.ts` (first professional role, Software Engineer at Centaur Analytics, September
  2016; internships do not count), and role durations from the timeline itself.
- `tools/check.mjs` fails if "N+ years" is typed by hand or no longer matches today. The deploy
  workflow rebuilds the site monthly so the live numbers stay current.
- Nikos's current title is **VP of Engineering** (Kariera Group). It leads wherever a title is shown.

### Design

- Follow [docs/design.md](docs/design.md). When dtptech.studio changes its design, this site
  follows in a separate PR.
- Light and dark themes both work. Mobile (320px) and desktop both work.

### Quality gates (CI fails on these)

- TypeScript compiles; Gatsby builds.
- Static checks (`tools/check.mjs`): `lang`, titles, meta descriptions 50 to 170 characters, no
  em dashes, no trackers, image `alt`, `rel="noopener"` on new-tab links, internal links resolve,
  JSON-LD parses, sitemap and CNAME present, asset size budget.
- Browser checks (`tools/smoke.mjs`), every page, light and dark, 320 to 1280px: axe WCAG 2.1 AA
  with best practices, no horizontal overflow, no cookies, no requests to other hosts, no console
  errors or failed requests.

The tools cover every page in the sitemap automatically. Medium article text is shown verbatim
and marked `data-external-content`; the writing rules do not apply to it.

### Privacy

No cookies, analytics, trackers or third-party requests at runtime. Images and fonts are served
from this site. The only storage is the theme choice in `localStorage`. If that ever changes,
the privacy page and BACKLOG must change with it.

### SEO

Every page uses `src/components/Seo.tsx` in its `Head` (title, description, canonical, Open Graph,
X cards, icons, JSON-LD). Facts about Nikos live in `src/lib/site.ts`; structured data must say
only what the visible page says. Share images and favicons come from `node tools/make-images.mjs`
(rerun when the name, title or design changes). `tools/check.mjs` enforces canonical URLs, share
metadata, unique titles and descriptions, `noindex` on 404, sitemap and robots.txt.

### Articles

`npm run fetch:articles` is run by Nikos only. Agents do not run or automate it.

## Environment notes

- Claude cloud sessions: run the build with `NODE_USE_ENV_PROXY=1` so remote Medium images go
  through the proxy, and set `CHROMIUM_PATH=/opt/pw-browsers/chromium` for the browser tools.
- Hosting: GitHub Pages, custom domain `nikooiko.com` (`public-extra/CNAME`).
- npm 11 runs install scripts only for packages approved in `package.json` `allowScripts`. The
  approvals for native modules (sharp, lmdb, msgpackr-extract, @parcel/watcher) are pinned to exact
  versions: when a bump changes one of those versions, update `allowScripts` in the same PR, or the
  native module is silently not built and the build fails with a confusing error. Packages whose
  scripts only print banners or telemetry notices are listed as `false`.
- The Gatsby build on Node 24 prints a red ` ERROR  UNKNOWN` line followed by the `punycode`
  deprecation warning. It is harmless; the exit code is what counts.
