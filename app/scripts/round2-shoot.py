"""Round 2 captures: /events, the People section and the partner logos, at 1440 and 390, in dark and
light, plus a reference-versus-ours pair for the People section.
Usage: python3 scripts/round2-shoot.py [BASE]"""
import sys
from PIL import Image
from playwright.sync_api import sync_playwright
BASE = sys.argv[1] if len(sys.argv) > 1 else "http://localhost:3107"
OUT = "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/round2"
SIZES = [(1440, 900, "1440"), (390, 844, "390")]

def ctx_for(b, w, h, tag, theme):
    ctx = b.new_context(viewport={"width": w, "height": h}, device_scale_factor=2 if tag == "390" else 1, is_mobile=tag == "390", has_touch=tag == "390")
    ctx.add_init_script(f"try {{ localStorage.setItem('cck-theme', '{theme}'); sessionStorage.setItem('cck-intro-seen', '1'); }} catch (e) {{}}")
    return ctx

def settle(pg, sel, off=-90):
    pg.locator(sel).first.scroll_into_view_if_needed()
    pg.evaluate(f"(() => {{ const el = document.querySelector('{sel}'); const y = el.getBoundingClientRect().top + scrollY + ({off}); scrollTo(0, y); }})()")
    pg.wait_for_timeout(1400)

def section_shot(pg, sel, path):
    pg.evaluate(f"document.querySelector('{sel}').closest('section').scrollIntoView()"); pg.wait_for_timeout(1400)
    pg.locator(sel).first.evaluate("el => el.closest('section').querySelectorAll('[data-reveal]').forEach(n => { n.style.opacity = 1; n.style.transform = 'none'; })")
    pg.wait_for_timeout(300)
    pg.locator(sel).first.locator("xpath=ancestor-or-self::section[1]").screenshot(path=path)

with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
    for theme in ["dark", "light"]:
        for w, h, tag in SIZES:
            ctx = ctx_for(b, w, h, tag, theme); pg = ctx.new_page()
            pg.goto(f"{BASE}/events?intro=off", wait_until="networkidle"); pg.wait_for_timeout(900)
            pg.screenshot(path=f"{OUT}/events-top-{theme}-{tag}.png")
            settle(pg, "#past", -100); pg.screenshot(path=f"{OUT}/events-list-{theme}-{tag}.png")
            pg.screenshot(path=f"{OUT}/events-full-{theme}-{tag}.png", full_page=True)
            pg.goto(f"{BASE}/?intro=off", wait_until="networkidle"); pg.wait_for_timeout(1200)
            # Scroll through once so the scroll-driven sections settle, then shoot each section whole.
            pg.evaluate("(async () => { for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); } })()"); pg.wait_for_timeout(1500)
            section_shot(pg, "#players-title", f"{OUT}/home-people-{theme}-{tag}.png")
            section_shot(pg, "#partners-title", f"{OUT}/home-partners-{theme}-{tag}.png")
            section_shot(pg, "#fixtures", f"{OUT}/home-fixtures-{theme}-{tag}.png")
            pg.goto(f"{BASE}/team?intro=off", wait_until="networkidle"); pg.wait_for_timeout(900)
            settle(pg, "#people-title", -120); pg.screenshot(path=f"{OUT}/team-people-{theme}-{tag}.png")
            ctx.close()
    # Hover state on one partner cell (dark, 1440).
    ctx = ctx_for(b, 1440, 900, "1440", "dark"); pg = ctx.new_page()
    pg.goto(f"{BASE}/?intro=off", wait_until="networkidle"); pg.wait_for_timeout(1000)
    section_shot(pg, "#partners-title", "/tmp/_p.png")
    pg.locator("[data-partner-logo]").nth(1).hover(); pg.wait_for_timeout(600)
    pg.locator("#partners-title").locator("xpath=ancestor-or-self::section[1]").screenshot(path=f"{OUT}/home-partners-hover-dark-1440.png")
    # Our People section at 1440 for the pair.
    section_shot(pg, "#players-title", f"{OUT}/_ours-people-1440.png")
    ctx.close()
    # Reference: claudecommunity.com.au, the "Run by locals" section, 1440, viewed for study only.
    ctx = b.new_context(viewport={"width": 1440, "height": 900}); pg = ctx.new_page()
    pg.goto("https://claudecommunity.com.au/", wait_until="networkidle", timeout=60000); pg.wait_for_timeout(1500)
    sec = pg.locator("section:has(h2:has-text('Run by locals'))").first
    sec.scroll_into_view_if_needed(); pg.wait_for_timeout(1500)
    sec.screenshot(path=f"{OUT}/_ref-people-1440.png")
    ctx.close(); b.close()

# Side by side pair, scaled to the same width.
ref = Image.open(f"{OUT}/_ref-people-1440.png").convert("RGB"); ours = Image.open(f"{OUT}/_ours-people-1440.png").convert("RGB")
W = 1440
ref = ref.resize((W, int(ref.height * W / ref.width))); ours = ours.resize((W, int(ours.height * W / ours.width)))
pair = Image.new("RGB", (W * 2 + 24, max(ref.height, ours.height)), (128, 128, 128))
pair.paste(ref, (0, 0)); pair.paste(ours, (W + 24, 0))
pair.save(f"{OUT}/people-australia-vs-ours-1440.png")
print("done")
