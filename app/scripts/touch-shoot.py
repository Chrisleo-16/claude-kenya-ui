"""Our side of the reference-versus-ours pairs, plus flags, navbar and calendar shots, all at 1440x900.
Usage: python3 scripts/touch-shoot.py BASE"""
import sys, os
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3107"
ROOT = "/workspace/claude-kenya-ui/redesign-screenshots/summit-season"
T, F = f"{ROOT}/touch", f"{ROOT}/flags"
os.makedirs(T, exist_ok=True); os.makedirs(F, exist_ok=True)
SETTLE = """async () => { document.documentElement.style.scrollBehavior='auto';
  const h=document.body.scrollHeight; for(let y=0;y<h;y+=500){scrollTo(0,y);await new Promise(r=>setTimeout(r,90));}
  await Promise.race([Promise.all([...document.images].map(i=>i.complete?0:new Promise(r=>{i.onload=i.onerror=r;}))),new Promise(r=>setTimeout(r,4000))]);
  scrollTo(0,0); await new Promise(r=>setTimeout(r,300)); }"""
def top_of(pg, sel, extra=0):
    return pg.evaluate(f"(() => {{ const e=document.querySelector({sel!r}); return e.getBoundingClientRect().top + scrollY + {extra}; }})()")
def shot(pg, y, path, wait=1500):
    pg.evaluate(f"scrollTo(0,{y})"); pg.wait_for_timeout(wait); pg.screenshot(path=path)

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2); pg = ctx.new_page()
    pg.goto(f"{BASE}/?intro=off", wait_until="load"); pg.evaluate(SETTLE)
    sec = lambda s: f"{s}"
    # Manifesto: mid-fill.
    shot(pg, top_of(pg, "[data-lines]", -330), f"{T}/ours-manifesto-1440.png", 1800)
    # Reveal start and interlude.
    r = pg.evaluate("(() => { const s=document.querySelector('[data-254-pin]'); return [s.getBoundingClientRect().top+scrollY, s.offsetHeight]; })()")
    shot(pg, r[0], f"{T}/ours-reveal-1440.png")
    shot(pg, r[0] + r[1] * 0.55, f"{T}/ours-reveal-opening-1440.png")
    shot(pg, top_of(pg, "#r254-title", -330), f"{T}/ours-reveal-interlude-1440.png")
    # Fixtures header, rail, agenda.
    shot(pg, top_of(pg, "#fixtures", 20), f"{T}/ours-fixtures-1440.png")
    shot(pg, top_of(pg, "#cck-fixture-rail", -330), f"{T}/ours-fixtures-rail-1440.png")
    pg.hover("#cck-fixture-rail li:nth-child(1) a"); pg.wait_for_timeout(700)
    pg.screenshot(path=f"{T}/ours-fixtures-rail-hover-1440.png")
    shot(pg, top_of(pg, "section[aria-labelledby='talks-title'] ol", -200), f"{T}/ours-agenda-1440.png")
    # Stats and talks.
    shot(pg, top_of(pg, "section[aria-label='The community in numbers']", -120), f"{T}/ours-stats-1440.png", 2200)
    shot(pg, top_of(pg, "#talks-title", -150), f"{T}/ours-talks-1440.png")
    pg.hover("section[aria-labelledby='talks-title'] ul li:nth-child(4) a"); pg.wait_for_timeout(700)
    pg.screenshot(path=f"{T}/ours-talks-hover-1440.png")
    # Players and podium.
    shot(pg, top_of(pg, "#players-title", -40), f"{T}/ours-players-1440.png")
    pg.hover("#players-title >> xpath=ancestor::section//ul/li[1]"); pg.wait_for_timeout(900)
    pg.screenshot(path=f"{T}/ours-players-hover-1440.png")
    shot(pg, top_of(pg, "ol[aria-label='Build day track winners']", -420), f"{T}/ours-podium-1440.png")
    # Roles.
    shot(pg, top_of(pg, "#roles-title", -120), f"{T}/ours-roles-1440.png", 1800)
    shot(pg, top_of(pg, "[data-deck]", -250), f"{T}/ours-roles-deck-1440.png", 1800)
    # Partners and footer.
    shot(pg, top_of(pg, "#partners-title", -150), f"{T}/ours-partners-1440.png")
    pg.hover("section[aria-labelledby='partners-title'] li:nth-child(2)"); pg.wait_for_timeout(600)
    pg.screenshot(path=f"{T}/ours-partners-hover-1440.png")
    shot(pg, pg.evaluate("document.body.scrollHeight") - 900, f"{T}/ours-footer-1440.png")
    # Season footer row with the ticket state (it must step aside).
    row = pg.evaluate("(() => { const e=[...document.querySelectorAll('#season-title ~ * p, section p')].find(p=>p.textContent.includes('Shipping something')); const r=e.getBoundingClientRect(); return r.bottom + scrollY; })()")
    for dy in (0, 120, 240):
        pg.evaluate(f"scrollTo(0,{row - 900 + 40 + dy - 240})"); pg.wait_for_timeout(500)
    pg.wait_for_timeout(900); pg.screenshot(path=f"{T}/ours-season-row-ticket-1440.png")
    # Footer flag close-up.
    pg.evaluate("document.querySelector('footer').scrollIntoView()"); pg.wait_for_timeout(1200)
    fl = pg.locator("footer svg").filter(has=pg.locator("rect, path")).first
    box = pg.evaluate("(() => { const s=[...document.querySelectorAll('footer svg')].find(s=>s.closest('[class*=w-20]')||s.innerHTML.includes('#006600')||s.innerHTML.includes('#060')); const r=(s||document.querySelector('footer')).getBoundingClientRect(); return [r.x,r.y,r.width,r.height]; })()")
    x, y, w, h = box
    pg.screenshot(path=f"{F}/footer-flag-1440.png", clip={"x": max(0, x - 60), "y": max(0, y - 60), "width": w + 120, "height": h + 120})
    # Navbar desktop.
    pg.evaluate("scrollTo(0,0)"); pg.wait_for_timeout(800)
    pg.screenshot(path=f"{T}/ours-navbar-desktop-1440.png", clip={"x": 0, "y": 0, "width": 1440, "height": 120})
    # Role card flag close-up (Host a city).
    pg.evaluate("document.querySelector('[data-deck]').scrollIntoView({block:'center'})"); pg.wait_for_timeout(1800)
    rb = pg.evaluate("(() => { const li=document.querySelectorAll('[data-deck] li')[2]; const r=li.getBoundingClientRect(); return [r.x,r.y,r.width,r.height]; })()")
    pg.screenshot(path=f"{F}/role-card-flag-1440.png", clip={"x": rb[0] - 20, "y": max(0, rb[1] - 20), "width": rb[2] + 40, "height": min(860, rb[3] + 40)})
    # Calendar on /events.
    pg.goto(f"{BASE}/events?intro=off", wait_until="load"); pg.wait_for_timeout(1500)
    cb = pg.evaluate("(() => { const c=document.querySelector('[data-slot=base], [role=application], [aria-label*=alendar]'); c.scrollIntoView({block:'center'}); const r=c.getBoundingClientRect(); return [r.x,r.y,r.width,r.height]; })()")
    pg.wait_for_timeout(700)
    cb = pg.evaluate("(() => { const c=document.querySelector('[data-slot=base], [role=application], [aria-label*=alendar]'); const r=c.getBoundingClientRect(); return [r.x,r.y,r.width,r.height]; })()")
    pg.screenshot(path=f"{T}/ours-calendar-1440.png", clip={"x": max(0, cb[0] - 30), "y": max(0, cb[1] - 30), "width": cb[2] + 60, "height": cb[3] + 60})
    pg.screenshot(path=f"{T}/ours-events-calendar-page-1440.png")
    ctx.close()
    # Loader flag close-up, frozen just after the flag is planted.
    ctx = b.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=2); pg = ctx.new_page()
    pg.goto(f"{BASE}/?intro-t=2.8", wait_until="load"); pg.wait_for_timeout(2500)
    pg.screenshot(path=f"{F}/loader-frame-1440.png")
    fb = pg.evaluate("(() => { const f=document.getElementById('flag'); if(!f) return null; const r=f.getBoundingClientRect(); return [r.x,r.y,r.width,r.height]; })()")
    if fb and fb[2] > 0:
        pg.screenshot(path=f"{F}/loader-flag-1440.png", clip={"x": max(0, fb[0] - 80), "y": max(0, fb[1] - 80), "width": fb[2] + 160, "height": fb[3] + 160})
    ctx.close()
    # Mobile menu open at 390, and navbar at 390.
    ctx = b.new_context(viewport={"width": 390, "height": 844}, device_scale_factor=2, is_mobile=True, has_touch=True); pg = ctx.new_page()
    pg.goto(f"{BASE}/?intro=off", wait_until="load"); pg.wait_for_timeout(1500)
    pg.screenshot(path=f"{T}/ours-navbar-390.png", clip={"x": 0, "y": 0, "width": 390, "height": 90})
    pg.click("header button[aria-label*='menu' i], nav button[aria-label*='menu' i]"); pg.wait_for_timeout(1000)
    pg.screenshot(path=f"{T}/ours-navbar-mobile-menu-open-390.png")
    ctx.close()
    b.close()
print("ok")
