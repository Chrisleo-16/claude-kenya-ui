"""Home, where the removed 'The 2026 season' section used to sit: stats flowing into the people section."""
import sys
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3107"
OUT = "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/round2"
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    for theme in ("dark", "light"):
        for w, h, tag in [(1440, 900, "1440"), (390, 844, "390")]:
            ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1 if tag == "1440" else 2)
            ctx.add_init_script(f"try{{localStorage.setItem('cck-theme','{theme}')}}catch(e){{}}"); pg = ctx.new_page()
            pg.goto(f"{BASE}/?intro=off", wait_until="networkidle")
            for y in range(0, 12000, 600): pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(60)
            # Viewport shot with the stats band ending a third of the way down, people below it.
            bottom = pg.evaluate("(() => { const s = document.querySelector('section[aria-label=\"The community in numbers\"]'); const r = s.getBoundingClientRect(); return r.bottom + scrollY; })()")
            pg.evaluate(f"scrollTo(0,{bottom} - innerHeight * 0.35)"); pg.wait_for_timeout(1500)
            pg.screenshot(path=f"{OUT}/home-season-removed-{theme}-{tag}.png")
            print(theme, tag, "season-title present:", pg.locator("#season-title").count(), "'Shipping something' present:", pg.get_by_text("Shipping something").count())
            ctx.close()
    b.close()
