"""KE hero city panels while pinned: is the whole panel inside the viewport?
Usage: panel-gap-shoot.py BASE before|after"""
import os, sys
from playwright.sync_api import sync_playwright
BASE, TAG = sys.argv[1], sys.argv[2]
OUT = os.environ.get("OUT", "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/round4/panel-gap")
os.makedirs(OUT, exist_ok=True)
SIZES = [(1024, 683), (1280, 800), (1440, 900), (390, 844)]
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    for theme in ("dark", "light"):
        for w, h in SIZES:
            mob = w < 640
            ctx = b.new_context(viewport={"width": w, "height": h}, is_mobile=mob, has_touch=mob)
            ctx.add_init_script(f"try{{localStorage.setItem('cck-theme','{theme}')}}catch(e){{}}")
            pg = ctx.new_page(); pg.goto(f"{BASE}/?intro=off", wait_until="networkidle"); pg.wait_for_timeout(1500)
            n = pg.evaluate("document.querySelectorAll('[data-ke-hero] figure').length")
            for i in range(n):
                # Scroll a little past the point where panel i pins.
                y = pg.evaluate(f"""(() => {{ const f=document.querySelectorAll('[data-ke-hero] figure')[{i}];
                  let t=0, e=f; while(e){{ t+=e.offsetTop; e=e.offsetParent; }}
                  return t - parseFloat(getComputedStyle(f).top) + 4; }})()""")
                pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(700)
                r = pg.evaluate(f"""(() => {{ const f=document.querySelectorAll('[data-ke-hero] figure')[{i}]; const r=f.getBoundingClientRect();
                  const c=f.querySelector('figcaption').getBoundingClientRect(); return {{top:Math.round(r.top), bottom:Math.round(r.bottom), gap: Math.round(innerHeight - r.bottom), captionBottom: Math.round(c.bottom), vh: innerHeight}} }})()""")
                print(TAG, theme, f"{w}x{h}", ["NBO", "MBA", "KSM"][i], r)
                pg.screenshot(path=f"{OUT}/{TAG}-{theme}-{w}x{h}-{i+1}-{['nbo','mba','ksm'][i]}.png")
            if theme == "dark":
                # Hand-off: the stack lets go and the next section comes up.
                y = pg.evaluate("(() => { const s=document.querySelector('[data-ke-hero]'); return s.offsetTop + s.offsetHeight - innerHeight*0.6; })()")
                pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(700)
                pg.screenshot(path=f"{OUT}/{TAG}-{theme}-{w}x{h}-handoff.png")
            ctx.close()
    b.close()
