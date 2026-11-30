import { media } from "./media";
import type { Event, Photo } from "./types";
import { photo } from "./photos";

/**
 * Mock events, mirroring www.claudekenya.org/events (30 November 2026).
 * TODO(prisma): replace with `prisma.event.findMany({ orderBy: { startsAt: "desc" }, include: { photos: true } })`.
 * TODO(luma): sync upcoming events and registration links from the Luma calendars in site.links.
 */
type Seed = Omit<Event, "id" | "cover" | "photos" | "body"> & { body?: string[]; photoCount?: number };

const seeds: Seed[] = [
  {
    slug: "claude-for-everyone-mombasa-mvgeiejs",
    title: "Claude For Everyone | Mombasa",
    city: "Mombasa", kind: "Workshop", startsAt: "2026-10-24T10:00:00+03:00",
    venue: "Mombasa", status: "past", lumaUrl: "https://luma.com/vsf5re14",
    summary: "A hands-on introduction to Claude for people who do not write code, on the coast.",
    photoCount: 6,
  },
  {
    slug: "nairobi-claude-meetup-session-2-build-with-claude-code-mv97o3p2",
    title: "Nairobi | Claude Meetup Part 2",
    city: "Nairobi", kind: "Meetup", startsAt: "2026-10-20T17:30:00+03:00",
    venue: "Nairobi", status: "past", lumaUrl: "https://luma.com/sbsa789m",
    summary: "Session two of the October meetup: build with Claude Code, side by side.",
  },
  {
    slug: "nairobi-claude-meetup-mv97mit9",
    title: "Nairobi | Claude Meetup",
    city: "Nairobi", kind: "Meetup", startsAt: "2026-10-16T17:30:00+03:00",
    venue: "Nairobi", status: "past", lumaUrl: "https://luma.com/sbsa789m",
    summary: "Keynote, Nendo research on how Kenyans use AI, an industry panel, \u201cHow I use AI\u201d lightning talks, open mic and networking.",
    photoCount: 8,
  },
  {
    slug: "nairobi-fable-51-build-day-mubldmlo",
    title: "Nairobi | Fable 5.1 Build Day",
    city: "Nairobi", kind: "Hackathon", startsAt: "2026-09-19T18:00:00+03:00",
    venue: "Hackhouse Africa, 124 Manyani East Road, Nairobi", status: "past", lumaUrl: "https://luma.com/sbsa789m", attendees: 88,
    summary: "An overnight build on Fable 5.1 in its launch week. Nineteen teams demoed at dawn, and Gleam took the champion title.",
    reportSlug: "build-day-2026-09", photoCount: 8,
  },
  {
    slug: "nairobi-claude-impact-lab-ai-mashinani-02-mt2jpq2a",
    title: "Nairobi | Claude Impact Lab: AI Mashinani 02",
    city: "Nairobi", kind: "Hackathon", startsAt: "2026-09-03T09:00:00+03:00",
    venue: "Nairobi", status: "past", lumaUrl: "https://luma.com/sbsa789m",
    summary: "Seventy builders, thirty-six teams, nineteen projects by the 5:40pm close, and three track winners.",
    photoCount: 6,
  },
  {
    slug: "nairobi-claude-conversations-mt2jppdy",
    title: "Nairobi | Claude Conversations",
    city: "Nairobi", kind: "Conversation", startsAt: "2026-08-29T14:00:00+03:00",
    venue: "Nairobi", status: "past", lumaUrl: "https://luma.com/sbsa789m",
    summary: "A room, a question, and a result we publish. Kenyans decide what the community builds next.",
  },
  {
    slug: "nairobi-claude-in-production-workshop-mt2jpoq7",
    title: "Nairobi | Claude in Production Workshop",
    city: "Nairobi", kind: "Workshop", startsAt: "2026-08-08T10:00:00+03:00",
    venue: "Nairobi", status: "past", lumaUrl: "https://luma.com/sbsa789m", attendees: 50,
    summary: "What a live API taught fifty builders about production security, rate limits and cost.",
  },
  {
    slug: "impact-lab-ai-mashinani-mt2jpnek",
    title: "Impact Lab: AI Mashinani",
    city: "Nairobi", kind: "Hackathon", startsAt: "2026-07-25T18:00:00+03:00",
    venue: "Nairobi", status: "past", lumaUrl: "https://luma.com/sbsa789m", attendees: 136,
    summary: "An overnight build sprint where 136 builders shipped tools for the everyday Kenyan, each with $100 in Claude API credits.",
    photoCount: 6,
  },
  {
    slug: "kisumu-claude-for-developers-mini-hackathon-mt2lnctf",
    title: "Kisumu | Claude for Developers Mini-Hackathon",
    city: "Kisumu", kind: "Hackathon", startsAt: "2026-05-23T09:00:00+03:00",
    venue: "Zone01 Kisumu", status: "past", lumaUrl: null,
    summary: "Claude Community Kenya's first event outside Nairobi and Mombasa: a developer mini-hackathon hosted at Zone01 Kisumu.",
    photoCount: 4,
  },
  {
    slug: "claude-code-workshop-for-developers-nairobi-mt2lnacp",
    title: "Claude Code Workshop for Developers | Nairobi",
    city: "Nairobi", kind: "Workshop", startsAt: "2026-04-29T10:00:00+03:00",
    venue: "Nairobi", status: "past", lumaUrl: null,
    summary: "A developer-focused workshop on building with Claude Code, held the day after the non-developer session.",
  },
  {
    slug: "claude-for-everyone-nairobi-mt2ln8va",
    title: "Claude for Everyone | Nairobi",
    city: "Nairobi", kind: "Workshop", startsAt: "2026-04-28T10:00:00+03:00",
    venue: "Nairobi", status: "past", lumaUrl: null,
    summary: "A non-developer workshop introducing Claude to people who do not write code: teachers, founders, operations and comms teams.",
  },
  {
    slug: "claude-for-everyone-nairobi-recap-mn28q0ov",
    title: "Claude for Everyone | Nairobi (Recap)",
    city: "Nairobi", kind: "Workshop", startsAt: "2026-03-27T10:00:00+03:00",
    venue: "Nairobi", status: "past", lumaUrl: null,
    summary: "316 registered. Rain stopped most of you, so we ran it again before the shift to deep-dive workshops in April.",
  },
  {
    slug: "nairobi-claude-for-everyone-mn0m0sgm",
    title: "Nairobi | Claude for Everyone",
    city: "Nairobi", kind: "Workshop", startsAt: "2026-03-20T10:00:00+03:00",
    venue: "Nairobi", status: "past", lumaUrl: null,
    summary: "The full Claude ecosystem in one session.",
  },
  {
    slug: "mombasa-ai-career-talk",
    title: "Mombasa AI and Career Talk",
    city: "Mombasa", kind: "Career talk", startsAt: "2026-02-28T10:00:00+03:00",
    venue: "Technical University of Mombasa", status: "past", lumaUrl: null,
    summary: "Our first university event: a career talk exploring AI opportunities, Claude Code, and how students can start building with AI today.",
    photoCount: 6,
  },
  {
    slug: "nairobi-meetup-2-deep-dive",
    title: "Nairobi Meetup #2: Deep Dive",
    city: "Nairobi", kind: "Meetup", startsAt: "2026-02-20T17:30:00+03:00",
    venue: "Nairobi", status: "past", lumaUrl: null,
    summary: "A deep dive into Claude Code workflows, multi-instance development, and community project updates.",
  },
  {
    slug: "kenyas-first-claude-code-meetup",
    title: "Kenya's First Claude Code Meetup",
    city: "Nairobi", kind: "Meetup", startsAt: "2026-01-24T17:30:00+03:00",
    venue: "Nairobi", status: "past", lumaUrl: null, attendees: 30,
    summary: "The one that started it all. Thirty developers in a room, one CLI, and a lot of curiosity.",
    photoCount: 6,
  },
];

/** Real photos we can confidently attach to a specific event. TODO(r2): replace with R2 albums. */
const realCovers: Record<string, Photo[]> = {
  "mombasa-ai-career-talk": [media.heroCrowd],
  "kenyas-first-claude-code-meetup": [media.firstMeetup],
};

export const events: Event[] = seeds.map((s, i) => {
  const count = s.photoCount ?? 3;
  const real = realCovers[s.slug] ?? [];
  return {
    ...s,
    id: `evt_${String(i + 1).padStart(3, "0")}`,
    body: s.body ?? [
      s.summary,
      "Doors opened early for introductions over chai. After a short welcome, the room split into small tables so beginners and experienced builders could work side by side.",
      "Volunteers walked between tables to unblock setups, and the session closed with short demos from anyone who wanted to share what they had made.",
    ],
    cover: real[0] ?? photo(`${s.slug}-cover`, `Community members at ${s.title}`, `${s.title}, ${s.city}`),
    photos: [...real, ...Array.from({ length: count }, (_, n) =>
      photo(`${s.slug}-${n + 1}`, `Moment ${n + 1} from ${s.title} in ${s.city}`, undefined, n % 3 === 1 ? 1067 : 1600, n % 3 === 1 ? 1600 : 1067),
    )],
  };
});
