---
name: ship-pr
description: Ship one small change to nikooiko.com end to end: branch, build, QA, reviewer subagents, journal, PR, CI, merge. Use for every change to this repository.
---

# Ship a PR

Follow AGENTS.md "The loop". The concrete steps:

1. `git fetch origin master && git checkout -b claude/<topic> origin/master` (works in worktrees too)
2. Make the change. Keep it to one concern.
3. QA:
   ```bash
   npm ci   # if package-lock.json changed
   npm run typecheck
   NODE_USE_ENV_PROXY=1 npm run build
   npm run check
   CHROMIUM_PATH=/opt/pw-browsers/chromium npm run smoke
   ```
   Visual change: screenshots before (master) and after into the scratchpad. Upgrade or refactor:
   `node tools/visual-diff.mjs before after diff 0.5` must pass, or explain each difference.
4. Launch the reviewers in parallel (Agent tool): `qa-reviewer` always, `design-reviewer` for
   visual changes, `content-reviewer` for copy. Give each the branch name and what the PR is for,
   not your conclusions. Fix blocking findings; re-run QA.
5. Write `journal/YYYY-MM-DD-<topic>.md` (format in journal/README.md). Update docs/roadmap.md
   and BACKLOG.md if anything changed for them.
6. Commit, `git push -u origin claude/<topic>`, open the PR with `gh api repos/nikooiko/nikooiko.github.io/pulls`
   (title, body from .github/pull_request_template.md, base `master`). Proposals: title
   `Proposal: ...`, label `proposal`, before/after images committed under `docs/proposals/<topic>/`
   and linked in the body; do not merge.
7. Post the reviewers' summary as a PR comment.
8. Check CI: `gh api repos/nikooiko/nikooiko.github.io/commits/<head-sha>/check-runs --jq '.check_runs[] | [.name,.status,.conclusion] | @tsv'`.
   If it is still running, subscribe to the PR's activity and wait for the event, do not poll.
   When CI is green: `gh api -X PUT repos/nikooiko/nikooiko.github.io/pulls/<n>/merge -f merge_method=squash`.
   Then delete the branch, and check the Pages deploy run succeeded.
