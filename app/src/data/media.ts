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
