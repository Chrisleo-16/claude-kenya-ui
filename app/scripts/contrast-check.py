"""WCAG contrast for the main dark-theme text pairs. Usage: python3 scripts/contrast-check.py"""
def lum(h):
    h = h.lstrip("#"); c = [int(h[i:i+2], 16) / 255 for i in (0, 2, 4)]
    c = [x / 12.92 if x <= 0.03928 else ((x + 0.055) / 1.055) ** 2.4 for x in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
def ratio(a, b):
    la, lb = sorted([lum(a), lum(b)], reverse=True); return (la + 0.05) / (lb + 0.05)
pairs = [("text #FAF9F5", "#faf9f5"), ("soft #C2C0B6", "#c2c0b6"), ("muted #A9A79E", "#a9a79e"), ("faint #9C9A92", "#9c9a92"), ("clay text #E6906F", "#e6906f"), ("loader label #C2C0B6", "#c2c0b6")]
bgs = [("page #262624", "#262624"), ("card #30302E", "#30302e"), ("deep #1F1E1D", "#1f1e1d")]
bad = 0
for bn, b in bgs:
    for tn, t in pairs:
        r = ratio(t, b); ok = r >= 4.5; bad += not ok
        print(f"{tn:22} on {bn:14} {r:5.2f} {'AA' if ok else 'FAIL'}")
for n, f, b in [("button #141413 on #D97757", "#141413", "#d97757"), ("button #141413 on #C96442", "#141413", "#c96442"), ("button #30302E on #FAF9F5", "#30302e", "#faf9f5")]:
    r = ratio(f, b); bad += r < 4.5; print(f"{n:40} {r:5.2f} {'AA' if r >= 4.5 else 'FAIL'}")
print("failures:", bad)
