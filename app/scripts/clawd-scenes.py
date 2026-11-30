"""Composite Clawd into the three county photos (all reuse-licensed, see notes/county-maps.md).
- Nairobi: KICC, CC0, Francis Akuka for the Wikimedia Foundation. Clawd stands on the rooftop deck with binoculars.
- Kisumu: "Fisherman at dusk on Lake Victoria", CC BY-SA 4.0, Africraigs. Clawd sits in the boat as a silhouette, fishing.
- Mombasa: Nyali Beach, CC BY 3.0, CT Cooper. The photo is the base; the skier is a separate sprite so it can ski out on scroll.
Clawd is treated like a small painted figure: a short extruded side for depth, light from the scene's sun,
a soft contact shadow, the photo's haze and grain, and edge softness matched to the lens.
Usage: python3 scripts/clawd-scenes.py   (reads /workspace/claude-kenya-ui/data-sources/photos)"""
import os, sys, random, importlib.util
from PIL import Image, ImageFilter, ImageChops, ImageDraw, ImageEnhance
from playwright.sync_api import sync_playwright

SRC = "/workspace/claude-kenya-ui/data-sources/photos"
OUT = "public/scenes"
spec = importlib.util.spec_from_file_location("poses", "scripts/clawd-poses.py"); poses = importlib.util.module_from_spec(spec); spec.loader.exec_module(poses)

def render(svg, height):
    """Rasterise a pose SVG at a given pixel height, transparent background."""
    with sync_playwright() as p:
        b = p.chromium.launch(channel="chrome", args=["--no-sandbox"])
        pg = b.new_page(viewport={"width": 2400, "height": height + 4})
        pg.set_content(f"<html><body style='margin:0;background:transparent'><div id=s style='height:{height}px;display:inline-block'>{svg.replace('<svg ', '<svg style=\"height:100%;width:auto;display:block\" ')}</div></body></html>")
        el = pg.locator("#s"); path = "/tmp/_pose.png"; el.screenshot(path=path, omit_background=True); b.close()
    return Image.open(path).convert("RGBA")

def solid(mask, rgb):
    im = Image.new("RGBA", mask.size, rgb + (0,)); im.putalpha(mask); return im

def extrude(sprite, dx, dy, steps, side_rgb):
    """Give a flat sprite a short side face, like a cut-out figure with thickness."""
    a = sprite.getchannel("A")
    W, H = sprite.size; pad = int(steps * max(abs(dx), abs(dy))) + 4
    can = Image.new("RGBA", (W + 2 * pad, H + 2 * pad), (0, 0, 0, 0))
    for k in range(steps, 0, -1):
        shade = tuple(int(c * (0.78 + 0.22 * (1 - k / steps))) for c in side_rgb)
        can.alpha_composite(solid(a, shade), (pad + int(dx * k), pad + int(dy * k)))
    can.alpha_composite(sprite, (pad, pad))
    return can, pad

def light(sprite, top=1.12, bottom=0.82, left=1.06, right=0.92):
    """Multiply a soft key-light gradient over the sprite (top-left sun)."""
    W, H = sprite.size
    g = Image.new("L", (W, H))
    px = g.load()
    for y in range(H):
        for x in range(0, W, 2):
            v = (top + (bottom - top) * y / H) * (left + (right - left) * x / W)
            px[x, y] = max(0, min(255, int(v * 200)))
            if x + 1 < W: px[x + 1, y] = px[x, y]
    rgb = sprite.convert("RGB"); r = Image.merge("RGB", [ImageChops.multiply(c, g).point(lambda v: min(255, int(v * 255 / 200))) for c in rgb.split()])
    out = r.convert("RGBA"); out.putalpha(sprite.getchannel("A")); return out

def grade(sprite, haze_rgb, haze, sat=0.9, contrast=0.92):
    a = sprite.getchannel("A")
    rgb = ImageEnhance.Color(sprite.convert("RGB")).enhance(sat)
    rgb = ImageEnhance.Contrast(rgb).enhance(contrast)
    rgb = Image.blend(rgb, Image.new("RGB", rgb.size, haze_rgb), haze)
    out = rgb.convert("RGBA"); out.putalpha(a); return out

def grain(sprite, amount=7, seed=3):
    random.seed(seed); W, H = sprite.size
    n = Image.effect_noise((W, H), amount * 4).point(lambda v: 128 + (v - 128) * amount // 28)
    rgb = sprite.convert("RGB"); rgb = ImageChops.add(rgb, Image.merge("RGB", [n] * 3), 1, -128)
    out = rgb.convert("RGBA"); out.putalpha(sprite.getchannel("A")); return out

def soften(sprite, r=0.7):
    a = sprite.getchannel("A").filter(ImageFilter.GaussianBlur(r))
    out = sprite.filter(ImageFilter.GaussianBlur(r * 0.6)); out.putalpha(a); return out

def contact_shadow(size, w, h, opacity=150, blur=6):
    m = Image.new("L", size, 0); d = ImageDraw.Draw(m)
    cx, cy = size[0] // 2, size[1] // 2; d.ellipse((cx - w // 2, cy - h // 2, cx + w // 2, cy + h // 2), fill=opacity)
    return solid(m.filter(ImageFilter.GaussianBlur(blur)), (20, 16, 14))

def nairobi():
    src = Image.open(f"{SRC}/kicc.jpg").convert("RGBA")  # 3840 x 2560
    im = src.copy()
    H = 150
    s = render(poses.binoculars(), H)
    s = light(s, top=1.15, bottom=0.8, left=1.1, right=0.86)
    s, pad = extrude(s, 1.2, 0, 8, (150, 74, 52))
    s = grade(s, (196, 220, 236), 0.16, sat=0.85, contrast=0.88)
    s = grain(soften(s, 0.8), 6)
    # Rooftop deck: railing top at about y=511, deck edge at y=523. Clawd stands just behind the rail.
    fx, fy = 1650, 534
    unit = H / 17  # pose viewBox is 17 units tall, with the feet at unit 15 + 1
    feet = pad + int(16 * unit)
    sh = contact_shadow((360, 80), 220, 14, 140, 5)
    im.alpha_composite(sh, (fx - 180 + 8, fy - 40 - 3))
    im.alpha_composite(s, (fx - s.width // 2, fy - feet))
    # Put the white railing back in front of Clawd's legs.
    band = (fx - s.width // 2 - 4, 500, fx + s.width // 2 + 4, 527)
    rail = src.crop(band); m = rail.convert("L").point(lambda v: 255 if v > 196 else 0).filter(ImageFilter.GaussianBlur(0.6))
    im.paste(rail, band[:2], m)
    out = im.crop((1080, 40, 2280, 1540)).convert("RGB").resize((1200, 1500), Image.LANCZOS)
    out.save(f"{OUT}/nairobi-kicc-clawd.webp", quality=86, method=6)
    im.crop((1400, 300, 1950, 600)).save("/tmp/n_detail.png")
    return out

def kisumu():
    im = Image.open(f"{SRC}/lake-dusk.jpg").convert("RGBA")  # 3484 x 2332
    sil = (6, 2, 1)
    unit = 9.6
    s = render(poses.fishing(fill="#060201", rod=False), int(14 * unit))  # viewBox 27 x 14 units, origin at (-1, -1)
    s = soften(s, 0.9)
    # Warm rim light along the top edges, as the setting sun gives the fishermen.
    a = s.getchannel("A"); up = ImageChops.offset(a, 0, 3)
    edge = ImageChops.subtract(a, up).filter(ImageFilter.GaussianBlur(1.4)).point(lambda v: int(v * 0.85))
    # Seat Clawd between the bow paddler and the pair: torso bottom on the gunwale (about y=1228 here).
    cx, hull = 1180, 1230
    ox = int(cx - 13.5 * unit + 1 * unit) - int(unit)  # body centre at unit 12
    oy = int(hull - 13 * unit)  # body bottom (unit 12.08) on the gunwale
    layer = Image.new("RGBA", im.size, (0, 0, 0, 0))
    layer.alpha_composite(s, (ox, oy)); layer.alpha_composite(solid(edge, (240, 140, 64)), (ox, oy))
    # The hull sits in front: hide anything below the gunwale line.
    keep = Image.new("L", im.size, 0); ImageDraw.Draw(keep).polygon([(0, 0), (im.width, 0), (im.width, hull - 6), (ox, hull - 9), (0, hull - 12)], fill=255)
    layer.putalpha(ImageChops.multiply(layer.getchannel("A"), keep.filter(ImageFilter.GaussianBlur(1.5))))
    im.alpha_composite(layer)
    # Rod from the right hand up and out over the water, and a line down past the bow side into the lake.
    hand = (ox + int(25.2 * unit), oy + int(5.4 * unit))
    tip = (hand[0] + 300, hand[1] - 290)
    water = (tip[0] + 70, 1395)
    d = ImageDraw.Draw(im)
    rod = Image.new("L", im.size, 0); rd = ImageDraw.Draw(rod)
    rd.line([hand, tip], fill=255, width=6); rd.line([(tip[0] - 2, tip[1]), (tip[0] + 1, tip[1] - 2)], fill=255, width=4)
    pts = [(tip[0] + (water[0] - tip[0]) * t + 18 * (t * (1 - t)) * 4, tip[1] + (water[1] - tip[1]) * t) for t in [i / 40 for i in range(41)]]
    rd.line(pts, fill=200, width=2)
    im.alpha_composite(solid(rod.filter(ImageFilter.GaussianBlur(0.8)), sil))
    # A small ripple where the line enters the lake.
    ring = Image.new("L", (110, 34), 0); ImageDraw.Draw(ring).ellipse((10, 10, 100, 24), outline=90, width=2)
    im.alpha_composite(solid(ring.filter(ImageFilter.GaussianBlur(1.3)), (255, 200, 130)), (water[0] - 55, water[1] - 15))
    im = grain(im, 4)
    out = im.crop((430, 660, 2030, 1595)).convert("RGB").resize((1500, 876), Image.LANCZOS)
    out.save(f"{OUT}/kisumu-lake-clawd.webp", quality=86, method=6)
    im.crop((700, 850, 1900, 1500)).save("/tmp/k_detail.png")
    return out

def mombasa():
    im = Image.open(f"{SRC}/nyali.jpg").convert("RGB")  # 3840 x 2560
    base = im.crop((0, 260, 3840, 2260)).resize((1600, 833), Image.LANCZOS)
    base.save(f"{OUT}/mombasa-nyali.webp", quality=84, method=6)
    # Skier sprite: lit from the high morning sun on the left, a short side face, and spray behind.
    H = 320
    s = render(poses.skiing(), H)
    s = light(s, top=1.14, bottom=0.84, left=1.06, right=0.9)
    s, pad = extrude(s, 1.2, -0.5, 7, (150, 74, 52))
    s = grade(s, (190, 214, 226), 0.08, sat=0.92, contrast=0.95)
    s = soften(s, 0.7)
    W, Hh = s.size
    can = Image.new("RGBA", (W + 520, Hh + 140), (0, 0, 0, 0))
    # Spray: a fan of droplets thrown up and back from the ski, plus a foam streak on the water.
    random.seed(11); spray = Image.new("L", can.size, 0); d = ImageDraw.Draw(spray)
    sx, sy = 520 + int(W * 0.12), Hh + 40  # ski tail
    for i in range(1500):
        t = random.random() ** 0.7
        x = sx - t * 500 + random.gauss(0, 14); y = sy - (t * (1 - t)) * 520 * random.random() + random.gauss(0, 8)
        r = random.choice([1, 1, 2, 2, 3, 4]) * (1.2 - t * 0.6)
        d.ellipse((x - r, y - r, x + r, y + r), fill=int(120 + 135 * (1 - t) * random.random()))
    foam = Image.new("L", can.size, 0); fd = ImageDraw.Draw(foam)
    fd.polygon([(sx + 40, sy - 4), (sx - 520, sy - 26), (sx - 520, sy + 30), (sx + 40, sy + 8)], fill=170)
    foam = foam.filter(ImageFilter.GaussianBlur(10))
    water = ImageChops.lighter(spray.filter(ImageFilter.GaussianBlur(1.4)), foam)
    can.alpha_composite(solid(water, (246, 250, 250)))
    can.alpha_composite(s, (520 - pad, 40 - pad + 20))
    # Spray in front of the ski tail.
    front = Image.new("L", can.size, 0); d2 = ImageDraw.Draw(front)
    for i in range(260):
        x = sx + random.gauss(-30, 40); y = sy + random.gauss(-6, 10); r = random.choice([1, 2, 2, 3])
        d2.ellipse((x - r, y - r, x + r, y + r), fill=random.randint(120, 230))
    can.alpha_composite(solid(front.filter(ImageFilter.GaussianBlur(1.1)), (250, 252, 252)))
    can = can.crop(can.getbbox())
    can.save(f"{OUT}/mombasa-skier.webp", quality=88, method=6, lossless=False)
    can.save("/tmp/skier.png")
    print("skier", can.size)
    return base

if __name__ == "__main__":
    os.makedirs(OUT, exist_ok=True)
    which = sys.argv[1:] or ["nairobi", "kisumu", "mombasa"]
    for w in which: globals()[w](); print("done", w)
