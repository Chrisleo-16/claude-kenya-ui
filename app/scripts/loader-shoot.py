"""ClaudeThinking captures: sign-in and sign-up buttons mid-load, the /states demo, a route
loading screen, and a short recording of the loader. Usage: python3 scripts/loader-shoot.py BASE"""
import sys, os, glob, shutil, subprocess
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3107"
OUT = os.environ.get("CCK_LOADER_OUT", "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/loader")
os.makedirs(OUT, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    for w, h, tag in [(1440, 900, "1440"), (390, 844, "390")]:
        ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2, is_mobile=tag == "390", has_touch=tag == "390")
        pg = ctx.new_page()
        pg.goto(f"{BASE}/login?intro=off", wait_until="networkidle"); pg.wait_for_timeout(600)
        btn = pg.locator("form button[type=submit]").first
        pg.fill("input[name=email]", "builder@example.com"); pg.fill("input[name=password]", "longenough1")
        btn.scroll_into_view_if_needed(); pg.wait_for_timeout(200)
        bb = btn.bounding_box(); width_before = bb["width"]
        btn.click(); pg.wait_for_timeout(260)
        bb = btn.bounding_box() or bb
        width_during = pg.evaluate("document.querySelector('form button[type=submit]').getBoundingClientRect().width")
        r = pg.evaluate("(() => { const b = document.querySelector('form button[type=submit]').getBoundingClientRect(); return [b.x, b.y, b.width, b.height]; })()")
        pg.screenshot(path=f"{OUT}/signin-button-mid-load-{tag}.png")
        # Crop the close-up from the same frame, so it always matches the button in the full shot.
        from PIL import Image
        im = Image.open(f"{OUT}/signin-button-mid-load-{tag}.png")
        im.crop(tuple(int(v * 2) for v in (r[0] - 24, r[1] - 24, r[0] + r[2] + 24, r[1] + r[3] + 24))).save(f"{OUT}/signin-button-mid-load-closeup-{tag}.png")
        print(tag, "sign-in width before/during", width_before, width_during)
        pg.goto(f"{BASE}/signup?intro=off", wait_until="networkidle"); pg.wait_for_timeout(600)
        pg.fill("input[name=name]", "Test Builder"); pg.fill("input[name=email]", "builder@example.com"); pg.fill("input[name=password]", "Longenough1!")
        boxes = pg.locator("form input[type=checkbox]")
        for i in range(boxes.count()):
            try: boxes.nth(i).check(force=True)
            except Exception: pass
        btn = pg.locator("form button[type=submit]").first
        btn.scroll_into_view_if_needed(); pg.wait_for_timeout(200)
        bb = btn.bounding_box() or bb
        btn.click(); pg.wait_for_timeout(260)
        bb = btn.bounding_box() or bb
        pg.screenshot(path=f"{OUT}/signup-button-mid-load-closeup-{tag}.png", clip={"x": bb["x"] - 24, "y": bb["y"] - 24, "width": bb["width"] + 48, "height": bb["height"] + 48})
        ctx.close()
    # /states demo and a skeleton with the loader.
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2); pg = ctx.new_page()
    pg.goto(f"{BASE}/states?intro=off", wait_until="networkidle"); pg.wait_for_timeout(800)
    pg.locator("[data-loader-demo]").scroll_into_view_if_needed(); pg.evaluate("scrollBy(0,-140)"); pg.wait_for_timeout(800)
    pg.screenshot(path=f"{OUT}/states-demo-1440.png")
    ctx.close()
    # Recording: the demo row, 6 seconds, cropped to the loader cards.
    vdir = "/tmp/loader-video"; shutil.rmtree(vdir, ignore_errors=True)
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, record_video_dir=vdir, record_video_size={"width": 1440, "height": 900}); pg = ctx.new_page()
    pg.goto(f"{BASE}/states?intro=off", wait_until="networkidle")
    pg.locator("[data-loader-demo]").scroll_into_view_if_needed(); pg.evaluate("scrollBy(0,-140)")
    box = pg.locator("[data-loader-demo]").bounding_box(); box2 = pg.locator("[data-loader-buttons]").bounding_box()
    pg.wait_for_timeout(6500); ctx.close()
    src = glob.glob(f"{vdir}/*.webm")[0]
    x, y = int(box["x"]) - 16, int(box["y"]) - 16
    cw, ch = int(box["width"]) + 32, int(box2["y"] + box2["height"] - box["y"]) + 32
    cw -= cw % 2; ch -= ch % 2
    subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-ss", "1.2", "-i", src, "-vf", f"crop={cw}:{ch}:{x}:{y}", "-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart", f"{OUT}/claude-thinking-loop.mp4"], check=True)
    # Reduced motion: two frames 1.2 seconds apart, to show it does not rotate.
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2, reduced_motion="reduce"); pg = ctx.new_page()
    pg.goto(f"{BASE}/states?intro=off", wait_until="networkidle")
    pg.locator("[data-loader-demo]").scroll_into_view_if_needed(); pg.wait_for_timeout(500)
    print("reduced transform:", pg.evaluate("getComputedStyle(document.querySelector('.cck-think-star')).transform"), pg.evaluate("getComputedStyle(document.querySelector('.cck-think-star')).animationName"))
    ctx.close()
    ctx = b.new_context(viewport={"width": 1440, "height": 900}); pg = ctx.new_page()
    pg.goto(f"{BASE}/states?intro=off", wait_until="networkidle")
    print("full motion:", pg.evaluate("getComputedStyle(document.querySelector('.cck-think-star')).animationName"), pg.evaluate("getComputedStyle(document.querySelector('.cck-think-star')).animationTimingFunction"))
    ctx.close(); b.close()
