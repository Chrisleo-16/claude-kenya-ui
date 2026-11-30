# FIFA World Cup 26 New York New Jersey hero: study notes

Studied on 30 November 2026 with headless Chrome (Playwright) at 1440x900 and 390x844, reading the
live DOM, computed styles, the theme stylesheet and the inline scroll script. Captures and the scroll
recordings are in `redesign-screenshots/summit-season/round4/fifa-hero/fifa/`. Nothing from the site
(assets, SVG paths, code) is reused; our hero is rebuilt from scratch.

## Structure

- The big "trophy + 26 + FIFA + NEW YORK NEW JERSEY" mark is not a page section. It is the site
  logo inside the fixed header (`.header` is `position: fixed`). At the top of the page the logo is
  simply drawn huge; scrolling shrinks it until it is the normal small header logo.
- The first content section (`.s1`) has `margin-top: 100vh` (one empty screen under the big logo)
  and `padding-top: 20vh`.
- `.s1` holds two full-bleed media panels, an image and then a video. Each panel is
  `position: sticky; top: 20vh; height: 80vh`, with small negative side margins so it runs edge to
  edge. Because both stick at the same top, the second panel slides up over the first.
- After the panels there is a 25vh spacer (`::after`), then the white "HOME OF THE FIFA WORLD CUP 26
  FINAL" section scrolls up and the panels leave the screen.

## Mask technique

- The logo front is a `div` with a `<video>` (muted, looping, inline) clipped by CSS
  `clip-path: url(#mask)`, where the SVG `<clipPath>` uses `clipPathUnits="objectBoundingBox"` and a
  scale transform, so the cut-out shapes follow the box at any size. One video plays through every
  shape: trophy, "26" and the wordmark.
- Behind it sits a flat-colour version of the logo. Once the shrink has finished the header gets a
  `clip-header` class and swaps the video logo for the flat one (0.15s opacity transition).

## Scroll mechanics (ScrollMagic plus GSAP TimelineMax)

- One scene, triggered at the top of `.s1`, `triggerHook: 1`, `duration: "100%"` (one viewport of
  scroll). It tweens the logo box *from* a large width to its natural header width:
  desktop from `160vh` wide (1440px at 900px tall, plus large side padding), mobile from the header
  width (about 360px). The default GSAP ease applies: power1.out (quadratic ease out).
- Measured logo width at 1440: 1440, 1189, 965, 767, 595, 450, 331, 239, 173, 133 and 120px at
  scroll 0, 90, 180 ... 900. That fits 120 + 1320 x (1 - t)^2 exactly, so it shrinks fast at first
  and settles gently into the header.
- The logo moves from about 178px from the top (centred) to 19px from the top (centred in the bar).
- While the logo shrinks, the first media panel rises from the bottom of the screen (it enters at
  about 25vh of scroll) and pins at 20vh from the top just as the logo lands (scroll about 100vh).
- One more viewport of scroll: the second panel (video) rises and covers the first, pinning at about
  scroll 185vh.
- Then the next section scrolls over and the panels leave upward: "it fully goes down".
- No snapping, no scrub smoothing on the logo beyond Lenis smooth scrolling on desktop.

## Mobile (390)

- The same mechanics. The mark is stacked: the trophy sits inside a tall "26", with "FIFA" and
  "NEW YORK / NEW JERSEY" on two lines below. It shrinks from about 360px wide to 40px.
- Panels pin at 20vh with 80vh height, as on desktop.

## What we rebuild

- Our mark: a solid Clawd silhouette (from the MIT clawdicons Clawd) where the trophy is, a heavy,
  wide, rounded "KE" where "26" is, and "NBO KSM MBA" in a heavy condensed face below, spanning the
  same width as Clawd plus KE. One Nairobi video plays through all shapes (CSS clip-path with an
  objectBoundingBox SVG clipPath, our own geometry generated from OFL fonts).
- The mark shrinks over one viewport with power1.out and flies into the navbar wordmark position,
  fading out as it lands (our navbar already has its own logo, so we cross-fade instead of swapping).
- Then sticky media panels at 20vh / 80vh: Nairobi, Mombasa, Kisumu, each sliding over the last,
  then the content below scrolls over and the panels leave.
- Reduced motion: no pin and no shrink; the mark shows a still poster, and the panels are plain
  stacked images.
