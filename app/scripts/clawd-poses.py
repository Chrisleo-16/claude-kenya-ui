"""Clawd poses drawn for the county scenes, in the clawdicons pixel style (24 x 15 body grid, crisp
rectangles, the eye cut-outs kept). Clawd is from clawdicons (MIT); the props are drawn by us.
Writes public/scenes/poses/*.svg. Imported by scripts/clawd-scenes.py."""
import os
CLAY = "#D97757"; INK = "#1E1E20"
TORSO = "M3 0h18v12.079H3z"
LEGS = "M4.487 12.079H6V15H4.487zM7.488 12.079H9V15H7.488zM15 12.079h1.513V15H15zM18 12.079h1.513V15H18z"
ARM_L = "M0 5.95h3v3.1H0z"; ARM_R = "M21 5.95h3v3.1h-3z"
EYES = "M6 3.102h1.488v2.847H6zM16.51 3.102H18v2.847h-1.49z"

def body(fill=CLAY, arms=True, legs=True, eyes_cut=True):
    d = TORSO + (LEGS if legs else "") + ((ARM_L + ARM_R) if arms else "")
    # Eye holes are cut out (evenodd), as in clawdicons, so the scene shows through them.
    return f'<path fill="{fill}" fill-rule="evenodd" d="{d}{EYES if eyes_cut else ""}"/>'

def svg(vb, inner): return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" shape-rendering="crispEdges">{inner}</svg>'

def binoculars():
    # Arms bent up to hold a pair of binoculars over the eyes, lenses towards the viewer.
    arms = f'<path fill="{CLAY}" d="M0.6 2.4h4v3.4h-4zM0.6 5.8h2.4v2.2H0.6zM19.4 2.4h4v3.4h-4zM21 5.8h2.4v2.2H21z"/>'
    bino = (f'<path fill="{INK}" d="M4.3 1.2h4.8v5.4H4.3zM14.9 1.2h4.8v5.4h-4.8zM9.1 2.6h5.8v2.2H9.1z"/>'
            '<path fill="#34556E" d="M5.1 2.0h3.2v3.6H5.1zM15.7 2.0h3.2v3.6h-3.2z"/>'
            '<path fill="#BFD6E6" d="M5.5 2.4h1.1v1.1H5.5zM16.1 2.4h1.1v1.1h-1.1z" opacity="0.85"/>')
    return svg("-1 -1 26 17", body(arms=False, eyes_cut=False) + arms + bino)

def fishing(fill=INK, rod=True):
    # Seated in a boat (legs hidden by the hull), right arm forward holding a rod; line drops to the water.
    arm = f'<path fill="{fill}" d="M21 5.2h3.4v2.2H21zM23.4 3.6h1.8v3.8h-1.8z"/>'
    rodp = (f'<path d="M24.3 5.6 L44 -15" stroke="{fill}" stroke-width="0.42" fill="none" shape-rendering="geometricPrecision"/>'
           f'<path d="M44 -15 Q46.5 2 47 23" stroke="{fill}" stroke-width="0.14" fill="none" shape-rendering="geometricPrecision" opacity="0.9"/>')
    if not rod:
        return svg("-1 -1 27 14", body(fill=fill, legs=False, arms=False) + f'<path fill="{fill}" d="{ARM_L}"/>' + arm)
    return svg("-1 -16 50 40", body(fill=fill, legs=False, arms=False) + f'<path fill="{fill}" d="{ARM_L}"/>' + arm + rodp)

def skiing():
    # Side-on run to the right: leaning back, both arms forward to a tow handle, one ski under the legs.
    lean = '<g transform="translate(0 15) skewX(11) translate(0 -15)">' + body(arms=False) + \
           f'<path fill="{CLAY}" d="M21 5.4h5.6v2.2H21zM0 6.2h3v2.6H0z"/>' + \
           f'<path fill="{INK}" d="M26.2 4.2h1.2v4.6h-1.2z"/></g>'
    ski = f'<path fill="{INK}" d="M-3 15.2h29v1.1H-3zM25.4 14.0h1.6v1.4h-1.6zM26.6 13.1h1.3v1.2h-1.3z"/>'
    return svg("-6 -3 37 21", lean + ski)

POSES = {"binoculars": binoculars, "fishing": fishing, "skiing": skiing}
if __name__ == "__main__":
    os.makedirs("public/scenes/poses", exist_ok=True)
    for k, f in POSES.items():
        open(f"public/scenes/poses/clawd-{k}.svg", "w").write(f())
    print("ok")
