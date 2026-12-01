"""Round 8 follow-up: the navbar KE mark is visible on every page. BASE=url OUT=dir python3 logo-audit.py"""
import os, json
from playwright.sync_api import sync_playwright
BASE=os.environ.get("BASE","https://claude-kenya-ui-preview.vercel.app"); OUT=os.environ.get("OUT",".")
site=[r.strip() or "/" for r in open(os.path.join(os.path.dirname(__file__) or ".","sitemap-routes.txt"))]
extra=["/dashboard","/profile","/account/data","/login","/signup","/forgot-password","/reset-password","/verify-email","/feedback","/states"]
routes=[r for r in dict.fromkeys(site+extra) if r!="/"]
core=["/about","/blog",site[2] if len(site)>2 else "/blog","/cities/nairobi","/code-of-conduct","/events","/events/kenyas-first-claude-code-meetup","/faq","/gallery","/get-involved","/impact-lab/impact-lab-2026-07","/join","/privacy","/projects","/reports","/resources","/resources/claude-code","/season/kenya-ships-2026","/showcase","/team"]+extra
WIDTHS=[(1440,900),(1280,800),(1024,768),(390,844)]
CHECK="""()=>{const l=document.querySelector('header [data-site-logo]');if(!l)return {ok:false,why:'missing'};
 const m=l.querySelector('[data-site-logo-mark]');const r=m.getBoundingClientRect();let op=1,vis=getComputedStyle(l).visibility;
 for(let e=l;e;e=e.parentElement){op*=parseFloat(getComputedStyle(e).opacity)}
 const ok=vis==='visible'&&op===1&&r.width>0&&r.height>0&&r.top>=0&&r.bottom<=innerHeight;
 return {ok,vis,op,box:[r.left,r.top,r.width,r.height].map(v=>Math.round(v)),y:scrollY,path:location.pathname}}"""
res=[];bad=[]
def check(pg,tag):
    v=pg.evaluate(CHECK); v["tag"]=tag; res.append(v)
    if not v["ok"]: bad.append(v); print("BAD",v,flush=True)
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",args=["--no-sandbox"])
    plan=[(w,h,"dark",routes) for (w,h) in [(1440,900)]]+[(390,844,"light",routes)]
    plan+=[(w,h,m,core) for (w,h) in WIDTHS for m in ("dark","light") if not ((w,m) in [(1440,"dark"),(390,"light")])]
    for (w,h,mode,rs) in plan:
        c=b.new_context(viewport={"width":w,"height":h},has_touch=(w<640),is_mobile=(w<640))
        c.add_init_script(f"try{{localStorage.setItem('cck-theme','{mode}');sessionStorage.setItem('cck-intro-seen','1')}}catch(e){{}}")
        pg=c.new_page()
        for r in rs:
            try:
                pg.goto(BASE+r,wait_until="load",timeout=45000); pg.wait_for_timeout(900)
                check(pg,f"{w} {mode} {r} arrival")
                pg.mouse.wheel(0,1400); pg.wait_for_timeout(900); check(pg,f"{w} {mode} {r} scrolled")
            except Exception as e:
                bad.append({"tag":f"{w} {mode} {r}","err":str(e)[:120]}); print("ERR",r,e,flush=True)
        # client-side navigation from home (the case that broke /events)
        pg.goto(BASE+"/",wait_until="load"); pg.wait_for_timeout(6000)
        pg.mouse.wheel(0,300); pg.wait_for_timeout(600)
        for r in ["/events","/about","/resources"]:
            pg.evaluate(f"(()=>{{const a=[...document.querySelectorAll('a[href=\\'{r}\\']')][0];a&&a.click()}})()"); pg.wait_for_timeout(2500)
            check(pg,f"{w} {mode} home->{r} client-nav"); pg.mouse.wheel(0,1200); pg.wait_for_timeout(800); check(pg,f"{w} {mode} home->{r} client-nav scrolled")
            if w in (1440,390) and r=="/events": pg.screenshot(path=f"{OUT}/events-after-client-nav-{w}-{mode}.png")
            pg.go_back(); pg.wait_for_timeout(2500)
        print(f"done {w} {mode} checks={len(res)} bad={len(bad)}",flush=True)
        c.close()
    b.close()
json.dump({"checks":len(res),"bad":bad,"results":res},open(f"{OUT}/logo-audit.json","w"),indent=1)
print("TOTAL",len(res),"BAD",len(bad))
