"""County maps captures: section at 1440 and 390 in dark and light, a scroll sequence from the section
into the fixtures, a reduced motion still, and an MP4 of the scroll.
Usage: python3 scripts/county-shoot.py [BASE] [quick]"""
import sys, os, subprocess, glob, shutil
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3121"
QUICK = "quick" in sys.argv
FULL_ONLY = "full" in sys.argv
OUT = "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/round4/county-maps"
os.makedirs(OUT, exist_ok=True)
init = lambda t: f"try{{localStorage.setItem('cck-theme','{t}')}}catch(e){{}}"
TOP = "(() => document.querySelector('#counties').getBoundingClientRect().top + scrollY)()"
H_ = "(() => document.querySelector('#counties').offsetHeight)()"

def go(pg, y):
    pg.evaluate(f"window.scrollTo(0, {y})"); pg.wait_for_timeout(900)

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    themes = ("dark",) if QUICK else ("dark", "light")
    sizes = [(1440, 900, "1440"), (390, 844, "390")]
    for theme in themes:
        for w, h, tag in sizes:
            ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1 if QUICK else 2, is_mobile=tag == "390", has_touch=tag == "390")
            ctx.add_init_script(init(theme)); pg = ctx.new_page()
            pg.goto(f"{BASE}/?intro=off", wait_until="networkidle"); pg.wait_for_timeout(800)
            top = pg.evaluate(TOP); H = pg.evaluate(H_)
            # walk down so one-shot entrances fire
            y = top - h
            while y < top + H:
                go(pg, y); y += h * 0.5
            if FULL_ONLY:
                pg.add_style_tag(content="[data-cm-rise]{transform:none!important;opacity:1!important;visibility:visible!important}")
                pg.screenshot(path=f"{OUT}/section-full-{theme}-{tag}.png", clip={"x": 0, "y": top, "width": w, "height": H}, full_page=True)
                ctx.close(); continue
            steps = [0.0, 0.25, 0.45, 0.62, 0.75, 0.86, 0.95, 1.05] if not QUICK else [0.0, 0.3, 0.55, 0.75, 0.9, 1.02]
            for i, f in enumerate(steps):
                go(pg, top + (H - h) * f if f <= 1 else top + H - h * 0.4)
                pg.screenshot(path=f"{OUT}/seq-{theme}-{tag}-{i:02d}.png")
            if not QUICK:
                go(pg, top - 40); pg.screenshot(path=f"{OUT}/section-top-{theme}-{tag}.png")
            ctx.close()
    if not QUICK and not FULL_ONLY:
        # Reduced motion: the static final composition.
        for w, h, tag in sizes:
            ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2, reduced_motion="reduce", is_mobile=tag == "390")
            ctx.add_init_script(init("dark")); pg = ctx.new_page()
            pg.goto(f"{BASE}/?intro=off", wait_until="networkidle"); pg.wait_for_timeout(800)
            top = pg.evaluate(TOP); H = pg.evaluate(H_)
            # Chrome drops 3D layers in full-page captures, so take viewport stills down the section.
            for i, f in enumerate([0.3, 0.62, 0.95]):
                pg.evaluate(f"scrollTo(0, {top + (H - h) * f})"); pg.wait_for_timeout(700)
                pg.screenshot(path=f"{OUT}/reduced-motion-dark-{tag}-{i}.png")
            ctx.close()
        # MP4 of the scroll, 1440 dark and 390 dark.
        for w, h, tag in sizes:
            vd = f"/tmp/cm-video-{tag}"; shutil.rmtree(vd, ignore_errors=True)
            ctx = b.new_context(viewport={"width": w, "height": h}, record_video_dir=vd, record_video_size={"width": w, "height": h}, is_mobile=tag == "390")
            ctx.add_init_script(init("dark")); pg = ctx.new_page()
            pg.goto(f"{BASE}/?intro=off", wait_until="networkidle"); pg.wait_for_timeout(600)
            top = pg.evaluate(TOP); H = pg.evaluate(H_)
            pg.evaluate(f"scrollTo(0,{top - h * 0.6})"); pg.wait_for_timeout(1200)
            y = top - h * 0.6; end = top + H + h * 0.2
            while y < end:
                y += 9; pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(16)
            pg.wait_for_timeout(1200); ctx.close()
            src = glob.glob(f"{vd}/*.webm")[0]
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", f"{OUT}/county-maps-scroll-dark-{tag}.mp4"], check=True)
    b.close()
print("ok")
