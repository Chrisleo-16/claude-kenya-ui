import sys, os
from playwright.sync_api import sync_playwright
out = sys.argv[1] if len(sys.argv) > 1 else "keyframes"
os.makedirs(out, exist_ok=True)
frames = [("1-map-drawing", 0.7), ("2-clawd-arrives", 1.4), ("3-climbing", 1.8), ("4-flag-planted", 2.62), ("5-curtain-lift", 3.4), ("6-hero-rising", 3.7)]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.path.expanduser("~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome"))
    for name, w, h in [("desktop", 1440, 900), ("mobile", 390, 844)]:
        errs = []
        for fn, t in frames:
            pg = b.new_page(viewport={"width": w, "height": h}, device_scale_factor=1 if w > 500 else 2)
            pg.on("pageerror", lambda e: errs.append(str(e)))
            pg.goto("http://localhost:8765/index.html?t=%s" % t); pg.wait_for_timeout(400)
            pg.screenshot(path=f"{out}/{fn}-{name}.png")
            pg.close()
        print(name, "errors:", errs)
    b.close()
