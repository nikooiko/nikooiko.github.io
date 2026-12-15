# Drop gatsby-plugin-react-svg

- **PR:** autonomous cleanup from the roadmap.
- **Why:** the plugin's `svg-react-loader` carried the one critical `npm audit` finding, and it is
  unmaintained. Only the 24 travel flags used it.
- **Change:**
  - The flags are now plain `<img>`. Gatsby inlines most as data URIs; the three larger ones
    (es, hr, mt) are served as files from the site itself, never from an outside host. They keep `alt=""` because the button around each one is labelled with the
    country name. Fixed `width`/`height` keep the layout stable.
  - `src/images/countries/*.inline.svg` renamed to `*.svg`.
  - Plugin, its config and the `*.inline.svg` typing removed; CLAUDE.md updated.
  - `npm audit`: 89 findings to 82, none critical.
- **Tried and reverted:** React's automatic JSX runtime (`jsxRuntime: "automatic"`, `react-jsx`).
  It builds and passes check and smoke, but the screenshots showed every dark page rendering light:
  the client stops hydrating. Kept on the roadmap, with a smoke gap to close.
- **QA:** typecheck, clean build, check, smoke. Visual diff against master: 0.000% on every page,
  both themes, desktop and mobile.
