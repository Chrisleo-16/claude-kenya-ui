#!/usr/bin/env python3
"""Swatch the EXISTING CCK brand colours and show Kenyan patterns rendered in those colours only."""
from PIL import Image, ImageDraw, ImageFont
from pathlib import Path

# Existing public-theme tokens (computed from https://www.claudekenya.org/ on 30 Nov 2026)
PAPER = "#f4eee3"
PAPER_CARD = "#fbf7f0"
PAPER_ALT = "#efe7d8"
INK = "#23201b"
INK_SOFT = "#5c5349"
INK_MUTED = "#6a6155"
INK_FAINT = "#756a5c"
CLAY = "#a84e2d"
CLAY_DARK = "#8f4023"
CLAY_LIGHT = "#e6906f"
SAND = "#e4dac8"
SAND2 = "#ddd3c2"
SCRIM = "#23201b"
SCRIM_TEXT = "#fbf7f0"
SCRIM_TEXT_SOFT = "#e9e0d2"
FOOTER_TEXT = "#e9e0d2"
FOOTER_SOFT = "#c7beb0"
FOOTER_MUTED = "#a79e90"
FOOTER_FAINT = "#958b7c"
FOOTER_BORDER = "#3b352d"
ON_BAND = "#fbf7f0"
ON_BAND_SOFT = "#f1e6d8"
ERROR = "#a03024"
CLAUDE_ORANGE = "#d97757"  # --green-primary in persona-pro chrome (mislabeled)
PRO_BG = "#141413"
PRO_CARD = "#1e1e1d"
PRO_TEXT = "#faf9f5"
PRO_BORDER = "#2a2a28"

W, H = 1600, 2000
img = Image.new("RGB", (W, H), PAPER)
d = ImageDraw.Draw(img)

def font(path, size):
    return ImageFont.truetype(path, size)

# Prefer the same families the site already uses
def first_existing(cands):
    for p in cands:
        if Path(p).exists():
            return p
    return "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"

# locate fonts
import glob
def find_font(patterns):
    for pat in patterns:
        hits = glob.glob(pat, recursive=True)
        if hits:
            return hits[0]
    return None

inter = find_font([
    "/usr/share/fonts/**/Inter-Regular*.ttf",
    "/usr/share/fonts/**/Inter[wght]*.ttf",
    "/usr/share/fonts/**/Inter-Variable*.ttf",
    "/usr/share/fonts/**/Inter*.ttf",
])
inter_sb = find_font([
    "/usr/share/fonts/**/Inter-SemiBold*.ttf",
    "/usr/share/fonts/**/Inter-Medium*.ttf",
]) or inter
inter_bd = find_font([
    "/usr/share/fonts/**/Inter-Bold*.ttf",
    "/usr/share/fonts/**/Inter-SemiBold*.ttf",
]) or inter
news = find_font([
    "/usr/share/fonts/**/Newsreader-Regular*.ttf",
    "/usr/share/fonts/**/Newsreader[opsz,wght]*.ttf",
    "/usr/share/fonts/**/Newsreader*.ttf",
])
fraunces = find_font([
    "/usr/share/fonts/**/Fraunces-Regular*.ttf",
    "/usr/share/fonts/**/Fraunces*.ttf",
])
mono = find_font([
    "/usr/share/fonts/**/JetBrainsMono-Regular*.ttf",
    "/usr/share/fonts/**/DejaVuSansMono.ttf",
])

print("fonts", inter, inter_bd, news, fraunces, mono)

F_DISPLAY = font(news or inter, 54)
F_H2 = font(news or inter, 32)
F_H3 = font(inter_bd or inter, 16)
F_BODY = font(inter, 16)
F_SMALL = font(inter, 13)
F_TINY = font(inter, 12)
F_HEX = font(mono or inter, 14)
F_LABEL = font(inter_sb or inter, 13)
F_KICKER = font(inter_sb or inter, 12)

def hex2rgb(h):
    h = h.lstrip("#")
    return tuple(int(h[i:i+2], 16) for i in (0, 2, 4))

def text(xy, s, f, fill=INK, anchor="lt"):
    d.text(xy, s, font=f, fill=fill, anchor=anchor)

# Top clay band — existing top-bar colour
d.rectangle([0, 0, W, 46], fill=CLAY)
text((W//2, 23), "EXISTING BRAND COLOURS  ·  DO NOT CHANGE THIS PALETTE", F_KICKER, ON_BAND, "mm")

# Title
text((80, 86), "Claude Community Kenya", F_DISPLAY, INK)
text((80, 150), "Current brand colours, and Kenyan patterns rendered in them", F_BODY, INK_SOFT)

# Intro
intro = (
    "These tokens were read from computed CSS on www.claudekenya.org on 30 November 2026 "
    "(Africa/Nairobi). Kenyan identity should come from pattern, imagery, typography and copy, "
    "not from a new flag-inspired palette."
)
# wrap
def wrap(s, f, width):
    words = s.split()
    lines, cur = [], ""
    for w in words:
        trial = (cur + " " + w).strip()
        if d.textlength(trial, font=f) <= width:
            cur = trial
        else:
            if cur: lines.append(cur)
            cur = w
    if cur: lines.append(cur)
    return lines

y = 186
for line in wrap(intro, F_BODY, W-160):
    text((80, y), line, F_BODY, INK_SOFT)
    y += 22

# --- Swatch helpers
def swatch(x, y, col, name, hexcode, w=230, h=118, fg=None):
    d.rounded_rectangle([x, y, x+w, y+h], radius=12, fill=col)
    # inner hairline
    d.rounded_rectangle([x, y, x+w, y+h], radius=12, outline=SAND2, width=1)
    # choose contrast
    r,g,b = hex2rgb(col)
    lum = (0.2126*(r/255)**2.2 + 0.7152*(g/255)**2.2 + 0.0722*(b/255)**2.2)
    tcol = PAPER_CARD if lum < 0.45 else INK
    if fg: tcol = fg
    text((x+16, y+28), name, F_LABEL, tcol)
    text((x+16, y+58), hexcode.upper(), F_HEX, tcol)
    return y+h

# Section: public light theme
y += 28
text((80, y), "PUBLIC SITE  ·  LIGHT THEME TOKENS", F_H3, CLAY)
y += 28

public = [
    (PAPER, "Paper", "#f4eee3", "Page ground"),
    (PAPER_CARD, "Paper card", "#fbf7f0", "Cards, on-band text"),
    (PAPER_ALT, "Paper alt", "#efe7d8", "Alternate bands"),
    (SAND, "Sand", "#e4dac8", "Borders, chips"),
    (SAND2, "Sand 2", "#ddd3c2", "Hairlines"),
    (INK, "Ink", "#23201b", "Headings, footer, scrim"),
    (INK_SOFT, "Ink soft", "#5c5349", "Body secondary"),
    (INK_MUTED, "Ink muted", "#6a6155", "Captions, labels"),
    (INK_FAINT, "Ink faint", "#756a5c", "Tertiary text"),
    (CLAY, "Clay", "#a84e2d", "Primary action, top bar"),
    (CLAY_DARK, "Clay dark", "#8f4023", "Hover, band hover"),
    (CLAY_LIGHT, "Clay light", "#e6906f", "Accent, footer accent"),
]

# 6 columns would be tight; use 5 then 7? 4x3 = 12
gap = 16
sw = 230
sh = 108
cols = 6
x0, y0 = 80, y
for i, (col, name, hx, role) in enumerate(public):
    c = i % cols
    r = i // cols
    x = x0 + c * (sw + gap)
    yy = y0 + r * (sh + 36)
    # slightly shorter swatch plus role under
    d.rounded_rectangle([x, yy, x+sw, yy+sh], radius=12, fill=col)
    d.rounded_rectangle([x, yy, x+sw, yy+sh], radius=12, outline=SAND2, width=1)
    rr,gg,bb = hex2rgb(col)
    lum = (0.2126*(rr/255)**2.2 + 0.7152*(gg/255)**2.2 + 0.0722*(bb/255)**2.2)
    tcol = PAPER_CARD if lum < 0.45 else INK
    text((x+14, yy+24), name, F_LABEL, tcol)
    text((x+14, yy+50), hx.upper(), F_HEX, tcol)
    text((x+14, yy+76), role, F_TINY, tcol)

y = y0 + 2 * (sh + 36) + 8

# Footer / on-dark extras in a slim row
text((80, y), "ON DARK SURFACES  ·  FOOTER AND HERO SCRIM", F_H3, CLAY)
y += 26
ondark = [
    (SCRIM, "Scrim / footer bg", "#23201b"),
    (SCRIM_TEXT, "Scrim text", "#fbf7f0"),
    (FOOTER_TEXT, "Footer text", "#e9e0d2"),
    (FOOTER_SOFT, "Footer soft", "#c7beb0"),
    (FOOTER_MUTED, "Footer muted", "#a79e90"),
    (ON_BAND_SOFT, "On-band soft", "#f1e6d8"),
]
sw2 = 230
for i, (col, name, hx) in enumerate(ondark):
    c = i % 6
    x = 80 + c * (sw2 + gap)
    d.rounded_rectangle([x, y, x+sw2, y+88], radius=12, fill=col)
    d.rounded_rectangle([x, y, x+sw2, y+88], radius=12, outline=FOOTER_BORDER, width=1)
    rr,gg,bb = hex2rgb(col)
    lum = (0.2126*(rr/255)**2.2 + 0.7152*(gg/255)**2.2 + 0.0722*(bb/255)**2.2)
    tcol = PAPER_CARD if lum < 0.45 else INK
    text((x+14, y+22), name, F_LABEL, tcol)
    text((x+14, y+50), hx.upper(), F_HEX, tcol)
y += 110

# Pro chrome (document, do not propose as replacement)
text((80, y), "PERSONA-PRO / UTILITY CHROME  ·  ALSO ALREADY ON THE SITE", F_H3, CLAY)
y += 22
for line in wrap("Used on /forgot-password, /reset-password, /verify-email and /account/data. --green-primary is named in CSS but resolves to Claude orange, not green. Documented here because it is already part of the brand, not as a proposed change.", F_SMALL, W-160):
    text((80, y), line, F_SMALL, INK_MUTED)
    y += 18
y += 8
pro = [
    (PRO_BG, "Pro bg primary", "#141413"),
    (PRO_CARD, "Pro card", "#1e1e1d"),
    (PRO_TEXT, "Pro text", "#faf9f5"),
    (PRO_BORDER, "Pro border", "#2a2a28"),
    (CLAUDE_ORANGE, "Claude orange", "#d97757"),
    (ERROR, "Error", "#a03024"),
]
for i, (col, name, hx) in enumerate(pro):
    x = 80 + i * (sw2 + gap)
    d.rounded_rectangle([x, y, x+sw2, y+88], radius=12, fill=col)
    d.rounded_rectangle([x, y, x+sw2, y+88], radius=12, outline=PRO_BORDER, width=1)
    rr,gg,bb = hex2rgb(col)
    lum = (0.2126*(rr/255)**2.2 + 0.7152*(gg/255)**2.2 + 0.0722*(bb/255)**2.2)
    tcol = PAPER_CARD if lum < 0.45 else INK
    text((x+14, y+22), name, F_LABEL, tcol)
    text((x+14, y+50), hx.upper(), F_HEX, tcol)
y += 120

# ---- PATTERNS ----
text((80, y), "KENYAN PATTERNS  ·  RENDERED ONLY IN THE COLOURS ABOVE", F_H3, CLAY)
y += 22
for line in wrap("Use these as quiet structure, not as costume. A thin band, a card edge, or a pull-quote frame is enough. Do not add flag green, flag red, or ocean blue as new brand colours.", F_BODY, W-160):
    text((80, y), line, F_BODY, INK_SOFT)
    y += 22
y += 16

panel_w = 460
panel_h = 340
gap_p = 24
panels = [
    ("Kikoi stripes", "Horizontal bands like coastal kikoi cloth. Use as a 8–12px rule under the terracotta top bar, a section divider, or the top edge of a card."),
    ("Beadwork geometry", "Concentric rings and dotted grids inspired by Maasai beadwork. Use as timeline dots, avatar rings, or a faint background behind 'The people'."),
    ("Kanga border", "A pindo-style ornamental frame around a proverb plate. Use for pull quotes or the 'Karibu' kicker, with the proverb in Newsreader italic."),
]

def draw_kikoi(box):
    x1,y1,x2,y2 = box
    d.rectangle(box, fill=PAPER_CARD)
    # stripes from top
    colours = [CLAY, PAPER, CLAY_DARK, SAND, INK, PAPER_ALT, CLAY_LIGHT, PAPER, CLAY, SAND2, INK_SOFT, PAPER_CARD]
    widths = [10, 18, 6, 22, 8, 14, 10, 28, 6, 16, 8, 20]
    yy = y1
    i = 0
    while yy < y2:
        h = widths[i % len(widths)]
        d.rectangle([x1, yy, x2, min(yy+h, y2)], fill=colours[i % len(colours)])
        yy += h
        i += 1
    # fringe at bottom
    for x in range(x1+6, x2-2, 8):
        d.line([(x, y2-16), (x, y2-2)], fill=CLAY_DARK, width=2)

def draw_beadwork(box):
    x1,y1,x2,y2 = box
    d.rectangle(box, fill=PAPER_ALT)
    cx, cy = (x1+x2)//2, (y1+y2)//2
    # concentric rings of beads
    palette = [CLAY, INK, CLAY_LIGHT, SAND, CLAY_DARK, PAPER_CARD, INK_SOFT]
    import math
    for ri, radius in enumerate(range(28, 150, 18)):
        col = palette[ri % len(palette)]
        n = max(8, int(radius * 0.7))
        rdot = 5 if ri % 2 == 0 else 3.5
        for k in range(n):
            ang = 2*math.pi * k / n
            px = cx + radius * math.cos(ang)
            py = cy + radius * math.sin(ang)
            d.ellipse([px-rdot, py-rdot, px+rdot, py+rdot], fill=col)
    # center disc
    d.ellipse([cx-18, cy-18, cx+18, cy+18], fill=CLAY)
    d.ellipse([cx-8, cy-8, cx+8, cy+8], fill=PAPER_CARD)

def draw_kanga(box):
    x1,y1,x2,y2 = box
    # outer clay
    d.rectangle(box, fill=CLAY)
    # inner sand border (pindo)
    m1 = 14
    d.rectangle([x1+m1, y1+m1, x2-m1, y2-m1], fill=SAND)
    # ornamental zigzag / diamond border
    m2 = 28
    d.rectangle([x1+m2, y1+m2, x2-m2, y2-m2], fill=CLAY_DARK)
    # diamond row in the pindo band
    def diamonds(yline, color, size=6, step=16):
        for x in range(x1+m1+10, x2-m1-6, step):
            d.polygon([(x, yline-size), (x+size, yline), (x, yline+size), (x-size, yline)], fill=color)
    diamonds(y1+m1+7, CLAY_DARK)
    diamonds(y2-m1-7, CLAY_DARK)
    # left/right diamonds
    for yy in range(y1+m1+18, y2-m1-10, 16):
        x = x1+m1+7
        d.polygon([(x, yy-6), (x+6, yy), (x, yy+6), (x-6, yy)], fill=CLAY_DARK)
        x = x2-m1-7
        d.polygon([(x, yy-6), (x+6, yy), (x, yy+6), (x-6, yy)], fill=CLAY_DARK)
    # proverb plate (mji / jina)
    m3 = 48
    d.rectangle([x1+m3, y1+m3, x2-m3, y2-m3], fill=PAPER_CARD)
    # text
    quote = "Karibu."
    sub = "Come in. The room is already yours."
    qfont = font(news or inter, 36)
    sfont = font(news or inter, 16)
    cx = (x1+x2)//2
    cy = (y1+y2)//2 - 6
    text((cx, cy-8), quote, qfont, INK, "mm")
    text((cx, cy+28), sub, sfont, INK_SOFT, "mm")

drawers = [draw_kikoi, draw_beadwork, draw_kanga]
px = 80
for i, ((title, blurb), drawer) in enumerate(zip(panels, drawers)):
    x = 80 + i * (panel_w + gap_p)
    # caption above? pattern then caption below inside a card
    card_top = y
    d.rounded_rectangle([x-8, y-8, x+panel_w+8, y+panel_h+118], radius=16, fill=PAPER_CARD, outline=SAND2, width=1)
    drawer((x, y, x+panel_w, y+panel_h))
    text((x+8, y+panel_h+18), title, font(news or inter, 24), INK)
    yy = y+panel_h+50
    for line in wrap(blurb, F_SMALL, panel_w-8):
        text((x+8, yy), line, F_SMALL, INK_SOFT)
        yy += 18

y = y + panel_h + 130

# Footer note
d.rectangle([0, H-70, W, H], fill=INK)
text((W//2, H-35), "Source: computed CSS custom properties on www.claudekenya.org  ·  Audit 30 November 2026  ·  Colours are existing tokens, not a proposal", F_TINY, SCRIM_TEXT_SOFT, "mm")

out = Path("/workspace/claude-kenya-ui/palette.png")
img.save(out, "PNG", optimize=True)
print("wrote", out, img.size, out.stat().st_size)
