"""Screenshot the auth pages at 1440 and 390. Usage: auth-shoot.py BASE PREFIX"""
import sys
from playwright.sync_api import sync_playwright
BASE, PREFIX = sys.argv[1], sys.argv[2]
OUT = "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/auth"
PAGES = ["signup", "join", "login", "forgot-password", "reset-password", "verify-email"]
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    for w, h in [(1440, 900), (390, 844)]:
        ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1 if w > 500 else 2)
        pg = ctx.new_page()
        for path in PAGES:
            r = pg.goto(f"{BASE}/{path}?intro=off", wait_until="load")
            pg.wait_for_timeout(900)
            pg.screenshot(path=f"{OUT}/{PREFIX}-{path}-{w}.png", full_page=(w < 500))
            print(path, w, r.status if r else None)
        ctx.close()
    b.close()
