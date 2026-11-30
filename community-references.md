# Community references closer to, or better than, Claude Community Australia

**Date:** 30 November 2026, afternoon (Africa/Nairobi, UTC+3)  
**Prepared for:** Chrisben Evans Leo  
**Live Kenya site:** https://www.claudekenya.org/  
**Australia model:** https://claudecommunity.com.au/  
**Scope:** read-only design research. The redesign app at `/workspace/claude-kenya-ui/app/` was not edited. No repository was changed. Pwani Teknowgalz is not included.

**Contact sheet:** `/workspace/claude-kenya-ui/inspiration/community-compare.png`  
**Hero screenshots (desktop 1440 and mobile 390):** `/workspace/claude-kenya-ui/inspiration/community/`

The Claude brand colours stay exactly as they are: paper `#f4eee3`, ink `#23201b`, clay `#a84e2d`, Claude orange `#d97757`. Kenyan character comes from patterns, imagery, typography already on the site (Newsreader, Inter, Fraunces), real photographs, light Swahili copy, and the Clawd loader. This document does not propose a new palette.

---

## 1. What defines the Australia look

Captured at 1440 by 900 and 390 by 844 with headless Playwright on 30 November 2026. Desktop and mobile heroes: `inspiration/community/claude-community-australia-desktop.png` and `…-mobile.png`. Mid-page events and team references also exist at `inspiration/claude-community-australia-mid.png` and `inspiration/claude-community-australia-team.png`.

The Australia site is a calm, editorial chapter homepage on warm paper, not a dark product page and not a festival poster.

- **Palette and surface.** Off-white paper close to Kenya's `#f4eee3`. Ink text. Clay and Claude orange used as accents, including a large terracotta date card and an orange active state on Home. Black filled pills for primary actions, hairline outlined pills for secondary actions.
- **Typography.** A very large Newsreader-like serif headline ("Claude Code meetups across Australia."), a serif sub-line ("The people building with Claude, together."), and a short right-hand body paragraph. Generous line length and a lot of white space.
- **Hero structure.** A three-part first screen on desktop: the headline and welcome copy with two CTAs (Join the community / See upcoming events), a real meetup photograph with rounded corners, and a large clay date card ("Next up · in 15 days", then "15 Dec" in a display serif). Dual CTAs sit in the first screen.
- **Navigation.** Wordmark and Clawd mark on the left. A short text nav (Home, Events, Resources, Speak, Log in) and a black Join pill on the right. On mobile this becomes a Menu pill. There is no dark header bar and no auto-opening modal.
- **Events.** A "Coming up" serif heading, square typographic city posters in clay, a large date under each poster, a one-line venue and time, and a black RSVP pill.
- **Faces and team.** A "Run by locals who love this stuff." heading and an ambassador grid (portrait, name, city in clay, one link), plus a dashed open-role card with a small regional map. The layout is the right idea. The live portraits are empty beige rectangles, which is a weakness Kenya should not copy.
- **Mobile.** The typography and CTAs stack cleanly. The photograph remains visible, without a heavy dark wash. The date card often falls below the first screen, which is the one clear mobile weakness of the model.
- **Motion and footer.** The site is quiet. There is no curtain loader and no loud scroll theatre. The footer stays on the same paper field.

Chrisben has confirmed that this is the model the Kenya redesign will follow. Later references are useful only when they stay in reach of this look, or when they beat it on typography, the next-event card, or real community photography, without changing the colours or the fonts.

Australia baseline scores, for comparison: visual quality 8 / 10, Kenya fit 8 / 10.

---

## 2. How the search was done

Every candidate was opened in headless Playwright at 1440 by 900 and 390 by 844. The script recorded HTTP status, the final URL, the page title, body and headline fonts and colours, and a viewport hero screenshot. It never typed into a form or submitted anything.

**53 URLs were checked. 50 loaded with a 200 response. Three did not:**

- Creative Mornings (`https://www.creativemornings.com/`) returned a 405 human-confirmation page.
- Open Source Community Africa (`https://oscafrica.org/`) returned 402, "Deployment Paused".
- IxDA (`https://www.ixda.org/`) returned 403 and the page context was destroyed.

Friends of Figma and Vercel IRL loaded, but a cookie or privacy dialog covered the hero, so they were not used as visual shortlist evidence.

Sources searched, in addition to live chapter sites:

- Other Claude communities: Australia, NYC, India, Berlin, the UK (Zara Hunter), Lagos UNILAG, CCCL, Clauders, the official Anthropic community page, and the Luma Claude Community calendar. Toronto has events on Luma but no dedicated chapter site. Singapore's `claudecode.sg` is an enterprise/community page, not a visual sibling of Australia.
- Builder and ambassador programmes: Friends of Figma, Cursor Community, Replit Community, AI Tinkerers, Supabase Meetups, Vercel Community Events, Vercel IRL, Meetup SDK, Hack Club, Recurse Center, Hugging Face Events, PyDelhi, UIUG, PyLadies, DataTalks.Club, MLOps Community, Write the Docs, Django Girls, Processing Foundation, p5.js Community, R-Ladies, Data Visualization Society, Ladies that UX, South Park Commons, Buildspace.
- Kenyan and African developer communities: GDG Nairobi, DevFest Nairobi, React Devs KE, Nairobi JS, Frontend Coders Mauritius. Pwani Teknowgalz was excluded on Chrisben's instruction.
- Typography and design communities from Awwwards, SiteInspire, One Page Love and Lapa: Type Thursday, Type&Faces, the Typographic Circle (Awwwards nominee and SiteInspire entry), Type Brigade, Pixel Pushers (One Page Love), Superlocal 2026 (One Page Love), Socratica (Lapa). Typographics 2027 was only a placeholder page.
- Godly, Land-book, Siiimple, Dribbble, Behance, Pinterest and Mobbin were searched for cream, editorial, typography-led community examples. Those galleries mostly surface type foundries, event templates, or paid community templates, not live chapter sites in this exact range. Useful live matches from that sweep (Socratica, Typographic Circle, Pixel Pushers, Type Thursday, Type&Faces) were captured and judged against Australia. Paid or template-only concepts were studied and not shortlisted.
- The shared design library under `/workspace/design-library/` (Nero UI libraries, the Sitenley calendar, Uiverse components) is for building blocks, not for whole community-site direction, and is already covered in `inspiration-shortlist.md`.

---

## 3. Ranked shortlist

Seven sites, in recommended order, plus Australia as the model on the contact sheet. All seven are community sites (chapters, meetups, ambassador or builder groups), not SaaS marketing pages.

### 1. Claude Community India — top recommendation

https://claudecommunity.in/  
Screenshots: `inspiration/community/claude-community-india-desktop.png`, `…-mobile.png`  
Closeness: **close**  
Visual quality: **9 / 10**  
Kenya fit: **8.5 / 10**

This is the closest chapter site that is noticeably more considered than Australia, while staying inside the same cream, serif and clay family. The headline "Where India builds with Claude." uses a clay italic on the product name. A ticket-style "Next event / Admit one" card sits in the first screen, with Clawd peeking over the top edge, a free-entry note, and a Register pill. Dual CTAs, a four-stat bar, and a partner ticker follow. On mobile the ticket card remains in view, which is stronger than Australia's date card falling below the fold.

**Borrow:** the ticket-shaped next-event card (this is the single best upgrade to Australia's clay date card, and it gives Clawd a natural home after the Kenya loader); the italic clay emphasis in the headline; the stats bar and partner or host ticker; the mobile stacking that keeps the next event on the first screen.  
**Do not borrow:** a hero with no people. Kenya still needs a real Nairobi, Mombasa or Kisumu photograph beside or below that ticket, in the Australia and UNILAG manner.

### 2. Claude Builder Club UNILAG

https://claude-bc-unilag.vercel.app/  
Screenshots: `inspiration/community/claude-builder-club-unilag-desktop.png`, `…-mobile.png`  
Closeness: **close**  
Visual quality: **8.5 / 10**  
Kenya fit: **9.5 / 10**

The same paper, serif headline and clay-orange italic second line as the Claude family, with a captioned photograph of the club executives at a lagos hackathon. Faces stay visible on mobile. There is no dark overlay. Dual actions (a clay Join pill and a text link) sit in the first screen. This is the strongest photography reference in the set, and the only shortlisted site that already shows African builders in the hero.

**Borrow:** a real, captioned community photograph in the first screen, light enough that faces remain readable at 390 px; the serif plus clay-italic headline rhythm; the quiet caption under the photo.  
**Do not borrow:** dropping the next-event date card. UNILAG is slightly weaker than Australia and India on that point.

### 3. Official Claude Community

https://claude.com/community  
Screenshots: `inspiration/community/claude-official-community-desktop.png`, `…-mobile.png`  
Closeness: **close**  
Visual quality: **9 / 10**  
Kenya fit: **7 / 10**

This is the typographic source of the family Australia already belongs to: a huge Newsreader-like headline on paper ("Where problem solvers think together"), a short supporting paragraph, a black View events pill, and the hand-drawn terracotta globe in a pair of line-drawn hands. It is the cleanest statement of Claude community typography.

**Borrow:** headline scale, line break, and the quiet hand-drawn terracotta illustration language (the globe already appears on Australia's event posters). This also supports a Kenyan adaptation: a Kenya map or beadwork-geometry mark drawn in ink and clay, in the same line weight as the official globe.  
**Do not borrow:** replacing people with illustration only, or copying Anthropic's global product navigation.

### 4. Socratica

https://socratica.info/  
Screenshots: `inspiration/community/socratica-desktop.png`, `…-mobile.png`  
Closeness: **medium-close**  
Visual quality: **9 / 10**  
Kenya fit: **7.5 / 10**

A Lapa-listed community landing page that uses almost the same skeleton as Australia: warm paper, a very large display title, a short invitation, a black filled CTA and an outlined secondary CTA, then a wide photograph of the people in the room. The typography is hand-drawn rather than Newsreader, which is why this is medium-close rather than close. The craft and the photo strip are better than Australia's emptier ambassador grid.

**Borrow:** the first-screen rhythm (title, short line, two CTAs, people photograph); a full-width photo ledge under the hero; the calm, un-hurried spacing.  
**Do not borrow:** the handwritten display face, or a change of Kenya's Newsreader, Inter and Fraunces.

### 5. CCCL (Claude Code meetups)

https://cccl.ai/  
Screenshots: `inspiration/community/cccl-desktop.png`, `…-mobile.png`  
Closeness: **close**  
Visual quality: **8 / 10**  
Kenya fit: **7 / 10**

A multi-city Claude Code chapter site on blush-cream paper with a faint grid. The headline "Build with Claude Code Together" sets "Claude Code" in terracotta italic, then offers Join Our Next Event and Join WhatsApp. A framed wordmark card sits on the right, and the nav includes a city switcher (London and other chapters).

**Borrow:** terracotta italic emphasis on a key phrase; a clear "join the next event" primary CTA; a chapter or city switcher if Kenya wants Nairobi, Mombasa and Kisumu in the header.  
**Do not borrow:** replacing the photograph or date card with a logo tile, or the decorative colour blobs behind the grid.

### 6. Frontend Coders Mauritius

https://frontend.mu/  
Screenshots: `inspiration/community/frontend-mu-desktop.png`, `…-mobile.png`  
Closeness: **medium**  
Visual quality: **8 / 10**  
Kenya fit: **7 / 10**

An African developer meetup site with editorial serif headlines and an italic place name ("Mauritius"). The primary button is "The September Meetup" with a small "19 SEP" date badge, beside an All Meetups outline button. This is the clearest example of putting the next event into the main CTA itself.

**Borrow:** a date chip or badge on the primary events CTA, so the next gathering is obvious even when the large clay card sits lower on a phone.  
**Do not borrow:** the navy and primary-blue system, or the abstract logo card in place of a photograph.

### 7. GDG Nairobi

https://gdgnairobi.com/  
Screenshots: `inspiration/community/gdg-nairobi-desktop.png`, `…-mobile.png`  
Closeness: **medium**  
Visual quality: **8 / 10**  
Kenya fit: **9 / 10**

The strongest local Kenyan community reference. A "KARIBU" kicker sits beside the headline "A developer community for Nairobi." Four slightly tilted photographs of a packed Nairobi hall sit in the first screen, with dual CTAs and a small "There is a seat for you here" chip. The structure is close to Australia (headline, two actions, faces). The Google blue, yellow and rainbow underline are not.

**Borrow:** leading with real Nairobi hall photographs; the Karibu kicker, which Kenya already uses; the welcoming chip line; a multi-photo cluster instead of a single cropped frame.  
**Do not borrow:** the Google colour system, the rainbow underline, or the floating pill navigation chrome.

---

## 4. Single top recommendation

**Use Claude Community India as the closest improvement on the Australia model, and take the hero photograph from the UNILAG (and GDG Nairobi) treatment.**

Stay inside Australia's skeleton: paper field, Newsreader headline, dual CTAs, clay accents, Clawd in the header, upcoming event posters, and a "run by locals" grid that actually has faces. Then upgrade three things only:

1. Replace or complement Australia's clay date card with India's ticket-style next-event card, with Clawd on the top edge, so the character from the Kenya loader has a place to land on the homepage. Keep that card in the first mobile screen.
2. Put a real, lightly treated photograph of the Kenya community in the first screen, as UNILAG and GDG Nairobi do, so the page is never typography without people. Do not hide those faces under a dark overlay.
3. Give the ambassador or host grid real portraits for Nairobi, Mombasa and Kisumu, and keep Australia's dashed open-role card, with a small Kenya map rather than a blank beige rectangle.

That combination stays in reach of Australia, looks less basic than the current Kenya pages, and still honours the locked colours, fonts, Kenyan patterns, and the Clawd loader.

---

## 5. Reviewed, not shortlisted

These loaded and were judged against Australia. They are useful as warnings or as single-element notes, not as overall direction.

**Still in the Claude family, but weaker or farther**

- Claude Community NYC (https://claudecommunitynyc.com/) — cinematic full-bleed photo with a heavy dark overlay, a dark header, and an Anthropic news widget on top of the hero. Visual 7, closeness far. Do not copy the overlay; it is the same problem already found on the live Kenya mobile hero.
- Claude Community UK (https://claudecommunity.zarahunter.com/uk) — cream paper and a clay CTA, with useful city filter chips for events, but the headline is a bold sans, and there is no photograph or date card. Visual 7, closeness medium. The event filters may be borrowed.
- Claude Meetup Berlin (https://claudemeetup.com/) — cream paper and a clay italic, but too thin: no events, no photographs, host cards without portraits. Visual 6.5, closeness close-but-weaker.
- Clauders (https://clauders.com/) — a polished dark map of the ambassador network. Visual 8, closeness far. The dark field is outside the locked palette. The ambassador-map idea could later inform a Kenya events map, redrawn on paper in ink and clay.
- Luma Claude Community calendar (https://lu.ma/claudecommunity) — still the right events-list, chips, month and map reference, already noted in `inspiration-shortlist.md`. It is a platform page, not a chapter visual model.

**Builder communities with good faces, cooler or more product-like**

- Cursor Community (https://cursor.com/community) — a clean photo strip of real cafes and meetups, but a cool grey product page with sales navigation. Visual 7.5, closeness medium.
- Replit Community (https://replit.com/community) — cream field and a polaroid collage of faces, plus ambassador-programme cards, but a purple Discord CTA and a scattered layout. Visual 7.5, closeness medium.
- AI Tinkerers (https://aitinkerers.org/) — strong photo row (including Abuja) and a city finder that even recommends Nairobi, Nakuru and Mombasa. Cool blue-white SaaS typography. Visual 7.5, closeness medium to far. Useful for a Kenya city cluster, not for the visual system.
- PyDelhi (https://pydelhi.org/) — a 2026 redesign with a warm hero, dual CTAs and a photo strip, but a navy and gold Python palette. Visual 7.5, closeness medium. Structure is close; colour is not.
- Recurse Center (https://www.recurse.com/) — a clear three-photo grid under an editorial headline. It is a retreat and admissions site more than a meetup chapter. Visual 8, closeness medium.
- Hack Club (https://hackclub.com/) — dense, joyful photo collage and a mascot, aimed at teenagers. Visual 8, closeness far.
- Friends of Figma, Vercel IRL, Supabase Meetups, Vercel Community Events, Meetup SDK, Hugging Face Events — either cookie-blocked, login-gated, product-white, or a default organisation card. Not used as direction.

**Typography communities that are farther than they first appear**

- Type Thursday, Type&Faces, Typographic Circle, Type Brigade, Pixel Pushers, Superlocal, UIUG, Typographics — several are award-listed or gallery-listed, and several are beautiful, but they are gradient posters, black fields, neon type on photography, or brutalist grids. They do not stay in reach of Australia's warm editorial chapter look. Type Brigade's habit of writing the next date into the headline is a small idea worth remembering, already better served by India's ticket card and Mauritius's date badge.

**Local or specialist sites that are too generic or too organisational**

- React Devs KE, Nairobi JS, DevFest Nairobi, GDG community.dev, PyLadies, DataTalks.Club, Write the Docs, Django Girls, R-Ladies, Data Visualization Society, Ladies that UX, MLOps Community, Processing Foundation, p5.js Community, South Park Commons, Buildspace, SFPC (archived, pointing to sfpc.study). None beat Australia while staying close.

---

## 6. Files

- Contact sheet: `/workspace/claude-kenya-ui/inspiration/community-compare.png`
- Heroes for all checked sites: `/workspace/claude-kenya-ui/inspiration/community/*-desktop.png` and `*-mobile.png`
- Capture log, including status codes and computed styles: `/workspace/claude-kenya-ui/inspiration/community/capture-log.json`
- This note: `/workspace/claude-kenya-ui/community-references.md`
