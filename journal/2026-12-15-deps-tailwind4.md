# Dependencies, step 4: Tailwind CSS 4

- **PR:** deps step 4 (branch `claude/deps-tailwind4`)
- **Why:** Tailwind 4 is the current major; it also sets up the redesign proposal (CSS-first theme).
- **What changed:** migrated with the official `@tailwindcss/upgrade` tool. `tailwind.config.js`
  became `@theme` / `@custom-variant` / `@utility container` in `src/styles/global.css`;
  PostCSS uses `@tailwindcss/postcss` (autoprefixer no longer needed); renamed utilities
  (`shadow-sm` to `shadow-xs`, `outline-none` to `outline-hidden`, `flex-shrink-0` to `shrink-0`
  and so on); `tailwindcss-animate` replaced by `tw-animate-css`; tailwind-merge 3 (the Tailwind 4
  line). `components.json` points shadcn at the CSS config.
- **QA:** typecheck, build, check, smoke green. Visual diff against step 3 reports up to 4% of
  pixels, so element boxes were compared directly (computed layout of every element, both builds):
  widths, x positions, font sizes and margins are identical; Tailwind 4 writes line heights as
  ratios (`31.9999px` instead of `32px`), which shifts content below by 1 to 2px in total on long
  pages. That shift is the whole diff; logos also re-rasterize slightly. Checked by eye.
