# SEO foundation and privacy page

- **PR:** SEO foundation (branch `claude/seo-foundation`)
- **Why:** Nikos wants SEO to be flawless (structured data, Open Graph, social) and asked whether
  anything is needed for privacy.
- **What changed:**
  - `Seo` component on every page: title pattern `Page | Nikos Oikonomou`, description, canonical,
    Open Graph (with image size and alt), X/Twitter large cards, theme color, icons, manifest,
    `rel="me"` to GitHub and Medium, JSON-LD in one `@graph`.
  - Structured data: `WebSite` + `Person` + `ProfilePage` (About), `CollectionPage` + `ItemList`
    of `BlogPosting` (Articles), `Organization` (DTP Tech) + `VideoGame` x2 + `WebSite` per side
    project (Projects). Built from the same data the pages render.
  - Share images per page and favicons (there was no favicon at all) from `tools/make-images.mjs`,
    in the dtptech.studio language (paper, Newsreader); fonts added under `src/fonts/` with their
    OFL licenses.
  - `robots.txt`, web manifest, `/privacy/` page with a footer link.
  - About photo is a plain `<img>` so it is in the server HTML (Radix Avatar rendered it only after
    hydration: invisible to crawlers, later LCP).
  - `check.mjs`: canonical and `og:url` match the page, share tags present, `og:image` exists,
    unique titles and descriptions, 404 is `noindex`, sitemap clean, robots.txt, icons.
- **Privacy assessment:** no cookies, analytics, forms or third-party requests (the smoke test
  enforces it); only `localStorage` for the theme, which is strictly functional and needs no
  consent. GitHub Pages processes IPs as host. A short, factual privacy page covers it; no cookie
  banner is needed.
- **QA:** typecheck, build, check, smoke (5 pages now). The first screenshot pass showed the photo
  squeezed into an oval on desktop after the `<img>` change; fixed with `shrink-0`, confirmed
  identical to before by eye. Lesson: always look at the screenshots; smoke does not catch layout.
- **Follow-ups (BACKLOG):** Search Console and Bing, a larger photo, other profiles, website field on
  profiles, confirm public facts.
- **Review:** content reviewer had no blockers; QA/SEO reviewer found two. Fixed:
  - Small images were inlined by webpack as `data:` URIs inside JSON-LD `image`; `assetUrl()` now
    drops them, and `check.mjs` rejects any non-https `url`/`image`/`logo`/`sameAs`.
  - `@id` references with no node on the page (Google does not resolve across pages): Articles and
    Projects now carry a short `Person` and the `WebSite` node; `check.mjs` fails on dangling refs.
  - Also: sitemap must equal the set of canonical URLs, home title carries the role, no share tags
    on noindex pages, one theme colour, tracking query stripped from article URLs, location left out
    of structured data and the share image until Nikos confirms it, `knowsAbout` trimmed to what the
    page says, footer year no longer causes a hydration warning, privacy wording.
  - Left for later: unused `ui/avatar.tsx` and its dependency (with the deps chain), Rich Results
    Test after deploy (VideoGame may be reported as a Software App without offers: expected).
- **Rebased** onto the Tailwind 4 upgrade (Node 24); also removed the now unused `ui/avatar.tsx`
  and `@radix-ui/react-avatar`. Full QA again on Node 24: green.
