import pathlib, sys
INK, PAPER = "#1b1a17", "#f2eee6"
out = pathlib.Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
def rect(x, y, w, h): return f"M{x} {y}h{w}v{h}h{-w}Z"
def ring(cx, cy, R, r):
    return (f"M{cx-R} {cy}A{R} {R} 0 1 1 {cx+R} {cy}A{R} {R} 0 1 1 {cx-R} {cy}Z "
            f"M{cx-r} {cy}A{r} {r} 0 1 1 {cx+r} {cy}A{r} {r} 0 1 1 {cx-r} {cy}Z")
def stadium(x, y, w, h, s):
    R = w / 2; r = R - s
    o = f"M{x} {y+R}A{R} {R} 0 0 1 {x+w} {y+R}V{y+h-R}A{R} {R} 0 0 1 {x} {y+h-R}Z"
    i = f"M{x+s} {y+R}A{r} {r} 0 0 1 {x+w-s} {y+R}V{y+h-R}A{r} {r} 0 0 1 {x+s} {y+h-R}Z"
    return o + " " + i
def bowed(x0, y0, w, h, s, band):
    """Bowed N in a box: stems s wide; diagonal a band between circles centred on the box's top-right corner."""
    R = (w * w + h * h) / (2 * h) if False else None
    # Circle through (x0,y0) and (x0+w,y0+h) centred at (x0+w,y0): radius must equal both w and h; use w==h scaled via ellipse arcs.
    rx, ry = w, h; irx, iry = w - band, h - band
    return [rect(x0, y0, s, h), rect(x0 + w - s, y0, s, h),
            f"M{x0} {y0}H{x0+band}A{irx} {iry} 0 0 0 {x0+w} {y0+iry}V{y0+h}A{rx} {ry} 0 0 1 {x0} {y0}Z"]
def svg(solid, holes=(), name=""):
    body = f'<path fill="{PAPER}" d="{" ".join(solid)}"/>' + "".join(f'<path fill="{PAPER}" fill-rule="evenodd" d="{h}"/>' for h in holes)
    (out / f"{name}.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="64" fill="{INK}"/>{body}</svg>\n')
svg(bowed(96, 96, 320, 320, 64, 80), name="a-bowed-n")
# B: N over O. The O's sides are the N's stems, the bowed diagonal crosses its counter.
svg(bowed(96, 96, 320, 320, 64, 80), [ring(256, 256, 160, 100)], name="b-n-over-o")
# C: nested o, the way the studio nests P in D: a small o in the N's upper counter.
svg(bowed(96, 96, 320, 320, 64, 80), [ring(286, 164, 64, 32)], name="c-nested-o")
# D: N and O side by side, O as a stadium the height of the N.
svg(bowed(96, 96, 176, 320, 52, 64), [stadium(288, 96, 128, 320, 48)], name="d-n-o-side")
# E: N and O sharing a stem: the N's right stem is the O's (stadium's) left side, flattened.
svg(bowed(96, 96, 176, 320, 52, 64)[:1] + [bowed(96, 96, 176, 320, 52, 64)[2]], [stadium(220, 96, 196, 320, 52)], name="e-n-o-shared")
print("ok")
