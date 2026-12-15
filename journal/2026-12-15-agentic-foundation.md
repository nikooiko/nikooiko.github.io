# Agent-first workflow, QA tools and CI

- **PR:** agentic foundation (branch `claude/agentic-foundation`)
- **Why:** Nikos wants the site developed autonomously by agents in small, reviewed, auto-merged
  PRs, kept in sync with his CV and with the dtptech.studio design, with a backlog of what needs him.
- **What changed:**
  - AGENTS.md (workflow, rules, what needs the owner), CLAUDE.md points to it.
  - BACKLOG.md (owner items, Greek), docs/roadmap.md (agent queue, replaces TODO.md),
    docs/design.md (dtptech.studio language), docs/cv-sync.md (CV vs site differences), journal/.
  - Reviewer subagents (`.claude/agents/`: qa, design, content) and a `ship-pr` skill.
  - QA tools: `tools/check.mjs` (static), `tools/smoke.mjs` (axe WCAG 2.1 AA, overflow, cookies,
    outside requests, failed requests; light and dark; 320 to 1280px), `tools/screens.mjs`,
    `tools/visual-diff.mjs`.
  - CI on every PR (`.github/workflows/ci.yml`), Node version from `.nvmrc` for CI and deploy.
  - Fixes the gates found: meta descriptions too long, missing h1 on Articles, 404 contrast.
  - Removed the unused `gh-pages` deploy script (deploys go through GitHub Actions).
- **QA:** `npm run qa` green locally (5 pages, 2 themes, 4 widths).
- **Findings along the way:** in Claude cloud sessions Gatsby's image download ignores the proxy
  unless `NODE_USE_ENV_PROXY=1`; without it, Articles fell back to hotlinking Medium images
  (a privacy leak, now caught by the smoke test). `nikooiko/mycv` is not readable yet (BACKLOG).
- **Follow-ups:** dependency upgrades, SEO, privacy page, design and IA proposals (docs/roadmap.md).
