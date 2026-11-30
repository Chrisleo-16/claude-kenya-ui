"""Before and after crops for each round 6 fix. Usage: fix-shots.py BASE before|after"""
import os, sys
from playwright.sync_api import sync_playwright
BASE, TAG = sys.argv[1], sys.argv[2]
OUT = "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/round6/audit/fixes"
os.makedirs(OUT, exist_ok=True)
SHOTS = [
    ("01-resources-cards", "/resources", "dark", 1024, "main ol"),
    ("02-resources-cards", "/resources", "light", 1024, "main ol"),
    ("03-resources-cards", "/resources", "dark", 390, "main ol"),
    ("04-footer-subscribe-wordmark", "/about", "dark", 1440, "footer"),
    ("05-footer-wordmark", "/about", "light", 1440, "footer"),
    ("06-cta-band-join-us", "/about", "dark", 1440, "section.bg-clay >> nth=-1"),
    ("07-events-chips-calendar", "/events", "dark", 1440, "aside"),
    ("08-events-filters", "/events", "dark", 1440, "[role=group] >> nth=0"),
    ("09-join-welcome", "/join", "dark", 390, "main section >> nth=0"),
    ("10-home-county-maps", "/", "dark", 1024, "#counties"),
    ("11-gallery-captions", "/gallery", "light", 390, "main button >> nth=0"),
    ("12-showcase-chip", "/showcase", "dark", 1440, "main ul.grid > li >> nth=0"),
    ("13-header-wordmark", "/about", "dark", 1440, "[data-site-header]"),
    ("14-manifesto-welcome", "/", "dark", 1440, "svg[aria-label^=Welcome]"),
    ("15-impact-lab-champion", "/impact-lab/build-day-2026-09", "dark", 1440, "div.bg-clay >> nth=0"),
    ("16-guide-next", "/resources/getting-started", "dark", 1440, "a.bg-clay >> nth=-1"),
    ("17-dashboard-featured", "/dashboard", "dark", 1440, "main a.bg-clay >> nth=0"),
]
ONLY = os.environ.get("FIX_ONLY")
if ONLY: SHOTS = [x for x in SHOTS if x[0].split("-")[0] in ONLY.split(",")]
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    for name, route, mode, w, sel in SHOTS:
        h = {1440: 900, 1024: 683, 390: 844}[w]; mob = w < 640
        ctx = b.new_context(viewport={"width": w, "height": h}, is_mobile=mob, has_touch=mob)
        ctx.add_init_script(f"try{{localStorage.setItem('cck-theme','{mode}')}}catch(e){{}}")
        pg = ctx.new_page()
        try:
            pg.goto(f"{BASE}{route}?intro=off", wait_until="networkidle", timeout=60000); pg.wait_for_timeout(1200)
            total = pg.evaluate("document.documentElement.scrollHeight"); y = 0
            while y < total: y += h * 0.5; pg.evaluate(f"scrollTo(0,{int(y)})"); pg.wait_for_timeout(150)
            loc = pg.locator(sel).first
            loc.scroll_into_view_if_needed(); pg.wait_for_timeout(1500)
            sw = pg.evaluate("document.documentElement.scrollWidth - innerWidth")
            loc.screenshot(path=f"{OUT}/{name}-{mode}-{w}-{TAG}.png", timeout=30000)
            print(name, "ok", "overflowX", sw, flush=True)
        except Exception as ex:
            print(name, "ERR", str(ex)[:160], flush=True)
        ctx.close()
    b.close()
