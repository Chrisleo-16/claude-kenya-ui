import re,sys,urllib.request,urllib.parse,os,collections
UA={'User-Agent':'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/131 Safari/537.36'}
def get(u):
    try: return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=20).read().decode('utf8','ignore')
    except Exception as e: return ''
for sid,url in [a.split('=',1) for a in sys.argv[1:]]:
    h=get(url); os.makedirs(sid,exist_ok=True); open(f'{sid}/index.html','w').write(h)
    srcs=[urllib.parse.urljoin(url,s) for s in re.findall(r'<script[^>]+src="([^"]+)"',h)]
    allj=h
    for s in srcs[:40]:
        if any(x in s for x in ['googletag','gtm','analytics','facebook','hotjar','cookie','onetrust','recaptcha']): continue
        allj+=get(s)
    open(f'{sid}/bundle.js','w').write(allj)
    durs=collections.Counter(re.findall(r'duration\s*:\s*([0-9.]+)',allj))
    eases=collections.Counter(re.findall(r'ease\s*:\s*["\']([a-zA-Z0-9.()_, -]+)["\']',allj))
    stag=collections.Counter(re.findall(r'stagger\s*:\s*([0-9.]+)',allj))
    libs=[k for k in ['gsap','ScrollTrigger','SplitText','Lenis','Flip','three','lottie','framer-motion','swiper','barba','Observer','MotionPath','DrawSVG','CustomEase','matter','ogl','pixi','rive'] if k.lower() in allj.lower()]
    lerp=re.findall(r'lerp\s*:\s*([0-9.]+)',allj)[:3]
    print(sid,len(srcs),'scripts',len(allj)//1000,'KB','libs',libs,'lenis lerp',lerp)
    print('  durations',durs.most_common(10)); print('  eases',eases.most_common(10)); print('  stagger',stag.most_common(6))
