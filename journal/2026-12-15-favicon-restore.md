# Restore Nikos's original favicon

- **PR:** small visual change, asked for by Nikos.
- **Why:** the SEO PR (#19) replaced the icon with a Newsreader "N" on ink. Nikos prefers the one
  he had: a 16x16 pixel "N" in black on transparent (`src/favicon.ico`, November 2024).
- **Correction:** the SEO journal said the site had no favicon at all. The file existed, but
  nothing referenced it (not in `static/`, no `<link>`, no manifest), so `/favicon.ico` returned
  404 and browsers showed a generic icon.
- **What changed:**
  - `static/favicon.ico` is the original file, byte for byte.
  - `icon-192.png`, `icon-512.png` and `apple-touch-icon.png` are the same pixels scaled up with
    nearest-neighbour. The Apple touch icon is on white, because iOS fills transparency with black.
  - `tools/make-images.mjs` now derives the larger icons from `static/favicon.ico`; the `<link>`
    declares `sizes="16x16"`.
- **Note:** black on transparent is hard to see on dark browser tabs. That is how the original
  looked too.
- **QA:** typecheck, build, check, smoke.
