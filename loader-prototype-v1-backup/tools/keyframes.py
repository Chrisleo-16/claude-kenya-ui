import sys, os
from playwright.sync_api import sync_playwright
out = sys.argv[1] if len(sys.argv) > 1 else "keyframes"
os.makedirs(out, exist_ok=True)
frames = [("1-map-drawing", 0.7), ("2-map-done-mountain", 1.3), ("3-climbing", 1.85), ("4-flag-planted", 2.6), ("5-reveal", 3.15)]
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=os.path.expanduser("~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome"))
    for name, w, h in [("desktop", 1440, 900), ("mobile", 390, 844)]:
        pg = b.new_page(viewport={"width": w, "height": h}, device_scale_factor=1 if w > 500 else 2)
        errs = []
        pg.on("pageerror", lambda e: errs.append(str(e)))
        for fn, t in frames:
            pg.goto("http://localhost:8765/index.html?t=%s" % t); pg.wait_for_timeout(150)
            pg.screenshot(path=f"{out}/{fn}-{name}.png")
        print(name, "errors:", errs)
    b.close()
