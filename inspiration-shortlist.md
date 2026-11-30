# Claude Community Kenya redesign — inspiration shortlist

**Date:** 30 November 2026, afternoon (Africa/Nairobi, UTC+3)  
**Prepared for:** Chrisben Evans Leo  
**Live site:** https://www.claudekenya.org/  
**Scope:** read-only design research. No repository was changed. The redesign app at `/workspace/claude-kenya-ui/app/` was not edited. Screenshots were saved under `/workspace/claude-kenya-ui/inspiration/`.

This shortlist tells the front-end build which references to follow, which element to borrow, how to adapt it to a Kenyan look without changing the brand colours or fonts, and whether the source may be copied or only studied.

---

## Fixed rules (do not reopen)

- Keep the existing brand colours exactly: paper `#f4eee3`, paper card `#fbf7f0`, sand `#e4dac8`, ink `#23201b`, clay `#a84e2d`, clay dark `#8f4023`, clay light `#e6906f`, Claude orange `#d97757`. Supporting tokens already on the live site (paper-alt, sand-2, ink-soft, ink-muted, error `#a03024`) may be used. Do not add a new accent.
- Keep the existing fonts: Newsreader, Inter, and Fraunces (all SIL Open Font Licence). JetBrains Mono may stay for code. Do not introduce a new family.
- Kenyan identity comes from kikoi stripes, Maasai beadwork geometry, and kanga borders drawn only in those colours, plus real community photography and light Swahili copy (`Karibu`, `Pole sana`, `Mashinani`).
- The intro loader: the Kenya map draws itself in ink/black on a plain orange (`#d97757`) screen; a character in a Maasai shuka plants the Kenyan flag on Mount Kenya; then the landing page opens. About three seconds, first visit only, with a Skip control. Honour `prefers-reduced-motion` with a still frame.
- Do not dress the official Claude mascot until Peter Kibet confirms that Anthropic's brand rules allow it. Until then, use an original community character in the same spirit.
- In-page loaders and human-friendly error modals should follow the same pattern language. Failed states say what went wrong in plain language, offer Try again, and may include a short, gentle Swahili touch such as `Pole sana`.

The audit at `/workspace/claude-kenya-ui/audit-2026-11-30.md` and the swatch at `/workspace/claude-kenya-ui/palette.png` (copied to `inspiration/local/cck-palette.png`) are the source of truth for the current site.

---

## Sources reviewed

- Every markdown note in `/workspace/design-library/`: Nero's eight UI libraries, the @sitenley calendar component (local video), and the Uiverse components (animated arrow button, animated checkbox, arrow card, cookie consent, download button, status toast). The toast reference image is at `inspiration/local/uiverse-status-toast.png`.
- Jubayer's search UI was named in the brief but is not present as a note in that folder. The closest public match is the Loopo Search Field in Ingot UI (ingotui.com), a library associated with Jubayer (@jubayer6910). It is treated below as visual inspiration only.
- The 30 November 2026 public-site audit and existing screenshots under `/workspace/claude-kenya-ui/screenshots/`.
- Layout patterns from `/workspace/design-inspo/notes/codevibes_1-uiux-gap.md` (structure only: filter chips, specific search placeholders, two-column heroes, pill CTAs). Those notes lock a different palette and must not change CCK colours or fonts.
- Live web research: other Claude community chapter sites, Anthropic's community pages, Luma event and calendar pages, Vercel/Next.js and GitHub Universe event sites, and Kenyan or East African community and textile-informed design references.

---

## Licence flags used in this document

| Flag | Meaning for the build |
|---|---|
| **Verified free/open** | Source may be copied or installed under the stated licence (usually MIT or OFL). Keep the licence notice with substantial copies of the source. Restyle to CCK tokens. |
| **Paid** | Do not copy source, Figma files, or DESIGN.md. You may study the layout and rebuild the idea in original code only if a licence is later purchased. |
| **Unverified inspiration only** | Study structure, hierarchy, and interaction. Do not copy code, illustration, photography, or brand marks. Rebuild in original CCK components. |

National symbols: the Kenya outline in the loader prototype is traced from Natural Earth 1:50m (**public domain**). The flag asset is the Wikimedia Kenya flag SVG (treat as a public-domain national flag; use it respectfully, and do not alter the flag's own colours inside the flag itself). Real event photographs belong to the community or the original photographer; credit them, and do not use stock stand-ins when a real room photo exists.

---

## Shortlist by page and feature

### 1. Home hero

**1. Claude Community Australia — typography, next-event date card, and real photo**  
https://claudecommunity.com.au/  
Screenshot: `inspiration/claude-community-australia.jpg`  
Licence: **unverified inspiration only**.

Borrow the three-part hero: a very large Newsreader headline, a short welcome line, then a real meetup photograph sitting beside a large date card (day and month in clay). Dual CTAs (Join / See events) stay in the first screen. Adapt by leading with the existing `KARIBU · CLAUDE COMMUNITY KENYA` kicker, using a Nairobi, Mombasa, or Kisumu hall photograph, and putting the next CCK event date in Fraunces on a clay card. If no event is booked, keep the kind empty state ("Nothing on the calendar yet") rather than a fake date.

**2. Pwani Teknowgalz — faces first, light overlay**  
https://pwaniteknowgalz.org/  
Screenshot: `inspiration/pwani-teknowgalz.jpg`  
Licence: **unverified inspiration only**.

Borrow the insistence that community faces are the hero, not a dark wash. The audit found that the live CCK mobile hero hides the Mombasa photograph under a near-black scrim. Adapt by lightening that scrim so faces remain visible at 390 px, and by placing the headline on a solid paper or clay panel when contrast would otherwise fail. Do not copy their magenta Donate block or weak text-on-photo contrast.

**3. Official Claude Community, and Claude Community NYC — editorial tone, not chrome**  
https://claude.com/community · https://claudecommunitynyc.com/  
Screenshots: `inspiration/claude-official-community.png`, `inspiration/claude-community-nyc.jpg`  
Licence: **unverified inspiration only** (Anthropic and chapter marks are not ours to copy).

Borrow the calm, editorial serif-on-cream voice that CCK already shares, and NYC's two clear CTAs (View upcoming events / Join). Do not copy NYC's heavy photo scrim or the auto-opening newsletter modal. A Kenyan adaptation is a thin kikoi stripe under the announcement bar, and a beadwork-geometry mark on the city ticker (Nairobi · Mombasa · Kisumu) instead of a generic location rail.

**Builder adopt:** Australia hero structure + Pwani's visible-faces rule + existing Karibu copy. Keep clay buttons. No new palette.

---

### 2. Events list and event detail

**1. Luma Claude Community calendar — list, chips, mini month, and map**  
https://lu.ma/claudecommunity · https://lu.ma/claudecommunity/map  
Screenshots: `inspiration/luma-claude-community.png`, `inspiration/luma-claude-map.jpg`  
Licence: **unverified inspiration only** (Luma product UI). The live site already uses Luma for events; deep-link RSVP there if that remains the backend.

Borrow the dated list with time in two zones, venue line, host, soft filter chips, a compact month calendar, and Upcoming / Past. For Kenya, replace the world map with a Kenya outline (the same Natural Earth path as the loader) pinning Nairobi, Mombasa, and Kisumu. Colour chips and pins only with clay, clay-light, sand, ink, and Claude orange. Prefer real room photographs on tiles; keep the existing clay poster system only as a fallback when no photo exists.

**2. Claude Community Australia — upcoming event cards**  
https://claudecommunity.com.au/  
Screenshot: `inspiration/claude-community-australia-mid.png`  
Licence: **unverified inspiration only**.

Borrow the large date (`15 Dec`) under a square poster, a one-line venue and time, and a direct RSVP button. Adapt titles to the CCK voice ("Claude for Everyone · Mombasa") and restyle the RSVP pill in clay on paper.

**3. Luma event detail — poster, facts, sticky registration, hosts, about**  
https://lu.ma/claude-s587 (Oslo Build Day; Miami: https://lu.ma/claude-mha1)  
Screenshot: `inspiration/luma-event-detail.png`  
Licence: **unverified inspiration only**.

Borrow the two-column detail: square cover on the left; title, date chip, and venue on the right; a sticky registration card; hosts underneath; then the about copy. Adapt the card to CCK's open-door rule. The audit says joining is free and needs no application, so the primary action should read "Save my spot" or "Join on WhatsApp", not "Approval required", unless a specific event is at capacity. After the event, follow the GitHub Universe habit of a clear recap path (`inspiration/github-universe.png`, **unverified inspiration only**): photos, notes, and a link to the next gathering, all in paper and clay.

**Builder adopt:** Luma list + Australia date cards for the index; Luma two-column detail with a clay sticky CTA; Kenya map instead of a world map; photographs first, posters second.

---

### 3. Showcase gallery

**1. MISTARI kikoi house catalogue — object-first cards and honest empty space**  
https://www.framestudio.co.ke/portfolio/mistari-kikoi-house  
Screenshots: `inspiration/framestudio-mistari.png`, `inspiration/framestudio-mistari-mid.jpg`  
Licence: **unverified inspiration only** (agency case study; do not copy shop assets).

Borrow large photographs of the actual work, short titles, and a quiet filter row. This fixes the live Showcase problem of generic tiles and a failed feed. Adapt by showing member projects, demos, tools, prompts, workflows, and MCP servers as photo-led cards on paper-card, with a thin kikoi rule or beadwork corner instead of a heavy drop shadow. When a project has no image, use a clay poster that names the builder and the city, not a blank graph-paper square.

**2. Live CCK Showcase filters, repaired**  
https://www.claudekenya.org/showcase  
Licence: the community's own interface.

Keep the existing filter set (Projects, Demos, Tools, Prompts, Workflows, MCP servers) and the "Share what you built" action. Replace the pink "Could not load the showcase right now" card with the error modal in section 11. An empty but healthy feed should use the same gentle voice as Events ("Nothing is featured yet").

**3. Uiverse arrow corner card — clickable index tile**  
Documented in `/workspace/design-library/uiverse-arrow-card.md` (Uiverse.io by satyamchaudharydev).  
Licence: **verified free/open (MIT)**.

Borrow the card anatomy (title, excerpt, meta, corner arrow tab). Recolour the tab and hover to clay / ink. Use for showcase and projects index items that have less photography.

**Builder adopt:** photo-led catalogue + existing filters + MIT arrow card as the text fallback + Pole sana error modal on feed failure.

---

### 4. Team and faces

**1. Claude Community Australia — ambassador grid and open-role city cards**  
https://claudecommunity.com.au/  
Screenshot: `inspiration/claude-community-australia-team.png`  
Licence: **unverified inspiration only**.

Borrow the "Run by locals" grid: portrait, name, city, one link, plus a dashed open-role card with a small regional map (their Perth card is the model). The audit found that `/about` shows only Peter Kibet. Adapt with real portraits of hosts, ambassadors, and volunteers in Nairobi, Mombasa, and Kisumu, a small Kenya outline on any open-role card, and the line about volunteers who set up chairs kept in the copy. If a portrait is missing, do not ship a beige empty rectangle; use initials on a sand disc with a beadwork ring.

**2. Claude Community NYC — "From our meetups" photo rail, and a named ambassador list**  
https://claudecommunitynyc.com/  
Screenshots: `inspiration/claude-community-nyc.jpg` (hero), `inspiration/claude-community-nyc-ambassadors.png` (modal sat over the grid; the grid structure is still the reference).  
Licence: **unverified inspiration only**.

Borrow a restored Faces / Gallery row of real meetup photographs (the live `/gallery` URL currently redirects to Events). Do not copy the auto newsletter popup that blocked the page during capture. Credit photographers, as the live Mombasa hero already does.

**3. Pwani Teknowgalz — documentary photography of Kenyan learners**  
https://pwaniteknowgalz.org/  
Screenshot: `inspiration/pwani-teknowgalz.jpg`  
Licence: **unverified inspiration only**. Do not reuse their photographs.

Borrow the standard: people in the room, at work, in ordinary clothes, filling the frame. That is the Kenyan look more than any ornament.

**Builder adopt:** Australia grid + open-role city cards + a real photo gallery on `/about` and a revived `/gallery` (or a Faces section on Events). Many faces, not only the founder.

---

### 5. Blog

**1. The live CCK blog voice, with a kanga plate for pull quotes**  
https://www.claudekenya.org/blog  
Kanga grammar reference (structure only): https://designbycurio.com/kenyan-kanga-print-fabric-modern  
Screenshot: `inspiration/curio-kanga.jpg`  
Licence for Curio: **paid**. Do not copy their DESIGN.md, palettes, or components. Borrow only the traditional three-zone idea of a kanga: a pindo border, a patterned ground, and a central *jina* proverb plate.

The audit already calls the blog one of the most Kenyan parts of the site in writing. Keep Peter "Spidey" Kibet's local, practical tone. Adapt visually with a thin kikoi rule under the index header, and with pull quotes set as a Fraunces italic plate inside a kanga-style border drawn only in ink, clay, sand, and paper. A light Swahili proverb may appear when it is natural, never as decoration on every post.

**2. Uiverse arrow corner card — blog index**  
`/workspace/design-library/uiverse-arrow-card.md`  
Licence: **verified free/open (MIT)**.

Borrow for the index cards (title, excerpt, author, date, read time, corner arrow). Recolour to clay. This is a small upgrade to the current plain list.

**3. Official Claude Community typography**  
https://claude.com/community  
Screenshot: `inspiration/claude-official-community.png`  
Licence: **unverified inspiration only**.

Borrow the generous serif headline and quiet body measure. CCK already has this in Newsreader and Inter; use it more consistently on article pages, and fix the duplicated document titles noted in the audit.

**Builder adopt:** keep the writing; add MIT arrow cards on the index; add kanga-style quote plates in brand colours only; do not buy or paste Curio.

---

### 6. Learn / resources

**1. Live CCK Learn index, with a repaired URL**  
https://www.claudekenya.org/resources (nav label: Learn). `/learn` is a 404.  
Licence: the community's own interface.

Keep the 01–0n card grid (Getting Started, Claude Code, Advanced Workflows, Courses, API, Production) and the packed-hall photograph. The build should 308 `/learn` to `/resources`, as `/team` already redirects to About and `/gallery` to Events. Soften global pricing language where a Kenya-specific note would help.

**2. Uiverse arrow corner card, and the animated arrow CTA**  
`/workspace/design-library/uiverse-arrow-card.md`  
`/workspace/design-library/uiverse-animated-arrow-button.md` (Uiverse.io by gharsh11032000)  
Licence: **verified free/open (MIT)** for both.

Borrow the numbered resource cards and the Get started / Continue reading button. Restyle the button to clay fill, paper-card text, and a clay or ink ring rather than greenyellow. Honour reduced motion by swapping the arrow animation for a simple colour change.

**3. Claude Community Australia Resources nav, and official Learn-adjacent clarity**  
https://claudecommunity.com.au/ · https://claude.com/community  
Licence: **unverified inspiration only**.

Borrow a simple, durable information architecture: Learn is always one click from the header, and a guide looks like an editorial article, not a marketing landing page.

**Builder adopt:** keep the grid, fix the `/learn` redirect, restyle MIT cards and CTAs, keep Newsreader titles on guides.

---

### 7. Join, signup, and login

**1. Live CCK join and signup, unified with the public chrome**  
https://www.claudekenya.org/join · `/login` · `/signup`  
Licence: the community's own interface.

Keep "Say hello and you're one of us," the WhatsApp and Discord actions, the three steps, and the Kenyan signup placeholders (Wanjiru, Mwangi). The audit's main request is to bring `/forgot-password`, `/reset-password`, `/verify-email`, and `/account/data` back into the same paper-and-clay system, and to add a privacy page beside the newsletter.

**2. Claude Community Australia header — Log in and Join the community, no surprise modal**  
https://claudecommunity.com.au/  
Screenshot: `inspiration/claude-community-australia.jpg`  
Licence: **unverified inspiration only**.

Borrow the quiet Log in link and the single solid Join button. Contrast with NYC and She Code Africa, which opened a newsletter modal over the page during capture (`inspiration/claude-community-nyc-mid.jpg`, `inspiration/she-code-africa.jpg`). Those popups are a useful study of a join form (benefits list, email, primary button, "Free, always"), but they should not auto-open. Use that layout only on `/join` or when the visitor chooses Subscribe.

**3. Uiverse animated checkbox, and Watermelon / shadcn form primitives**  
`/workspace/design-library/uiverse-animated-checkbox.md` (Uiverse.io by SelfMadeSystem, MIT)  
https://ui.watermelon.sh/ · https://ui.shadcn.com/docs/components/alert-dialog  
Licence: **verified free/open (MIT)** for Uiverse, Watermelon UI, and shadcn/ui.

Borrow the SVG checkbox for "Keep me signed in" and consent, a paper-card login form, and accessible focus rings. Recolour the tick to clay or ink on paper. Do not use Watermelon's dark marketing look (`inspiration/watermelon-ui.png`). Auth screens must match the public site, including the admin-adjacent utility pages.

A stronger `Karibu` moment belongs on `/join`: a short kanga proverb plate and a workshop photograph, still in clay and paper.

**Builder adopt:** unify all auth chrome; MIT checkbox and buttons; join content on `/join`, not an auto modal; add privacy; keep Kenyan placeholders.

---

### 8. Search

**1. shadcn Command, built on cmdk — the implementation to ship**  
https://ui.shadcn.com/docs/components/command · https://github.com/pacocoursey/cmdk (also reached from https://cmdk.paco.me/)  
Screenshots: `inspiration/shadcn-command-open.png`, `inspiration/shadcn-command.png`  
Licence: **verified free/open (MIT)** for both shadcn/ui and cmdk.

Borrow the command palette: `⌘K`, a clear field, grouped results, keyboard selection, and a dialog overlay. Adapt groups to Events, Learn, Showcase, Blog, and People. Placeholder copy should be specific, as the Codevibes notes and the audit both recommend, for example: "Search events, guides, or member work". Recolour the selected row to sand or clay-light on paper, with ink text. Add `aria-label="Search"`. Honour reduced motion.

**2. Ingot UI Loopo Search Field (Jubayer) — visual study only**  
https://ingotui.com/components/search-field · licence: https://ingotui.com/license  
Screenshot: `inspiration/ingot-search-field.png`  
Licence: **paid** for a public community site. The component is marked Free on the page, but Ingot's Free plan is limited to personal, learning, and non-commercial projects. Client or public production use needs Pro or Lifetime.

Borrow only the look: a full-width pill field, a leading search icon, and a trailing `⌘K` hint. Do not run `npx ingotui add` and do not paste Ingot source. Rebuild the same idea with shadcn Command and a header field.

**3. Luma and Codevibes filter chips, used with search**  
https://lu.ma/claudecommunity  
Licence: **unverified inspiration only** for Luma; Codevibes notes are layout guidance only.

Borrow horizontal chips for city and format, and keep full filters visible rather than burying them. Chips sit under the search field on Events, Showcase, and Learn.

**Builder adopt:** ship cmdk + shadcn Command (MIT). Treat Ingot and Jubayer as a sketch. Specific placeholder. Chips under the field.

---

### 9. Calendar of events

**1. @sitenley calendar (via @componest) — month grid, coloured pills, event popover**  
Local video: `/workspace/design-library/sitenley-calendar-component.md` and `sitenley-calendar-component.mp4`  
Frames: `inspiration/frames/sitenley-calendar-02s.jpg`, `08s`, `16s`, `24s`  
Licence: **unverified inspiration only**. The post supplied no source or licence. The frames also show BoardUI chrome (`boardui.com`). BoardUI free source is MIT; BoardUI Pro is **paid**. Do not copy BoardUI or sitenley source. Rebuild the interactions.

Borrow: a clear month grid; events as short coloured pills; a "+N more" overflow; a mini month popover; and a click popover that shows title, time, place, and a primary action. Adapt pill colours to clay, clay-light, sand, ink, and Claude orange only (for example: Meetups = clay, Workshops = Claude orange, Impact Labs = ink, Conversations = clay-light). The public page does not need the dashboard sidebar, "New event" for all visitors, or tour cards. Members who may submit an event can use a smaller, permissioned action.

**2. Luma calendar + Kenya map**  
https://lu.ma/claudecommunity · https://lu.ma/claudecommunity/map  
Screenshots: `inspiration/luma-claude-community.png`, `inspiration/luma-claude-map.jpg`  
Licence: **unverified inspiration only**.

Borrow the Upcoming / Past toggle, the side list that stays in sync with the month, and the idea of a map. Rebuild the map as Kenya, not the world, using the public-domain outline.

**3. shadcn / React Aria calendar primitives, if a headless base is needed**  
https://ui.shadcn.com/docs/components/calendar (not captured in this pass; same MIT family as Command and Alert Dialog)  
Licence: **verified free/open (MIT)** for shadcn; React Aria is Apache-2.0.

Use these as the accessible skeleton under the visual language above.

**Builder adopt:** rebuild a public month + list calendar with MIT primitives; take layout cues from the sitenley frames and Luma; Kenyan colours and map only; no paid BoardUI source.

---

### 10. Loaders

**1. The agreed CCK intro sequence, built with Motion and SVG**  
Concept already approved with Chrisben. Map path: Natural Earth public domain (`loader-prototype/assets/kenya-outline.svg`). Flag: Wikimedia Kenya flag. Motion (Framer Motion) is **verified free/open (MIT)**.  
Licence for the storyboard: original to this project.

Ship: orange ground (`#d97757`); Kenya outline draws in ink/black; the original shuka-wearing character enters with the flag on a pole; the flag is planted at Mount Kenya; the landing page opens. About three seconds. First visit only (remember in local storage). Always offer Skip. For `prefers-reduced-motion`, show a still of the map, the planted flag, and Karibu, then continue. Do not use a heavy video file.

**2. Small in-page loaders — a short map stroke or a kikoi bar**  
Same assets and colours.  
Licence: original, plus MIT Motion.

Do not replay the full intro on every page or data fetch. Use a compact looping draw of the Kenya outline, or a slender kikoi-stripe indeterminate bar in clay, sand, and ink, on paper. Skeleton cards should already sit on paper-card so scroll-reveal never leaves a blank page (a failure the audit recorded).

**3. Uiverse status toast "loading" state, for short background work**  
`/workspace/design-library/uiverse-status-toast.md` (Uiverse.io by akshat-patel28)  
https://uiverse.io/akshat-patel28/quick-baboon-29  
Screenshots: `inspiration/local/uiverse-status-toast.png`, `inspiration/uiverse-toast-quick-baboon-29.png`  
Licence: **verified free/open (MIT)**.

Borrow the compact card (icon, title, subtext, close). Recolour waves and icons to clay / ink / the existing error red. Use for "Still working on that…" when a modal would be too heavy.

**Builder adopt:** intro as specified; small loaders for data; MIT toast optional; no full-screen map on every route.

---

### 11. Error modals and empty states

**1. shadcn Alert Dialog — the modal to ship**  
https://ui.shadcn.com/docs/components/alert-dialog  
Screenshot: `inspiration/shadcn-alert-dialog-open.png`  
Licence: **verified free/open (MIT)**.

Borrow the centred paper card, dimmed backdrop, short title, plain body, and two actions (secondary outline, primary solid). Adapt copy to the 404 voice the audit praised: kicker `Pole sana`, a human title such as "We could not load the showcase", one sentence that says what happened, then "Try again" in clay and a quieter "Go to Events" or "Close". Draw a thin kanga or kikoi border around the card in brand colours only. Do not lock focus without an Escape path and a visible close control.

**2. Live CCK 404 — the copy to extend**  
https://www.claudekenya.org/learn (specimen 404)  
Licence: the community's own writing.

Keep "404 · POLE SANA" and "This page wandered off." Reuse that voice in Showcase failure, empty season, empty featured work, and failed login, instead of technical or pink-tinted error cards.

**3. Uiverse status toast — non-blocking success, warning, and error**  
`/workspace/design-library/uiverse-status-toast.md`  
Licence: **verified free/open (MIT)**.

Borrow for toasts after a successful signup, a copied link, or a warning. Blocking failures (could not load a primary page, could not sign in) belong in the modal, not only in a toast. Recolour: success may use clay or ink, not a new green; error uses the existing `#a03024`; warning uses clay-light on paper, not a new amber if contrast fails.

**Builder adopt:** MIT Alert Dialog for blocking errors; extend Pole sana copy; MIT toasts for passing news; include a demo page that shows every loader and modal together for Chrisben and Peter to review.

---

### 12. Footer, privacy, and consent

**1. Live CCK footer, completed**  
The dark footer with `Karibu` and the newsletter should stay, but it must match the public chrome on every route, including auth utility pages. Add Privacy (and a short terms or conduct link already exists). The audit recorded a missing privacy page beside a newsletter field.

**2. Uiverse cookie / privacy consent card**  
`/workspace/design-library/uiverse-cookie-consent.md` (Uiverse.io by ilkhoeri)  
Licence: **verified free/open (MIT)**.

Borrow the small rounded card, short heading, Privacy Policy link, "More options", and Accept. Recolour Accept to clay with paper-card text. Do not introduce cookie-illustration colours outside the palette. Keep the card off the first-visit intro loader; show it after the landing page has opened, or after Skip.

**3. Watermelon UI footer and newsletter blocks, restyled**  
https://ui.watermelon.sh/free/tailwind-blocks  
Screenshot: `inspiration/watermelon-blocks.png`  
Licence: **verified free/open (MIT)**.

Borrow only structure (link columns, newsletter field, compact legal row). Restyle to the existing footer tokens (ink ground, paper-card text, clay accent). Sit a thin kikoi stripe on the top edge of the footer as the one consistent pattern rule for the whole site.

Kenyans in Greater Houston (`https://kenyansingreaterhouston.org/`, `inspiration/kigh-houston.jpg`, **unverified inspiration only**) is a useful check for a community footer and a "Submit event" path, but its dark photo overlay should not be copied.

**Builder adopt:** unified footer; MIT consent card; privacy page; kikoi rule on the footer edge; no new colours.

---

## How the pieces work together as one system

**Navigation flow.** A first-time visitor sees the three-second intro (or Skip, or a still frame). The landing page then opens on paper, with Karibu, visible faces, and two actions: Join, and See events. The header stays stable across the site: Events, Learn (`/resources`, with `/learn` redirected), Showcase, Reports, About (Faces and team live here), Log in, and Join. Search is always one `⌘K` or a header field away, and results are grouped. Events can be read as a list, as a month calendar, or as a Kenya map of cities. An event detail keeps a sticky Save my spot card and can hand off to Luma for RSVP. Showcase, Learn, and Blog reuse the same card rhythm. Join is a page, not a surprise popup. After sign-in, the same chrome remains; forgotten-password and data pages no longer switch to a darker, unrelated theme.

**Motion language.** Motion is short, local, and skippable. The intro draws the map, then plants the flag. In-page loaders are a small map stroke or a kikoi bar. Cards may lift or move an arrow a few pixels. Command palettes and modals fade and scale slightly, but content is never left at opacity 0 waiting for a scroll intersection. `prefers-reduced-motion` removes travel and drawing, and shows the end state at once. Target duration: intro about 3 seconds; microinteractions 200–400 ms; checkbox 500 ms if motion is allowed. Easing stays gentle (the Uiverse cubic-bezier is acceptable for buttons).

**Pattern usage rules.** Patterns are trim, not wallpaper.

- Kikoi stripes: section dividers, the top edge of the footer, the announcement bar underline, and slim loading bars. Three to five bands from ink, clay, clay-light, sand, and paper. Never a full-screen wrap.
- Maasai beadwork geometry: small, repeating circles or lozenges on chips, avatar rings, map pins, and open-role cards. Use as structure, not as a loud background.
- Kanga borders and proverb plates: pull quotes, the `/join` welcome, empty states, and error modals. A border, a quiet ground, and a short italic Fraunces line. Swahili is light and meaningful (`Karibu`, `Pole sana`, `Mashinani`), never a slogan on every heading.
- The Kenya map and flag appear in the intro, in compact loaders, and as a city map on Events. The flag keeps its own national colours. The map stroke on orange uses ink/black, as specified. Elsewhere the map sits on paper in ink.
- Photography does the rest. Prefer real community rooms to pattern. Credit the photographer. On mobile, do not bury faces under a heavy scrim.

If a component cannot be restyled in the locked colours and fonts, it does not ship.

---

## What the build should adopt now

Use this as the hand-off list for the Next.js and Tailwind build.

**Ship in original CCK components (study, do not copy):**

1. Home hero structured like Claude Community Australia, with Pwani's visible-faces rule and the existing Karibu kicker.
2. Events index as a Luma-style list plus chips plus a mini month, with Australia's large dates and RSVP. Event detail as a Luma two-column page with a sticky clay CTA. A Kenya city map, not a world map.
3. Team as Australia's ambassador grid, with open-role cards for Nairobi, Mombasa, and Kisumu, and a real Faces / Gallery of meetup photographs.
4. Intro loader as already specified (3 seconds, first visit, Skip, reduced-motion still, original shuka character, Natural Earth map, Wikimedia flag).

**Ship with verified open source, restyled to CCK tokens:**

5. Search: shadcn Command + cmdk (MIT), `⌘K`, grouped results, specific placeholder. Do not install Ingot UI.
6. Error modals: shadcn Alert Dialog (MIT) with Pole sana copy and Try again. A thin kanga/kikoi border.
7. Toasts and in-form details: Uiverse status toast, animated checkbox, arrow card, animated arrow button, and cookie consent (all MIT). Recolour every one. No greenyellow rings, no new greens.
8. Calendar skeleton: shadcn or React Aria calendar (MIT / Apache-2.0), visually informed by the sitenley frames.
9. Footer or newsletter structure may start from Watermelon UI blocks (MIT), then be fully restyled. Add a privacy page.

**Do not adopt as source, only as a study if at all:**

- Ingot UI / Jubayer search field (paid for public use).
- Nero's other libraries where Pro is required: Arc UI Pro, beUI Pro, BoardUI Pro, affectUI Pro, Kobra (free tier is personal-only), Libraries.dev Studio. Bencho free blocks and Arc/BoardUI/affectUI/Libraries.dev **free MIT cores** may be used if a specific free item is checked again at install time; none of them is required for this build. Watermelon is the one library from that list that is fully MIT and is enough.
- Curio "Kenyan Kanga Print" (paid). Rebuild the three-zone grammar by hand in CCK colours.
- Luma, chapter sites, Pwani, Ushahidi, GitHub Universe, KIGH, Frame Studio, Smitha Alampur, and the sitenley video: inspiration only.
- Auto-opening newsletter modals, heavy dark scrims over faces, scroll-reveal that hides the page, and the official Claude mascot in a shuka (pending confirmation).

**Also fix, from the audit, as part of the same system:** redirect `/learn` to `/resources`; unify auth utility pages; publish privacy; give logo images useful alternative text; stop duplicate document titles; do not leave essential text at contrast 1:1 while a photo is still hidden.

---

## Screenshot and note index

All new captures are under `/workspace/claude-kenya-ui/inspiration/`. Existing live-site screenshots remain under `/workspace/claude-kenya-ui/screenshots/`.

| File | What it shows |
|---|---|
| `local/cck-palette.png` | Locked CCK colours and pattern tests |
| `local/uiverse-status-toast.png` | Shared-library toast reference |
| `claude-community-australia.jpg` / `-mid.png` / `-team.png` | Hero, event cards, ambassador grid |
| `claude-community-nyc.jpg` / `-mid.jpg` | Hero; join modal (do not auto-open) |
| `claude-official-community.png` | Anthropic community typography |
| `luma-claude-community.png` / `luma-claude-map.jpg` | Event list, chips, mini calendar, map |
| `luma-event-detail.png` | Event detail and registration card |
| `pwani-teknowgalz.jpg` | Kenyan community photography |
| `curio-kanga.jpg` | Kanga three-zone grammar (paid; study only) |
| `framestudio-mistari.png` / `-mid.jpg` | Kikoi-informed catalogue and photography |
| `smitha-zanzibar.jpg` | East African textile motifs as page directors (study only) |
| `ushahidi.jpg` | Kenyan-founded product; map-as-identity (study only; do not go dark) |
| `kigh-houston.jpg` | Diaspora community hub IA (study only) |
| `she-code-africa.jpg` | Community join modal over a photo hero (do not auto-open) |
| `github-universe.png` | Post-event recap path (study only) |
| `ingot-search-field.png` | Jubayer / Ingot search pill (do not copy source) |
| `shadcn-command-open.png` | Command palette to implement |
| `shadcn-alert-dialog-open.png` | Error / confirm modal to implement |
| `uiverse-toast-quick-baboon-29.png` | MIT toast on Uiverse |
| `watermelon-blocks.png` | MIT blocks index |
| `frames/sitenley-calendar-*.jpg` | Calendar grid, mini month, event popover |
| `capture-log.json` | Headless capture log, including failed URLs |

Capture notes: `shecodeafricanairobi.org` presented an invalid certificate and then a redirect screen; iHub returned 403 to the headless browser; Stonehenge / Enćani returned 522; `cmdk.paco.me` redirected to the GitHub repository. Those misses do not change the recommendations above.

---

*End of shortlist. Prepared in Africa/Nairobi time on 30 November 2026. No app file was modified.*
