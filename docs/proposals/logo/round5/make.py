"""Round 5: the slash concept (the N's diagonal becomes one cut through the O), drawn from scratch on our grid."""
import pathlib, sys
INK, PAPER = "#1b1a17", "#f2eee6"
out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
def rect(x, y, w, h, r=0):
    if not r: return f"M{x} {y}h{w}v{h}h{-w}Z"
    return (f"M{x+r} {y}H{x+w-r}A{r} {r} 0 0 1 {x+w} {y+r}V{y+h-r}A{r} {r} 0 0 1 {x+w-r} {y+h}"
            f"H{x+r}A{r} {r} 0 0 1 {x} {y+h-r}V{y+r}A{r} {r} 0 0 1 {x+r} {y}Z")
def poly(*p): return "M" + " L".join(f"{x:g} {y:g}" for x, y in p) + "Z"
def band(x0, y0, x1, y1, w):
    """A straight band of width w from (x0,y0) to (x1,y1)."""
    import math
    dx, dy = x1 - x0, y1 - y0; L = math.hypot(dx, dy); nx, ny = -dy / L * w / 2, dx / L * w / 2
    return poly((x0 + nx, y0 + ny), (x1 + nx, y1 + ny), (x1 - nx, y1 - ny), (x0 - nx, y0 - ny))
def line_x(y, top, bot):  # x on the slash line at height y
    (xt, yt), (xb, yb) = top, bot
    return xb + (xt - xb) * (y - yb) / (yt - yb)

def mark(top, bot, gap, thin, thin_from, o, stroke, rx, stem=64, diag=84, corner=10, slash_ext=36, slope=0.34):
    """top/bot: the slash line. o: O box (x, y, w, h)."""
    x0 = 96
    # N diagonal: left edge from (x0,96) heading down-right, clipped by the slash line.
    xr_top = x0 + diag
    # intersection of the right edge with the slash line
    t = None
    for y in range(96, 417):
        if xr_top + slope * (y - 96) >= line_x(y, top, bot):
            t = y; break
    t = t or 416
    yl = min(416, next((y for y in range(96, 600) if x0 + slope * (y - 96) >= line_x(y, top, bot)), 416))
    diag_poly = poly((x0, 96), (xr_top, 96), (line_x(t, top, bot), t), (line_x(yl, top, bot), yl), (x0 + slope * (yl - 96), yl))
    white = [rect(x0, 96, stem, 320, corner), diag_poly]
    ox, oy, ow, oh = o
    ring = rect(ox, oy, ow, oh, rx) + " " + rect(ox + stroke, oy + stroke, ow - 2 * stroke, oh - 2 * stroke, max(rx - stroke, 4))
    (xt, yt), (xb, yb) = top, bot
    ext = (xt + (xt - xb) * slash_ext / (yb - yt), yt - slash_ext)
    black = [band(xb + (xb - xt) * 0.3, yb + (yb - yt) * 0.3, *ext, gap)] if gap else []
    thinp = [band(line_x(thin_from, top, bot), thin_from, *ext, thin)] if thin else []
    return white, ring, black, thinp

def svg(parts, bg, fg):
    white, ring, black, thinp = parts
    m = (f'<mask id="m"><rect width="512" height="512" fill="#000"/>'
         f'<path fill="#fff" d="{" ".join(white)}"/><path fill="#fff" fill-rule="evenodd" d="{ring}"/>'
         + "".join(f'<path fill="#000" d="{b}"/>' for b in black)
         + "".join(f'<path fill="#fff" d="{t}"/>' for t in thinp) + "</mask>")
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="64" fill="{bg}"/>'
            f'<defs>{m}</defs><rect width="512" height="512" fill="{fg}" mask="url(#m)"/></svg>\n')
V = {
  # A: condensed N and O; the slash runs along the O's left side, clipping only its top-left corner.
  "A-slash": mark((292, 96), (230, 416), 22, 12, 280, (250, 96, 166, 320), 60, 62),
  # B: the same with the cut alone (no thin line): the cleanest at 16 px.
  "B-cut": mark((292, 96), (230, 416), 22, 0, 0, (250, 96, 166, 320), 60, 62),
  # C: rounder: a stadium O.
  "C-round": mark((290, 96), (232, 416), 22, 12, 280, (252, 96, 164, 320), 60, 82),
  # D: squarer, more editorial: tight corners, heavier strokes.
  "D-square": mark((294, 96), (230, 416), 22, 12, 280, (248, 96, 168, 320), 66, 30, stem=70, diag=92, corner=3),
}
for k, p in V.items():
    (out / f"{k}.svg").write_text(svg(p, INK, PAPER))
    (out / f"{k}-light.svg").write_text(svg(p, PAPER, INK))
print(" ".join(V))
