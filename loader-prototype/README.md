# Claude Community Kenya: intro loader prototype (version 2)

A standalone prototype of the "Mount Kenya summit" intro for claudekenya.org, built for Chrisben Evans Leo to review.
Nothing here touches the real repository, and nothing has been deployed or posted.
Version 1 (the original placeholder character and the circle reveal) is kept in `../loader-prototype-v1-backup/`.

## Timeline (seconds)

| Time | Beat |
|---|---|
| 0.05 to 1.25 | The outline of Kenya draws itself in Claude black on the plain Claude orange veil, with a pen dot leading the line. |
| 0.9 to 1.25 | The Mount Kenya marker draws in. Its summit is exactly at 0.15 S, 37.31 E. |
| 1.2 to 1.4 | Clawd pops in east of the mountain, wearing a red checked Maasai shuka and carrying the Kenyan flag. |
| 1.3 to 2.15 | Clawd walks, then climbs the slope with a pixel-step hop and leans with the slope. The flag waves the whole time. |
| 2.15 to 2.47 | Clawd lifts the pole overhead and drives it into the summit. |
| 2.47 to 2.85 | Impact: pixel rays and dust, a small shake, both claws up, confetti in the flag colours. |
| 2.78 to 3.08 | Exit 1: the map, Clawd and flag scale down to 0.86 and fade out (0.3 s, power2.in). |
| 2.85 to 3.30 | Exit 2: the wave tail on the veil's bottom edge grows from 0 to 130 (0.45 s, power2.out). |
| 2.92 to 3.87 | Exit 3: the veil translates up off screen by 1.2 screen heights (0.95 s, power3.inOut). |
| 3.20 | Exit 4: the hero headline words start rising (0.95 s each, back.out(1.6), 0.035 s stagger) while the veil is still lifting. Eyebrow, text and buttons follow at 3.6. There is no page fade. |
| 3.35 to 3.85 | The wave settles back to an amplitude of 20 (0.5 s, power2.in). |
| 3.87 | Loader removed, scroll unlocked, `sessionStorage["cck-intro-seen"] = "1"`. |

**Total loader runtime: about 3.9 seconds.** The hero headline settles by about 4.6 seconds.

## The exit, borrowed from Dalmas Creations

The technique comes from `/workspace/shawn-dalmas/site/src/components/Splash.tsx`, `src/lib/scroll.ts` and `src/lib/intro.ts`:
- **Veil with a wave tail:** the orange screen is a veil (`#cck-veil`) with an SVG wave (`#cck-wave`) hanging from its bottom edge. `wavePath(a)` is the same function: a three-curve path whose amplitude `a` goes from 0 to 130, then settles to 20. Here the tail is the same Claude orange, so it reads as one cloth. The Dalmas maroon colours and scribble are not used.
- **Lift:** GSAP moves the veil up by 1.2 screen heights with `power3.inOut` over 0.95 s.
- **Hero under the veil:** the landing page is already rendered underneath. A `startIntro()` call (the `intro.ts` event-bus idea) fires 0.28 s into the lift, and the headline words rise out of masks. As in Dalmas, they start from `yPercent: 115, y: 0`.
- **Scroll lock:** the `scroll-locked` class on `<html>` (the `scroll.ts` idea) is set before first paint and removed when the loader ends.
- **Pre-paint flag:** an inline `<head>` script sets `data-intro` to `play`, `reduced` or `skip` before first paint, as the Dalmas `layout.tsx` does. Returning visitors in the same browser session get `skip` and never see a flash of orange. The hero's hidden starting state only applies under `data-intro="play"`.
- **First visit:** the intro plays once per browser session (`sessionStorage`, as in Dalmas). `?replay=1` forces it to play again.
- **Skip:** the "Skip intro" button or Escape jumps straight to the curtain lift, so a skip still exits gracefully.
- **Reduced motion:** a visitor with reduced motion switched on sees the static final frame (map, mountain, Clawd with both claws up, planted flag) for 1.4 s, then a 0.3 s fade. There is no drawing, climbing, lifting or rising.
- **Debug:** `?t=3.4` renders one frozen frame at that time.
- **Fallbacks:** if JavaScript is off, the loader never shows. If the GSAP CDN fails, the page shows at once.

## Clawd (the Claude Code mascot)

- **Source:** `github.com/wangzhaode/clawdicons`, cloned read-only into `/workspace/claude-kenya-ui/vendor/clawdicons` at commit `cb073fbd8db0434d8be4d256ac83d1ccd4734cc2` (dated 31 March 2026 at 17:27 UTC+8, which is 12:27 Nairobi time, UTC+3).
- **Licence:** MIT, Copyright (c) 2026 wangzhaode. Use, copying, modification and distribution are allowed, provided the copyright and permission notice is kept. A copy is in `assets/clawdicons-LICENSE.txt`. The README says the icons are built on the Claude Code mascot. **The MIT licence covers the repository's files only. It does not grant rights in Anthropic's Clawd character or Claude trademarks**, so the organisers should still confirm with Anthropic that the community may use Clawd and dress it.
- **Files used:**
  - `icons/clawd.svg`: the base silhouette, copied unchanged (24 by 20 pixel grid, fill `#D97757`, eyes as holes). A copy is in `assets/clawd.svg`.
  - `icons/clawd_wave.svg` and `icons/clawd_dance.svg`: the pattern for the raised pixel claws used when lifting the pole and cheering.
  - `icons/clawd_run.svg`: the idea of tilting the body for motion, used for leaning on the slope.
  - `icons/clawd_success.svg`: the confetti idea, redone in the Kenyan flag colours.
- **What was added, and why:**
  - A thin Claude-black (`#141413`) outline and dark eyes. Without them Clawd would vanish, because Clawd's orange is the same orange as the veil. In a terminal, Clawd's eye holes show dark too.
  - A red Maasai shuka with pixel checks on Clawd's own grid: a wrap over the lower body, a strap over one shoulder and a stepped drape below.
  - A black pixel pole with an ivory finial, and the waving Kenyan flag.
- **Not changed:** Clawd's shape and orange fill.
- **Direction:** the summit scene is mirrored, so Clawd climbs from the east, where Kenya has room. Coming from the west, Clawd was drawn over Lake Victoria and the border. Clawd, the flag's bands and the shield with spears are all left-right symmetric, so mirroring changes nothing about how they look.
- **Swap point:** everything inside `<g id="clawd">`. Feet are centred on (0, 0) and the drawing faces right. The pole grip is `GRIP` in the script.

## Colours

| Use | Hex | Where it came from |
|---|---|---|
| Veil and wave tail (Claude orange), and Clawd's own fill | `#D97757` | Live claudekenya.org CSS (`/_next/static/chunks/7704d1efbb400969.css`, about 70 uses). It is also the fill in `clawd.svg`. |
| Map, outlines, pole | `#141413` | Same live CSS file (Claude near-black). |
| Snow, finial | `#FAF9F5` | Same live CSS file (Claude ivory). |
| Landing placeholder | `#f4eee3`, `#23201b`, `#a84e2d` | The site's light-theme tokens. |
| Shuka | `#C8102E`, `#1d1a3a`, `#7d0a1d` | Costume only. |
| Flag | `#000`, `#b00`, `#060`, `#fff` | The public-domain Wikimedia Commons Flag_of_Kenya.svg. |

## Data sources

- **Kenya outline:** Natural Earth 1:50m Admin 0 Countries (public domain), feature `ISO_A3 = KEN`. The projection is plate carree at 60 units per degree. Rebuild with `python3 tools/build-map.py <geojson>`.
- **Flag:** geometry from the public-domain Wikimedia Commons file `Flag_of_Kenya.svg` (3:2, bands 6:1:6:1:6). The bands are redrawn as wavy paths each frame, and the shield rides the wave.

## Size

- `index.html`: about 34 KB uncompressed, about 11.7 KB gzipped.
- GSAP 3.12.5 core from jsDelivr: about 72 KB uncompressed, about 28 KB gzipped. It is the only other request.
- **Total:** about 40 KB gzipped. There are no images and no web fonts.

## Porting to Next.js and TypeScript

1. Use the Dalmas files as the pattern. Put the head script in `app/layout.tsx` with `dangerouslySetInnerHTML`. Put `lockScroll()` and `unlockScroll()` in `lib/scroll.ts`, and `startIntro()` and `onIntro()` in `lib/intro.ts`.
2. Create `components/IntroLoader.tsx` (`"use client"`). Move the veil, the stage SVG and the wave SVG into JSX, and replace the `getElementById` calls with `useRef`. Build the GSAP timeline inside `useLayoutEffect` with `gsap.context(..., root)`, and return `ctx.revert()`. Keep `render(t)` as a plain function driven by the `clock` tween.
3. The Hero component subscribes with `onIntro()` and runs the word rise. Its initial state comes from CSS under `html[data-intro="play"]`.
4. Import `gsap` from npm instead of the CDN.

## Files

- `index.html`: the prototype. Serve it, for example with `python3 -m http.server`.
- `tools/index.template.html` and `tools/build.py`: the source and the build step that injects the map.
- `tools/keyframes.py`, `tools/record.py`: Playwright scripts for screenshots, videos and behaviour checks.
- `keyframes/`: six frames, each at 1440x900 and 390x844.
- `videos/`: `intro-desktop-1440x900.{webm,mp4}`, `intro-mobile-390x844.{webm,mp4}` (5.2 s clips that include the hero settling), and `reduced-motion-static-frame.png`.
- `assets/`: `clawd.svg` and `clawdicons-LICENSE.txt` (from clawdicons), `kenya-outline.svg`, `flag-kenya-wikimedia.svg`. These are reference copies; the page does not load them.

## Open issues

- Rights to Clawd and the Claude marks sit with Anthropic, whatever the clawdicons MIT licence says. Permission still needs to be confirmed.
- On a phone, Clawd is about 50 pixels wide.
- The Mount Kenya marker is stylised and oversized. The summit point itself is exact.
- The prototype uses Georgia and the system sans. The real site should use its own display font.
- Headless recordings run at 25 frames per second.
