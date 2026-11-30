#!/usr/bin/env python3
"""Capture desktop (1440) and mobile (390) full-page screenshots of every route.
Usage: python3 scripts/shoot.py [base_url] [route ...]
Writes to ../redesign-screenshots/<slug>-desktop.png and -mobile.png. The intro is turned off with ?intro=off.
"""
import sys, pathlib, asyncio
from playwright.async_api import async_playwright

BASE = sys.argv[1] if len(sys.argv) > 1 and sys.argv[1].startswith("http") else "http://localhost:3100"
ROUTES = [a for a in sys.argv[1:] if a.startswith("/")] or [
    "/", "/about", "/team", "/events", "/events/kenyas-first-claude-code-meetup", "/events/nairobi-fable-51-build-day-mubldmlo", "/gallery", "/blog",
    "/blog/getting-started-with-claude-code", "/projects", "/reports", "/showcase", "/showcase/submit", "/join",
    "/resources", "/resources/claude-code", "/faq", "/get-involved", "/code-of-conduct", "/privacy",
    "/season/kenya-ships-2026", "/impact-lab/build-day-2026-09", "/login", "/signup", "/forgot-password",
    "/reset-password", "/verify-email", "/dashboard", "/dashboard/impact-lab", "/profile", "/profile/edit",
    "/account/data", "/feedback", "/states", "/this-page-does-not-exist",
]
OUT = pathlib.Path(__file__).resolve().parent.parent.parent / "redesign-screenshots"
OUT.mkdir(exist_ok=True)

def slug(r):
    return "home" if r == "/" else r.strip("/").replace("/", "-")

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(channel="chrome", args=["--disable-dev-shm-usage", "--no-sandbox"])
        for name, vp, mobile in [("desktop", {"width": 1440, "height": 900}, False), ("mobile", {"width": 390, "height": 844}, True)]:
            ctx = await b.new_context(viewport=vp, device_scale_factor=1 if not mobile else 2, is_mobile=mobile, has_touch=mobile)
            page = await ctx.new_page()
            for r in ROUTES:
                url = BASE + r + ("&" if "?" in r else "?") + "intro=off"
                try:
                    await page.goto(url, wait_until="networkidle", timeout=45000)
                    # Scroll through so lazy images load, then return to the top.
                    await page.evaluate("""async () => { document.documentElement.style.scrollBehavior = 'auto'; for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 140)); } await Promise.all([...document.images].map(i => i.complete ? null : new Promise(r => { i.onload = i.onerror = r; setTimeout(r, 4000); }))); document.documentElement.style.scrollBehavior = 'auto'; window.scrollTo(0, 0); }""")
                    await page.wait_for_timeout(900)
                    await page.screenshot(path=str(OUT / f"{slug(r)}-{name}.png"), full_page=True)
                    print("ok", name, r)
                except Exception as e:
                    print("FAIL", name, r, e)
            await ctx.close()
        await b.close()

asyncio.run(main())
