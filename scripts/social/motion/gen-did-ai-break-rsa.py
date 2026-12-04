#!/usr/bin/env python3
"""Write scripts/social/motion/did-ai-break-rsa.html: the LinkedIn motion
graphic for the RSA article. Positions come from the same estimate as
data/ml/factor-wall.yaml (scripts/ml/factor-wall.py), so the numbers match the
article's demo. Render it with scripts/social/render-motion.py.
"""
import math, sys
from pathlib import Path
OUT = Path(sys.argv[1]) if len(sys.argv) > 1 else Path("scripts/social/motion/did-ai-break-rsa.html")
RECS = [("RSA-100", 330, 1991), ("RSA-129", 426, 1994), ("RSA-155", 512, 1999), ("RSA-576", 576, 2003), ("RSA-640", 640, 2005),
        ("RSA-768", 768, 2009), ("RSA-240", 795, 2019), ("RSA-250", 829, 2020), ("RSA-260", 862, 2026), ("RSA-896", 896, 2026)]
C = (64 / 9) ** (1 / 3)
def lw(b):
    l = b * math.log(2); return C * l ** (1 / 3) * math.log(l) ** (2 / 3) / math.log(10)
base = lw(896)
X0, X1, Y0, Y1 = 300, 2120, -9.5, 11.8
L, R, T, B = 150, 960, 360, 880
X = lambda b: L + (b - X0) / (X1 - X0) * (R - L)
Y = lambda r: B - (r - Y0) / (Y1 - Y0) * (B - T)
S = round((B - T - 30) / (B - Y(0)), 3)          # start zoom: the records fill the plot
LOOP, POP, START = 10.0, 0.42, 0.6
ZOOM = START + POP * len(RECS) + 0.5
ZDUR = 2.2
DRAW = POP * len(RECS)
at = lambda b: START + (b - 330) / (896 - 330) * DRAW   # the curve reaches bits b at this time
solid = "M" + " L".join(f"{X(b):.1f},{Y(lw(b) - base):.1f}" for b in range(330, 897, 6))
dash = "M" + " L".join(f"{X(b):.1f},{Y(lw(b) - base):.1f}" for b in list(range(896, 2048, 12)) + [2048])
dots = "\n".join(f'<circle class="dot" cx="{X(b):.1f}" cy="{Y(lw(b) - base):.1f}" r="7" style="animation-delay:{at(b) - 0.15:.2f}s"/>' for i, (n, b, y) in enumerate(RECS))
nxt = lambda i: (ZOOM + 0.15) if i == len(RECS) - 1 else at(RECS[i + 1][1]) - 0.15
years = "\n".join(f'<g class="flash" style="animation-delay:{at(b) - 0.15:.2f}s;animation-duration:{nxt(i) - at(b) + 0.15:.2f}s"><text class="big" x="96" y="262">{y}</text><text class="sub" x="100" y="306">{n} factored · {b} bits</text></g>' for i, (n, b, y) in enumerate(RECS))
counts = "\n".join(f'<g class="flash" style="animation-delay:{ZOOM + 0.15 + i * 0.55:.2f}s;animation-duration:.55s"><text class="big" x="96" y="262">{c}</text></g>' for i, c in enumerate(["1,000×", "1 million×", "1 billion×"]))
FINAL = ZOOM + 0.15 + 3 * 0.55
tx, ty = X(2048), Y(lw(2048) - base)
grid = "\n".join(f'<line class="grid" x1="{L}" x2="{R + 600}" y1="{Y(k):.1f}" y2="{Y(k):.1f}"/>' for k in (-5, 0, 5, 10))
OUT.write_text(f'''<!DOCTYPE html>
<html><head><meta charset="utf-8">
<!-- LinkedIn motion graphic for /articles/did-ai-break-rsa/, written by gen-did-ai-break-rsa.py.
     One {LOOP:g} s pass in SVG + CSS, like the /misc card motifs. scripts/social/render-motion.py
     seeks every animation frame by frame and writes a GIF and an MP4. -->
<style>
html,body{{margin:0;background:#f6f1e6;}}
svg{{display:block;width:1080px;height:1080px;font-family:Inter,"Helvetica Neue",Arial,sans-serif;}}
.mono{{font-family:"JetBrains Mono",ui-monospace,Menlo,Consolas,monospace;}}
.kicker{{font:600 22px "JetBrains Mono",ui-monospace,Menlo,monospace;letter-spacing:.18em;fill:#1f7a3d;}}
.title{{font-weight:800;font-size:64px;fill:#18181b;}}
.big{{font:800 92px "JetBrains Mono",ui-monospace,Menlo,monospace;fill:#1f7a3d;}}
.sub{{font:500 26px "JetBrains Mono",ui-monospace,Menlo,monospace;fill:#52525b;}}
.axis{{stroke:#d6cfc0;stroke-width:2;}}
.grid{{stroke:#e6dfcf;stroke-width:2;vector-effect:non-scaling-stroke;}}
.curve{{fill:none;stroke:#1f7a3d;stroke-width:5;stroke-linecap:round;stroke-linejoin:round;vector-effect:non-scaling-stroke;}}
.dash{{fill:none;stroke:#1f7a3d;stroke-width:5;stroke-dasharray:14 12;stroke-linecap:round;vector-effect:non-scaling-stroke;}}
.dot{{fill:#1f7a3d;}}
.red{{fill:#dc2626;}}
.ring{{fill:none;stroke:#dc2626;stroke-width:6;vector-effect:non-scaling-stroke;}}
.foot{{font:600 24px "JetBrains Mono",ui-monospace,Menlo,monospace;fill:#1f7a3d;}}
.note{{font-size:30px;font-weight:600;fill:#27272a;}}
/* One pass each; the renderer seeks, so every frame is exact. */
.flash{{opacity:0;animation:flash 1s steps(1) forwards;}}
@keyframes flash{{0%{{opacity:1;}}100%{{opacity:0;}}}}
.dot{{opacity:0;transform-box:fill-box;transform-origin:center;animation:pop .5s ease-out both;}}
@keyframes pop{{0%{{opacity:0;transform:scale(0);}}60%{{opacity:1;transform:scale(1.6);}}100%{{opacity:1;transform:scale(1);}}}}
.solid{{vector-effect:none;stroke-dasharray:1 1;animation:draw {DRAW:.2f}s linear {START:.2f}s both;}}
@keyframes draw{{0%{{stroke-dashoffset:1;}}100%{{stroke-dashoffset:0;}}}}
.zoom{{transform-box:view-box;transform-origin:{L}px {B}px;animation:zoom {ZDUR}s cubic-bezier(.65,0,.35,1) {ZOOM:.2f}s both;}}
@keyframes zoom{{0%{{transform:scale({S});}}100%{{transform:scale(1);}}}}
.later{{opacity:0;animation:fadein .9s ease-out {ZOOM + 0.2:.2f}s forwards;}}
.ring{{transform-box:fill-box;transform-origin:center;animation:pulse 1.1s ease-in-out {ZOOM + ZDUR:.2f}s 3 both;}}
@keyframes pulse{{0%,100%{{transform:scale(1);}}50%{{transform:scale(1.4);}}}}
.tlabel{{opacity:0;animation:fadein .5s ease-out {ZOOM + ZDUR - 0.3:.2f}s forwards;}}
.final{{opacity:0;transform-box:fill-box;transform-origin:left center;animation:slam .45s cubic-bezier(.2,.9,.3,1.3) {FINAL:.2f}s forwards;}}
@keyframes slam{{0%{{opacity:0;transform:scale(1.6);}}100%{{opacity:1;transform:scale(1);}}}}
.note{{opacity:0;animation:fadein .6s ease-out {ZOOM + ZDUR + 0.3:.2f}s forwards;}}
@keyframes fadein{{0%{{opacity:0;}}100%{{opacity:1;}}}}
.all{{animation:fadeout .4s ease-in {LOOP - 0.4:.2f}s both;}}
@keyframes fadeout{{0%{{opacity:1;}}100%{{opacity:0;}}}}
</style></head><body>
<svg viewBox="0 0 1080 1080" xmlns="http://www.w3.org/2000/svg">
<rect width="1080" height="1080" fill="#f6f1e6"/>
<g class="all">
<text class="kicker" x="96" y="96">THE RSA PANIC · NOVEMBER 2026</text>
<text class="title" x="96" y="172">Did AI break RSA?</text>
{years}
{counts}
<g class="final"><text class="big" x="96" y="262">≈35 billion×</text><text class="sub" x="100" y="306">the record's work, to factor RSA-2048</text></g>
<clipPath id="plot"><rect x="{L - 20}" y="{T - 30}" width="{R - L + 60}" height="{B - T + 48}"/></clipPath>
<g clip-path="url(#plot)"><g class="zoom">
{grid}
<path class="curve solid" d="{solid}" pathLength="1"/>
<g class="later"><path class="dash" d="{dash}"/></g>
{dots}
<circle class="ring" cx="{tx:.1f}" cy="{ty:.1f}" r="20"/><circle class="red" cx="{tx:.1f}" cy="{ty:.1f}" r="7"/>
</g></g>
<line class="axis" x1="{L}" y1="{B}" x2="{R}" y2="{B}"/>
<text class="tlabel mono red" x="{tx - 34:.1f}" y="{ty + 10:.1f}" text-anchor="end" font-size="30" font-weight="800">RSA-2048 · not factored</text>
<text class="note" x="96" y="962">≈500 million years on the 2,048 GPUs that set the record</text>
<text class="foot" x="96" y="1022">wrightfunctions.com</text>
<text class="mono" x="984" y="1022" text-anchor="end" font-size="22" fill="#71717a">standard number-field-sieve estimate</text>
</g>
</svg></body></html>
''')
print(f"wrote {OUT} (start zoom {S}, zoom at {ZOOM:.1f}s)")
