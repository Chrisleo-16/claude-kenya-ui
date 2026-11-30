"""/events round 2 fixes: the calendar fills its card (no sideways scroll, seven even columns,
square day cells) and the sticky month bar. Calendar close-ups at 1440, 1280, 1024 and 390 in
dark and light, plus mid-scroll shots with a month bar stuck under the navbar."""
import sys
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3107"
OUT = "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/round2"
JS_CAL = """(() => { const c = document.querySelector('[aria-label="Event calendar"]'); const card = c.parentElement;
  const cells = [...c.querySelectorAll('tbody tr:nth-child(2) td')].map(td => Math.round(td.getBoundingClientRect().width * 10) / 10);
  const btn = c.querySelector('tbody td button, tbody td span[role=button], tbody td [data-slot=cell-button]'); const b = btn ? btn.getBoundingClientRect() : null;
  const scrollers = [c, ...c.querySelectorAll('*')].filter(e => e.clientWidth > 1 && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).overflowX !== 'visible').length;
  return { card: Math.round(card.getBoundingClientRect().width), cal: Math.round(c.getBoundingClientRect().width), cells, button: b && [Math.round(b.width), Math.round(b.height)], sideScrollers: scrollers }; })()"""
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    for theme in ("dark", "light"):
        for w in (1440, 1280, 1024, 390):
            ctx = b.new_context(viewport={"width": w, "height": 900 if w > 390 else 844}, device_scale_factor=2, is_mobile=w == 390, has_touch=w == 390)
            ctx.add_init_script(f"try{{localStorage.setItem('cck-theme','{theme}')}}catch(e){{}}"); pg = ctx.new_page()
            pg.goto(f"{BASE}/events?intro=off", wait_until="networkidle"); pg.wait_for_timeout(500)
            cal = pg.locator('[aria-label="Event calendar"]'); card = cal.locator("xpath=..")
            card.scroll_into_view_if_needed(); pg.wait_for_timeout(400)
            print(theme, w, pg.evaluate(JS_CAL))
            card.screenshot(path=f"{OUT}/events-calendar-{theme}-{w}.png")
            if w in (1440, 390):
                # Mid-scroll: put the second month's rows under the navbar so its bar is stuck.
                y = pg.evaluate("(() => { const h = document.querySelectorAll('[data-month-bar]'); const t = h[1] || h[0]; return t.getBoundingClientRect().top + scrollY + 260; })()")
                pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(700)
                stuck = pg.evaluate("(() => [...document.querySelectorAll('[data-month-bar]')].map(h => [h.textContent, Math.round(h.getBoundingClientRect().top)]))()")
                print("   month bars (text, top):", stuck)
                pg.screenshot(path=f"{OUT}/events-sticky-month-{theme}-{w}.png")
            ctx.close()
    b.close()
