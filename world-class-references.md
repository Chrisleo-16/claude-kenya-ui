# World-class references for Claude Community Kenya

**Prepared:** Monday 30 November 2026, Africa/Nairobi (EAT, UTC+3)
**For:** Chrisben Evans Leo
**Contact sheet:** `/workspace/claude-kenya-ui/inspiration/world-class-compare.png`
**Raw captures:** `/workspace/claude-kenya-ui/inspiration/world-class/` (desktop 1440x900 and mobile 390x844, one load frame, one hero frame and four scroll frames per site), per-site review sheets in `world-class/review/`, fetched page source and bundles in `world-class/src/`, capture logs in `world-class/capture-*.json`.

## Ground rules used

- References guide **layout and motion only**. The Claude Kenya colours stay: paper `#f4eee3`, ink `#23201b`, clay `#a84e2d`, Claude orange `#d97757`. The fonts stay: Newsreader, Inter and Fraunces. The Clawd loader that plants the Kenyan flag on Mount Kenya stays. Kenyan patterns (kikoi, beadwork, kanga) stay subtle, and real community photos carry the Kenyan feel.
- Claude Community Australia (`claudecommunity.com.au`) stays the **structural base**. Nothing here replaces it; each pick contributes specific moves.
- Per Chrisben's correction, nothing from earlier shortlists is reused: no WPP, We Are Example or truus, nothing from `/workspace/design-library/`, `/workspace/creatives/`, `/workspace/design-inspo/` or `/workspace/dolce-design-inspo/`, and none of the earlier Claude Kenya picks (Australia is only the baseline, plus India, UNILAG, Socratica, CCCL, Frontend Mauritius, GDG Nairobi, Pwani Teknowgalz, Luma, MISTARI and Curio are excluded).
- No small community sites were shortlisted. Every pick is a big brand, a major event, an elite athlete, or an Awwwards Site of the Year or Site of the Day.
- Nothing is copied. Every behaviour below is described in words so it can be rebuilt from scratch. No assets, fonts or code are taken.

## Method (borrowed from how Shawn and Grok Bot research)

1. Read Shawn's Dalmas analysis (`/workspace/shawn-dalmas/design-refs/analysis.md`) for the method: Chrisben hand-picks bold, motion-rich sites; capture scroll sequences at 1440x900 and 390x844; read page source and bundles to identify the stack; pull exact durations and easing curves; judge by smoothness on a phone, reduced-motion support and brand fit.
2. Searched award galleries (Awwwards Sites of the Year 2025 and 2024, Sites of the Day for November 2026), award write-ups (Dribbble stories, Animorio, Double Play), and the official sites Chrisben named (NBA, Disney, P24) plus their peers.
3. Checked every URL with `curl`, then captured 31 sites with headless Playwright (`/workspace/tools/pw/wc-capture.mjs`). Cookie banners and sale pop-ups were hidden for the screenshots only.
4. Pulled the HTML and JavaScript bundles for the top picks and grepped for GSAP durations, eases, staggers, Lenis settings and `prefers-reduced-motion` handling.
5. Scored each site on: clear hierarchy, generous spacing, real photography, restrained colour with one strong accent, accessibility, purposeful motion, and copy with a voice.

**What "P24" is:** P24 is the internal name for the **Paris 2024 Olympic and Paralympic Organising Committee** (used in its workforce manuals, ticket wallet app and the "Look of the Games" design team). Its website now lives at `olympics.com/en/olympic-games/paris-2024` and was a 2025 Webby honoree. If Chrisben meant something else by P24, please say so.

**Sites that could not be captured:** `nba.com`, `olympics.com` (Paris 2024 and LA28), `arsenal.com` and `wimbledon.com` refuse the box network (Akamai "Access Denied" or HTTP/2 resets), even in a visible browser and through a public screenshot service. They are judged from public descriptions only and are not ranked. Chrisben can open them on his own phone to compare. Note also that WebGL renders in software on the box, so 3D elements (for example the Lando Norris helmet) may look simpler in the frames than they do on a real device.

---

## The top 10, ranked

### 1. Lando Norris — https://landonorris.com/

Awwwards **Site of the Year 2025** and Users' Choice, by OFF+BRAND (score 8.18; animations 8.6/10 on the developer award).

**What makes it stunning:** a nearly empty hero of pale topographic contour lines and camouflage blobs, with a tiny "Next race" ticket fixed in the bottom-left corner. Scrolling switches to a dark section where a neon signature draws itself over a photo, then a giant uppercase manifesto ("Redefining limits, fighting for wins...") with single words picked out in the accent colour. Later, real photos float at different depths across contour lines, like a scrapbook. Two colours only (`#D2FF00` on `#111112`), so every highlight lands.

**Stack and motion facts:** Webflow, GSAP with ScrollTrigger, SplitText, DrawSVG, MotionPath and CustomEase, Lenis smooth scroll at `lerp: 0.1`, WebGL. Most common eases: `power2.out` (144 uses), `expo.inOut` (48), `elastic.out(1, 0.75)` (20). Text staggers of 0.015 to 0.03 seconds per character. Only one reduced-motion rule was found, which is a weakness to avoid.

**Moves to borrow and how they look on Claude Kenya:**
| Move | Applied to Claude Kenya | Difficulty |
|---|---|---|
| Topographic contour hero | Mount Kenya contour lines drawn in ink at 8% opacity on paper, slowly drifting. It continues the loader's story: Clawd planted the flag on the summit, and the hero is that same mountain seen from above. | Easy (static SVG) to medium (SVG drift with GSAP) |
| Sticky "Next race" ticket | A small fixed "Next meetup" ticket in the bottom-left: date, venue, city, RSVP arrow, with a kikoi-stripe tear edge. It follows the visitor down the page and hides over the footer. | Easy |
| Self-drawing signature | "Karibu" written by hand in clay, drawing itself with a stroke-dash animation over a community photo. | Easy (SVG `stroke-dashoffset`; DrawSVG is now free in GSAP) |
| Manifesto with highlighted words | A Fraunces manifesto in ink where three words turn Claude orange as they scroll into view: "We **build**, we **ship**, we **teach**, from Nairobi to Kisumu." Lines rise with SplitText. | Medium |
| Scattered photo scrapbook with parallax | Real meetup photos at three depths drifting over contour lines, each with a small date-and-city caption. | Medium |

### 2. Justin Jefferson — https://jjettas.com/

Awwwards **Site of the Day, 7 November 2026**, by LayerTwo. The personal site of an NFL star.

**What makes it stunning:** a video hero, then a portrait that slides under a diagonal cut, then "Signature Moments": glossy trading cards with gold frames sliding horizontally over a giant ghosted headline and yard-line numbers (10, 20, 30...). Each card has a title and a small stat line. A grain filter sits over everything. Quotes are set huge and quiet ("I want people to remember me for more than football").

**Stack and motion facts:** Next.js, GSAP ScrollTrigger, Lenis (`lerp: .16`, `wheelMultiplier: .72`, `touchMultiplier: 1.5`), WebGL. The site defines four named easing curves: editorial `cubic-bezier(.65,.05,.36,1)`, UI `cubic-bezier(.4,0,.2,1)`, cover `cubic-bezier(.85,0,.15,1)` and reveal `cubic-bezier(.16,1,.3,1)`. Section reveals scrub from `top 80%` to `bottom 60%` with `scrub: .6`. Display headings use `clamp(44px, 9vw, 176px)`. It has 15 reduced-motion CSS rules and many more checks in JavaScript, which is the best of the set.

**Moves to borrow:**
| Move | Applied to Claude Kenya | Difficulty |
|---|---|---|
| Trading-card "moments" carousel | "Season moments": cards for the Impact Lab build day, the first Nairobi meetup and the Kisumu workshop. Each card is a real photo in a paper frame with a thin beadwork border, a title, and a stat line such as "28 Nov 2026 · 120 builders · 14 demos". | Medium |
| Player cards for people | Organiser and ambassador cards for Nairobi, Mombasa and Kisumu: portrait, name, city, role, and a "stat" line ("3 meetups hosted"). A gentle tilt on hover, and none on touch or with reduced motion. | Medium |
| Giant ghosted headline behind content | "MSIMU" (season) or "KARIBU" set huge in Fraunces at 6% ink behind the cards. | Easy |
| Named motion tokens | Adopt the four named curves above as the site's motion tokens, so every animation feels like one system. | Easy |
| Pull-quote spread | One member quote per page, set huge in Newsreader italic. | Easy |

### 3. FIFA World Cup 26 New York New Jersey — https://nynjfwc26.com/

The official host-committee site, by DD.NYC. Awwwards Honorable Mention and CSS Design Awards Special Kudos. Its brief was "unmistakably global and unmistakably local", which is exactly the Claude Kenya brief.

**What makes it stunning:** the hero is a giant "26" and the trophy outline cut out of the page, with live city video showing through the numerals. As you scroll, the cut-out grows until the skyline fills the screen. Then a hard cut to a solid-colour panel with chunky patterned "WE ARE 26" type, then a calm "Home of the final" text block. It is mobile-first.

**Stack and motion facts:** WordPress, GSAP, Lenis, Swiper, four background videos, custom FWC26 display face, three reduced-motion rules. Transitions mostly 0.25, 0.5 and 0.75 seconds.

**Moves to borrow:**
| Move | Applied to Claude Kenya | Difficulty |
|---|---|---|
| Photo-filled giant numerals that zoom open | A giant "254" (Kenya's dialling code) or "KE" in Fraunces black, filled with a real photo of the Nairobi community. On scroll it scales up until the photo is full-bleed. With reduced motion, it shows the full photo with the numerals as a caption. | Medium (CSS `background-clip: text` or an SVG mask, scaled with a ScrollTrigger scrub) |
| Global and local in one line | "Claude, built in Kenya." The Claude mark sits beside a Mount Kenya outline in the same lockup. | Easy |
| Solid-colour pattern interlude | One full Claude orange band with kanga-style typography in ink ("Tuko pamoja"), used once only. | Easy |

### 4. Champions for Good Club — https://www.champions4good.club/

Awwwards **Site of the Day, 6 April 2026** (8.4 for animations), FWA and CSS Design Awards, by Double Play. It is a curated network of Olympic athletes and companies, so it has a big-sport brand voice rather than a small-community feel.

**What makes it stunning:** poster typography. "Your NETWORK of GAME CHANGERS" fills the screen in ultra-condensed capitals, with small words tucked between huge ones. Each section is its own colour world. Seventeen small sports pictograms move (an archer shoots, a cyclist rides). The membership plans are a fanned deck of cards that you drag as one unit. An optional "Sounds" switch gives each section its own sound.

**Stack and motion facts:** Webflow, GSAP with SplitText, ScrollTrigger and CustomEase, Lenis at `lerp: .18`, Lottie for the figures. Eases are mostly `expo.out` with `elastic.out(1, 1)` for playful pops. There are no reduced-motion CSS rules, and all the sounds preload even on phones (about 1.75 MB), so copy the ideas, not the weight.

**Moves to borrow:**
| Move | Applied to Claude Kenya | Difficulty |
|---|---|---|
| Mixed-scale poster headline | "Karibu to KENYA'S CLAUDE builders" in Fraunces, with small Inter words between huge Fraunces ones. | Easy |
| Pictogram figures that act out the work | Small Clawd pictograms in ink: one typing, one presenting, one carrying the flag, one pair-programming. Each plays once when its section enters the view and stays still with reduced motion. | Medium (SVG and GSAP, or Lottie) |
| Fanned deck of membership cards | Ways to take part (Member, Speaker, Host a city, Partner) as a fanned deck that spreads on scroll on desktop and becomes a swipe stack on mobile. | Medium |
| A colour world per section | Within the brand only: a paper section, an ink section, a clay section and one Claude orange section. | Easy |

### 5. Stripe Sessions — https://stripesessions.com/

Stripe's flagship conference page. The best "events" grammar in the set.

**What makes it stunning:** the headline sits beside the date and venue, then a looping 3D ribbon, then "Why attend" as a sticky heading with reasons scrolling past and a video recap. Speakers are a 3D coverflow: tall portrait cards fan out on both sides, and the focused one is larger with name, title and company. "Agenda at a glance" is a clean day-by-day list, and passes come with clear prices and early-bird notes.

**Stack and motion facts:** Next.js, three WebGL canvases, video, 24 reduced-motion rules. Eases `cubic-bezier(0.25,0.46,0.45,0.94)` and `cubic-bezier(0.215,0.61,0.355,1)`, transitions of 0.2 to 0.6 seconds. Hero type is 104 pixels.

**Moves to borrow:**
| Move | Applied to Claude Kenya | Difficulty |
|---|---|---|
| Headline plus date and venue block | "Kenya Ships 2026" beside a small block: "12 Dec · iHub, Nairobi · Free". | Easy |
| Sticky "Why come" column | A sticky left heading with three reasons and a real meetup video on the right. | Easy |
| Speaker coverflow | Speakers and hosts for the next event in a coverflow; on mobile it becomes a swipe carousel with snap points. | Medium |
| Agenda at a glance | A day timeline for build days: Doors 9:00, Talks 10:00, Build 11:00 to 16:00, Demos 16:30. | Easy |

### 6. Figma Config — https://config.figma.com/

Figma's annual conference.

**What makes it stunning:** a huge pixel-built wordmark laid across a blurred crowd photo, with the date, venue and "Get tickets" in tidy small type around it. Then a bold price block ("Early bird tickets $600", with $1,200 struck through), big stats ("75+ speakers, 50+ sessions, 8k+ attendees") and a grid of talk videos.

**Stack and motion facts:** Next.js, 23 reduced-motion rules. Signature ease `cubic-bezier(0.04,0.69,0.31,0.98)` (a fast, soft settle) at 500 milliseconds.

**Moves to borrow:**
| Move | Applied to Claude Kenya | Difficulty |
|---|---|---|
| Giant wordmark over a crowd photo | "CLAUDE KENYA" built from small beadwork squares in ink over a real meetup crowd photo. The squares settle into place once, then stop. | Medium |
| Big stats strip | "1,200+ members · 18 meetups · 4 cities · 60+ projects shipped", with numbers counting up once. | Easy |
| Talk video grid | Past talks as cards with a play button, a speaker name and a city tag. | Easy |

### 7. Formula 1 — https://www.formula1.com/

The official F1 home page.

**What makes it stunning:** it feels like a live season. Podium cards for the standings (1st, 2nd and 3rd with a driver photo, team colour and points), a "2027 Calendar" rail of race cards, a news mosaic and a partner strip. The hierarchy is dense but very clear.

**Stack and motion facts:** Next.js on Adobe Experience Manager. The motion is quiet: `cubic-bezier(0.4,0,0.2,1)` at about 0.3 seconds. It has no reduced-motion rules, which is fine because almost nothing moves.

**Moves to borrow:**
| Move | Applied to Claude Kenya | Difficulty |
|---|---|---|
| Podium cards | "Top shippers this season": three podium cards with a photo, name, city and "projects shipped", taken from Showcase data. The order should be friendly, not competitive. | Easy |
| Season calendar rail | "2026 to 2027 season": a horizontal rail of event cards by month and city, with past events greyed and marked "recap". | Easy |
| Partner strip | Partner logos in one ink tone on paper. | Easy |

### 8. Tomorrowland — https://www.tomorrowland.com/

The festival brand's main site.

**What makes it stunning:** a cinematic full-bleed photo hero with one line of copy ("A new Tomorrowland Belgium chapter awaits..."), then "Upcoming festivals and events" cards with a tear-off date stub on the corner (day, month and day range). A "One World Radio" mini player stays docked at the bottom of every page.

**Stack and motion facts:** Next.js and Swiper. Quiet transitions of 0.1 to 0.3 seconds on `cubic-bezier(.4,0,.2,1)`.

**Moves to borrow:**
| Move | Applied to Claude Kenya | Difficulty |
|---|---|---|
| Date-stub event cards | Event cards with a tear-off paper stub showing "12 DEC", with a kikoi stripe along the perforation. | Easy |
| Persistent docked mini player | A docked pill for the latest community podcast or Spaces recording ("Now playing: Building with Claude in Swahili"). It is optional and should only be built if the community has audio. | Medium |

### 9. Nyege Nyege — https://www.nyegenyege.com/

East Africa's biggest electronic music festival (Jinja, Uganda). It is the regional peer that proves this level works for an East African audience.

**What makes it stunning:** a festival hero with dates and place cards ("November 19 to 22, 2026 · Kalagala Falls, River Nile · 4 Days, 3 Nights, 7 Stages"), then "That was XI": one card per day with a calendar chip, a photo and a tag ("Opening night", "Peak night"). Lineup tiles use real portraits. The copy is warm and local.

**Stack and motion facts:** Next.js with video, five reduced-motion rules, and eases `cubic-bezier(0.4,0,0.2,1)` and `cubic-bezier(0.16,1,0.3,1)`.

**Moves to borrow:**
| Move | Applied to Claude Kenya | Difficulty |
|---|---|---|
| Fact chips under the hero | "Next: 12 Dec · iHub, Nairobi · Free · 120 seats". | Easy |
| Day-by-day recap cards | "That was Impact Lab": one card per day with a photo and a label. | Easy |
| Warm local copy | Sheng and Swahili touches in labels, used lightly. | Easy |

### 10. Igloo Inc — https://www.igloo.inc/ (stretch goal)

Awwwards **Site of the Year 2024**, by abeto.

**What makes it stunning:** one hero object, an igloo on a snowy ridge. As you scroll, it breaks into blocks, turns into a crystal and reassembles, so the whole page is one continuous 3D story.

**Stack and motion facts:** custom WebGL throughout. The page has almost no HTML text, so accessibility and search visibility are weak.

**Moves to borrow:**
| Move | Applied to Claude Kenya | Difficulty |
|---|---|---|
| One object that changes with scroll | Mount Kenya made of small beadwork tiles that loosen and resettle as you scroll, with Clawd's flag at the top. It works only as a later stretch goal, and needs a still image for phones and reduced motion. | Hard (Three.js or React Three Fiber) |

---

## Considered and not shortlisted

| Site | Why not |
|---|---|
| Disney (`disney.com`) | Named by Chrisben and captured. It is a mass portal of franchise banners and card grids, and its strength is the key art, which Claude Kenya does not have. One small move worth taking: a single "hero franchise" banner with two buttons ("Get tickets" and "Explore"). |
| NBA (`nba.com`) | Named by Chrisben, but blocked from the box. Its known strengths (live score strip, player cards, team colour theming) are already covered by F1 and Justin Jefferson. |
| Paris 2024 (P24) | Blocked from the box. The Paris 2024 look is strongest in its venue graphics and pictograms; the pictogram idea is covered by Champions for Good. |
| Apple Events, Google I/O, Vercel Ship | Clean but plain recap pages; their talk lists are covered by Stripe Sessions and Config. |
| Linear | Excellent craft (52 reduced-motion rules), but a dark product-tool style that is wrong for a warm community. |
| Premier League, FIFA.com, McLaren, Real Madrid | Busy commercial portals full of sale pop-ups. |
| Nike | Showed a location picker or an error to the box, so it could not be judged fairly. |
| Coachella, Spotify Wrapped, Marvel | Weak or broken in headless capture, and their strength is seasonal campaign art. |
| Nothing, Magical Kenya | Nothing is product retail. Magical Kenya is local but template-like. |
| Chande Bootcamp (Awwwards Site of the Day, 30 November 2026) | Superb, but it is a small designer-community event, which Chrisben asked to avoid. Its live local clock in the header ("HANOI 19:35 GMT+7") is noted as an optional idea ("NAIROBI 15:30 EAT"). |

---

## The combined direction: "Summit Season"

**One line:** Claude Community Kenya presented like a world-class sports season, with fixtures, moments, players and a summit, on Claude paper with Mount Kenya contours, and calm enough that the real photos and the people lead.

**Why it works:** the Clawd loader ends with a flag on the summit of Mount Kenya. Summit Season continues that story: the hero is the mountain seen from above (Lando Norris contours), the community is a season (F1 calendar, Justin Jefferson moments, Stripe Sessions event grammar), and the people are players (trading cards and podiums). It keeps Australia's simple, smart order of sections and gives each one a signature move.

**Motion system (one set of tokens for the whole site):**
- Eases: editorial `cubic-bezier(.65,.05,.36,1)`, UI `cubic-bezier(.4,0,.2,1)`, cover `cubic-bezier(.85,0,.15,1)`, reveal `cubic-bezier(.16,1,.3,1)`.
- Durations: UI 0.2 to 0.3 seconds, reveals 0.6 to 0.8 seconds, cover moves 1 to 1.4 seconds. Text staggers of 0.02 seconds per character, or 0.07 seconds per line.
- One Lenis instance at about `lerp: 0.12` on desktop. Native scroll on touch, to stay smooth on mid-range Android phones.
- Scroll reveals from `top 80%` to `bottom 60%`, `scrub: 0.6`.
- `prefers-reduced-motion`: no smooth scroll, no scrub, no parallax and no tilt. Content appears in place, and the numeral zoom becomes a still photo.
- Display type: Fraunces at `clamp(44px, 9vw, 176px)`, body in Inter, quotes and long reading in Newsreader.

### Home page, section by section (Australia's order, upgraded)

| # | Australia today | Summit Season upgrade | Borrowed from | Difficulty |
|---|---|---|---|---|
| 0 | (none) | **Clawd loader**: the Kenya map draws, Clawd plants the flag on Mount Kenya, and the wavy curtain lifts. Already built; no change. | Existing build | Done |
| 1 | Big serif headline, photo and next-date card | **Summit hero**: Mount Kenya contour lines drifting softly on paper, a mixed-scale Fraunces headline ("Karibu, KENYA'S CLAUDE builders"), fact chips under it (next date, venue, free) and a real community photo. A small fixed **Next meetup ticket** sits in the bottom-left on desktop and becomes a bottom bar on mobile. | Lando Norris, Champions for Good, Nyege Nyege | Medium |
| 2 | (none) | **"254" reveal**: giant photo-filled numerals that scale open into a full-bleed Nairobi meetup photo. | FIFA World Cup 26 NYNJ | Medium |
| 3 | "Coming up" event cards | **Fixtures**: date-stub event cards with a kikoi perforation, on a horizontal season rail (past events greyed with "recap"). The next event gets a Stripe-style block with headline, date, venue and RSVP. | Tomorrowland, F1, Stripe Sessions | Easy |
| 4 | Short about text | **Manifesto**: one Fraunces paragraph that rises line by line, with three words turning Claude orange. A "Karibu" signature draws itself beside it. | Lando Norris | Medium |
| 5 | (none) | **Big stats strip**: members, meetups, cities and projects shipped, counting up once. | Figma Config | Easy |
| 6 | Showcase or projects | **Season moments**: trading-card carousel of real event photos and shipped projects, over a ghosted "MSIMU" headline. | Justin Jefferson | Medium |
| 7 | Team grid | **Players**: organiser and ambassador cards for Nairobi, Mombasa and Kisumu (portrait, city, role, stat line), plus a podium of "top shippers this season" from Showcase data. | Justin Jefferson, F1 | Medium |
| 8 | Join or get involved | **Pick your role**: a fanned deck (Member, Speaker, Host a city, Partner) that spreads on scroll and becomes a swipe stack on phones. Small Clawd pictograms act out each role. | Champions for Good | Medium |
| 9 | Resources or learn | **Talks and learning**: video cards of past talks with city tags, and an "agenda at a glance" teaser for the next build day. | Figma Config, Stripe Sessions | Easy |
| 10 | Partners | **Partner strip** in ink on paper, and one Claude orange interlude band with kanga-style type ("Tuko pamoja"). | F1, FIFA World Cup 26 NYNJ | Easy |
| 11 | Footer with newsletter | **Summit footer**: the contour lines return, with Clawd's flag at the top, the newsletter sign-up and the privacy link. | Lando Norris | Easy |

**Stretch, later:** the beadwork Mount Kenya that changes with scroll (Igloo Inc), and a docked audio pill if the community starts a podcast (Tomorrowland).

**Build notes for Next.js and Tailwind:** use GSAP (ScrollTrigger and SplitText, both now free) for scroll scenes and Framer Motion only for UI states, so the site does not run two scroll engines. Keep every scene in a `gsap.context` and revert it on unmount. Load section scenes lazily. Use `next/image` with real photo sizes. Test on a mid-range Android phone over 4G before calling any scene done.

## Open points

- Confirm that "P24" means Paris 2024 and not another brand.
- NBA, Paris 2024, Arsenal and Wimbledon could not be captured from the box. Chrisben can compare them on his phone.
- The Clawd character, pictograms and any Claude marks still need Anthropic's permission before the site goes live (the clawdicons MIT licence covers only the image files).
- The stats in section 5, the podium in section 7, and every example date, venue and figure in this file (for example "12 Dec · iHub, Nairobi", "1,200+ members") are placeholders. Real values must come from Peter Kibet or the database.
