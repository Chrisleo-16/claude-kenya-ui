"""Site-wide visual audit (round 6). For every route, in dark and light, at 1440x900, 1024x683 and 390x844:
a capture with no scrolling, a slow scroll so reveals fire, then automatic checks:
  blank cards (box > 120x120 with a surface and no visible text or media), text contrast (< 3:1 always flagged,
  < 4.5:1 flagged for body-size text), text still at opacity 0 or visibility hidden after scrolling,
  broken images, clipped or overflowing text, and horizontal scroll.
Usage: site-audit.py BASE TAG [mode] [width]   (mode dark|light, width 1440|1024|390; default all)
Writes OUT/<TAG>/<mode>-<w>.json and screenshots under OUT/<TAG>/shots/."""
import json, os, sys, time
from playwright.sync_api import sync_playwright

BASE, TAG = sys.argv[1], sys.argv[2]
MODES = [sys.argv[3]] if len(sys.argv) > 3 else ["dark", "light"]
WIDTHS = [int(sys.argv[4])] if len(sys.argv) > 4 else [1440, 1024, 390]
H = {1440: 900, 1024: 683, 390: 844}
OUT = os.environ.get("AUDIT_OUT", "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/round6/audit")
ONLY = os.environ.get("AUDIT_ROUTES")

ROUTES = [
    "/", "/events", "/resources", "/showcase", "/showcase/submit", "/gallery", "/reports", "/about", "/team", "/join",
    "/blog", "/faq", "/feedback", "/get-involved", "/privacy", "/code-of-conduct", "/projects", "/states",
    "/login", "/signup", "/forgot-password", "/reset-password", "/verify-email",
    "/dashboard", "/dashboard/impact-lab", "/profile", "/profile/edit", "/account/data",
    "/resources/getting-started", "/resources/claude-code", "/resources/workflows", "/resources/courses",
    "/resources/api-guide", "/resources/production-guide",
    "/events/claude-for-everyone-mombasa-mvgeiejs", "/events/nairobi-claude-impact-lab-ai-mashinani-02-mt2jpq2a",
    "/events/claude-for-everyone-nairobi-recap-mn28q0ov", "/events/kenyas-first-claude-code-meetup",
    "/blog/getting-started-with-claude-code", "/blog/dont-switch-models-mid-session-what-prompt-caching-actually-costs-you-mt9rt06e",
    "/impact-lab/build-day-2026-09", "/impact-lab/impact-lab-2026-09", "/impact-lab/afretec-makerthon-2026-08", "/impact-lab/impact-lab-2026-07",
    "/season/kenya-ships-2026", "/this-page-does-not-exist",
]
if ONLY:
    ROUTES = ONLY.split(",")

CHECK = r"""
(() => {
  const out = [];
  const W = innerWidth;
  const cv = document.createElement("canvas"); cv.width = cv.height = 1; const cx2 = cv.getContext("2d", { willReadFrequently: true });
  const cache = new Map();
  const parse = (c) => { if (!c || c === "transparent") return [0, 0, 0, 0]; if (cache.has(c)) return cache.get(c); cx2.clearRect(0, 0, 1, 1); cx2.fillStyle = "#000"; cx2.fillStyle = c; cx2.fillRect(0, 0, 1, 1); const d = cx2.getImageData(0, 0, 1, 1).data; const v = [d[0], d[1], d[2], d[3] / 255]; cache.set(c, v); return v; };
  const parseOld = (c) => { const m = c && c.match(/rgba?\(([^)]+)\)/); if (!m) { const o = c && c.match(/color\(srgb ([^)]+)\)/); if (!o) return null; const p = o[1].split(/[ \/]+/).map(Number); return [p[0]*255, p[1]*255, p[2]*255, p.length > 3 ? p[3] : 1]; } const p = m[1].split(/[ ,\/]+/).filter(Boolean).map(Number); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; };
  const lum = ([r, g, b]) => { const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b); };
  const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); };
  const over = (top, bot) => { const a = top[3]; return [top[0] * a + bot[0] * (1 - a), top[1] * a + bot[1] * (1 - a), top[2] * a + bot[2] * (1 - a), 1]; };
  const desc = (e) => { let s = e.tagName.toLowerCase(); if (e.id) s += "#" + e.id; const c = (e.getAttribute("class") || "").split(/\s+/).filter(Boolean).slice(0, 4).join("."); if (c) s += "." + c; return s; };
  const path = (e) => { const p = []; for (let n = e; n && n !== document.body && p.length < 4; n = n.parentElement) p.unshift(desc(n)); return p.join(" > "); };
  const hiddenTree = (e) => { for (let n = e; n; n = n.parentElement) { if (n.getAttribute && (n.getAttribute("aria-hidden") === "true" || n.hasAttribute("inert"))) return true; const cs = getComputedStyle(n); if (cs.display === "none") return true; if (n.tagName === "DIALOG" && !n.open) return true; if (n.tagName === "DETAILS" && !n.open && n !== e && !(e.closest("summary"))) return true; } return false; };
  const srOnly = (e) => { for (let n = e; n; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.clip === "rect(0px, 0px, 0px, 0px)" || cs.clipPath === "inset(50%)" || (n.classList && n.classList.contains("sr-only"))) return true; } return false; };
  const effOpacity = (e) => { let o = 1; for (let n = e; n; n = n.parentElement) o *= parseFloat(getComputedStyle(n).opacity); return o; };
  const visHidden = (e) => getComputedStyle(e).visibility === "hidden";
  const DOCBG = parse(getComputedStyle(document.body).backgroundColor)?.[3] > 0.5 ? parse(getComputedStyle(document.body).backgroundColor) : parse(getComputedStyle(document.documentElement).backgroundColor) || [255, 255, 255, 1];
  /** Effective background behind e: composite ancestor colours; null if an image or gradient sits in between. */
  const bgOf = (e) => { const layers = []; for (let n = e; n; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.backgroundImage && cs.backgroundImage !== "none") return null; if (n.tagName === "VIDEO" || n.tagName === "IMG") return null; const c = parse(cs.backgroundColor); if (c && c[3] > 0) { layers.push(c); if (c[3] >= 0.99) break; } if (cs.filter !== "none" || cs.mixBlendMode !== "normal") return null; } let base = [...DOCBG]; for (let i = layers.length - 1; i >= 0; i--) base = over(layers[i], base); return base; };
  /** Is there an image or video painted under this text (a sibling or cousin positioned behind it)? */
  const overMedia = (e) => { const r = e.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2; let n = e.parentElement; for (let k = 0; n && k < 6; k++, n = n.parentElement) { for (const m of n.querySelectorAll("img, video, canvas, picture")) { if (e.contains(m)) continue; const q = m.getBoundingClientRect(); if (q.width > 20 && cx >= q.left && cx <= q.right && cy >= q.top && cy <= q.bottom) return true; } } return false; };

  // 1. Text elements: contrast, opacity 0, visibility hidden, clipping.
  const textEls = new Set();
  const tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, { acceptNode: (t) => t.nodeValue.trim().length > 1 ? 1 : 2 });
  for (let t; (t = tw.nextNode());) { const p = t.parentElement; if (p && !["SCRIPT", "STYLE", "NOSCRIPT", "TEMPLATE", "TITLE", "OPTION"].includes(p.tagName)) textEls.add(p); }
  for (const e of textEls) {
    const r = e.getBoundingClientRect();
    if (r.width < 1 || r.height < 1) continue;
    if (hiddenTree(e) || srOnly(e)) continue;
    if (e.closest("[data-slot=menu], [role=dialog], [role=tooltip], [role=listbox], [data-overlay], [data-cck-toast], #cck-veil, [data-ke-layer]")) continue;
    const text = [...e.childNodes].filter((n) => n.nodeType === 3).map((n) => n.nodeValue).join(" ").trim().slice(0, 60);
    const op = effOpacity(e);
    let vis = false; for (let n = e; n; n = n.parentElement) if (getComputedStyle(n).visibility === "hidden") { vis = true; break; }
    const absTop = r.top + scrollY;
    if (op < 0.05 || vis) { out.push({ kind: "hidden-after-scroll", el: path(e), text, detail: op < 0.05 ? `opacity ${op.toFixed(2)}` : "visibility hidden", y: Math.round(absTop) }); continue; }
    const cs = getComputedStyle(e);
    // contrast
    const fg = parse(cs.color); const bg = bgOf(e);
    if (fg && bg && !overMedia(e)) {
      const eff = [fg[0], fg[1], fg[2], fg[3] * op];
      const cr = ratio(over(eff, bg), bg);
      const size = parseFloat(cs.fontSize), bold = parseInt(cs.fontWeight) >= 700;
      const large = size >= 24 || (bold && size >= 18.66);
      if (cr < 3 || (!large && cr < 4.5)) out.push({ kind: cr < 3 ? "contrast<3" : "contrast<4.5", el: path(e), text, detail: `${cr.toFixed(2)}:1 ${cs.color} on rgb(${bg.slice(0, 3).map(Math.round)}) ${size}px`, y: Math.round(absTop) });
    }
    // clipped text: text range extends beyond a clipping ancestor or the viewport
    const range = document.createRange(); range.selectNodeContents(e); const tr = range.getBoundingClientRect();
    if (cs.textOverflow === "ellipsis" || cs.webkitLineClamp !== "none" && cs.webkitLineClamp) continue;
    for (let n = e; n && n !== document.documentElement; n = n.parentElement) {
      const ncs = getComputedStyle(n);
      if (ncs.overflowX === "auto" || ncs.overflowX === "scroll" || ncs.overflowY === "auto" || ncs.overflowY === "scroll") break;
      if (ncs.overflowX !== "visible" || ncs.overflowY !== "visible") {
        const nr = n.getBoundingClientRect();
        if (n === e ? (e.scrollWidth > e.clientWidth + 2 || e.scrollHeight > e.clientHeight + 4) : ((tr.right > nr.right + 2 && tr.left < nr.right - 2) || (tr.left < nr.left - 2 && tr.right > nr.left + 2) || (tr.bottom > nr.bottom + 4 && tr.top < nr.bottom - 4))) {
          if (nr.width > 0 && tr.width > 0) out.push({ kind: "text-clipped", el: path(e), text, detail: `text ${Math.round(tr.left)}..${Math.round(tr.right)} x ${Math.round(tr.top)}..${Math.round(tr.bottom)} in ${desc(n)} ${Math.round(nr.left)}..${Math.round(nr.right)} x ${Math.round(nr.top)}..${Math.round(nr.bottom)}`, y: Math.round(absTop) });
        }
        break;
      }
    }
    let inClip = false; for (let n = e.parentElement; n && n !== document.documentElement; n = n.parentElement) { const q = getComputedStyle(n); if (q.overflowX !== "visible") { inClip = true; break; } }
    if (!inClip && tr.right > W + 1 && tr.left < W - 1 && tr.width > 0) out.push({ kind: "text-offscreen", el: path(e), text, detail: `right ${Math.round(tr.right)} > ${W}`, y: Math.round(absTop) });
  }
  // 2. Blank cards: a surface > 120x120 with no visible text and no media inside.
  for (const e of document.querySelectorAll("body *")) {
    if (["svg", "path", "g", "img", "video", "picture", "canvas", "iframe", "source", "BR", "TEXTAREA", "INPUT", "SELECT", "BUTTON"].includes(e.tagName) || e.closest("svg")) continue;
    if (e.querySelector("[role=img], [data-partner-logo], [data-skeleton], .animate-pulse, .cck-skeleton") || e.closest("[data-skeleton]")) continue;
    const r = e.getBoundingClientRect(); if (r.width < 120 || r.height < 120 || r.width > W * 0.98) continue;
    if (hiddenTree(e)) continue;
    const cs = getComputedStyle(e); const c = parse(cs.backgroundColor);
    const surface = (c && c[3] > 0.6) || parseFloat(cs.borderTopWidth) > 0 || cs.boxShadow !== "none";
    if (!surface || cs.backgroundImage !== "none") continue;
    if (e.querySelector("img, video, svg, canvas, picture, iframe, input, textarea, select, [style*='background-image']")) continue;
    const txt = (e.innerText || "").trim();
    if (!txt) { out.push({ kind: "blank-surface", el: path(e), text: "", detail: `${Math.round(r.width)}x${Math.round(r.height)}`, y: Math.round(r.top + scrollY) }); continue; }
    // all text inside the same colour as the surface?
    if (c && c[3] > 0.6) { const kids = [...e.querySelectorAll("*")].filter((k) => k.childNodes.length && [...k.childNodes].some((n) => n.nodeType === 3 && n.nodeValue.trim())); const fgs = kids.map((k) => parse(getComputedStyle(k).color)).filter(Boolean); const bg = bgOf(e); if (bg && fgs.length && fgs.every((f) => ratio(f, bg) < 1.6)) out.push({ kind: "blank-card-text-matches-surface", el: path(e), text: txt.slice(0, 60), detail: `${Math.round(r.width)}x${Math.round(r.height)}`, y: Math.round(r.top + scrollY) }); }
  }
  // 3. Broken images.
  for (const img of document.images) { if (img.closest("[aria-hidden=true]") && !img.currentSrc) continue; if (img.complete && img.naturalWidth === 0 && (img.currentSrc || img.src)) out.push({ kind: "broken-image", el: path(img), text: img.alt || "", detail: img.currentSrc || img.src, y: Math.round(img.getBoundingClientRect().top + scrollY) }); }
  // 4. Horizontal scroll.
  const sw = document.documentElement.scrollWidth; if (sw > W + 1) { const wide = [...document.querySelectorAll("body *")].filter((e) => e.getBoundingClientRect().right > W + 1 && !e.closest("[class*=overflow-x-auto],[class*=overflow-hidden],[class*=overflow-x-clip],[class*=overflow-clip]")).slice(0, 3).map(path); out.push({ kind: "horizontal-scroll", el: wide.join(" | "), text: "", detail: `scrollWidth ${sw} > ${W}`, y: 0 }); }
  return out;
})()
"""

def run(mode, w):
    h = H[w]; tagdir = f"{OUT}/{TAG}"; shots = f"{tagdir}/shots"; os.makedirs(shots, exist_ok=True)
    results = []
    jl = f"{tagdir}/{mode}-{w}.jsonl"
    done = set()
    if os.path.exists(jl):
        for line in open(jl):
            rec = json.loads(line); done.add(rec["route"]); results.extend(rec["issues"])
    with sync_playwright() as p:
        b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
        mob = w < 640
        for route in ROUTES:
            if route in done:
                continue
            mark = len(results)
            ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=1, is_mobile=mob, has_touch=mob)
            ctx.add_init_script(f"try{{localStorage.setItem('cck-theme','{mode}')}}catch(e){{}}")
            pg = ctx.new_page(); errs = []
            pg.on("pageerror", lambda e: errs.append(str(e)[:200]))
            name = (route.strip("/").replace("/", "_") or "home")[:60]
            try:
                sep = "&" if "?" in route else "?"
                pg.goto(f"{BASE}{route}{sep}intro=off", wait_until="networkidle", timeout=45000)
                pg.wait_for_timeout(1500)
                pg.screenshot(path=f"{shots}/{mode}-{w}-{name}-noscroll.png")
                # Stuck-at-zero check with no scrolling: anything in the first viewport with text at opacity 0.
                first = pg.evaluate(CHECK)
                first = [i for i in first if i["kind"] == "hidden-after-scroll" and i["y"] < h * 0.9]
                for i in first: i["kind"] = "hidden-on-load-in-first-viewport"
                total = pg.evaluate("document.documentElement.scrollHeight")
                y = 0
                while y < total:
                    y += h * 0.45; pg.evaluate(f"window.scrollTo(0,{int(y)})"); pg.wait_for_timeout(260)
                    total = pg.evaluate("document.documentElement.scrollHeight")
                pg.wait_for_timeout(1400)
                issues = pg.evaluate(CHECK)
                # Back to the top for a full-page capture with everything revealed.
                pg.screenshot(path=f"{shots}/{mode}-{w}-{name}-full.png", full_page=True, timeout=90000)
                for i in first + issues:
                    i.update(route=route, mode=mode, width=w); results.append(i)
                for e in errs: results.append({"kind": "page-error", "route": route, "mode": mode, "width": w, "el": "", "text": "", "detail": e, "y": 0})
                print(mode, w, route, len(first) + len(issues), flush=True)
            except Exception as ex:
                results.append({"kind": "audit-error", "route": route, "mode": mode, "width": w, "el": "", "text": "", "detail": str(ex)[:200], "y": 0}); print("ERR", route, ex, flush=True)
            ctx.close()
            with open(jl, "a") as f:
                f.write(json.dumps({"route": route, "issues": results[mark:]}) + "\n")
        b.close()
    json.dump(results, open(f"{tagdir}/{mode}-{w}.json", "w"), indent=1)

for m in MODES:
    for w in WIDTHS:
        run(m, w)
print("done")
