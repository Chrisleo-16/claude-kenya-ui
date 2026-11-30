/**
 * Home, Summit Season direction (see world-class-references.md). Section order:
 * hero → +254 reveal → fixtures → manifesto → stats → season moments → players →
 * pick your role → talks and learning → partners and Tuko pamoja → footer (layout).
 * The Clawd splash runs from the root layout, unchanged.
 * Every figure here is verified against the live site; placeholders are labelled on the page.
 */
import { SummitHero } from "@/components/summit/SummitHero";
import { NextTicket } from "@/components/summit/NextTicket";
import { Reveal254 } from "@/components/summit/Reveal254";
import { Fixtures } from "@/components/summit/Fixtures";
import { Manifesto } from "@/components/summit/Manifesto";
import { StatsStrip, type StatItem } from "@/components/summit/StatsStrip";
import { SeasonMoments, type Moment } from "@/components/summit/SeasonMoments";
import { Players } from "@/components/summit/Players";
import { RoleDeck } from "@/components/summit/RoleDeck";
import { TalksLearning } from "@/components/summit/TalksLearning";
import { PartnersBand } from "@/components/summit/PartnersBand";
import { SummitMotion } from "@/components/summit/SummitMotion";
import { getEvents, getGuides } from "@/lib/repository";
import { media } from "@/data/media";

// Names listed under "Supported by" on www.claudekenya.org (captured 30 November 2026).
const partners = ["Anthropic", "Hackhouse Africa", "Blockchain Centre", "Zone01 Kisumu", "Technical University of Mombasa"];

const moments: Moment[] = [
  { no: "01", tag: "24 Jan 2026 · Nairobi", title: "Where it started", line: "Kenya's first Claude Code meetup: 30 developers.", href: "/events/kenyas-first-claude-code-meetup", photo: media.firstMeetup },
  { no: "02", tag: "28 Feb 2026 · Mombasa", title: "AI and Career Talk", line: "A full hall at the Technical University of Mombasa.", href: "/events/mombasa-ai-career-talk", photo: media.heroCrowd },
  { no: "03", tag: "Nairobi", title: "Building together", line: "Laptops open, questions shared.", href: "/gallery", photo: media.laptops },
  { no: "04", tag: "25 Jul 2026 · Impact Lab", title: "AI Mashinani", line: "Every builder got $100 in Claude API credits.", href: "/impact-lab/impact-lab-2026-07", stats: [{ v: "136", k: "Builders" }, { v: "$100", k: "Credits each" }] },
  { no: "05", tag: "Workshop", title: "A full room", line: "Learning by building, side by side.", href: "/gallery", photo: media.workshopRoom },
  { no: "06", tag: "3 Sep 2026 · Impact Lab", title: "AI Mashinani 02", line: "From a table of fourteen to three track winners.", href: "/blog/ai-mashinani-02-started-at-a-table-of-fourteen-mtogi7qm", stats: [{ v: "70", k: "Builders" }, { v: "36", k: "Teams" }, { v: "19", k: "Projects" }] },
  { no: "07", tag: "On stage", title: "Peter Kibet", line: "Founder and lead organiser.", href: "/team", photo: media.founderTalk },
  { no: "08", tag: "19 to 20 Sep 2026 · Build Day", title: "Fable 5.1 Build Day", line: "Overnight at Hackhouse Africa. Gleam took the title.", href: "/impact-lab/build-day-2026-09", stats: [{ v: "88+", k: "Checked in" }, { v: "42", k: "Teams" }, { v: "19", k: "Projects" }] },
  { no: "09", tag: "Every meetup", title: "Questions from the floor", line: "No question is too basic here.", href: "/faq", photo: media.micQuestion },
];

const talkBlurbs: Record<string, { blurb: string; href?: string }> = {
  "nairobi-claude-in-production-workshop-mt2jpoq7": { blurb: "50 builders built an MCP server against a live API, then learned from what broke.", href: "/blog/what-a-live-api-taught-50-builders-about-production-security-mt2m4jfh" },
  "claude-for-everyone-mombasa-mvgeiejs": { blurb: "A beginner session in Mombasa: what Claude is and how to start using it well." },
  "nairobi-claude-conversations-mt2jppdy": { blurb: "An open conversation about how Claude fits real work in Kenya." },
  "mombasa-ai-career-talk": { blurb: "AI and careers, in a full hall at the Technical University of Mombasa." },
};

export default async function Home() {
  const [events, guides] = await Promise.all([getEvents(), getGuides()]);
  const next = events.find((e) => e.status === "upcoming") ?? null;
  const biggest = Math.max(...events.map((e) => e.attendees ?? 0));
  const cities = new Set(events.map((e) => e.city)).size;

  const facts = [
    next ? `Next: ${next.city}` : "Next: date to be announced",
    "Nairobi · Mombasa · Kisumu",
    "Free, always",
    "Since January 2026",
  ];

  const stats: StatItem[] = [
    { value: events.length, label: "Events so far", source: "Live events list" },
    { value: cities, label: "Cities", source: "Nairobi, Mombasa, Kisumu" },
    { value: biggest, label: "Builders at one Impact Lab", source: "AI Mashinani, July 2026" },
    { value: 19, label: "Projects shipped in one night", source: "Fable 5.1 Build Day" },
  ];

  const talks = Object.keys(talkBlurbs)
    .map((slug) => events.find((e) => e.slug === slug))
    .filter((e): e is NonNullable<typeof e> => Boolean(e))
    .map((e) => ({ ...e, blurb: talkBlurbs[e.slug].blurb, href: talkBlurbs[e.slug].href ?? `/events/${e.slug}` }));

  return (
    <>
      <SummitMotion />
      <SummitHero facts={facts} />
      <Reveal254 />
      <Fixtures events={events} next={next} seasonLabel="2026" />
      <Manifesto />
      <StatsStrip stats={stats} />
      <SeasonMoments moments={moments} />
      <Players />
      <RoleDeck />
      <TalksLearning talks={talks} guides={guides.map((g) => ({ slug: g.slug, number: g.number, title: g.title, minutes: g.minutes }))} />
      <PartnersBand partners={partners} />
      <NextTicket next={next} />
    </>
  );
}
