"""KE hero under reduced motion: still poster mark, no fixed layer, plain stacked panels."""
from playwright.sync_api import sync_playwright
OUT = "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/round4/fifa-hero"
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    for w, h, t in [(1440, 900, "1440"), (390, 844, "390")]:
        ctx = b.new_context(viewport={"width": w, "height": h}, reduced_motion="reduce")
        ctx.add_init_script("try{localStorage.setItem('cck-theme','dark')}catch(e){}")
        pg = ctx.new_page(); pg.goto("http://localhost:3107/?intro=off", wait_until="networkidle"); pg.wait_for_timeout(1500)
        pg.screenshot(path=f"{OUT}/reduced-motion-{t}-top.png")
        pg.evaluate("scrollTo(0, 1400)"); pg.wait_for_timeout(500)
        pg.screenshot(path=f"{OUT}/reduced-motion-{t}-panels.png")
        print(t, pg.evaluate("(() => { const l=document.querySelector('[data-ke-layer]'); const v=[...document.querySelectorAll('[data-ke-hero] video')].map(v=>v.paused); return {pos:getComputedStyle(l).position, paused:v, logo:getComputedStyle(document.querySelector('[data-site-logo]')).opacity, panel:getComputedStyle(document.querySelector('[data-ke-hero] figure')).position} })()"))
        ctx.close()
    b.close()
