"""Scroll the home page at 1440x900 and, at every step where the Next meetup ticket is shown,
list any text, link, button or image under it. Usage: python3 scripts/ticket-audit.py BASE"""
import sys
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3107"
JS = """() => {
  const t = document.querySelector('[data-hidden]');
  if (!t || t.dataset.hidden === 'true') return null;
  const r = t.getBoundingClientRect(); const hits = [];
  // Every readable or clickable element whose visible box overlaps the ticket, pointer events or not.
  for (const c of document.querySelectorAll('p,h1,h2,h3,h4,a,button,img,li,label,input,figcaption,figure')) {
    if (t.contains(c)) continue;
    const b = c.getBoundingClientRect();
    if (!b.width || !b.height || b.width * b.height > innerWidth * innerHeight * .5) continue;
    if (!(b.right > r.left && b.left < r.right && b.bottom > r.top && b.top < r.bottom)) continue;
    let e = c, vis = true;
    while (e && e !== document.body) { const cs = getComputedStyle(e); if (cs.visibility === 'hidden' || cs.display === 'none' || +cs.opacity < .05) { vis = false; break; }
      if (e !== c && /(hidden|clip)/.test(cs.overflow)) { const pb = e.getBoundingClientRect(); if (!(pb.right > r.left && pb.left < r.right && pb.bottom > r.top && pb.top < r.bottom)) { vis = false; break; } }
      e = e.parentElement; }
    if (!vis) continue;
    // Confirm with real hit tests inside the overlap, so a rotated card's empty bounding-box corner
    // does not count. Elements that ignore the pointer are counted on their box alone.
    let hit = getComputedStyle(c).pointerEvents === 'none';
    const x0 = Math.max(b.left, r.left), x1 = Math.min(b.right, r.right), y0 = Math.max(b.top, r.top), y1 = Math.min(b.bottom, r.bottom);
    t.style.visibility = 'hidden';
    for (let x = x0 + 1; x < x1 && !hit; x += 4) for (let y = y0 + 1; y < y1 && !hit; y += 4) {
      if (document.elementsFromPoint(x, y).some(e => e === c || c.contains(e))) hit = true;
    }
    t.style.visibility = '';
    if (hit) hits.push(c.tagName + ':' + (c.textContent || c.alt || '').trim().slice(0, 40));
  }
  return hits;
}"""
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    pg = b.new_page(viewport={"width": 1440, "height": 900})
    pg.goto(f"{BASE}/?intro=off", wait_until="load"); pg.wait_for_timeout(1200)
    H = pg.evaluate("document.body.scrollHeight"); shown = bad = 0
    for y in range(0, H, 60):
        pg.evaluate(f"window.scrollTo(0,{y})"); pg.wait_for_timeout(380)
        res = pg.evaluate(JS)
        if res is None: continue
        shown += 1
        if res: bad += 1; print("COVERS at", y, res[:4])
    print(f"steps shown={shown} covering={bad} height={H}")
    b.close()
