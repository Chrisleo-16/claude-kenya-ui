# Claude Community Kenya: front-end redesign

A complete front-end for www.claudekenya.org, built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS v4. Every page runs on typed mock data, so it can be reviewed today and connected to Postgres (Prisma), Cloudflare R2 and Luma later without touching the pages.

This is a preview. It is not deployed anywhere, and `robots.ts` blocks indexing.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build
npm run start      # serve the build
npm run lint
npm run typecheck
```

Useful URL switches:

| Switch | What it does |
| --- | --- |
| `?intro=off` | Never play the splash intro (screenshots, tests) |
| `?intro=replay` | Play the intro again in this browser session |
| `?intro=replay&intro-t=1.4` | Freeze the intro on one frame for design review |
| `/showcase?demo=load-failed` | The showcase feed fails to load (modal plus inline retry) |
| `/dashboard/impact-lab?demo=submission-failed` | The submission panel fails to load |
| Email ending `@fail.test`, `@limit.test`, `@expired.test` | Any form shows the submit-failed, rate-limited or session-expired modal |
| `/states` | Every loader, skeleton, toast and error modal. Development only; in production it returns 404 unless you build with `CCK_SHOW_STATES=1` |

## Structure

```
src/
  app/                    Routes. Every route has a loading.tsx.
    page.tsx              Home
    about, team, events, events/[slug], gallery, blog, blog/[slug], projects, reports,
    showcase, showcase/submit, join, resources, resources/[slug], faq, get-involved,
    feedback, code-of-conduct, privacy, season/[slug], impact-lab/[slug], states
    (auth)/               login, signup, forgot-password, reset-password, verify-email
    (member)/             dashboard, dashboard/impact-lab, profile, profile/edit, account/data
    error.tsx, not-found.tsx, global-error.tsx, loading.tsx, robots.ts, sitemap.ts
  components/
    intro/                Splash (Clawd loader, GSAP curtain), generated markup and engine
    layout/               Header, footer, ⌘K search palette (cmdk), newsletter, logo
    sections/             Home hero, ticket card, ambassadors, page hero, cards, FAQ list
    patterns/             Kikoi rule, bead ring, bead band, contours, Kenya map, kanga plate
    states/               Loaders, error modal (Radix Alert Dialog), provider, toast, error screen
    forms/                Fields, useFormSubmit, join, showcase, get-involved, feedback
    auth/, member/, events/, gallery/, showcase/, ui/
  data/                   Typed mock data shaped like Prisma models (types.ts is the schema sketch)
  lib/
    repository.ts         The ONLY server data access layer. Swap mocks for Prisma here.
    api.ts                Client calls used by forms and live sections (mocked, with demo switches)
    errors.ts             Plain-language error catalogue (8 kinds) and classify()
    session-client.ts     Client session stub used to prefill forms
    intro.ts              startIntro() and the cck:intro-start event
    format.ts             Dates in Africa/Nairobi, en-KE
  hooks/useErrorModal.ts
scripts/
  port-intro.py           Regenerates the splash markup and engine from ../loader-prototype
  shoot.py                Desktop (1440) and mobile (390) screenshots of every route
```

## Design tokens

All colours are the existing brand colours, unchanged. They live in `src/app/globals.css` (`:root` and `@theme inline`), so Tailwind classes such as `bg-clay` and `text-ink-soft` map straight to them.

| Token | Hex | Use |
| --- | --- | --- |
| paper | `#f4eee3` | Page background |
| paper-card | `#fbf7f0` | Cards, inputs on focus |
| paper-alt | `#efe7d8` | Alternate bands |
| sand / sand-2 | `#e4dac8` / `#ddd3c2` | Borders, skeletons |
| ink | `#23201b` | Text, dark bands |
| ink-soft / ink-muted / ink-faint | `#5c5349` / `#6a6155` / `#756a5c` | Secondary text (ink-faint only on paper or paper-card) |
| clay / clay-dark / clay-light | `#a84e2d` / `#8f4023` / `#e6906f` | Primary actions, accents (clay-light on dark only) |
| on-dark text | `#fbf7f0`, `#e9e0d2`, `#c7beb0`, `#a79e90`, `#958b7c` | Text on ink |
| dark-border / on-band-soft | `#3b352d` / `#f1e6d8` | Dividers on ink, text on clay |
| Claude orange / black / ivory | `#d97757` / `#141413` / `#faf9f5` | Clawd and small accents only |
| error | `#a03024` | Errors |

Type follows designer Rico (@_heyrico): Inter everywhere (headings, body, navigation, buttons, labels and the HeroUI components), loaded with `next/font/google`, in two weights only: 400 for body and 500 for headings and emphasis. Letter spacing is about -0.15px (-0.01em) site-wide, there are no italics, and poster headings stay big in size at weight 500. Code uses a system monospace stack.
The family is chosen in one file, `src/app/fonts.ts`, which sets `--font-family-base`. The Tailwind font-sans, font-serif, font-display and font-mono tokens in `globals.css` all read it, and every weight utility resolves to 400 or 500, so swapping the family is a single edit in `fonts.ts`.

Copy is plain English throughout. There is no Kiswahili copy; only proper place and organisation names (Nairobi, Mombasa, Kisumu, Mount Kenya, AI Mashinani) stay as they are. The manifesto signature reads "Welcome".

UI components: the navbar and the events calendar use HeroUI v2 (MIT; `@heroui/navbar`, `@heroui/calendar`), themed with the brand tokens in `src/app/hero.ts` and loaded through `@plugin "./hero.ts"` in `globals.css`. HeroUI v3, the current major, has no Navbar component, so v2 is used for both pieces.

Kenyan identity comes only from patterns drawn in the brand colours (beadwork rings, kikoi stripes, kanga borders), and real community photos. Copy is plain English; there are no proverbs or Kiswahili sayings anywhere on the site. Pattern classes: `.kikoi`, `.kikoi-v`, `.beads-field`, `.kanga-frame`, `.kanga-strip`, `.bead-ring`.

Contrast was checked: clay on paper 4.8:1, ink-faint on paper 4.58:1, clay-light on ink 6.6:1, paper-card on clay 5.2:1. Claude orange is decorative only.

## Summit Season home (branch `summit-season`)
The home page follows the "Summit Season" direction in `../world-class-references.md`. References guided layout and motion only; nothing was copied.

Order: Clawd loader (unchanged apart from a calmer Kenyan flag wave, no skip button) → KE hero (a Clawd, KE and NBO KSM MBA mark with a Nairobi video playing through it shrinks into the navbar logo on scroll, then Nairobi, Mombasa and Kisumu panels slide over each other) → Mount Kenya contour welcome section with a mixed-size Fraunces headline and a fixed "Next meetup" ticket (bottom left on desktop, bottom bar on phones, hidden over the footer) → fixtures rail with date-stub tickets (past events greyed and marked "Recap") and a next-fixture block → manifesto with three words turning Claude orange and a self-drawing "Welcome" → stats that count up once → the organisers ("Run by people from your city.") and the build day podium → "Pick your role" deck → talks and learning → partners, flowing straight into the footer with contours and Clawd holding the Kenyan flag (Wikimedia geometry, official colours).
Components live in `src/components/summit/`.

Motion tokens (`src/lib/motion.ts`, mirrored as CSS variables in `globals.css`):
- Eases: editorial `cubic-bezier(.65,.05,.36,1)`, UI `cubic-bezier(.4,0,.2,1)`, cover `cubic-bezier(.85,0,.15,1)`, reveal `cubic-bezier(.16,1,.3,1)` (registered with GSAP CustomEase).
- Durations: UI 0.25 s, reveals 0.7 s, cover moves 1.2 s. Staggers: 0.02 s per character, 0.07 s per line.
- Scroll: scenes start at "top 80%" with scrub 0.6. One Lenis instance (lerp 0.12) on desktop fine pointers only; phones keep native scroll.
- Reduced motion: no smooth scroll, scrub, parallax, pin or tilt. Every scene shows its finished state, and the +254 section becomes a still photo with the numerals as a caption.
- Scenes run inside `gsap.matchMedia()` and are reverted on unmount.

Data: every figure on the home page comes from the live site. Mombasa and Kisumu organiser portraits are labelled placeholders, and the build day agenda is labelled as a sample.
Screenshots and scroll recordings: `../redesign-screenshots/summit-season/` (capture script `scripts/summit-shoot.py`).

## Where to connect the backend

Search the code for `TODO(` to see every integration point. The main ones:

### Prisma and Postgres
1. `npm i prisma @prisma/client`, then write `prisma/schema.prisma` from `src/data/types.ts` (Event, Photo, Post, Author, TeamMember, Project, Report, ShowcasePost, Guide, FaqItem, GalleryAlbum, ImpactLab, Season, plus Member, Cohort, Team, Submission from `src/data/session.ts`).
2. Add `src/lib/db.ts` with a PrismaClient singleton.
3. Replace each function body in `src/lib/repository.ts`. Every function already has the matching query in a comment. Pages call only these functions.
4. Replace the mocks in `src/lib/api.ts` with fetches to Route Handlers or Server Actions. Map HTTP status codes with `statusToKind()` so the right friendly modal appears.

### Auth
- `src/lib/repository.ts` `getCurrentMember()` and `src/lib/session-client.ts` `useMember()` are the two session stubs.
- `src/app/(member)/layout.tsx` is where to guard the member area (or use `proxy.ts`).
- `src/components/auth/AuthForms.tsx`: `signIn` and the reset token are marked.
- Session expiry: throw `new ApiError("session-expired")` and the modal sends people to `/login?callbackUrl=...`.

### Cloudflare R2
- Photos: `src/data/types.ts` `Photo.src` is the R2 public URL. Real photos currently live in `public/images/community/` (copied from the live public site) and are listed in `src/data/media.ts`; move them to R2 and update `src`. Add the R2 host to `images.remotePatterns` in `next.config.ts`.
- Albums: `getAlbums()` should list objects under `events/<slug>/`.
- Showcase screenshot upload and account data export are marked in their components.

### Luma
- `getUpcomingEvents()` in `src/lib/repository.ts`: merge `GET /v1/calendar/list-events` and cache with `"use cache"` and `cacheLife("hours")`.
- `Event.lumaUrl` drives every Register and RSVP button, including the home ticket card.

## Loading and errors
- Each route has a `loading.tsx` using `PageSkeleton` (grid, article, list, form, dashboard variants) with a kikoi shimmer; motion is removed under `prefers-reduced-motion`.
- `ErrorModalProvider` (in the root layout) gives `useErrorModal()` with `show(kind)` and `showError(err, { onRetry })`. It listens for offline and online events.
- `error.tsx`, `not-found.tsx` and `global-error.tsx` use the same copy from `src/lib/errors.ts`.

## The splash intro
- `src/components/intro/Splash.tsx` plays once per browser session (sessionStorage `cck-intro-seen`), with a reduced-motion fallback and no skip button (Escape still fast-forwards).
- The engine calls `onReveal()` mid-exit, which fires `startIntro()` and lets the hero rise under the lifting curtain, then `onDone()`.
- To change the mascot, edit `<g id="clawd">` in `../loader-prototype/index.html` and run `python3 scripts/port-intro.py`. To remove the intro, delete `<Splash />` and the prepaint script from `src/app/layout.tsx`.

## Credits and licences
- KE hero mark fonts: Unbounded Black ("KE") and Anton ("NBO KSM MBA"), both SIL Open Font License 1.1 from Google Fonts (github.com/google/fonts). The glyphs are converted to SVG paths by `scripts/ke-mark-geometry.py`, so no font file ships. Licences: `public/licenses/unbounded-OFL.txt`, `public/licenses/anton-OFL.txt`.
- KE hero media: Nairobi sunset video by Ken Mwaura and photos by Ken Mwaura (Nairobi) and Ric Andy (Kisumu), all Pexels License; Mombasa photo "View of the Indian Ocean from Old Mombasa Town" by Martin Chomba, Wikimedia Commons, CC BY-SA 4.0 (our cropped WebP is shared under the same licence). Sources in `src/data/media.ts`.
- Clawd from clawdicons (MIT), see `public/licenses/clawdicons-LICENSE.txt`. Rights to Clawd and the Claude marks sit with Anthropic; confirm permission before launch.
- Toast, checkbox and cookie ideas adapted from Uiverse (MIT), recoloured.
- cmdk (MIT), Radix UI (MIT), react-day-picker (MIT), GSAP (free licence).
- Kenya outline: Natural Earth (public domain). Flag geometry: Wikimedia Commons (public domain).
- Community photos are from the public Claude Community Kenya website.

### Theme: Claude-style dark by default
Dark mode is the default view. Values follow Claude's own published host tokens (claude.com docs, MCP Apps design guidelines): page #262624, deeper areas #1F1E1D, cards and inputs #30302E, text #FAF9F5 with muted #C2C0B6 and #A9A79E, borders rgba(222,220,209,0.15), accent #D97757 (terracotta fills carry near-black text for AA contrast). Light mode is opt-in through the sun and moon toggle in the navbar (and at the foot of the mobile menu); the choice is saved in localStorage under `cck-theme`. `THEME_PREPAINT_SCRIPT` in `src/lib/theme.ts` runs in `<head>` before the first paint and sets `html.dark` or `html.light`, so neither theme flashes. HeroUI has a matching `dark` theme in `src/app/hero.ts` and starts dark. Surfaces that must stay dark in both themes (hero bands, code blocks, scrims) use the `night` token.

### Loading: ClaudeThinking
`src/components/ui/ClaudeThinking.tsx` is the only loader: Clawd (clawdicons, MIT, the same Clawd as `Clawd.tsx`) on a small skateboard, drawn from scratch in SVG and animated in CSS. He glides left and right over 2.8s with a slight lean into each turn, a tiny bob, spinning wheels and a soft terracotta speed trail, with an optional pulsing label (default "Thinking...", #78756E, #C2C0B6 in dark mode). The deck and wheels take the label colour, so it works on light, dark and filled buttons. Sizes: `sm` (24px tall, a fixed 41px box so buttons keep their width) and `lg` (56px, page loads). It has role="status" and an aria-label. Under reduced motion Clawd stands still on the board and only the label pulses. The old Claude spark star has been removed. It is used in every route loading screen, the HeroUI auth buttons (through the Button `spinner` prop, with labels such as "Signing in..." and "Creating your account..." in a fixed-width grid cell), the shared SubmitButton, the newsletter, the data export and delete buttons, the Impact Lab submission panel, the showcase feed and the error modal retry. The /states page shows every variant.

### Next meetup ticket
On desktop the ticket checks what lies under its resting spot on every scroll frame (a 24px grid of `elementsFromPoint` probes plus a 10px margin, and the boxes of decorative photos marked `data-ticket-avoid`). If any text, link, button or image would be covered, it slides away until the spot is clear. `scripts/ticket-audit.py` scrolls the home page at 1440x900 and lists anything the visible ticket overlaps.

## Round 2: events covers, people and partners

- Event covers without a real photo use one set built on Claude's dark tokens in both themes: a warm charcoal card (#30302E into #262624), a faint contour texture, the city code (NBO, MBA, KSM) in the poster face, and terracotta only as the accent. The same cover is used on /events, the home fixtures, event pages and the gallery (`src/components/ui/EventPoster.tsx`).
- The People section (`src/components/sections/People.tsx`) is used on the home page, /team and /about. It shows only Peter Kibet and Billy Mwangi, plus one dashed open-role card for Mombasa. Sources are in `src/data/team.ts`. Billy's portrait comes from his public Fluent profile, https://www.fluent.ke/img/people/billy.jpg (page https://www.fluent.ke/billy), which lists him as a Claude Community Ambassador with Claude Community Kenya; it is stored in grayscale.
- Partner logos live in `public/partners/`, with each source URL in `src/data/partners.ts`. They are drawn as one-colour masks: a light tint on dark, dark on light, and dark on the orange hover wash.
- The loader is now Clawd on a skateboard (see "Loading" above); the Claude spark star is gone.
- The home "The 2026 season" section (headline, photo strip and "See the season" footer) has been removed; the stats band now runs straight into the organisers. The /season/[slug] route is unchanged.
