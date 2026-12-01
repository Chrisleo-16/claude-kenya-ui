"""Round 8 follow-up: does the KE hero mark return exactly to its start box at the top? BASE=url OUT=dir python3 scrollup-test.py"""
import os, json
from playwright.sync_api import sync_playwright
BASE=os.environ.get("BASE","https://claude-kenya-ui-preview.vercel.app"); OUT=os.environ["OUT"]
SIZES=[(1440,900),(1280,800),(1024,683),(1024,620),(1024,560),(1024,768),(390,844)]
BOX="""()=>{const m=[...document.querySelectorAll('[data-ke-mark]')].find(e=>e.offsetParent!==null||getComputedStyle(e).display!=='none'&&e.getBoundingClientRect().width>0);
 const r=m.getBoundingClientRect();const l=document.querySelector('[data-site-logo]');
 return {id:m.dataset.keMark,box:[r.left,r.top,r.width,r.height].map(v=>Math.round(v*10)/10),tf:getComputedStyle(m).transform,op:getComputedStyle(m).opacity,
  logo:[getComputedStyle(l).visibility,getComputedStyle(l).opacity],y:scrollY}}"""
def wheel_to(pg,target,step=80,pause=40):
    for _ in range(600):
        y=pg.evaluate("scrollY")
        if abs(y-target)<3: break
        d=max(-step,min(step,target-y)); pg.mouse.wheel(0,d); pg.wait_for_timeout(pause)
res=[]
with sync_playwright() as p:
    b=p.chromium.launch(channel="chrome",args=["--no-sandbox"])
    for (w,h) in SIZES:
        c=b.new_context(viewport={"width":w,"height":h},has_touch=(w==390)); c.add_init_script("try{localStorage.setItem('cck-theme','dark')}catch(e){}")
        pg=c.new_page(); pg.goto(BASE+"/",wait_until="networkidle"); pg.wait_for_timeout(6000)
        init=pg.evaluate(BOX)
        if w==1024 and h==683: pg.screenshot(path=f"{OUT}/top-initial-{w}x{h}.png")
        seqs={}
        # 1 slow down past dock, slow up
        wheel_to(pg,int(h*1.6)); pg.wait_for_timeout(800); wheel_to(pg,0); pg.wait_for_timeout(1500); seqs["slow"]=pg.evaluate(BOX)
        if w==1024 and h==683: pg.screenshot(path=f"{OUT}/top-after-slow-{w}x{h}.png")
        # 2 fast fling up
        wheel_to(pg,int(h*2.5),step=200,pause=20); pg.wait_for_timeout(500)
        for _ in range(12): pg.mouse.wheel(0,-900); pg.wait_for_timeout(10)
        pg.wait_for_timeout(2500); seqs["fling"]=pg.evaluate(BOX)
        if w==1024 and h==683: pg.screenshot(path=f"{OUT}/top-after-fling-{w}x{h}.png")
        # 3 Home key
        wheel_to(pg,int(h*1.8),step=200,pause=20); pg.wait_for_timeout(500)
        pg.mouse.click(w-5,h//2) if False else None
        pg.keyboard.press("Home"); pg.wait_for_timeout(2500); seqs["home"]=pg.evaluate(BOX)
        # 4 resize mid-scroll then back to top
        wheel_to(pg,int(h*0.6)); pg.wait_for_timeout(600)
        pg.set_viewport_size({"width":w-200 if w>600 else w-30,"height":h}); pg.wait_for_timeout(1200)
        pg.set_viewport_size({"width":w,"height":h}); pg.wait_for_timeout(1500)
        wheel_to(pg,0); pg.wait_for_timeout(1500); seqs["resize"]=pg.evaluate(BOX)
        if w==1024 and h==683: pg.screenshot(path=f"{OUT}/top-after-resize-{w}x{h}.png")
        # 5 resize while docked, then back to top
        wheel_to(pg,int(h*1.5),step=150,pause=25); pg.wait_for_timeout(500)
        pg.set_viewport_size({"width":w-150 if w>600 else w-30,"height":h-60}); pg.wait_for_timeout(1200)
        pg.set_viewport_size({"width":w,"height":h}); pg.wait_for_timeout(1500)
        wheel_to(pg,0,step=150,pause=25); pg.wait_for_timeout(1500); seqs["resize-docked"]=pg.evaluate(BOX)
        # 6 End key then Home key (Lenis owns both)
        pg.keyboard.press("End"); pg.wait_for_timeout(2500); pg.keyboard.press("Home"); pg.wait_for_timeout(2500); seqs["end-home"]=pg.evaluate(BOX)
        # 7 scroll down, client-side navigation away and back, then back to the top
        wheel_to(pg,int(h*1.2),step=150,pause=25); pg.wait_for_timeout(600)
        pg.evaluate("document.querySelector('header a[href=\\'/events\\']')?.click()"); pg.wait_for_timeout(2500)
        pg.go_back(); pg.wait_for_timeout(2500); wheel_to(pg,int(h*0.8)); pg.wait_for_timeout(500); wheel_to(pg,0); pg.wait_for_timeout(1500); seqs["back-nav"]=pg.evaluate(BOX)
        for k,v in seqs.items():
            diff=max(abs(a-b_) for a,b_ in zip(init["box"],v["box"]))
            ok=diff<=1 and v["logo"][0]=="hidden"
            res.append({"size":f"{w}x{h}","seq":k,"ok":ok,"maxDiff":round(diff,1),"init":init["box"],"now":v["box"],"logo":v["logo"],"y":v["y"],"tf":v["tf"]})
            print(f"{w}x{h} {k:14s} {'OK ' if ok else 'BAD'} diff={diff:.1f} init={init['box']} now={v['box']} logo={v['logo']} y={v['y']}",flush=True)
        c.close()
    b.close()
json.dump(res,open(f"{OUT}/results.json","w"),indent=1)
