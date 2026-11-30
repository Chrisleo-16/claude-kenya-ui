"""Reference-versus-ours pairs at 1440x900 for every Summit Season section, saved in touch/."""
from PIL import Image, ImageDraw, ImageFont
import os
REF = "/workspace/claude-kenya-ui/inspiration/world-class"
T = "/workspace/claude-kenya-ui/redesign-screenshots/summit-season/touch"
PAIRS = [
    ("manifesto-lando", "lando-d-03-scroll", "ours-manifesto", "Lando Norris", "Manifesto"),
    ("reveal-nynj", "nynjfwc26-d-01-hero", "ours-reveal", "FIFA NYNJ", "+254 reveal, cut-out"),
    ("reveal-interlude-nynj", "nynjfwc26-d-04-scroll", "ours-reveal-interlude", "FIFA NYNJ", "+254 reveal, interlude"),
    ("fixtures-stripe", "stripe-sessions-d-01-hero", "ours-fixtures", "Stripe Sessions", "Fixtures header and next ticket"),
    ("fixtures-tomorrowland", "tomorrowland-d-01-hero", "ours-fixtures-rail-hover", "Tomorrowland", "Fixture stubs (first card hovered)"),
    ("agenda-stripe", "stripe-sessions-d-05-scroll", "ours-agenda", "Stripe Sessions", "Agenda and guides"),
    ("stats-config", "figma-config-d-02-scroll", "ours-stats", "Figma Config", "Stats"),
    ("talks-config", "figma-config-d-05-scroll", "ours-talks-hover", "Figma Config", "Talks (last card hovered)"),
    ("players-jjettas", "jjettas-d-03-scroll", "ours-players-hover", "jjettas", "Players (first card hovered)"),
    ("podium-f1", "f1-d-04-scroll", "ours-podium", "F1", "Podium"),
    ("roles-champions4good", "champions4good-d-03-scroll", "ours-roles", "Champions for Good", "Pick your role"),
    ("partners-f1", "f1-d-05-scroll", "ours-partners-hover", "F1", "Partners (one cell hovered)"),
    ("footer-f1", "f1-d-05-scroll", "ours-footer", "F1", "Footer"),
]
def font(s):
    for f in ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]:
        if os.path.exists(f): return ImageFont.truetype(f, s)
    return ImageFont.load_default()
F = font(26)
for name, ref, ours, rname, sect in PAIRS:
    a = Image.open(f"{REF}/{ref}.png").convert("RGB").resize((1440, 900))
    b = Image.open(f"{T}/{ours}-1440.png").convert("RGB").resize((1440, 900), Image.LANCZOS)
    W, H, G, HD = 1440 * 2 + 24, 900 + 64, 24, 64
    out = Image.new("RGB", (W, H), (35, 32, 27))
    out.paste(a, (0, HD)); out.paste(b, (1440 + G, HD))
    d = ImageDraw.Draw(out)
    d.text((20, 18), f"Reference: {rname}", fill=(251, 247, 240), font=F)
    d.text((1440 + G + 20, 18), f"Ours: {sect}", fill=(217, 119, 87), font=F)
    out.save(f"{T}/{name}-vs-ours-1440.png", optimize=True)
    print(name)
