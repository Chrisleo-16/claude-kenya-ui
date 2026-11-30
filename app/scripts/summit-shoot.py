"""Summit Season home: viewport frames while scrolling, a reduced-motion full page, and a scroll recording.
Usage: python3 scripts/summit-shoot.py [base_url]"""
import sys, os, glob, shutil, subprocess
from playwright.sync_api import sync_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3100"
OUT = "/workspace/claude-kenya-ui/redesign-screenshots/summit-season"
os.makedirs(OUT, exist_ok=True)
SIZES = {"1440": (1440, 900, False), "390": (390, 844, True)}

def settle(page):
    page.evaluate("""async () => {
      document.documentElement.style.scrollBehavior = 'auto';
      const h = document.body.scrollHeight;
      for (let y = 0; y < h; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 120)); }
      await Promise.race([Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; }))), new Promise(r => setTimeout(r, 4000))]);
      window.scrollTo(0, 0); await new Promise(r => setTimeout(r, 400));
    }""")

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    for name, (w, h, mobile) in SIZES.items():
        # 1) Frames at scroll positions, full motion.
        ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1 if not mobile else 2, is_mobile=mobile, has_touch=mobile)
        page = ctx.new_page()
        page.goto(f"{BASE}/?intro=off", wait_until="load")
        settle(page)
        total = page.evaluate("document.body.scrollHeight")
        stops = {"01-hero": 0}
        for sel, key, off in [("#r254-title", "02-reveal-start", None), ("#fixtures", "04-fixtures", 0), ("#manifesto-title", "05-manifesto", None), ('section[aria-label="The community in numbers"] p', "05b-stats", None), ("#season-title", "06-season", None), ("#players-title", "07-players", None), ("#roles-title", "08-roles", None), ("#talks-title", "09-talks", None), ("#partners-title", "10-partners", None)]:
            y = page.evaluate(f"(() => {{ const e = document.querySelector('{sel}'); const s = e.closest('section'); return s.getBoundingClientRect().top + scrollY; }})()")
            stops[key] = y
        r = page.evaluate("(() => { const s = document.querySelector('#r254-title').closest('section'); return [s.getBoundingClientRect().top + scrollY, s.offsetHeight]; })()")
        stops["02-reveal-start"] = r[0]
        stops["03-reveal-open"] = r[0] + r[1] - h - 10
        stops["11-footer"] = total - h
        for key, y in sorted(stops.items()):
            page.evaluate(f"window.scrollTo(0, {y})")
            page.wait_for_timeout(1400)
            page.screenshot(path=f"{OUT}/{name}-{key}.png")
        ctx.close()

        # 2) Reduced motion: the full still page.
        ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1, is_mobile=mobile, has_touch=mobile, reduced_motion="reduce")
        page = ctx.new_page()
        page.goto(f"{BASE}/?intro=off", wait_until="load")
        settle(page)
        page.screenshot(path=f"{OUT}/{name}-reduced-motion-fullpage.png", full_page=True)
        ctx.close()

        # 3) Scroll recording.
        vdir = f"/tmp/summit-video-{name}"
        shutil.rmtree(vdir, ignore_errors=True)
        ctx = b.new_context(viewport={"width": w, "height": h}, is_mobile=mobile, has_touch=mobile, record_video_dir=vdir, record_video_size={"width": w, "height": h})
        page = ctx.new_page()
        page.goto(f"{BASE}/?intro=off", wait_until="load")
        page.wait_for_timeout(1200)
        page.evaluate("""async () => {
          document.documentElement.style.scrollBehavior = 'auto';
          const h = document.body.scrollHeight - innerHeight;
          for (let y = 0; y <= h; y += 14) { window.scrollTo(0, y); await new Promise(r => requestAnimationFrame(() => r())); }
        }""")
        page.wait_for_timeout(800)
        ctx.close()
        src = glob.glob(f"{vdir}/*.webm")[0]
        dst = f"{OUT}/{name}-scroll.webm"
        shutil.move(src, dst)
        ff = glob.glob(os.path.expanduser("~/.cache/ms-playwright/ffmpeg-*/ffmpeg-linux"))
        ffmpeg = shutil.which("ffmpeg") or (ff[0] if ff else None)
        print(name, "done", dst, "ffmpeg:", ffmpeg)
    b.close()
