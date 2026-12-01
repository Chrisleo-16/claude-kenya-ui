import type { Photo } from "./types";

/**
 * Real community photos, copied from the public www.claudekenya.org/images folder (30 November 2026)
 * so the demo shows real faces. They live in public/images for now.
 * TODO(r2): move these to the R2 media bucket and set src to the public object URLs.
 */
const p = (id: string, file: string, alt: string, caption: string, width: number, height: number): Photo => ({ id, src: `/images/community/${file}`, alt, caption, width, height });

export const media = {
  heroCrowd: p("hero-crowd", "hero-crowd.webp", "Students fill the hall at the Mombasa AI and Career Talk", "Mombasa AI and Career Talk", 1600, 1066),
  crowdNairobi: p("crowd-nairobi", "crowd-nairobi.webp", "A full crowd at a Claude Community Kenya event in Nairobi", "Nairobi", 1400, 933),
  laptops: p("laptops", "laptops.webp", "Members building on their laptops at a CCK meetup", "Building together", 1300, 975),
  presenting: p("presenting", "presenting.webp", "A member presenting at a CCK event", "Show and tell", 960, 1280),
  audience: p("audience", "audience.webp", "An engaged audience at a CCK meetup", "Meetup audience", 1200, 800),
  workshopRoom: p("workshop-room", "workshop-room.webp", "A full room at a CCK workshop", "Workshop", 1200, 675),
  micQuestion: p("mic-question", "mic-question.webp", "A member asks a question into the microphone at a CCK event", "Questions from the floor", 1200, 800),
  founderTalk: p("founder-talk", "founder-talk.webp", "Peter Kibet speaking at a CCK event", "Peter Kibet on stage", 1200, 800),
  firstMeetup: p("first-meetup", "first-meetup.webp", "The founding Claude Community Kenya meetup in January 2026", "First meetup, January 2026", 1400, 638),
};

export const peterPortrait: Photo = { id: "peter", src: "/images/peter-kibet.webp", alt: "Portrait of Peter Kibet, founder and lead organiser of Claude Community Kenya", width: 800, height: 800 };

export const realPhotos: Photo[] = Object.values(media);

/**
 * Billy Mwangi's public portrait, from his Fluent profile (https://www.fluent.ke/img/people/billy.jpg,
 * page https://www.fluent.ke/billy, fetched 30 November 2026). That page lists him as a Claude Community
 * Ambassador with Claude Community Kenya and links claudekenya.org. Converted to grayscale, 800 x 800.
 */
export const billyPortrait: Photo = { id: "billy", src: "/images/billy-mwangi.webp", alt: "Portrait of Billy Mwangi, Claude Community Ambassador with Claude Community Kenya", width: 800, height: 800 };

/** One licensed stock asset with its source and licence. */
export interface LicensedMedia {
  src: string;
  alt: string;
  /** Short place label shown on the panel. */
  place: string;
  code: string;
  credit: string;
  source: string;
  licence: string;
  /** Where the credit link points, shown on the image. Defaults to Pexels. */
  host?: string;
  /** Short licence shown on the image when the licence asks for it (for example CC BY-SA 4.0). */
  licenceShort?: string;
  width: number;
  height: number;
}

const PEXELS = "Pexels License (free to use, no attribution required; https://www.pexels.com/license/)";

/**
 * KE hero media (round 4). Downloaded 30 November 2026 from Pexels (the Mombasa photo from Wikimedia Commons), compressed on the box.
 * The video is a muted 1080p loop (H.264 MP4 and VP9 WebM, 30 fps, about 8.9 s) with a poster frame.
 */
export const heroVideo = {
  mp4: "/media/hero/nairobi-sunset.mp4",
  webm: "/media/hero/nairobi-sunset.webm",
  poster: "/media/hero/nairobi-sunset-poster.webp",
  alt: "Aerial view of the Nairobi skyline at sunset",
  credit: "Ken Mwaura",
  source: "https://www.pexels.com/video/29069413/ (Sunset Over Nairobi Cityscape, Aerial View)",
  licence: PEXELS,
} as const;

/** The three city panels that used to slide under the hero mark. Not rendered since round 7 (removed at Chrisben's request); kept with their credits in case they return. */
export const heroPanels: LicensedMedia[] = [
  {
    src: "/media/hero/nairobi-aerial.webp",
    alt: "High angle view of the Nairobi skyline with modern buildings under a blue sky",
    place: "Nairobi",
    code: "NBO",
    credit: "Ken Mwaura",
    source: "https://www.pexels.com/photo/aerial-view-of-nairobi-s-modern-cityscape-29069429/",
    licence: PEXELS,
    width: 2000,
    height: 1333,
  },
  {
    src: "/media/hero/mombasa-sea.webp",
    alt: "Small boats moored on the turquoise Indian Ocean off Mombasa, seen from the Old Town",
    place: "Mombasa",
    code: "MBA",
    credit: "Martin Chomba",
    source: "https://commons.wikimedia.org/wiki/File:View_of_the_Indian_Ocean_from_Old_Mombasa_Town.jpg",
    licence: "CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Cropped to 3:2 and resized to 2000 x 1333 WebP; that adapted file is shared under CC BY-SA 4.0 too.",
    host: "Wikimedia Commons",
    licenceShort: "CC BY-SA 4.0",
    width: 2000,
    height: 1333,
  },
  {
    src: "/media/hero/kisumu-lake-victoria.webp",
    alt: "Fishermen unload boats at a wooden dock on Lake Victoria, in black and white",
    place: "Kisumu",
    code: "KSM",
    credit: "Ric Andy",
    source: "https://www.pexels.com/photo/busy-people-walking-on-the-wooden-dock-near-fishing-boats-8579239/",
    licence: PEXELS,
    width: 2000,
    height: 1328,
  },
];
