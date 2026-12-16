# Mnemi: the "Ribbon" mark

- **PR:** Nikos asked for a better Mnemi mark, sharper and more of a logo than the blurry 512px
  JPEG "M".
- **Exploration:** five directions (Serif, Ribbon, Echo, Moment, Mu), first in the old pale
  green, then in the app's real palette read from its Lovable project (sage #4c7f66, cream,
  terracotta accent, dark navy). Sheet in `docs/brand/mnemi/exploration.jpg`. Nikos chose
  **Ribbon**: one continuous line that crosses itself in a loop at the bottom, like a string tied
  around a finger so you remember.
- **Final:**
  - The loop's bottom lines up with the stem bottoms and the mark is centred (r1 of four variants).
  - Stroke 40 on the 512 grid.
  - Small sizes use a heavier stroke (46 to 50) so they stay crisp.
  - Sources in `docs/brand/mnemi/`.
- **On this site:** `src/images/projects/mnemi.svg` (square, the card rounds it) replaces
  `mnemi.png`.
- **In the app:** the icon set (favicon svg/ico/png, PWA 192/512/maskable, Apple touch icon)
  and a `<Logo />` component brief were sent to the project's Lovable agent, with Nikos's
  go-ahead. The manifest still had the template's purple theme colour; that brief fixes it too.
- **QA:** typecheck, build, check, smoke. Card checked in light and dark.
