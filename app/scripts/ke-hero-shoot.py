"""Round 4 KE hero: scroll sequence at 1440 and 390 (dark and light), a scroll recording, and
side-by-side sheets against the FIFA captures in /tmp/fifa (d-NN-y.png, m-NN-y.png)."""
import os, sys, glob, shutil
from playwright.sync_api import sync_playwright
from PIL import Image, ImageDraw
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3107"
OUT = "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/round4/fifa-hero"
ONLY = sys.argv[2] if len(sys.argv) > 2 else "all"
os.makedirs(f"{OUT}/ours", exist_ok=True)
STEPS = {"d": range(0, 4200, 150), "m": range(0, 3600, 150)}
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox", "--autoplay-policy=no-user-gesture-required"])
    for theme in ("dark", "light"):
        for w, h, tag in [(1440, 900, "d"), (390, 844, "m")]:
            rec = theme == "dark" and ONLY in ("all", "video")
            kw = dict(viewport={"width": w, "height": h}, is_mobile=tag == "m", has_touch=tag == "m")
            if rec: kw.update(record_video_dir=f"/tmp/kevid-{tag}", record_video_size={"width": w, "height": h})
            ctx = b.new_context(**kw)
            ctx.add_init_script(f"try{{localStorage.setItem('cck-theme','{theme}')}}catch(e){{}}")
            pg = ctx.new_page()
            pg.goto(f"{BASE}/?intro=off", wait_until="networkidle"); pg.wait_for_timeout(2500)
            if rec:
                # A steady scroll through the whole hero, then back to the top.
                for y in range(0, STEPS[tag][-1] + 1, 12):
                    pg.mouse.wheel(0, 0); pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(16)
                pg.wait_for_timeout(600)
                pg.evaluate("scrollTo(0,0)"); pg.wait_for_timeout(300)
            for i, y in enumerate(STEPS[tag]):
                pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(350)
                pg.screenshot(path=f"{OUT}/ours/{theme}-{tag}-{i:02d}-{y}.png")
            info = pg.evaluate("""(() => { const m=[...document.querySelectorAll('[data-ke-mark]')].find(e=>e.offsetHeight); const r=m.getBoundingClientRect(); const v=m.querySelector('video'); return {mark:[Math.round(r.left),Math.round(r.top),Math.round(r.width),Math.round(r.height)], op:getComputedStyle(m).opacity, playing: v && !v.paused, h1: document.querySelectorAll('h1').length} })()""")
            print(theme, tag, info)
            vpath = pg.video.path() if rec else None
            ctx.close()
            if vpath: shutil.move(vpath, f"/tmp/ke-scroll-{tag}.webm")
    b.close()

def label(im, text):
    d = ImageDraw.Draw(im); d.rectangle([0, 0, 14 + 9 * len(text), 26], fill="black"); d.text((7, 7), text, fill="white"); return im

# Side by side: FIFA left, ours right, per scroll step.
for tag, W in (("d", 720), ("m", 260)):
    pairs = []
    for i, y in enumerate(STEPS[tag]):
        f = f"/tmp/fifa/{tag}-{i:02d}-{y}.png"; o = f"{OUT}/ours/dark-{tag}-{i:02d}-{y}.png"
        if not (os.path.exists(f) and os.path.exists(o)): continue
        a, c = Image.open(f).convert("RGB"), Image.open(o).convert("RGB")
        a = a.resize((W, round(a.height * W / a.width))); c = c.resize((W, round(c.height * W / c.width)))
        pair = Image.new("RGB", (W * 2 + 12, max(a.height, c.height)), "white"); pair.paste(label(a, f"FIFA y={y}"), (0, 0)); pair.paste(label(c, f"Ours y={y}"), (W + 12, 0))
        pair.save(f"{OUT}/compare-{tag}-{i:02d}-{y}.png"); pairs.append(pair)
    cols = 2 if tag == "d" else 3
    pw, ph = pairs[0].size; rows = (len(pairs) + cols - 1) // cols
    sheet = Image.new("RGB", (cols * (pw + 16), rows * (ph + 16)), "#888")
    for k, pr in enumerate(pairs): sheet.paste(pr, ((k % cols) * (pw + 16), (k // cols) * (ph + 16)))
    sheet.thumbnail((3000, 12000)); sheet.save(f"{OUT}/compare-sheet-{'1440' if tag == 'd' else '390'}.png")
for tag, name in (("d", "1440"), ("m", "390")):
    src = f"/tmp/ke-scroll-{tag}.webm"
    if os.path.exists(src):
        os.system(f"ffmpeg -loglevel error -y -i {src} -c:v libx264 -crf 26 -preset veryfast -pix_fmt yuv420p -movflags +faststart {OUT}/ours-scroll-{name}.mp4")
print("done")
