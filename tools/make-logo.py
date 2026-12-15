"""Writes the nikooiko.com mark ("Cut", B7-sharp in docs/design.md): static/favicon.svg and the
source SVGs that tools/make-images.mjs rasterises. Run: python3 tools/make-logo.py

The mark is an N and an O on the 512 grid (live area 96..416), split by one slanted cut.
Left of the cut is only N: its left stem, its diagonal, and the top of its right stem.
Right of the cut is only O. The N's right stem is the O's left side; the cut runs through it.
The N is square-cornered, the O is round (outer radius 62, stroke 60)."""
import pathlib

root = pathlib.Path(__file__).resolve().parent.parent
INK, PAPER = "#1b1a17", "#f2eee6"
CUT_TOP, CUT_BOTTOM, GAP = (292, 96), (230, 416), 22
O_BOX, O_STROKE, O_RADIUS = (250, 96, 166, 320), 60, 62
STEM, DIAG, SLOPE = 64, 84, 0.34


def rect(x, y, w, h, r=0):
    if not r:
        return f"M{x} {y}h{w}v{h}h{-w}Z"
    return (f"M{x+r} {y}H{x+w-r}A{r} {r} 0 0 1 {x+w} {y+r}V{y+h-r}A{r} {r} 0 0 1 {x+w-r} {y+h}"
            f"H{x+r}A{r} {r} 0 0 1 {x} {y+h-r}V{y+r}A{r} {r} 0 0 1 {x+r} {y}Z")


def poly(*p):
    return "M" + " L".join(f"{x:g} {y:g}" for x, y in p) + "Z"


def cut_x(y, offset=0):
    (xt, yt), (xb, yb) = CUT_TOP, CUT_BOTTOM
    return xb + (xt - xb) * (y - yb) / (yt - yb) + offset


Y0, Y1 = -200, 712
LEFT = poly((-200, Y0), (cut_x(Y0, -GAP / 2), Y0), (cut_x(Y1, -GAP / 2), Y1), (-200, Y1))
RIGHT = poly((cut_x(Y0, GAP / 2), Y0), (800, Y0), (800, Y1), (cut_x(Y1, GAP / 2), Y1))
ox, oy, ow, oh = O_BOX
N = " ".join([
    rect(96, 96, STEM, 320),
    poly((96, 96), (96 + DIAG, 96), (96 + DIAG + SLOPE * 1000, 1096), (96 + SLOPE * 1000, 1096)),
    rect(ox, 96, O_STROKE, 320),  # the N's right stem, which is also the O's left side
])
O = rect(ox, oy, ow, oh, O_RADIUS) + " " + rect(ox + O_STROKE, oy + O_STROKE, ow - 2 * O_STROKE, oh - 2 * O_STROKE, O_RADIUS - O_STROKE)


def mark(bg, fg, radius=0, scale=1):
    tile = f'<rect width="512" height="512" rx="{radius}" fill="{bg}"/>' if bg else ""
    t = "" if scale == 1 else f' transform="translate({256 * (1 - scale):g} {256 * (1 - scale):g}) scale({scale:g})"'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" role="img" aria-label="Nikos Oikonomou">{tile}'
            f'<defs><clipPath id="n"><path d="{LEFT}"/></clipPath><clipPath id="o"><path d="{RIGHT}"/></clipPath>'
            f'<clipPath id="v"><rect y="96" width="512" height="320"/></clipPath></defs>'
            f'<g fill="{fg}"{t}><g clip-path="url(#v)"><path clip-path="url(#n)" d="{N}"/>'
            f'<path clip-path="url(#o)" fill-rule="evenodd" d="{O}"/></g></g></svg>\n')


brand = root / "docs/brand"
brand.mkdir(parents=True, exist_ok=True)
(root / "static/favicon.svg").write_text(mark(INK, PAPER, radius=64))
(brand / "mark.svg").write_text(mark(INK, PAPER))                # paper on ink, square: app icons, avatars
(brand / "mark-light.svg").write_text(mark(PAPER, INK))          # ink on paper, square
(brand / "mark-ink.svg").write_text(mark(None, INK))             # ink, no tile: the header, on paper
(brand / "mark-paper.svg").write_text(mark(None, PAPER))         # paper, no tile: on dark grounds
(brand / "mark-maskable.svg").write_text(mark(INK, PAPER, scale=0.8))  # Android: inside the safe zone
# The shapes for the inline header mark (src/components/BrandMark.tsx).
import json
(root / "src/data/mark.json").write_text(json.dumps({"n": N, "o": O, "nClip": LEFT, "oClip": RIGHT}, indent=2) + "\n")
print("Wrote static/favicon.svg, docs/brand/mark*.svg and src/data/mark.json")
