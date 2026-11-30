"""Audit computed font family, weight, style and letter spacing on every element of key pages."""
import json, sys
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3107"
PAGES = ["/", "/events", "/about", "/blog", "/join", "/login", "/faq", "/get-involved", "/gallery"]
JS = """() => { const r={fam:{},w:{},st:{},ls:{}}; for (const el of document.querySelectorAll('body *')) {
  if (!el.childNodes.length || ![...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim())) continue;
  const c=getComputedStyle(el); const f=c.fontFamily.split(',')[0];
  const k=(o,v)=>o[v]=(o[v]||0)+1; k(r.fam,f); k(r.w,c.fontWeight); k(r.st,c.fontStyle);
  const ls=(parseFloat(c.letterSpacing)/parseFloat(c.fontSize)).toFixed(3); k(r.ls, isNaN(ls)?c.letterSpacing:ls);
  } return r; }"""
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"]); pg = b.new_page()
    for path in PAGES:
        pg.goto(BASE + path + "?intro=off", wait_until="load"); pg.wait_for_timeout(800)
        print(path, json.dumps(pg.evaluate(JS)))
    b.close()
