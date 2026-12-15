# Upgrades, December

- **PR:** dependency and CI upgrades, asked for by Nikos ("upgrade node and whatever else is
  outdated").
- **Node:** it is already on the newest 24 (24.24.0; `.nvmrc` says 24, so CI takes the latest).
  Node 26 is blocked: the newest Gatsby (5.16.1) still declares `node <26`. Roadmap: decide on the
  framework before Node 24 leaves support (April 2028).
- **GitHub Actions:** these moved to their latest majors, all running on Node 24:
  - checkout v7, setup-node v7 and upload-artifact v7.
  - configure-pages v6, cache v6, upload-pages-artifact v5 and deploy-pages v5.

  configure-pages v6 dropped `static_site_generator`. With the custom domain at the root, Gatsby
  needs no path prefix, so it is removed.
- **npm:**
  - playwright 1.66.0.
  - `npm audit fix --before=2026-12-13`, which brought the audit findings from 112 down to 89.
    `--before` skips versions from the last two days. A plain run failed because
    @babel/core 7.29.20 was published while its @babel/helpers 7.29.20 was not yet on the
    registry.
  - The rest are inside Gatsby. npm only offers `--force` "fixes" that downgrade plugins, so they
    were not applied.
  - The one critical finding comes from `svg-react-loader` (via `gatsby-plugin-react-svg`). Its
    replacement is next on the roadmap.
- **Not upgraded:**
  - node-html-parser 9: only `bin/fetch-articles.js` uses it, and that script is Nikos's.
  - @types/node 26: the types follow the Node major we run (24).
- **QA:** clean build, typecheck, check, smoke. Visual diff against master: 0.000% on every page,
  in both themes, on desktop and mobile. The deploy workflow can only run on master, so I'll check
  the first deploy after merge.
