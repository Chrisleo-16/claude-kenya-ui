import type { GalleryAlbum, ImpactLab, Season } from "./types";
import { events } from "./events";
import { realPhotos } from "./media";

/** TODO(prisma): `prisma.impactLab.findUnique({ where: { slug }, include: { tracks: true, stats: true } })` */
export const impactLabs: ImpactLab[] = [
  {
    slug: "build-day-2026-09", title: "Nairobi | Fable 5.1 Build Day", dates: "19 to 20 September 2026",
    venue: "Hackhouse Africa, 124 Manyani East Road, Nairobi",
    stats: [{ label: "Checked in", value: "88+" }, { label: "Teams formed", value: "42" }, { label: "Projects submitted", value: "19" }, { label: "Judges", value: "4" }, { label: "Tracks", value: "3" }],
    tracks: [
      { name: "Delight", description: "You would send it to a friend. Fun, surprising, shareable.", winner: "Gleam" },
      { name: "Breakthrough", description: "You would bring it to a problem you had given up on. The hard thing the previous model could not do.", winner: "LoopHole" },
      { name: "Everyday", description: "You would use it next week. A tool for a real recurring job.", winner: "AgentrixOS" },
    ],
    champion: "Gleam", eventSlug: "nairobi-fable-51-build-day-mubldmlo",
  },
  {
    slug: "impact-lab-2026-09", title: "Impact Lab: AI Mashinani 02", dates: "3 September 2026", venue: "Nairobi",
    // TODO(content): placeholder figures removed; add the real stats from the report.
    stats: [{ label: "Format", value: "Lab" }, { label: "City", value: "Nairobi" }],
    tracks: [
      { name: "Open", description: "Results and highlights from this Impact Lab cohort.", winner: "See the report" },
    ],
    champion: "See the report", eventSlug: "nairobi-claude-impact-lab-ai-mashinani-02-mt2jpq2a",
  },
  {
    slug: "afretec-makerthon-2026-08", title: "Afretec Makerthon 2026", dates: "8 August 2026", venue: "Nairobi",
    stats: [{ label: "Cohort", value: "Makerthon" }, { label: "Tracks", value: "3" }],
    tracks: [{ name: "Open", description: "Results and highlights from this Impact Lab cohort.", winner: "See the report" }],
    champion: "See the report", eventSlug: "nairobi-claude-in-production-workshop-mt2jpoq7",
  },
  {
    slug: "impact-lab-2026-07", title: "Impact Lab: AI Mashinani", dates: "25 to 26 July 2026", venue: "Hackhouse Africa, Nairobi",
    stats: [{ label: "Builders", value: "136" }, { label: "API credits each", value: "$100" }],
    tracks: [{ name: "Mashinani", description: "Tools for the everyday Kenyan, built overnight.", winner: "See the report" }],
    champion: "See the report", eventSlug: "impact-lab-ai-mashinani-mt2jpnek",
  },
];

/** TODO(prisma): `prisma.season.findUnique({ where: { slug }, include: { events: true } })` */
export const seasons: Season[] = [
  {
    slug: "kenya-ships-2026", title: "Kenya Ships 2026", region: "Nairobi and Mombasa",
    summary: "A season of build days, workshops and conversations across Nairobi and Mombasa, from mid October to early December.",
    calendar: [
      { date: "2026-10-16", city: "Nairobi", title: "Nairobi | Claude Meetup", status: "Completed", eventSlug: "nairobi-claude-meetup-mv97mit9" },
      { date: "2026-10-20", city: "Nairobi", title: "Nairobi | Claude Meetup Part 2", status: "Completed", eventSlug: "nairobi-claude-meetup-session-2-build-with-claude-code-mv97o3p2" },
      { date: "2026-10-24", city: "Mombasa", title: "Claude For Everyone | Mombasa", status: "Completed", eventSlug: "claude-for-everyone-mombasa-mvgeiejs" },
    ],
  },
];

/**
 * Gallery albums are built from event photos.
 * TODO(r2): list objects under `events/<slug>/` in the R2 bucket, and attach zip downloads if they exist.
 */
export const albums: GalleryAlbum[] = [
  { id: "alb_community", slug: "community-moments", title: "Community moments", city: "Nairobi", date: "2026-10-16T12:00:00+03:00", photos: realPhotos, zipUrl: null },
  ...events
  .filter((e) => e.photos.length >= 4)
  .map((e) => ({ id: `alb_${e.id}`, slug: e.slug, title: e.title, city: e.city, date: e.startsAt, eventSlug: e.slug, photos: e.photos, zipUrl: null })),
];
