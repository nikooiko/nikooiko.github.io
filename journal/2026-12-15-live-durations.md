# Durations follow the visitor's clock

- **PR:** from the roadmap. Nikos asked whether the durations are static and if they can be
  dynamic on the client.
- **Problem:** "Present (1 year 11 months)", "10+ years" and the footer year were computed when
  the page rendered. The HTML carried the build-time value; when the month had changed since the
  build, the client's first render disagreed with the HTML (a hydration mismatch), and the
  `suppressHydrationWarning` spans kept the stale text.
- **Change:** `src/lib/now.ts`.
  - `useNow()` returns the build time during hydration, then the visitor's time after mount.
  - The build time is one `Date.now()` in gatsby-node.ts, injected with DefinePlugin as
    `__BUILD_TIME__`, so the HTML and the browser bundle agree.
  - Used by TimelineEntry, the intro years and the footer year. `suppressHydrationWarning` is gone.
- **QA:**
  - In the browser with the clock moved to 2027-10-20: "2 years 9 months", "11+ years",
    "© 2027", no console errors. Today the values are unchanged.
  - typecheck, build, check, smoke.
