"""Spark close-ups: our ClaudeThinking spark at 4x on dark and light, and, when a reference image
is given, a reference-versus-ours pair at the same height.
Usage: python3 scripts/spark-pair.py [REFERENCE_IMAGE]"""
import re, sys
from PIL import Image
from playwright.sync_api import sync_playwright
OUT = "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/round2/loader"
src = open("/workspace/claude-kenya-ui/app/src/components/ui/ClaudeThinking.tsx").read()
d = re.search(r'const SPARK = "([^"]+)"', src).group(1)
html = f'''<html><body style="margin:0;display:flex">
<div style="background:#262624;padding:48px"><svg viewBox="0 0 24 24" width="352" height="352"><path d="{d}" fill="#D97757"/></svg></div>
<div style="background:#faf9f5;padding:48px"><svg viewBox="0 0 24 24" width="352" height="352"><path d="{d}" fill="#D97757"/></svg></div>
<div style="background:#262624;padding:48px;display:flex;align-items:center;gap:24px"><svg viewBox="0 0 24 24" width="22" height="22"><path d="{d}" fill="#D97757"/></svg><svg viewBox="0 0 24 24" width="88" height="88"><path d="{d}" fill="#D97757"/></svg></div>
</body></html>'''
with sync_playwright() as p:
    b = p.chromium.launch(channel="chrome", args=["--no-sandbox"]); pg = b.new_page(viewport={"width": 1240, "height": 448}, device_scale_factor=2)
    pg.set_content(html); pg.wait_for_timeout(300)
    pg.screenshot(path=f"{OUT}/spark-ours-4x.png")
    pg.set_content(f'<html><body style="margin:0;background:#fff"><svg viewBox="0 0 24 24" width="512" height="512"><path d="{d}" fill="#D97757"/></svg></body></html>')
    pg.set_viewport_size({"width": 512, "height": 512}); pg.screenshot(path="/tmp/_spark-512.png"); b.close()
if len(sys.argv) > 1:
    ref = Image.open(sys.argv[1]).convert("RGB"); ours = Image.open("/tmp/_spark-512.png").convert("RGB")
    H = 1024
    ref = ref.resize((int(ref.width * H / ref.height), H)); ours = ours.resize((H, H))
    pair = Image.new("RGB", (ref.width + ours.width + 32, H), (128, 128, 128))
    pair.paste(ref, (0, 0)); pair.paste(ours, (ref.width + 32, 0))
    pair.save(f"{OUT}/spark-reference-vs-ours.png"); print("pair saved")
print("done")
