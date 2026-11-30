"""Home 'The season so far.' section, dark mode, 1440 and 390. Usage: season-shoot.py BASE before|after"""
import os, sys
from playwright.sync_api import sync_playwright
BASE, TAG = sys.argv[1], sys.argv[2]
OUT = "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/round4/season-so-far"
os.makedirs(OUT, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    for w, h, t in [(1440, 900, "1440"), (390, 844, "390")]:
        ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1 if t == "1440" else 2, is_mobile=t == "390", has_touch=t == "390")
        ctx.add_init_script("try{localStorage.setItem('cck-theme','dark')}catch(e){}")
        pg = ctx.new_page(); pg.goto(f"{BASE}/?intro=off", wait_until="networkidle")
        top = pg.evaluate("document.getElementById('fixtures').getBoundingClientRect().top + scrollY")
        for y in range(0, int(top) + 1500, 400): pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(80)
        pg.evaluate(f"scrollTo(0,{top})"); pg.wait_for_timeout(1500)
        pg.evaluate("scrollTo(0, document.getElementById('fixtures').getBoundingClientRect().top + scrollY - 80)"); pg.wait_for_timeout(800)
        pg.screenshot(path=f"{OUT}/{TAG}-viewport-{t}-dark.png")
        # Full section without the sticky header and floating ticket painted over it.
        pg.add_style_tag(content="[data-site-header], .fixed.inset-x-0.bottom-0 { visibility: hidden !important; }")
        pg.locator("#fixtures").screenshot(path=f"{OUT}/{TAG}-section-{t}-dark.png")
        print(t, pg.evaluate("(() => { const h=document.getElementById('fixtures-title'); const r=h.getBoundingClientRect(); const lh=parseFloat(getComputedStyle(h).lineHeight)||1; const rg=document.createRange(); rg.selectNodeContents(h); const tr=rg.getBoundingClientRect(); return {h:Math.round(r.height), lines: Math.round(r.height/lh), fs: getComputedStyle(h).fontSize, textW: Math.round(tr.width), boxW: Math.round(r.width)} })()"))
        ctx.close()
    b.close()
