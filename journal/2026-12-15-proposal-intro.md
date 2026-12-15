# Proposal: the personal introduction

- **PR:** proposal, asked for by Nikos: rethink the intro so it reads as a person, not a condensed
  LinkedIn summary, and stays true as his career moves on. Not auto-merged.
- **Before:** one paragraph that opened with the title and employer ("VP of Engineering at Kariera
  Group"), then a run of bold keywords (backend systems, distributed platforms, IoT, cloud
  infrastructure).
- **After:** two short paragraphs.
  1. Who he is: engineer and engineering leader, 10+ years (still computed), the systems he builds
     and the move from systems to the people around them.
  2. What drives him: making things, idea to product, and DTP Tech Studio as the result.
- **Choices:**
  - No title or employer: the Now section right below already says "VP of Engineering at Kariera
    Group", and that line can change without touching the intro.
  - No bold keywords: they made it read like a skills list.
  - First person, plain words, no claims that need a number to back them.
- **mycv:** the CV summary gets the same message in CV voice, in a separate PR on `nikooiko/mycv`.
- **QA:** typecheck, build, check, smoke. Before/after images in `docs/proposals/intro/`.

## Round 2 (Nikos's feedback)

- **Feedback:** "much shorter is better", no IoT, and the first draft ("I'm happiest when I'm making
  something... That's why I founded DTP Tech Studio") made it sound as if he prefers his own
  projects to his day job.
- **Change:** two sentences. Building products is now the thread through both work and the studio
  ("at work and at DTP Tech Studio"), so neither reads as the escape from the other.
- **Also:** the home meta description no longer names the employer or IoT (150 characters).

## Merge

- Nikos approved round 2 and asked for the CV to go in with it.
- `nikooiko/mycv`: the summary and headline were merged in #1. `CV.pdf` was rebuilt with
  `scripts/build-pdf.sh` (LuaLaTeX and Inter, installed here) and merged in #2. It has the same
  layout and 2 pages.
- The same `CV.pdf` replaces `static/CV.pdf` here, so "Download CV" serves the new version.
