# Print styles

- **PR:** Nikos: "if it's easy, why not", and he will try it.
- **Change:**
  - `@media print` in global.css: white paper and black ink whatever the theme, A4 with 14/16mm
    margins, 12px base and the full page width instead of the reading column. Headings and dates
    stay with what follows; paragraphs, bullets and images don't split.
  - `print:hidden` (Tailwind) on the site header and footer, the order button, the "earlier
    roles" toggle, the intro's LinkedIn/CV buttons, the CV page's download button and the travel
    map.
  - The University of Thessaly logo loads eagerly (48px). It was lazy and could print, or
    screenshot, as an empty dark circle.
- **First try:** keeping whole timeline entries together left half-empty pages (a company with
  four roles does not fit on one page), so only the small pieces avoid breaks.
- **QA:**
  - Chromium "Save as PDF" with the dark theme on: the CV is 2 pages and Home 2, all black on
    white.
  - typecheck, build, check, smoke. Screen styles are unchanged: everything new is print-only.
