"""Five directions for a nikooiko.com mark, on the studio's 512 grid (live area 96..416), paper on ink."""
import pathlib, sys
INK, PAPER = "#1b1a17", "#f2eee6"
out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)

def ring(cx, cy, R, r):
    # full annulus with evenodd
    return (f"M{cx-R} {cy}A{R} {R} 0 1 1 {cx+R} {cy}A{R} {R} 0 1 1 {cx-R} {cy}Z "
            f"M{cx-r} {cy}A{r} {r} 0 1 1 {cx+r} {cy}A{r} {r} 0 1 1 {cx-r} {cy}Z")

def poly(*pts): return "M" + " L".join(f"{x} {y}" for x, y in pts) + "Z"
def rect(x, y, w, h): return poly((x, y), (x + w, y), (x + w, y + h), (x, y + h))

def N(x0, y0, w, h, s, d):
    """Geometric N in box (x0,y0,w,h): stems s wide, diagonal d wide (horizontal)."""
    return [rect(x0, y0, s, h), rect(x0 + w - s, y0, s, h),
            poly((x0, y0), (x0 + d, y0), (x0 + w, y0 + h), (x0 + w - d, y0 + h))]

D = {}
# 1 Slab N: successor of the pixel N (slab serifs top-left, bottom-left, top-right, bottom-right)
D["1-slab-n"] = N(128, 96, 256, 320, 64, 88) + [rect(96, 96, 112, 40), rect(96, 376, 128, 40),
                                                rect(288, 96, 128, 40), rect(304, 376, 112, 40)]
# 2 Arch: lowercase n from a stem and the half annulus the studio's D uses (R160, stroke 64)
D["2-arch-n"] = [rect(96, 96, 64, 320), rect(352, 256, 64, 160),
                 "M96 256A160 160 0 0 1 416 256L352 256A96 96 0 0 0 160 256Z"]
# 6 Plain N: the studio's stroke (64), square terminals, no serifs
D["6-plain-n"] = N(112, 96, 288, 320, 64, 96)
# 7 Sibling: the studio's grid and bowl. N (stem, diagonal) shares its right stem with an O bowl,
# the way T, D and P share one stem in the studio's mark.
D["7-sibling"] = [rect(96, 96, 56, 320), rect(200, 96, 56, 320), poly((96, 96), (164, 96), (256, 416), (188, 416)),
                  "M256 96A160 160 0 0 1 256 416L256 360A104 104 0 0 0 256 152Z"]
# 8 Doorway: oikos (home) in Oikonomou. The n arch as a doorway, a threshold below it.
D["8-doorway"] = [rect(96, 160, 64, 256), rect(352, 160, 64, 256),
                  "M96 256A160 160 0 0 1 416 256L352 256A96 96 0 0 0 160 256Z", rect(96, 96, 0.001, 0.001)]
# 9 Bowed N: the diagonal is a slice of a bowl (circles centred on the tile corner 416,96, R320 and r240)
D["9-bowed-n"] = [rect(96, 96, 64, 320), rect(352, 96, 64, 320), "M96 96H176A240 240 0 0 0 416 336V416A320 320 0 0 1 96 96Z"]
# 2b Arch with spur: the arch drops 32 so the stem pokes up, reading n and not the intersection sign
D["2b-arch-spur"] = [rect(96, 96, 64, 320), rect(352, 288, 64, 128), "M96 288A160 160 0 0 1 416 288L352 288A96 96 0 0 0 160 288Z"]
# 3 N in O: the initials N and O, the N set in the O's counter
D["3-n-in-o"] = [ring(256, 256, 160, 112)] + N(188, 182, 136, 148, 34, 46)
# 4 oo: the double o at the heart of nikooiko (and a nod to the glasses)
D["4-oo"] = [ring(176, 256, 80, 40), ring(336, 256, 80, 40)]
# 5 Pixel N: the original 16 px favicon, pixel for pixel, as paper on the ink tile
PIX = ["................","................",".#####.....####.","..#####....###..","..#####....###..",
       "..######...###..","..###.###..###..","..###.###..###..","..###..###.###..","..###..###.###..",
       "..###...######..","..###....#####..","..###....#####..",".####.....#####.","................","................"]
u, ox, oy = 22, (512 - 14 * 22) // 2 - 22, (512 - 12 * 22) // 2 - 2 * 22
import re
D["5-pixel-n"] = [" ".join(rect(ox + m.start() * u, oy + y * u, (m.end() - m.start()) * u, u)
                           for y, row in enumerate(PIX) for m in re.finditer("#+", row))]

def svg(parts, radius=0, bg=INK, fg=PAPER):
    rx = f' rx="{radius}"' if radius else ""
    # Shapes without holes are one path (nonzero, all drawn clockwise), so overlaps leave no seams.
    if any("A" in p and p.count("M") > 1 for p in parts):
        body = "".join(f'<path fill="{fg}" fill-rule="evenodd" d="{p}"/>' for p in parts)
    else:
        body = f'<path fill="{fg}" d="{" ".join(parts)}"/>'

    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">'
            f'<rect width="512" height="512"{rx} fill="{bg}"/>{body}</svg>\n')

for k, parts in D.items():
    (out / f"{k}.svg").write_text(svg(parts, radius=64))
# The pixel N at 16 px is drawn on the 16 grid itself, full bleed, so no pixel is blurred.
(out / "5-pixel-n-16.svg").write_text(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" shape-rendering="crispEdges">'
    f'<rect width="16" height="16" rx="2" fill="{INK}"/>' +
    "".join(f'<rect x="{x}" y="{y}" width="1" height="1" fill="{PAPER}"/>' for y, r in enumerate(PIX) for x, c in enumerate(r) if c == "#") + "</svg>\n")
print(sorted(p.name for p in out.iterdir()))
