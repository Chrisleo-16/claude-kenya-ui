"""Round 5 home captures, dark: hero, panels, the hand-off from the panel stack into the county maps,
the county maps, the skier sinking into The season so far. Usage: round5-shoot.py BASE [video]"""
import sys, os, glob, shutil, subprocess
from playwright.sync_api import sync_playwright
BASE = sys.argv[1]
OUT = "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/round5"
os.makedirs(OUT, exist_ok=True)
INIT = "try{localStorage.setItem('cck-theme','dark')}catch(e){}"
SIZES = [(1024, 683), (1440, 900), (390, 844)]
Q = """(() => { const o = (s) => { const e = document.querySelector(s); return e ? e.getBoundingClientRect().top + scrollY : null; };
  const p = document.querySelector('[data-ke-panels]'); const c = document.querySelector('#counties');
  return { panels: o('[data-ke-panels]'), panelsEnd: p.getBoundingClientRect().bottom + scrollY, counties: o('#counties'), countiesH: c.offsetHeight, fixtures: o('#fixtures') }; })()"""

def go(pg, y, t=900):
    pg.evaluate(f"window.scrollTo(0, {int(y)})"); pg.wait_for_timeout(t)

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    for w, h in SIZES:
        tag = f"{w}x{h}"; mob = w < 640
        ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1, is_mobile=mob, has_touch=mob)
        ctx.add_init_script(INIT); pg = ctx.new_page()
        pg.goto(f"{BASE}/?intro=off", wait_until="networkidle"); pg.wait_for_timeout(1500)
        m = pg.evaluate(Q)
        shots = [("01-hero", 0), ("02-mark-docked", h * 1.05)]
        # walk down so one-shot entrances fire on the way
        y = 0
        while y < m["fixtures"] + h:
            go(pg, y, 120); y += h * 0.4
        go(pg, 0, 1200)
        frames = shots + [
            ("03-panel-mba", m["panels"] + (h * 0.8) * 1 + 4),
            ("04-panel-ksm", m["panelsEnd"] - h * 1.25),
            ("05-handoff", m["counties"] - h * 0.55),
            ("06-handoff-counties-top", m["counties"] - h * 0.08),
            ("07-counties-mid", m["counties"] + m["countiesH"] * 0.45 - h * 0.5),
            ("08-skier-carve", m["fixtures"] - h * 0.9),
            ("09-skier-sinks", m["fixtures"] - h * 0.55),
            ("10-season", m["fixtures"] - 20),
        ]
        for name, yy in frames:
            go(pg, max(0, yy), 1100)
            pg.screenshot(path=f"{OUT}/dark-{tag}-{name}.png")
        print(tag, m, flush=True)
        ctx.close()
    if "video" in sys.argv:
        for w, h in [(1440, 900), (390, 844)]:
            tag = f"{w}x{h}"; mob = w < 640
            vd = f"/tmp/r5-video-{w}"; shutil.rmtree(vd, ignore_errors=True)
            ctx = b.new_context(viewport={"width": w, "height": h}, record_video_dir=vd, record_video_size={"width": w, "height": h}, is_mobile=mob, has_touch=mob)
            ctx.add_init_script(INIT); pg = ctx.new_page()
            pg.goto(f"{BASE}/?intro=off", wait_until="networkidle"); pg.wait_for_timeout(1800)
            end = pg.evaluate(Q)["fixtures"] + h * 0.3
            y = 0
            while y < end:
                y += 14; pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(16)
            pg.wait_for_timeout(1500); ctx.close()
            src = glob.glob(f"{vd}/*.webm")[0]
            subprocess.run(["ffmpeg", "-y", "-loglevel", "error", "-i", src, "-c:v", "libx264", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-vf", "scale=trunc(iw/2)*2:trunc(ih/2)*2", f"{OUT}/home-scroll-hero-to-season-dark-{tag}.mp4"], check=True)
            print("video", tag, flush=True)
    b.close()
print("ok")
