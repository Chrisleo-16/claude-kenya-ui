"""Skating Clawd loader captures for round 2: sign-in and sign-up buttons mid-load (dark and light,
1440 and 390), the /states demo, the route loading screen (PageSkeleton, as rendered by every
loading.tsx), two short loop recordings (in a button, and on a page load), and a reduced
motion check. Usage: python3 scripts/skate-shoot.py [BASE]"""
import sys, os, glob, shutil, subprocess, time
from PIL import Image
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3107"
OUT = os.environ.get("CCK_LOADER_OUT", "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/round2/loader")
os.makedirs(OUT, exist_ok=True)
def theme_init(theme): return f"try{{localStorage.setItem('cck-theme','{theme}')}}catch(e){{}}"

def ffmpeg(src, out, crop, start=0.8):
    x, y, w, h = [int(v) for v in crop]; w -= w % 2; h -= h % 2
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", str(start), "-i", src, "-vf", f"crop={w}:{h}:{x}:{y}", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out], check=True)

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    for theme in ("dark", "light"):
        for w, h, tag in [(1440, 900, "1440"), (390, 844, "390")]:
            ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2, is_mobile=tag == "390", has_touch=tag == "390")
            ctx.add_init_script(theme_init(theme)); pg = ctx.new_page()
            # Sign in: fill, then hold the server action so the button stays mid-load.
            pg.goto(f"{BASE}/login?intro=off", wait_until="networkidle"); pg.wait_for_timeout(500)
            pg.fill("input[name=email]", "builder@example.com"); pg.fill("input[name=password]", "longenough1")
            btn = pg.locator("form button[type=submit]").first; btn.scroll_into_view_if_needed(); pg.wait_for_timeout(200)
            before = btn.bounding_box()["width"]
            btn.click(); pg.wait_for_timeout(420)
            r = pg.evaluate("(() => { const b = document.querySelector('form button[type=submit]').getBoundingClientRect(); return [b.x, b.y, b.width, b.height]; })()")
            shot = f"{OUT}/signin-button-mid-load-{theme}-{tag}.png"; pg.screenshot(path=shot)
            Image.open(shot).crop(tuple(int(v * 2) for v in (r[0] - 24, r[1] - 24, r[0] + r[2] + 24, r[1] + r[3] + 24))).save(f"{OUT}/signin-button-mid-load-closeup-{theme}-{tag}.png")
            print(theme, tag, "sign-in width before/during", before, r[2])
            pg.goto(f"{BASE}/signup?intro=off", wait_until="networkidle"); pg.wait_for_timeout(500)
            pg.fill("input[name=name]", "Test Builder"); pg.fill("input[name=email]", "builder@example.com"); pg.fill("input[name=password]", "Longenough1!")
            boxes = pg.locator("form input[type=checkbox]")
            for i in range(boxes.count()):
                try: boxes.nth(i).check(force=True)
                except Exception: pass
            btn = pg.locator("form button[type=submit]").first; btn.scroll_into_view_if_needed(); pg.wait_for_timeout(200)
            btn.click(); pg.wait_for_timeout(420)
            bb = btn.bounding_box()
            pg.screenshot(path=f"{OUT}/signup-button-mid-load-closeup-{theme}-{tag}.png", clip={"x": bb["x"] - 24, "y": bb["y"] - 24, "width": bb["width"] + 48, "height": bb["height"] + 48})
            ctx.close()
        ctx = b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2); ctx.add_init_script(theme_init(theme)); pg = ctx.new_page()
        pg.goto(f"{BASE}/states?intro=off", wait_until="networkidle"); pg.wait_for_timeout(600)
        pg.locator("[data-loader-demo]").scroll_into_view_if_needed(); pg.evaluate("scrollBy(0,-140)"); pg.wait_for_timeout(700)
        pg.screenshot(path=f"{OUT}/states-demo-{theme}-1440.png")
        el = pg.locator("[data-loader-demo] > div").nth(2); el.screenshot(path=f"{OUT}/skating-clawd-large-{theme}.png")
        pg.evaluate("(() => { const e = document.querySelector('[data-page-skeleton-demo]'); scrollTo(0, e.getBoundingClientRect().top + scrollY - 96); })()"); pg.wait_for_timeout(600)
        pg.screenshot(path=f"{OUT}/page-load-skeleton-{theme}-1440.png")
        ctx.close()

    vdir = "/tmp/skate-video"
    # Recording 1: in a button (the /states sign-in button and submit button while loading), dark.
    shutil.rmtree(vdir, ignore_errors=True)
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, record_video_dir=vdir, record_video_size={"width": 1440, "height": 900}); pg = ctx.new_page()
    pg.goto(f"{BASE}/states?intro=off", wait_until="networkidle")
    pg.locator("[data-loader-demo]").scroll_into_view_if_needed(); pg.evaluate("scrollBy(0,-140)")
    a = pg.locator("[data-loader-demo]").bounding_box(); c = pg.locator("[data-loader-buttons]").bounding_box()
    pg.wait_for_timeout(7000); ctx.close()
    ffmpeg(glob.glob(f"{vdir}/*.webm")[0], f"{OUT}/skating-clawd-button-loop.mp4", (a["x"] - 16, a["y"] - 16, a["width"] + 32, c["y"] + c["height"] - a["y"] + 32), start=1.5)
    # Recording 2: the route loading screen (PageSkeleton, the component every loading.tsx renders), dark.
    shutil.rmtree(vdir, ignore_errors=True)
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, record_video_dir=vdir, record_video_size={"width": 1440, "height": 900}); pg = ctx.new_page()
    pg.goto(f"{BASE}/states?intro=off", wait_until="networkidle")
    pg.evaluate("(() => { const e = document.querySelector('[data-page-skeleton-demo]'); scrollTo(0, e.getBoundingClientRect().top + scrollY - 96); })()"); pg.wait_for_timeout(300)
    bx = pg.locator("[data-page-skeleton-demo]").bounding_box(); pg.wait_for_timeout(7000); ctx.close()
    ffmpeg(glob.glob(f"{vdir}/*.webm")[0], f"{OUT}/skating-clawd-page-load-loop.mp4", (bx["x"], bx["y"], bx["width"], 480), start=1.5)
    # Reduced motion: Clawd stands still; only the label pulses.
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2, reduced_motion="reduce"); pg = ctx.new_page()
    pg.goto(f"{BASE}/states?intro=off", wait_until="networkidle"); pg.locator("[data-loader-demo]").scroll_into_view_if_needed(); pg.wait_for_timeout(400)
    q = "(s) => { const e = document.querySelector(s); const c = getComputedStyle(e); return c.animationName + ' | ' + c.transform; }"
    print("reduced ride:", pg.evaluate(q, ".cck-skate-ride"), " label:", pg.evaluate(q, ".cck-think-label"))
    pg.locator("[data-loader-demo]").screenshot(path=f"{OUT}/reduced-motion-1440.png")
    ctx.close()
    ctx = b.new_context(viewport={"width": 1440, "height": 900}); pg = ctx.new_page()
    pg.goto(f"{BASE}/states?intro=off", wait_until="networkidle")
    print("full ride:", pg.evaluate(q, ".cck-skate-ride"))
    ctx.close(); b.close()
print("done")
