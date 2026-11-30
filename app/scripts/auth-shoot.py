"""Auth screens without the site footer: full-page shots of every auth route at 1440 and 390 in
dark and light, plus a check that no footer, bead band or next-meetup ticket renders and that
the auth split fills the first screen. Usage: python3 scripts/auth-shoot.py [BASE]"""
import sys, os
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3107"
OUT = "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/round3/auth-no-footer"
os.makedirs(OUT, exist_ok=True)
ROUTES = ["login", "signup", "forgot-password", "reset-password", "verify-email"]
CHECK = """(() => { const s = document.querySelector('main section'); const r = s.getBoundingClientRect();
  return { footer: document.querySelectorAll('footer').length, ticket: document.querySelectorAll('[data-hidden][class*="fixed"]').length,
    mainTop: Math.round(document.querySelector('main').getBoundingClientRect().top), shellBottom: Math.round(r.bottom + scrollY),
    docHeight: document.documentElement.scrollHeight, viewport: innerHeight }; })()"""
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    for theme in ("dark", "light"):
        for w, h, tag in [(1440, 900, "1440"), (390, 844, "390")]:
            ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1 if tag == "1440" else 2, is_mobile=tag == "390", has_touch=tag == "390")
            ctx.add_init_script(f"try{{localStorage.setItem('cck-theme','{theme}')}}catch(e){{}}"); pg = ctx.new_page()
            for r in ROUTES:
                pg.goto(f"{BASE}/{r}?intro=off", wait_until="networkidle"); pg.wait_for_timeout(500)
                print(theme, tag, r, pg.evaluate(CHECK))
                pg.screenshot(path=f"{OUT}/{r}-{theme}-{tag}.png", full_page=True)
            ctx.close()
    # A short laptop screen, to check the card never crowds.
    ctx = b.new_context(viewport={"width": 1280, "height": 680}); pg = ctx.new_page()
    pg.goto(f"{BASE}/signup?intro=off", wait_until="networkidle"); pg.wait_for_timeout(500)
    print("short 1280x680 signup", pg.evaluate(CHECK)); pg.screenshot(path=f"{OUT}/signup-dark-1280x680.png", full_page=True)
    pg.goto(f"{BASE}/events?intro=off", wait_until="networkidle"); print("events still has footer:", pg.locator("footer").count())
    ctx.close(); b.close()
