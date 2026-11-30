"""Rebuild the Kenya outline used by the loader.

Source: Natural Earth 1:50m Admin 0 Countries (public domain),
https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_50m_admin_0_countries.geojson
Projection: plate carree (equirectangular), 60 SVG units per degree.
Kenya sits on the equator, so the horizontal stretch error is under 0.4 percent.
x = (lon - 33.8) * 60, y = (5.6 - lat) * 60
Usage: python3 tools/build-map.py path/to/ne_50m_admin_0_countries.geojson
Writes assets/kenya-outline.svg and prints the two path strings.
"""
import json, sys, os

S, L0, T0 = 60, 33.8, 5.6
def proj(lon, lat):
    return ((lon - L0) * S, (T0 - lat) * S)

src = sys.argv[1]
feat = next(f for f in json.load(open(src))["features"] if f["properties"].get("ISO_A3") == "KEN")
paths = []
for poly in sorted(feat["geometry"]["coordinates"], key=lambda p: -len(p[0])):
    ring = poly[0][:-1]
    if len(ring) > 50:  # start the mainland stroke at the far north west (Ilemi)
        i = max(range(len(ring)), key=lambda k: ring[k][1] - 0.3 * ring[k][0])
        ring = ring[i:] + ring[:i]
    ring = ring + [ring[0]]
    paths.append("M" + " ".join("%.1f %.1f" % proj(*p) for p in ring))
here = os.path.dirname(os.path.abspath(__file__))
mk = proj(37.31, -0.15)
svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 492 620">\n'
       '<!-- Kenya, Natural Earth 1:50m (public domain). Mount Kenya at %.1f,%.1f -->\n' % mk +
       "".join('<path d="%s" fill="none" stroke="#141413" stroke-width="3" stroke-linejoin="round"/>\n' % d for d in paths) +
       '<circle cx="%.1f" cy="%.1f" r="4" fill="#141413"/>\n</svg>\n' % mk)
open(os.path.join(here, "..", "assets", "kenya-outline.svg"), "w").write(svg)
print(json.dumps(paths))
