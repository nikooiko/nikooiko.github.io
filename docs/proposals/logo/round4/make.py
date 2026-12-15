"""Round 4: NO monograms per Nikos's brief. Each mark = solid shapes minus cut shapes (an SVG mask),
on the studio's 512 grid (live area 96..416). Written as light (ink on paper) and dark (paper on ink)."""
import math, pathlib, sys
INK, PAPER = "#1b1a17", "#f2eee6"
out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
def rect(x, y, w, h): return f"M{x} {y}h{w}v{h}h{-w}Z"
def poly(*p): return "M" + " L".join(f"{x:g} {y:g}" for x, y in p) + "Z"
def disc(cx, cy, r): return f"M{cx-r} {cy}A{r} {r} 0 1 1 {cx+r} {cy}A{r} {r} 0 1 1 {cx-r} {cy}Z"
def ring(cx, cy, R, r): return disc(cx, cy, R) + " " + disc(cx, cy, r)   # evenodd
def rrect(x, y, w, h, rx):
    return (f"M{x+rx} {y}H{x+w-rx}A{rx} {rx} 0 0 1 {x+w} {y+rx}V{y+h-rx}A{rx} {rx} 0 0 1 {x+w-rx} {y+h}"
            f"H{x+rx}A{rx} {rx} 0 0 1 {x} {y+h-rx}V{y+rx}A{rx} {rx} 0 0 1 {x+rx} {y}Z")
BOWED = "M96 96H176A240 240 0 0 0 416 336V416A320 320 0 0 1 96 96Z"
D = {}
CLIPCUT = {}
# 1 Fused o: Bowed N, the o tangent to the right stem, the top and the bowed diagonal, so it is part of the N.
D["1-fused-o"] = ([rect(96, 96, 64, 320), rect(352, 96, 64, 320), BOWED], [], [ring(274, 174, 78, 42)])
# 2 Counter O: the N's upper counter filled solid, the O punched out of it as negative space.
D["2-counter-o"] = ([rect(96, 96, 64, 320), rect(352, 96, 64, 320), poly((96, 96), (352, 96), (352, 416), (336, 416))],
                    [disc(272, 180, 64)], [])
# 3 Coin: the O as a solid disc, the N cut out of it.
D["3-coin"] = ([disc(256, 256, 160)],
               [rect(168, 150, 40, 212), rect(304, 150, 40, 212), poly((168, 150), (214, 150), (344, 362), (298, 362))], [])
# 4 Shared stem: N and O share a stem; the bowed diagonal lands on the O. (Round 2 "e", tightened.)
D["4-shared-stem"] = ([rect(96, 96, 56, 320), "M96 96H156A170 280 0 0 0 268 360V416A220 320 0 0 1 96 96Z"],
                      [], [rrect(212, 96, 204, 320, 102) + " " + rrect(268, 152, 92, 208, 46)])
# 5 Slice: one diagonal cut runs through a geometric N and the O beside it, so one gesture makes both letters.
D["5-slice"] = ([rect(96, 96, 64, 320), poly((96, 96), (164, 96), (260, 300), (260, 416)), ],
                [poly((236, 60), (262, 60), (190, 452), (164, 452))],
                [rrect(232, 96, 184, 320, 92) + " " + rrect(290, 154, 68, 204, 34)])
# 6 Overlap: N and O drawn over each other; where they overlap the ground shows through (XOR).
N6 = [rect(96, 96, 60, 320), rect(356, 96, 60, 320), poly((96, 96), (170, 96), (416, 416), (342, 416))]
D["6-overlap"] = (N6, [], [ring(256, 256, 124, 72)])
CLIPCUT = {"6-overlap": (N6, ring(256, 256, 124, 72))}
# 7 Didone №: high-contrast N (thin stems, heavy diagonal), the o seated in the counter.
D["7-didone"] = ([rect(104, 96, 36, 320), rect(372, 96, 36, 320), poly((104, 96), (212, 96), (408, 416), (300, 416))],
                 [], [ring(318, 170, 58, 26)])
# 7b Didone, sturdier: stems 56, the o larger
D["7b-didone"] = ([rect(96, 96, 56, 320), rect(360, 96, 56, 320), poly((96, 96), (206, 96), (416, 416), (306, 416))],
                  [], [ring(318, 172, 64, 30)])
# 8 Monoline: one 48-unit line draws the N, and the O hangs from the N's right stem top.
D["8-orbit"] = ([rect(96, 96, 56, 320), rect(360, 216, 56, 200), poly((96, 96), (160, 96), (416, 416), (352, 416))],
                [], [ring(320, 168, 96, 48)])

def svg(name, solid, cut, xor, bg, fg, tile):
    t = f'<rect width="512" height="512" rx="{64 if tile else 0}" fill="{bg}"/>'
    s = f'<path d="{" ".join(solid)}"/>' if solid else ""
    x = "".join(f'<path fill-rule="evenodd" d="{p}"/>' for p in xor)
    c = "".join(f'<path fill="#000" d="{p}"/>' for p in cut)
    if name in CLIPCUT:
        clip, r = CLIPCUT[name]
        c += (f'<clipPath id="k">{"".join(f"<path d=\'{q}\'/>" for q in clip)}</clipPath>'
              f'<path fill="#000" fill-rule="evenodd" clip-path="url(#k)" d="{r}"/>')
    mask = f'<mask id="m"><rect width="512" height="512" fill="#000"/><g fill="#fff">{s}{x}</g>{c}</mask>'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">{t}<defs>{mask}</defs>'
            f'<rect width="512" height="512" fill="{fg}" mask="url(#m)"/></svg>\n')
for k, (solid, cut, xor) in D.items():
    (out / f"{k}.svg").write_text(svg(k, solid, cut, xor, INK, PAPER, True))
    (out / f"{k}-light.svg").write_text(svg(k, solid, cut, xor, PAPER, INK, True))
print(" ".join(D))
