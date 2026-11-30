# County maps section (round 4)

Branch `county-maps` (worktree `/workspace/claude-kenya-ui/worktrees/county-maps`), cut from summit-season at 139989c. Not pushed, not merged.

## What changed
- Home: `SummitHero` ("Welcome to Kenya's Claude builders...") is replaced in `src/app/page.tsx` by `CountyMaps`
  (`src/components/counties/CountyMaps.tsx`). Order is now KE hero, county maps, The season so far (Fixtures), ...
  The `SummitHero.tsx` file is left in place, unused, to keep the merge with summit-season small.
- The section keeps the old hero's useful parts: Join on WhatsApp, See the season, and the four fact chips.
- Kisumu, Nairobi and Mombasa county outlines sit on tilted CSS 3D planes (rotateX 56deg, rotateZ -26deg;
  42deg and -14deg under 1024px), with a 12-layer extruded slab, dot texture, clay outline, pulsing city dot and a
  blurred cast shadow. Each plane rises from flat into 3D as it enters (GSAP, one-shot).
- A photo card stands up out of each map at the city point (counter-rotated so it is perpendicular to the plane, leaning 14deg).
- Bee route: `beePath.ts` builds a drifting path with one loop per leg from the measured city dots (KSM to NBO to MBA),
  drawn dashed and revealed through a mask, scrubbed with the stage.
- Skiing Clawd: a separate sprite starts on the Mombasa card water; scrubbed from "Mombasa card centre at 52%" to
  "section bottom at 22%": it jumps off the card, lands on the Indian Ocean band at the foot of the section, carves
  (flips) and skis back across, then sinks (clip at the waterline, body slides down, ripples) as it crosses into
  The season so far. The section is `z-20` so the skier draws over the fixtures.
- Reduced motion: no entrance, no scrub; route fully drawn, Clawd stays on the Mombasa card, waves and pulses still.
- Dark and light: all colours come from tokens (`--cm-*` in globals.css), dark default respected.

## Sources and licences
| Use | Source | Licence |
| --- | --- | --- |
| County outlines | geoBoundaries gbOpen KEN ADM1 (2020), https://www.geoboundaries.org/api/current/gbOpen/KEN/ADM1/ (original: RCMRD GeoPortal / Africa GeoPortal) | Public Domain |
| Nairobi scene | "Kenyatta International Convention Centre", Francis Akuka for the Wikimedia Foundation, https://commons.wikimedia.org/wiki/File:Kenyatta_International_Convention_Centre.jpg | CC0 1.0 |
| Kisumu scene | "Fisherman at dusk on Lake Victoria", Africraigs, https://commons.wikimedia.org/wiki/File:Fisherman_at_dusk_on_Lake_Victoria.jpg | CC BY-SA 4.0 (our composite must be shared under CC BY-SA 4.0 too) |
| Mombasa scene | "Nyali Beach from the Reef Hotel during high tide in Mombasa, Kenya 8", CT Cooper, https://commons.wikimedia.org/wiki/File:Nyali_Beach_from_the_Reef_Hotel_during_high_tide_in_Mombasa,_Kenya_8.jpg | CC BY 3.0 |
| Clawd | clawdicons (MIT); poses with binoculars, rod, ski and tow handle drawn by us (`scripts/clawd-poses.py`) | MIT; Clawd rights sit with Anthropic, permission still to confirm |

Credits show on the page under each county, and in `public/scenes/CREDITS.md`.
Note: the Kisumu photo is titled Lake Victoria but its page does not say which shore; the KISU photo by Josep M. Gracia
(CC BY-SA 4.0) is explicitly Kisumu if we want certainty, at the cost of a smaller boat.

## How the composites were made (`scripts/clawd-scenes.py`)
- Nairobi: Clawd 150 px tall on the 3840 px original, a short extruded side face, top-left key light, the photo's
  blue haze and grain, a soft contact shadow, and the white rooftop railing pasted back over its legs.
- Kisumu: Clawd as a near-black silhouette (matched to the hull), seated between the paddler and the pair with its
  base behind the gunwale, a warm rim light, eye holes showing the sunset through them, a rod and line to a ripple.
- Mombasa: Clawd sprite with extruded side, light, a spray fan and foam streak; placed live in the page so it can ski out.

## Honest realism check
- Kisumu: the most convincing. Silhouette against sunset hides the flat mascot style; it reads like a fourth figure in the boat.
- Nairobi: reads as a giant mascot statue on the roof. Light and haze match, the railing sits in front, but the flat
  pixel faces still look pasted. Scale is deliberately large so it reads on a 236 px card.
- Mombasa: the weakest. The spray is procedural dots and there is no reflection or wake trail in the photo; on the
  ocean band it is clearly an illustration. A rendered 3D Clawd, a real spray photo layer, or a generated plate would help.
- What would improve all three: a 3D-modelled Clawd (voxel or rounded) rendered with matched light, or AI image
  generation for the plates, plus per-scene shadow passes.

## Verify
- `npx next build` passes; `npx tsc --noEmit` passes after the build (typegen). ESLint clean on the new files.
- Captures: `redesign-screenshots/summit-season/round4/county-maps/` (script `app/scripts/county-shoot.py`).
