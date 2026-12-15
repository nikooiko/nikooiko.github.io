"""Round 7: B-cut kept as it is, but left of the cut is N: its right stem (shared with the O's left side)
is cut through; the top piece left of the cut is the N's stem, square like the N's left stem, not the O's round corner."""
import pathlib, sys
INK, PAPER = "#1b1a17", "#f2eee6"
out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
def rect(x, y, w, h, r=0):
    if not r: return f"M{x} {y}h{w}v{h}h{-w}Z"
    return (f"M{x+r} {y}H{x+w-r}A{r} {r} 0 0 1 {x+w} {y+r}V{y+h-r}A{r} {r} 0 0 1 {x+w-r} {y+h}"
            f"H{x+r}A{r} {r} 0 0 1 {x} {y+h-r}V{y+r}A{r} {r} 0 0 1 {x+r} {y}Z")
def poly(*p): return "M" + " L".join(f"{x:g} {y:g}" for x, y in p) + "Z"
def mark(top=(292, 96), bot=(230, 416), gap=22, o=(250, 96, 166, 320), stroke=60, rx=62, stem=64, diag=84, corner=8, slope=0.34):
    (xt, yt), (xb, yb) = top, bot
    lx = lambda y, off=0: xb + (xt - xb) * (y - yb) / (yt - yb) + off
    Y0, Y1 = -200, 712
    left = poly((-200, Y0), (lx(Y0, -gap / 2), Y0), (lx(Y1, -gap / 2), Y1), (-200, Y1))
    right = poly((lx(Y0, gap / 2), Y0), (800, Y0), (800, Y1), (lx(Y1, gap / 2), Y1))
    x0 = 96; ox, oy, ow, oh = o
    n = [rect(x0, 96, stem, 320, corner),
         poly((x0, 96), (x0 + diag, 96), (x0 + diag + slope * 1000, 1096), (x0 + slope * 1000, 1096)),
         rect(ox, 96, stroke, 320, corner)]          # the N's right stem = the O's left side
    ring = rect(ox, oy, ow, oh, rx) + " " + rect(ox + stroke, oy + stroke, ow - 2 * stroke, oh - 2 * stroke, max(rx - stroke, 4))
    return n, ring, left, right
def svg(p, bg, fg):
    n, ring, left, right = p
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="64" fill="{bg}"/>'
            f'<defs><clipPath id="l"><path d="{left}"/></clipPath><clipPath id="r"><path d="{right}"/></clipPath>'
            f'<clipPath id="v"><rect x="0" y="96" width="512" height="320"/></clipPath></defs>'
            f'<g fill="{fg}" clip-path="url(#v)"><g clip-path="url(#l)"><path d="{" ".join(n)}"/></g>'
            f'<g clip-path="url(#r)"><path fill-rule="evenodd" d="{ring}"/></g></g></svg>\n')
V = {"B7-cut": mark(), "B7-sharp": mark(corner=0)}
for k, p in V.items():
    (out / f"{k}.svg").write_text(svg(p, INK, PAPER)); (out / f"{k}-light.svg").write_text(svg(p, PAPER, INK))
