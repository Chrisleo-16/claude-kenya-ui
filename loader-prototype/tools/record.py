"""Record the intro at desktop and mobile sizes (needs a local server on :8765)."""
import os, shutil, glob, subprocess, sys
from playwright.sync_api import sync_playwright
out = sys.argv[1] if len(sys.argv) > 1 else "videos"
os.makedirs(out, exist_ok=True)
CH = os.path.expanduser("~/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome")
with sync_playwright() as p:
    b = p.chromium.launch(executable_path=CH)
    for name, w, h in [("desktop-1440x900", 1440, 900), ("mobile-390x844", 390, 844)]:
        tmp = f"/tmp/rec-{name}"; shutil.rmtree(tmp, ignore_errors=True)
        ctx = b.new_context(viewport={"width": w, "height": h}, record_video_dir=tmp, record_video_size={"width": w, "height": h})
        pg = ctx.new_page(); pg.goto("http://localhost:8765/index.html?replay=1"); pg.wait_for_timeout(5600)
        ctx.close()
        src = glob.glob(tmp + "/*.webm")[0]
        shutil.copy(src, f"{out}/intro-{name}.webm")
        subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-crf", "20",
                        "-t", "5.2", "-movflags", "+faststart", f"{out}/intro-{name}.mp4"], check=True)
    # behaviour checks
    ctx = b.new_context(viewport={"width": 800, "height": 600}); pg = ctx.new_page()
    pg.goto("http://localhost:8765/index.html"); pg.wait_for_timeout(1000)
    pg.mouse.move(400, 300); pg.mouse.wheel(0, 800); pg.wait_for_timeout(300)
    print("scroll locked during loader (scrollY):", pg.evaluate("scrollY"))
    pg.wait_for_timeout(3600)
    print("first visit, loader removed:", pg.evaluate("!document.getElementById('cck-loader')"),
          "sessionStorage flag:", pg.evaluate("sessionStorage.getItem('cck-intro-seen')"),
          "unlocked:", pg.evaluate("!document.documentElement.classList.contains('scroll-locked')"))
    pg.mouse.wheel(0, 400); pg.wait_for_timeout(300); print("scroll works after (scrollY):", pg.evaluate("scrollY"))
    pg.goto("http://localhost:8765/index.html"); pg.wait_for_timeout(200)
    print("second visit same session, mode:", pg.evaluate("document.documentElement.dataset.intro"))
    pg.goto("http://localhost:8765/index.html?replay=1"); pg.wait_for_timeout(600)
    pg.click("#cck-skip"); pg.wait_for_timeout(1300)
    print("skip lifts the curtain and ends:", pg.evaluate("!document.getElementById('cck-loader')"))
    ctx.close()
    ctx = b.new_context(viewport={"width": 800, "height": 600}); pg = ctx.new_page()
    pg.goto("http://localhost:8765/index.html"); pg.wait_for_timeout(200)
    print("new session plays again, mode:", pg.evaluate("document.documentElement.dataset.intro")); ctx.close()
    ctx = b.new_context(viewport={"width": 800, "height": 600}, reduced_motion="reduce"); pg = ctx.new_page()
    pg.goto("http://localhost:8765/index.html"); pg.wait_for_timeout(400)
    pg.screenshot(path=f"{out}/reduced-motion-static-frame.png")
    pg.wait_for_timeout(1700)
    print("reduced motion, page shown after hold:", pg.evaluate("!document.getElementById('cck-loader')"))
    b.close()
