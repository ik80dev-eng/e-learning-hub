# R-101: ikony PWA (apps/wspolne/ikony/). Uruchomienie: python3 tools/ikony-pwa.py apps/wspolne/ikony  (wymaga Pillow)
import sys
from PIL import Image, ImageDraw
out = sys.argv[1]
def ikona(n, path):
    S = n * 4  # rysuję 4x większą i zmniejszam (gładkie krawędzie)
    im = Image.new("RGB", (S, S), "#1F7AE0")
    d = ImageDraw.Draw(im)
    u = S / 100  # jednostka: 1% boku; treść w strefie bezpiecznej (środkowe 80%) dla ikon „maskable”
    # klocek: dwa wypustki + korpus
    green, dark, light = "#2BA84A", "#1D7A35", "#5BD178"
    for cx in (36, 64):
        d.rounded_rectangle([ (cx-9)*u, 30*u, (cx+9)*u, 42*u ], radius=3*u, fill=green, outline=dark, width=int(1.6*u))
        d.rectangle([ (cx-6)*u, 32*u, (cx-3)*u, 35*u ], fill=light)
    d.rounded_rectangle([ 22*u, 40*u, 78*u, 70*u ], radius=4*u, fill=green, outline=dark, width=int(1.6*u))
    d.rectangle([ 26*u, 44*u, 32*u, 47*u ], fill=light)
    # gwiazdka-ptaszek „zrobione” na klocku
    d.line([ (38*u, 55*u), (47*u, 63*u), (63*u, 47*u) ], fill="#FFFFFF", width=int(5*u), joint="curve")
    im.resize((n, n), Image.LANCZOS).save(path)
for n in (192, 512):
    ikona(n, f"{out}/ikona-{n}.png")
