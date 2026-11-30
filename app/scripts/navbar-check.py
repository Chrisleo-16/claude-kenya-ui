"""Navbar fit check at 768 to 1280: logo, centre links and right-hand actions must not overlap,
and pages must not scroll sideways. Usage: navbar-check.py BASE before|after"""
import sys
from playwright.sync_api import sync_playwright
BASE, TAG = sys.argv[1], sys.argv[2]
OUT = "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/round5/navbar"
PAGES = ["/", "/dashboard", "/dashboard/impact-lab", "/profile", "/account/data"]
import os
WIDTHS = [int(x) for x in os.environ.get("NAV_WIDTHS", "640,700,768,900,1024,1100,1180,1280,1366").split(",")]
JS = """(() => {
  const H = document.querySelector('[data-site-header]');
  const vis = (e) => e && e.offsetWidth > 0 && getComputedStyle(e).display !== 'none';
  const box = (e) => e.getBoundingClientRect();
  const logo = box(H.querySelector('[data-site-logo]'));
  const uls = [...H.querySelectorAll('ul')].filter(vis).filter(u => !u.closest('[data-slot=menu], nav ul[aria-label=Mobile]'));
  const links = uls.find(u => u.querySelector('a[href="/events"]') && !u.querySelector('button'));
  const right = uls.find(u => u.querySelector('button[aria-label="Search the site"]'));
  const rItems = right ? [...right.children].filter(vis) : [];
  const r = { logoRight: Math.round(logo.right),
    linksLeft: links ? Math.round(box(links.firstElementChild).left) : null,
    linksRight: links ? Math.round(box(links.lastElementChild).right) : null,
    rightLeft: rItems.length ? Math.round(Math.min(...rItems.map(e => box(e).left))) : null,
    rightRight: rItems.length ? Math.round(Math.max(...rItems.map(e => box(e).right))) : null,
    toggle: vis(H.querySelector('button[aria-label$="menu"]')),
    overflowX: document.documentElement.scrollWidth - innerWidth };
  const left = r.linksRight ?? r.logoRight;
  r.overlap = (r.linksLeft !== null && r.linksLeft < r.logoRight + 8) || (r.rightLeft !== null && r.rightLeft < left + 8) || (r.rightRight !== null && r.rightRight > Math.min(innerWidth, (innerWidth + 1280) / 2) - (innerWidth >= 640 ? 30 : 18));
  return r; })()"""
bad = 0
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    for w in WIDTHS:
        ctx = b.new_context(viewport={"width": w, "height": 800})
        ctx.add_init_script("try{localStorage.setItem('cck-theme','dark')}catch(e){}")
        pg = ctx.new_page()
        for path in PAGES:
            pg.goto(f"{BASE}{path}?intro=off", wait_until="networkidle"); pg.wait_for_timeout(700)
            pg.evaluate("scrollTo(0, 400)"); pg.wait_for_timeout(300)  # header stuck, logo visible on home
            r = pg.evaluate(JS)
            bad += bool(r["overlap"] or r["overflowX"] > 0)
            print(TAG, w, path, r)
            if w in (1024, 1180) or r["overlap"] or r["overflowX"] > 0:
                name = path.strip("/").replace("/", "-") or "home"
                pg.evaluate("scrollTo(0, 0)"); pg.wait_for_timeout(400)
                pg.screenshot(path=f"{OUT}/{TAG}-{name}-{w}.png")
        ctx.close()
    b.close()
print(TAG, "problems:", bad)
