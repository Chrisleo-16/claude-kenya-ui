#!/usr/bin/env python3
"""Re-screenshot pages after revealing hidden animated sections. Read-only; never types or submits."""
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = "https://www.claudekenya.org"
OUT = Path("/workspace/claude-kenya-ui/screenshots")

PAGES = [
    ("home", "/"),
    ("about", "/about"),
    ("events", "/events"),
    ("blog", "/blog"),
    ("projects", "/projects"),
    ("reports", "/reports"),
    ("showcase", "/showcase"),
    ("showcase-submit", "/showcase/submit"),
    ("join", "/join"),
    ("resources", "/resources"),
    ("resources-getting-started", "/resources/getting-started"),
    ("resources-claude-code", "/resources/claude-code"),
    ("resources-workflows", "/resources/workflows"),
    ("resources-courses", "/resources/courses"),
    ("resources-api-guide", "/resources/api-guide"),
    ("resources-production-guide", "/resources/production-guide"),
    ("faq", "/faq"),
    ("get-involved", "/get-involved"),
    ("code-of-conduct", "/code-of-conduct"),
    ("season-kenya-ships-2026", "/season/kenya-ships-2026"),
    ("impact-lab-build-day-2026-09", "/impact-lab/build-day-2026-09"),
    ("login", "/login"),
    ("signup", "/signup"),
    ("forgot-password", "/forgot-password"),
    ("reset-password", "/reset-password"),
    ("verify-email", "/verify-email"),
    ("admin-login", "/admin/login"),
    ("account-data", "/account/data"),
    ("learn-404", "/learn"),
    ("event-claude-for-everyone-mombasa", "/events/claude-for-everyone-mombasa-mvgeiejs"),
    ("event-kenyas-first-claude-code-meetup", "/events/kenyas-first-claude-code-meetup"),
    ("blog-getting-started-with-claude-code", "/blog/getting-started-with-claude-code"),
    ("blog-what-is-claude-community-kenya", "/blog/what-is-claude-community-kenya"),
]

VIEWPORTS = {
    "desktop": {"width": 1440, "height": 900},
    "mobile": {"width": 390, "height": 844},
}

REVEAL_JS = """
() => {
  // Disable smooth scroll and force animated/hidden content visible.
  const style = document.createElement('style');
  style.textContent = `
    *, *::before, *::after {
      animation-duration: 0s !important;
      animation-delay: 0s !important;
      transition-duration: 0s !important;
      transition-delay: 0s !important;
      scroll-behavior: auto !important;
    }
  `;
  document.head.appendChild(style);

  const all = document.querySelectorAll('body *');
  let revealed = 0;
  all.forEach(el => {
    if (!(el instanceof HTMLElement)) return;
    const st = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    const hidden = (st.opacity === '0' || st.visibility === 'hidden') && r.height >= 8 && r.width >= 8;
    const transformed = st.transform && st.transform !== 'none';
    if (hidden || (transformed && r.height >= 40)) {
      el.style.setProperty('opacity', '1', 'important');
      el.style.setProperty('visibility', 'visible', 'important');
      el.style.setProperty('transform', 'none', 'important');
      el.style.setProperty('translate', 'none', 'important');
      el.style.setProperty('filter', 'none', 'important');
      revealed++;
    }
  });
  // Scroll through once so lazy images start, then force lazy imgs.
  document.querySelectorAll('img').forEach(img => {
    if (img.loading === 'lazy') img.loading = 'eager';
  });
  return revealed;
}
"""

SCROLL_LAZY_JS = """
async () => {
  const h = document.documentElement.scrollHeight;
  const step = Math.max(400, window.innerHeight * 0.7);
  for (let y = 0; y <= h; y += step) {
    window.scrollTo(0, y);
    await new Promise(r => setTimeout(r, 120));
  }
  window.scrollTo(0, 0);
  await new Promise(r => setTimeout(r, 200));
}
"""


def main():
    with sync_playwright() as p:
        browser = p.chromium.launch(
            channel="chrome",
            headless=True,
            args=["--disable-dev-shm-usage", "--no-sandbox"],
        )
        context = browser.new_context(
            user_agent="Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/144.0.0.0 Safari/537.36 CCK-audit/1.0",
            locale="en-KE",
            color_scheme="light",
        )
        context.set_default_timeout(45000)
        page = context.new_page()
        for slug, path in PAGES:
            url = BASE + path
            for vp_name, vp in VIEWPORTS.items():
                try:
                    page.set_viewport_size(vp)
                    resp = page.goto(url, wait_until="domcontentloaded")
                    status = resp.status if resp else None
                    try:
                        page.wait_for_load_state("networkidle", timeout=10000)
                    except Exception:
                        pass
                    page.wait_for_timeout(800)
                    revealed = page.evaluate(REVEAL_JS)
                    page.evaluate(SCROLL_LAZY_JS)
                    page.wait_for_timeout(600)
                    page.evaluate(REVEAL_JS)  # again after lazy load
                    page.evaluate("() => document.fonts && document.fonts.ready")
                    page.evaluate("() => window.scrollTo(0,0)")
                    page.wait_for_timeout(300)
                    shot = OUT / f"{slug}-{vp_name}.png"
                    page.screenshot(path=str(shot), full_page=True, timeout=60000)
                    print(f"OK {vp_name:8} {status} {slug:40} revealed={revealed:4} {shot.stat().st_size:8}B {page.url}", flush=True)
                except Exception as e:
                    print(f"ERR {vp_name} {slug}: {e}", flush=True)
        browser.close()
    print("DONE recapture")


if __name__ == "__main__":
    main()
