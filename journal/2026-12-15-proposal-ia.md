# Proposal: information architecture (Home, CV, Projects, Writing)

- **PR:** proposal, not auto-merged (label `proposal`). Stacked on the redesign proposal, so the
  images compare against the redesigned site. Needs Nikos.
- **Why:** About was the whole CV: a visitor had to scroll a long timeline to learn what Nikos does
  now, and the studio and the writing were one click away with no preview.
- **What changed:**
  - **Home** (`/`): intro (unchanged), **Now** (day job and studio, each linking to the detail),
    **Latest writing** (the three newest articles, from the same data as `/articles/`), Hobbies.
  - **CV** (`/cv/`, new): the full work experience and education timeline, with "Download as PDF".
    This is the page to keep in sync with the CV (docs/cv-sync.md).
  - Navigation: Home, CV, Projects, Writing. `/articles/` and `/projects/` keep their URLs, so no
    links break; "Articles" is labelled "Writing".
  - SEO: `/cv/` gets its own title, description and `WebPage` JSON-LD; the Person data stays on
    the home page.
- **Text:** no new claims. "Now" reuses facts already on the site (the Kariera role description,
  DTP Tech and its two games).
- **QA:** typecheck, build, check (7 pages), smoke (6 pages, both themes, 320 to 1280px) green.
  Images in `docs/proposals/ia/`.
- **If accepted:** update AGENTS.md and docs/cv-sync.md ("About is the CV" becomes "/cv/ is the CV").
