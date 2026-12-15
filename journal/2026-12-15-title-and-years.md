# VP of Engineering, and years computed from the dates

- **PR:** content change, asked for by Nikos: "VP of Engineering, 10+, first experience September 2016;
  verify text against the experience dates, which never change."
- **What changed:**
  - The home bio, `<title>`, description, share image and its alt text lead with VP of Engineering.
  - `src/lib/career.ts` computes the years from the experience entries: the earliest non-intern
    start (Software Engineer at Centaur, September 2016). Today that gives 10+.
  - `tools/check.mjs` fails if the built number is stale, or if an "N+ years" is typed by hand.
  - `gatsby.yml` rebuilds the site once a month, so the number moves on its own each September.
  - AGENTS.md has a "Dates and numbers" rule; the content reviewer treats a violation as blocking.
  - BACKLOG: the title and years items are done. docs/cv-sync.md notes the PDF needs "10+" and the
    VP headline in its next update.
- **Review:** content reviewer, no blockers. Applied: the bio sentence about technical strategy
  now says it is about Kariera Group, and the title uses lowercase "software engineer" like
  everywhere else.
- **Known limit:** the hand-typed guard only catches "N+ years"; wording like "a decade" would get
  past it. The reviewer rule covers that.
- **QA:** typecheck, build, check (and a negative test: "9+ years" fails), smoke.
