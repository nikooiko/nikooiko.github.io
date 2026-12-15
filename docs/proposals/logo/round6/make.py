"""Round 6: the cut as a true border. Everything left of the cut is N, everything right of it is O."""
import pathlib, sys
INK, PAPER = "#1b1a17", "#f2eee6"
out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
def rect(x, y, w, h, r=0):
    if not r: return f"M{x} {y}h{w}v{h}h{-w}Z"
    return (f"M{x+r} {y}H{x+w-r}A{r} {r} 0 0 1 {x+w} {y+r}V{y+h-r}A{r} {r} 0 0 1 {x+w-r} {y+h}"
            f"H{x+r}A{r} {r} 0 0 1 {x} {y+h-r}V{y+r}A{r} {r} 0 0 1 {x+r} {y}Z")
def poly(*p): return "M" + " L".join(f"{x:g} {y:g}" for x, y in p) + "Z"

def mark(top, bot, gap, o, stroke, rx, stem=64, diag=88, corner=8, slope=0.34, foot=True):
    (xt, yt), (xb, yb) = top, bot
    lx = lambda y, off=0: xb + (xt - xb) * (y - yb) / (yt - yb) + off
    Y0, Y1 = -200, 712
    left = poly((-200, Y0), (lx(Y0, -gap / 2), Y0), (lx(Y1, -gap / 2), Y1), (-200, Y1))
    right = poly((lx(Y0, gap / 2), Y0), (800, Y0), (800, Y1), (lx(Y1, gap / 2), Y1))
    # N: the stem and a diagonal that runs into the cut; the cut is the N's right edge.
    x0 = 96
    diagp = poly((x0, 96), (x0 + diag, 96), (x0 + diag + slope * 320 + 200, 416 + 200 / slope * 0 + 0), (x0 + slope * 320 + 200, 416 + 0), (x0 + slope * 320, 416))
    # make the diagonal a long band from the top-left corner to beyond the cut, along the slope
    diagp = poly((x0, 96), (x0 + diag, 96), (x0 + diag + slope * 1000, 1096), (x0 + slope * 1000, 1096))
    n = [rect(x0, 96, stem, 320, corner), diagp]
    ox, oy, ow, oh = o
    ring = rect(ox, oy, ow, oh, rx) + " " + rect(ox + stroke, oy + stroke, ow - 2 * stroke, oh - 2 * stroke, max(rx - stroke, 4))
    return n, ring, left, right

def svg(p, bg, fg):
    n, ring, left, right = p
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="64" fill="{bg}"/>'
            f'<defs><clipPath id="l"><path d="{left}"/></clipPath><clipPath id="r"><path d="{right}"/></clipPath>'
            f'<clipPath id="live"><rect x="0" y="96" width="512" height="320"/></clipPath></defs>'
            f'<g fill="{fg}" clip-path="url(#live)"><g clip-path="url(#l)"><path d="{" ".join(n)}"/></g>'
            f'<g clip-path="url(#r)"><path fill-rule="evenodd" d="{ring}"/></g></g></svg>\n')
V = {
  # B2: B with the cut as a border. The O loses its whole top-left corner; the N fills up to the cut.
  "B2-cut": mark((292, 96), (230, 416), 22, (250, 96, 166, 320), 60, 62),
  # B3: the cut a little steeper, so the O keeps more of its left side and the N's foot is wider.
  "B3-steep": mark((280, 96), (236, 416), 22, (252, 96, 164, 320), 60, 62),
  # B4: the cut leaning more, so the N's diagonal reads stronger and the O is clipped deeper at the top.
  "B4-lean": mark((306, 96), (224, 416), 22, (252, 96, 164, 320), 60, 62, slope=0.30),
  # B5: rounder O, the same border logic.
  "B5-round": mark((290, 96), (232, 416), 22, (252, 96, 164, 320), 60, 82),
}
for k, p in V.items():
    (out / f"{k}.svg").write_text(svg(p, INK, PAPER))
    (out / f"{k}-light.svg").write_text(svg(p, PAPER, INK))
