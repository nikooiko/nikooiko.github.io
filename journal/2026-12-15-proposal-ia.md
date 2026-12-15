# Proposal: information architecture (Home, CV, Projects, Articles)

- **PR:** proposal, not auto-merged (label `proposal`). Stacked on the redesign proposal, so the
  images compare against the redesigned site. Needs Nikos.
- **Why:** About was the whole CV: a visitor had to scroll a long timeline to learn what Nikos does
  now, and the studio and the writing were one click away with no preview.
- **What changed:**
  - **Home** (`/`): intro (unchanged), **Now** (day job and studio, each linking to the detail),
    **Latest articles** (the three newest articles, from the same data as `/articles/`), Hobbies.
  - **CV** (`/cv/`, new): the full work experience and education timeline, with "Download as PDF".
    This is the page to keep in sync with the CV (docs/cv-sync.md).
  - Navigation: Home, CV, Projects, Articles. `/articles/` and `/projects/` keep their URLs, so no
    links break.
  - SEO: `/cv/` gets its own title and description and carries the full `Person` (education,
    skills) as a `ProfilePage`; the home page carries a shorter `Person` with only what it shows.
- **Text:** no new claims. "Now" reuses facts already on the site (the Kariera role description,
  DTP Tech and its two games).
- **QA:** typecheck, build, check (7 pages), smoke (6 pages, both themes, 320 to 1280px) green.
  Images in `docs/proposals/ia/`.
- **Content review** (applied): the /cv/ intro no longer repeats the open "10+ years" claim (the
  PDF says 9+, BACKLOG asks); structured data split so each page states only what it shows; 404
  says "Back to Home"; the "Now" line is a full sentence; nav keeps "Articles" to match the page.
- **Open for Nikos:** the intro keeps "Download CV" (PDF) next to "Full CV" (/cv/); the newest
  article is from January 2025, so "Latest articles" on Home may read as inactive.
- **If accepted:** update AGENTS.md ("A living CV. The About page..."), docs/cv-sync.md and
  `.claude/agents/content-reviewer.md` to say /cv/ is the CV.

## Update: merged

Rebased on the final redesign (#20): the name is in one voice, and the descriptions say
"founder". Nikos asked to merge what is left ("κάνε αλλαγές και mergαρε ό,τι έχει μείνει"), so
this PR goes in after #20.
