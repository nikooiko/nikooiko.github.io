import sys, pathlib, importlib.util
sys.argv=["x","/tmp/claude-0/s/766662957456/scratchpad/r4-review/_junk"]
src=open("/tmp/claude-0/s/766662957456/scratchpad/no2.py").read().split("for k, (solid")[0]
g={}; exec(src,g)
rect,disc,ring,rrect,BOWED,svg,INK,PAPER=[g[k] for k in "rect disc ring rrect BOWED svg INK PAPER".split()]
out=pathlib.Path("/tmp/claude-0/s/766662957456/scratchpad/r4-review")
S=[rect(96,96,64,320),rect(352,96,64,320),BOWED]
V={}
V["fused-a"]=(S,[],[ring(272,176,80,50)])
V["fused-b"]=(S,[disc(272,176,46)],[disc(272,176,80)])
# o punched: solid disc merges into stem/top/bow, counter larger
V["fused-c"]=(S,[disc(268,180,52)],[disc(268,180,84)])
# shared stem refined: heavier bow, stems 64
V["stem-a"]=([rect(96,96,64,320),"M96 96H168A180 300 0 0 0 276 352V416A236 330 0 0 1 96 96Z"],[],[rrect(212,96,204,320,102)+" "+rrect(276,160,76,192,38)])
for k,(s,c,x) in V.items():
    (out/f"{k}.svg").write_text(svg(k,s,c,x,INK,PAPER,True)); (out/f"{k}-light.svg").write_text(svg(k,s,c,x,PAPER,INK,True))
