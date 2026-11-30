#!/usr/bin/env python3
"""Read-only visual audit of claudekenya.org. Never types, submits, or follows join/auth actions."""
from __future__ import annotations

import json
import re
import time
from collections import Counter
from pathlib import Path
from urllib.parse import urljoin, urlparse

from playwright.sync_api import sync_playwright

BASE = "https://www.claudekenya.org"
OUT = Path("/workspace/claude-kenya-ui/screenshots")
NOTES = Path("/workspace/claude-kenya-ui/notes")
OUT.mkdir(parents=True, exist_ok=True)
NOTES.mkdir(parents=True, exist_ok=True)

# Main public surfaces plus representative detail pages and auth screens (observe only).
PAGES = [
    ("home", "/"),
    ("about", "/about"),  # also the current /team destination (/about#team)
    ("events", "/events"),  # also the current /gallery destination
    ("blog", "/blog"),
    ("projects", "/projects"),
    ("reports", "/reports"),
    ("showcase", "/showcase"),
    ("showcase-submit", "/showcase/submit"),
    ("join", "/join"),
    ("resources", "/resources"),  # nav label: Learn
    ("resources-getting-started", "/resources/getting-started"),
    ("resources-claude-code", "/resources/claude-code"),
    ("resources-workflows", "/resources/workflows"),
    ("resources-courses", "/resources/courses"),
    ("resources-api-guide", "/resources/api-guide"),
    ("resources-production-guide", "/resources/production-guide"),
    ("faq", "/faq"),
    ("get-involved", "/get-involved"),
    ("code-of-conduct", "/code-of-conduct"),
    ("season-kenya-ships-2026", "/season/kenya-ships-2026"),
    ("impact-lab-build-day-2026-09", "/impact-lab/build-day-2026-09"),
    ("login", "/login"),
    ("signup", "/signup"),
    ("forgot-password", "/forgot-password"),
    ("reset-password", "/reset-password"),
    ("verify-email", "/verify-email"),
    ("admin-login", "/admin/login"),
    ("account-data", "/account/data"),
    ("learn-404", "/learn"),
    ("event-claude-for-everyone-mombasa", "/events/claude-for-everyone-mombasa-mvgeiejs"),
    ("event-kenyas-first-claude-code-meetup", "/events/kenyas-first-claude-code-meetup"),
    ("blog-getting-started-with-claude-code", "/blog/getting-started-with-claude-code"),
    ("blog-what-is-claude-community-kenya", "/blog/what-is-claude-community-kenya"),
]

VIEWPORTS = {
    "desktop": {"width": 1440, "height": 900},
    "mobile": {"width": 390, "height": 844},
}

EXTRACT_JS = r"""
() => {
  const abs = (c) => {
    const ctx = document.createElement('canvas').getContext('2d');
    ctx.fillStyle = c;
    return ctx.fillStyle;
  };
  const parseRgb = (s) => {
    const m = String(s).match(/rgba?\(\s*([\d.]+)\s*[, ]\s*([\d.]+)\s*[, ]\s*([\d.]+)(?:\s*[,/]\s*([\d.]+))?\s*\)/i);
    if (!m) return null;
    const a = m[4] === undefined ? 1 : Number(m[4]) > 1 ? Number(m[4]) / 255 : Number(m[4]);
    return [Number(m[1]), Number(m[2]), Number(m[3]), a];
  };
  const toHex = (rgb) => {
    if (!rgb || rgb[3] === 0) return null;
    const [r,g,b] = rgb.map((x,i)=> i<3 ? Math.round(Math.min(255, Math.max(0,x))) : x);
    return '#' + [r,g,b].map(x=>x.toString(16).padStart(2,'0')).join('');
  };
  const lum = (rgb) => {
    const f = (v) => {
      v = v/255;
      return v <= 0.04045 ? v/12.92 : Math.pow((v+0.055)/1.055, 2.4);
    };
    return 0.2126*f(rgb[0]) + 0.7152*f(rgb[1]) + 0.0722*f(rgb[2]);
  };
  const contrast = (fg, bg) => {
    const L1 = lum(fg), L2 = lum(bg);
    const hi = Math.max(L1,L2), lo = Math.min(L1,L2);
    return (hi + 0.05) / (lo + 0.05);
  };
  const effectiveBg = (el) => {
    let n = el;
    while (n && n !== document.documentElement) {
      const st = getComputedStyle(n);
      const c = parseRgb(st.backgroundColor);
      if (c && c[3] > 0.5) return c;
      n = n.parentElement;
    }
    return parseRgb(getComputedStyle(document.body).backgroundColor) || [255,255,255,1];
  };

  const cssVars = {};
  const root = getComputedStyle(document.documentElement);
  for (const k of [
    '--paper','--paper-card','--paper-alt','--ink','--ink-soft','--ink-muted','--ink-faint',
    '--clay','--clay-dark','--clay-light','--sand','--sand-2','--scrim','--scrim-text',
    '--scrim-text-soft','--footer-bg','--footer-text','--footer-accent','--footer-accent-bg',
    '--band-bg','--on-band','--bg-primary','--bg-secondary','--bg-card','--green-primary',
    '--text-primary','--border','--error'
  ]) {
    const v = root.getPropertyValue(k).trim();
    if (v) cssVars[k] = v;
  }

  const colorCounts = {};
  const fontCounts = {};
  const textSamples = [];
  const nodes = Array.from(document.querySelectorAll('body, body *'));
  for (const el of nodes) {
    if (!(el instanceof HTMLElement)) continue;
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const bg = toHex(parseRgb(st.backgroundColor));
    const fg = toHex(parseRgb(st.color));
    const bc = toHex(parseRgb(st.borderColor));
    for (const c of [bg, fg, bc]) {
      if (c) colorCounts[c] = (colorCounts[c]||0)+1;
    }
    const ff = (st.fontFamily || '').split(',')[0].replace(/['"]/g,'').trim();
    if (ff) fontCounts[ff] = (fontCounts[ff]||0)+1;
  }

  // Contrast issues for visible text nodes
  const contrastIssues = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seenTxt = new Set();
  while (walker.nextNode()) {
    const t = walker.currentNode;
    const raw = (t.textContent||'').trim();
    if (raw.length < 2) continue;
    const el = t.parentElement;
    if (!el) continue;
    const st = getComputedStyle(el);
    if (st.display === 'none' || st.visibility === 'hidden') continue;
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) continue;
    const fg = parseRgb(st.color);
    const bg = effectiveBg(el);
    if (!fg || !bg) continue;
    const ratio = contrast(fg, bg);
    const fs = parseFloat(st.fontSize) || 16;
    const heavy = parseInt(st.fontWeight,10) >= 700;
    const large = fs >= 24 || (fs >= 18.66 && heavy);
    const need = large ? 3.0 : 4.5;
    const key = raw.slice(0,80) + '|' + toHex(fg) + '|' + toHex(bg);
    if (ratio < need && !seenTxt.has(key)) {
      seenTxt.add(key);
      contrastIssues.push({
        text: raw.slice(0,120),
        ratio: Math.round(ratio*100)/100,
        need,
        size: fs,
        weight: st.fontWeight,
        fg: toHex(fg),
        bg: toHex(bg),
        tag: el.tagName.toLowerCase()
      });
    }
    if (textSamples.length < 8 && raw.length > 20) textSamples.push(raw.slice(0,180));
  }

  const headings = Array.from(document.querySelectorAll('h1,h2,h3,h4,h5,h6')).map(h => ({
    tag: h.tagName.toLowerCase(),
    text: (h.innerText||'').trim().slice(0,200)
  }));
  const headingOrderIssues = [];
  let prev = 0;
  headings.forEach(h => {
    const lvl = parseInt(h.tag[1],10);
    if (prev === 0 && lvl !== 1) headingOrderIssues.push('First heading is ' + h.tag + ' not h1');
    if (prev && lvl > prev + 1) headingOrderIssues.push('Skipped from h'+prev+' to '+h.tag+': '+h.text.slice(0,80));
    prev = lvl;
  });
  if (headings.filter(h=>h.tag==='h1').length === 0) headingOrderIssues.push('No h1 on page');
  if (headings.filter(h=>h.tag==='h1').length > 1) headingOrderIssues.push('Multiple h1 elements');

  const images = Array.from(document.querySelectorAll('img')).map(img => ({
    src: (img.currentSrc || img.src || '').slice(0,200),
    alt: img.getAttribute('alt'),
    altMissing: !img.hasAttribute('alt'),
    altEmpty: img.hasAttribute('alt') && (img.getAttribute('alt')||'') === '',
    w: img.naturalWidth, h: img.naturalHeight,
    displayed: {w: Math.round(img.getBoundingClientRect().width), h: Math.round(img.getBoundingClientRect().height)}
  }));

  const links = Array.from(document.querySelectorAll('a[href]')).map(a => ({
    href: a.getAttribute('href'),
    text: (a.innerText||a.getAttribute('aria-label')||'').trim().slice(0,120)
  }));

  // Form fields (observe only)
  const fields = Array.from(document.querySelectorAll('input, textarea, select')).map(el => ({
    tag: el.tagName.toLowerCase(),
    type: el.getAttribute('type') || el.type || '',
    name: el.getAttribute('name') || '',
    id: el.id || '',
    placeholder: el.getAttribute('placeholder') || '',
    required: el.required || el.hasAttribute('required'),
    autocomplete: el.getAttribute('autocomplete') || '',
    label: (() => {
      if (el.id) {
        const lab = document.querySelector('label[for="'+CSS.escape(el.id)+'"]');
        if (lab) return (lab.innerText||'').trim().slice(0,80);
      }
      const p = el.closest('label');
      return p ? (p.innerText||'').trim().slice(0,80) : '';
    })()
  }));

  const buttons = Array.from(document.querySelectorAll('button, [role="button"], input[type=submit]')).map(b => ({
    text: (b.innerText || b.getAttribute('aria-label') || b.value || '').trim().slice(0,80),
    type: b.getAttribute('type') || '',
    disabled: !!b.disabled
  }));

  const overflowX = document.documentElement.scrollWidth > window.innerWidth + 2;
  const smallTaps = [];
  document.querySelectorAll('a, button, input, select, textarea').forEach(el => {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && (r.width < 24 || r.height < 24)) {
      smallTaps.push({
        text: (el.innerText||el.getAttribute('aria-label')||el.getAttribute('href')||'').trim().slice(0,60),
        w: Math.round(r.width), h: Math.round(r.height)
      });
    }
  });

  const sections = Array.from(document.querySelectorAll('main section, main h1, main h2, [id]'))
    .filter(el => ['SECTION','H1','H2'].includes(el.tagName) || (el.id && ['main','team','gallery'].includes(el.id)))
    .map(el => ({
      tag: el.tagName.toLowerCase(),
      id: el.id || '',
      heading: (el.querySelector('h1,h2,h3')?.innerText || (el.tagName.match(/^H/) ? el.innerText : '') || '').trim().slice(0,140)
    }));

  return {
    title: document.title,
    url: location.href,
    lang: document.documentElement.lang,
    htmlClass: document.documentElement.className,
    theme: document.documentElement.getAttribute('data-theme'),
    cssVars,
    colors: Object.entries(colorCounts).sort((a,b)=>b[1]-a[1]).slice(0,40),
    fonts: Object.entries(fontCounts).sort((a,b)=>b[1]-a[1]).slice(0,15),
    contrastIssues: contrastIssues.slice(0,40),
    contrastIssueCount: contrastIssues.length,
    headings,
    headingOrderIssues,
    images,
    imageCount: images.length,
    missingAlt: images.filter(i=>i.altMissing).length,
    emptyAlt: images.filter(i=>i.altEmpty).length,
    links,
    fields,
    buttons,
    overflowX,
    smallTaps: smallTaps.slice(0,25),
    smallTapCount: smallTaps.length,
    sections,
    textSamples,
    bodyText: (document.body.innerText||'').slice(0,4000),
    viewport: {w: window.innerWidth, h: window.innerHeight, scrollH: document.documentElement.scrollHeight}
  };
}
"""


def slug_from_path(path: str) -> str:
    p = path.strip("/") or "home"
    return re.sub(r"[^a-z0-9]+", "-", p.lower()).strip("-")


def main():
    results = {"pages": {}, "discovered_links": {}, "redirects": {}, "errors": []}
    all_internal = set()

    with sync_playwright() as p:
        browser = p.chromium.launch(
            channel="chrome",
            headless=True,
            args=["--disable-dev-shm-usage", "--no-sandbox"],
        )
        context = browser.new_context(
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36 CCK-audit/1.0",
            locale="en-KE",
            color_scheme="light",  # capture intended light brand first; site may still force dark
            java_script_enabled=True,
        )
        # Do not grant notifications or persist logins.
        context.set_default_timeout(45000)
        page = context.new_page()

        # Discover links from homepage first
        page.set_viewport_size(VIEWPORTS["desktop"])
        page.goto(BASE + "/", wait_until="domcontentloaded")
        page.wait_for_timeout(2000)
        hrefs = page.eval_on_selector_all(
            "a[href]",
            "els => els.map(a => a.href)",
        )
        for h in hrefs:
            if "claudekenya.org" in h:
                all_internal.add(h.split("#")[0].rstrip("/") or (BASE + "/"))

        for slug, path in PAGES:
            url = BASE + path
            page_notes = {"path": path, "viewports": {}}
            for vp_name, vp in VIEWPORTS.items():
                try:
                    page.set_viewport_size(vp)
                    resp = page.goto(url, wait_until="domcontentloaded")
                    status = resp.status if resp else None
                    final = page.url
                    # allow client render / images
                    try:
                        page.wait_for_load_state("networkidle", timeout=12000)
                    except Exception:
                        pass
                    page.wait_for_timeout(1800)
                    # hide leftover cursor, wait fonts
                    page.evaluate("() => document.fonts && document.fonts.ready")
                    shot = OUT / f"{slug}-{vp_name}.png"
                    page.screenshot(path=str(shot), full_page=True, timeout=60000)
                    data = page.evaluate(EXTRACT_JS)
                    data["http_status"] = status
                    data["final_url"] = final
                    data["screenshot"] = str(shot)
                    data["shot_bytes"] = shot.stat().st_size if shot.exists() else 0
                    page_notes["viewports"][vp_name] = data
                    if final.rstrip("/") != url.rstrip("/") and path not in ("/",):
                        page_notes["redirected"] = final
                    for link in data.get("links") or []:
                        href = link.get("href") or ""
                        absu = urljoin(final, href)
                        if urlparse(absu).netloc.endswith("claudekenya.org"):
                            all_internal.add(absu.split("#")[0].rstrip("/") or (BASE + "/"))
                    print(f"OK {vp_name:8} {status} {slug:40} {shot.stat().st_size:8}B final={final}", flush=True)
                except Exception as e:
                    print(f"ERR {vp_name} {slug}: {e}", flush=True)
                    results["errors"].append({"slug": slug, "viewport": vp_name, "error": str(e)})
            results["pages"][slug] = page_notes

        # Also attempt a few more discovered-only paths if not already captured
        known = {BASE + path.rstrip("/") for _, path in PAGES}
        known.add(BASE)
        results["discovered_links"] = sorted(all_internal)

        browser.close()

    outp = NOTES / "capture-data.json"
    outp.write_text(json.dumps(results, indent=2, ensure_ascii=False))
    print("WROTE", outp, "pages", len(results["pages"]), "errors", len(results["errors"]))
    print("DISCOVERED", len(all_internal))
    for u in sorted(all_internal):
        print(" ", u)


if __name__ == "__main__":
    main()
