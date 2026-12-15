# Smoke: one-row header and the stored theme

- **PR:** approved by Nikos. Closes the two gaps that let real bugs through today.
  - The mobile nav wrapping (#35).
  - The automatic JSX runtime stopping hydration, so dark mode never applied (found by eye in #34).
- **Change (`tools/smoke.mjs`):** on every page, theme and width:
  - The site header's children must share one vertical centre (within 6px).
  - The stored theme must be applied, which only happens once React has hydrated.
- **Negative test:** with a wrapping nav and a ThemeProvider that never adds the class, smoke
  failed 72 times, both kinds. Reverted before committing.
- **Also:** `docs/cv-sync.md` records that the CV is contributor oriented on purpose (Nikos's
  decision), marks the years, headline and studio rows done, and points to the rebuilt PDF.
- **QA:** build, smoke.
