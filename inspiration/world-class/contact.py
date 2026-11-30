from PIL import Image, ImageDraw, ImageFont
W='/workspace/claude-kenya-ui/inspiration/world-class/'
PAPER=(244,238,227); INK=(35,32,27); CLAY=(168,78,45); ORANGE=(217,119,87)
F='/usr/share/fonts/truetype/sand-box/google/'
def font(path,size,w=None):
    f=ImageFont.truetype(F+path,size)
    if w:
        try: f.set_variation_by_axes([w] if 'Inter-' in path else f.get_variation_axes() and [ax['default'] for ax in f.get_variation_axes()])
        except Exception: pass
    return f
title=ImageFont.truetype(F+'Fraunces/Fraunces-VariableFont_SOFT,WONK,opsz,wght.ttf',54)
h=ImageFont.truetype(F+'Fraunces/Fraunces-VariableFont_SOFT,WONK,opsz,wght.ttf',30)
try: h.set_variation_by_name('SemiBold')
except Exception: pass
b=ImageFont.truetype(F+'Inter/Inter-VariableFont_opsz,wght.ttf',17)
s=ImageFont.truetype(F+'Inter/Inter-VariableFont_opsz,wght.ttf',14)
rows=[
('Baseline','Claude Community Australia','claudecommunity.com.au','The smart structure we keep',['../claude-community-australia.jpg','../claude-community-australia-mid.png',None]),
('1','Lando Norris (Awwwards Site of the Year 2025)','landonorris.com','Topographic hero, sticky next-race ticket, signature draw, highlighted manifesto',['lando-d-01-hero.png','lando-d-03-scroll.png','lando-m-02-scroll.png']),
('2','Justin Jefferson','jjettas.com','Trading-card moments carousel, giant ghost words, editorial easing',['jjettas-d-02-scroll.png','jjettas-d-04-scroll.png','jjettas-m-02-scroll.png']),
('3','FIFA World Cup 26 New York New Jersey','nynjfwc26.com','Photo-filled giant numerals that zoom open into the city',['nynjfwc26-d-01-hero.png','nynjfwc26-d-03-scroll.png','nynjfwc26-m-01-hero.png']),
('4','Champions for Good Club','champions4good.club','Poster type, pictogram figures, one colour world per section',['champions4good-d-01-hero.png','champions4good-d-03-scroll.png','champions4good-m-01-hero.png']),
('5','Stripe Sessions','stripesessions.com','Date and venue hero, speaker coverflow, agenda at a glance, passes',['stripe-sessions-d-01-hero.png','stripe-sessions-d-04-scroll.png','stripe-sessions-m-01-hero.png']),
('6','Figma Config','config.figma.com','Crowd photo under a giant wordmark, ticket price, big stats, talk cards',['figma-config-d-01-hero.png','figma-config-d-02-scroll.png','figma-config-m-03-scroll.png']),
('7','Formula 1','formula1.com','Podium standings cards, season calendar rail, news mosaic',['f1-d-01-hero.png','f1-d-03-scroll.png','f1-m-05-scroll.png']),
('8','Tomorrowland','tomorrowland.com','Cinematic hero, date-stub event cards, persistent mini player',['tomorrowland-d-01-hero.png','tomorrowland-d-03-scroll.png','tomorrowland-m-02-scroll.png']),
('9','Nyege Nyege (Uganda)','nyegenyege.com','East African festival: day-by-day recap cards, lineup tiles',['nyege-d-01-hero.png','nyege-d-02-scroll.png','nyege-m-03-scroll.png']),
('10','Igloo Inc (Awwwards Site of the Year 2024)','igloo.inc','One hero object assembled from blocks as you scroll (stretch goal)',['igloo-d-01-hero.png','igloo-d-04-scroll.png','igloo-m-01-hero.png']),
]
DW,DH=560,350; MW,MH=162,350; PAD=28; LABEL=300
RH=DH+PAD+54
WIDTH=PAD+LABEL+PAD+DW+18+DW+18+MW+PAD
HEIGHT=150+len(rows)*RH+70
img=Image.new('RGB',(WIDTH,HEIGHT),PAPER); d=ImageDraw.Draw(img)
d.text((PAD,36),'World-class references for Claude Community Kenya',font=title,fill=INK)
d.text((PAD,104),'Desktop 1440 hero  |  Desktop signature section  |  Mobile 390.  Layout and motion only: Claude Kenya keeps its own colours, fonts and Clawd.',font=b,fill=CLAY)
y=150
for num,name,url,move,files in rows:
    d.rectangle([PAD,y,WIDTH-PAD,y+RH-PAD],outline=(214,204,186),width=1,fill=(250,246,239))
    d.text((PAD+16,y+14),('#'+num) if num.isdigit() else num,font=h,fill=ORANGE if num.isdigit() else CLAY)
    # wrap name
    import textwrap
    yy=y+56
    for ln in textwrap.wrap(name,26): d.text((PAD+16,yy),ln,font=b,fill=INK); yy+=22
    d.text((PAD+16,yy+4),url,font=s,fill=CLAY); yy+=30
    for ln in textwrap.wrap(move,34): d.text((PAD+16,yy),ln,font=s,fill=INK); yy+=19
    x=PAD+LABEL+PAD
    for i,f in enumerate(files):
        tw,th=(MW,MH) if i==2 else (DW,DH)
        if f:
            try:
                im=Image.open(W+f).convert('RGB')
                if i==2: im=im.resize((MW,int(im.height*MW/im.width))).crop((0,0,MW,MH))
                else: im=im.resize((DW,int(im.height*DW/im.width))).crop((0,0,DW,DH))
                img.paste(im,(x,y+14))
            except Exception as e: print('miss',f,e)
        else:
            d.rectangle([x,y+14,x+tw,y+14+th],fill=(236,228,214)); d.text((x+12,y+24),'desktop only',font=s,fill=CLAY)
        d.rectangle([x,y+14,x+tw,y+14+th],outline=INK,width=1)
        x+=tw+18
    y+=RH
d.text((PAD,HEIGHT-52),'Captured 30 November 2026 (EAT, UTC+3) with headless Playwright. NBA.com and the Paris 2024 site block the box network, so they are not pictured.',font=s,fill=INK)
d.text((PAD,HEIGHT-30),'Disney, Apple Events, Nike, Premier League, FIFA.com, McLaren, Real Madrid, Google I/O, Vercel Ship, Linear, Coachella, Spotify Wrapped and Marvel were captured and not shortlisted.',font=s,fill=INK)
img.save(W+'../world-class-compare.png'); print(img.size)
