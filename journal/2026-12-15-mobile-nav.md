# Mobile nav on one row

- **PR:** Nikos reported, with a Pixel screenshot, that the nav wraps on phones: logo and theme
  toggle on one row, the four links on a second.
- **Change (`Layout.tsx`):**
  - The header never wraps.
  - Below 640px the "Home" link is hidden; the mark next to it already links home and is labelled
    "Nikos Oikonomou, home".
  - The link gap goes 20px to 16px and the letter spacing is slightly tighter.
  - The theme button lines up with the right edge.
- **QA:**
  - Header checked at 320, 360, 393, 412 and 640px: one row (61px) and no horizontal scroll.
  - typecheck, build, check, smoke.
  - Visual diff on desktop: at most 0.04% (the theme button moves 8px right).
- **Gap:** smoke checks overflow, not wrapping, which is why it missed this. A header-height check
  belongs in smoke later.
