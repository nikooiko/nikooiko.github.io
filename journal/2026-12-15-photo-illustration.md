# The studio's paper illustration as the photo

- **PR:** visual change, asked for by Nikos ("can't you take the animated one from the
  dtptech.studio repo?"). His "animated" one is the studio's paper-collage illustration (team page).
- **What changed:**
  - About shows `src/images/nikos.webp`, the studio's 600 px file, at 144 px. Its alt text is
    "Paper illustration of Nikos Oikonomou".
  - `static/nikos-oikonomou.jpg`, the JSON-LD image, is now the 887 px illustration; it was 283 px.
  - The share images use the illustration and were regenerated. Their `?v=` hashes changed with them.
  - `src/images/me.jpeg` is removed.
- **QA:** typecheck, build, check, smoke, and the home share image checked by eye.
