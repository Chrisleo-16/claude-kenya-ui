"""Dark (default) captures of home, auth pages and events at 1440 and 390, light-versus-dark
comparisons, the /join page after the proverb removal, and dark checks of posters, flags,
the Season section and the Clawd loader. Usage: python3 scripts/dark-shoot.py BASE"""
import sys, os
from PIL import Image, ImageDraw, ImageFont
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3107"
ROOT = "/workspace/claude-kenya-ui/redesign-screenshots/summit-season"
D = f"{ROOT}/dark"; os.makedirs(D, exist_ok=True)
PAGES = [("home", "/"), ("login", "/login"), ("signup", "/signup"), ("forgot-password", "/forgot-password"), ("reset-password", "/reset-password"), ("verify-email", "/verify-email"), ("events", "/events"), ("join", "/join")]
SIZES = [(1440, 900, "1440", False), (390, 844, "390", True)]
def ctx_for(b, w, h, mobile, theme):
    c = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1 if not mobile else 2, is_mobile=mobile, has_touch=mobile)
    if theme == "light":
        c.add_init_script("try{localStorage.setItem('cck-theme','light')}catch(e){}")
    return c
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    for theme in ("dark", "light"):
        for w, h, tag, mobile in SIZES:
            c = ctx_for(b, w, h, mobile, theme); pg = c.new_page()
            for name, path in PAGES:
                pg.goto(f"{BASE}{path}?intro=off", wait_until="networkidle"); pg.wait_for_timeout(900)
                assert pg.evaluate("document.documentElement.classList.contains('dark')") == (theme == "dark"), (theme, name)
                out = f"{D}/{theme}-{name}-{tag}.png" if theme == "dark" else f"/tmp/light-{name}-{tag}.png"
                pg.screenshot(path=out)
            if theme == "dark":
                # Season section, posters and flags in dark.
                pg.goto(f"{BASE}/?intro=off", wait_until="networkidle"); pg.wait_for_timeout(800)
                for sel, n in [("#season-title", "season"), ("#roles-title", "roles"), ("#players-title", "players"), ("footer", "footer-flag")]:
                    pg.evaluate(f"(() => {{ const e=document.querySelector('{sel}'); scrollTo(0, e.getBoundingClientRect().top + scrollY - 120); }})()"); pg.wait_for_timeout(1500)
                    pg.screenshot(path=f"{D}/dark-home-{n}-{tag}.png")
            c.close()
    # Clawd loader in dark, frozen just after the flag is planted.
    c = b.new_context(viewport={"width": 1440, "height": 900}); pg = c.new_page()
    pg.goto(f"{BASE}/?intro-t=2.8", wait_until="load"); pg.wait_for_timeout(2500)
    pg.screenshot(path=f"{D}/dark-clawd-loader-1440.png"); c.close()
    # No-flash check: the class is on <html> in the very first HTML response.
    c = b.new_context(java_script_enabled=False); pg = c.new_page()
    pg.goto(f"{BASE}/?intro=off"); print("no-JS html class has dark:", "dark" in (pg.evaluate("document.documentElement.className") if False else pg.content()[:400]))
    c.close(); b.close()
# Light versus dark comparisons.
F = ImageFont.truetype("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", 26) if os.path.exists("/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf") else ImageFont.load_default()
for name in ["home", "login", "events"]:
    for tag, (W, H) in [("1440", (1440, 900)), ("390", (390, 844))]:
        a = Image.open(f"/tmp/light-{name}-{tag}.png").convert("RGB").resize((W, H)); d = Image.open(f"{D}/dark-{name}-{tag}.png").convert("RGB").resize((W, H))
        out = Image.new("RGB", (W * 2 + 24, H + 60), (31, 30, 29)); out.paste(a, (0, 60)); out.paste(d, (W + 24, 60))
        dr = ImageDraw.Draw(out); dr.text((16, 16), "Light (toggle)", fill=(250, 249, 245), font=F); dr.text((W + 40, 16), "Dark (default)", fill=(217, 119, 87), font=F)
        out.save(f"{D}/light-vs-dark-{name}-{tag}.png", optimize=True)
os.makedirs(f"{ROOT}/join", exist_ok=True)
import shutil
for tag in ("1440", "390"):
    shutil.copy(f"{D}/dark-join-{tag}.png", f"{ROOT}/join/join-after-proverb-removed-{tag}.png")
print("ok")
