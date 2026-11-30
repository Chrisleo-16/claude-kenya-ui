/**
 * Home, Summit Season direction (see world-class-references.md). Section order:
 * KE hero (mark flies into the navbar, then Nairobi, Mombasa and Kisumu panels) → county maps (Kisumu, Nairobi, Mombasa on 3D planes; the skiing Clawd sinks into the fixtures) → fixtures → manifesto → stats → people (organisers) →
 * podium →
 * pick your role → talks and learning → partners → footer (layout).
 * The Clawd splash runs from the root layout, unchanged.
 * Every figure here is verified against the live site; placeholders are labelled on the page.
 */
import { CountyMaps } from "@/components/counties/CountyMaps";
import { NextTicket } from "@/components/summit/NextTicket";
import { KeHero } from "@/components/summit/KeHero";
import { Fixtures } from "@/components/summit/Fixtures";
import { Manifesto } from "@/components/summit/Manifesto";
import { StatsStrip, type StatItem } from "@/components/summit/StatsStrip";
import { Players } from "@/components/summit/Players";
import { People } from "@/components/sections/People";
import { RoleDeck } from "@/components/summit/RoleDeck";
import { TalksLearning } from "@/components/summit/TalksLearning";
import { PartnersBand } from "@/components/summit/PartnersBand";
import { SummitMotion } from "@/components/summit/SummitMotion";
import { getEvents, getGuides, getTeam } from "@/lib/repository";
import { partners } from "@/data/partners";


const talkBlurbs: Record<string, { blurb: string; href?: string }> = {
  "nairobi-claude-in-production-workshop-mt2jpoq7": { blurb: "50 builders built an MCP server against a live API, then learned from what broke.", href: "/blog/what-a-live-api-taught-50-builders-about-production-security-mt2m4jfh" },
  "claude-for-everyone-mombasa-mvgeiejs": { blurb: "A beginner session in Mombasa: what Claude is and how to start using it well." },
  "nairobi-claude-conversations-mt2jppdy": { blurb: "An open conversation about how Claude fits real work in Kenya." },
  "mombasa-ai-career-talk": { blurb: "AI and careers, in a full hall at the Technical University of Mombasa." },
};

export default async function Home() {
  const [events, guides, team] = await Promise.all([getEvents(), getGuides(), getTeam()]);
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
      <KeHero />
      <CountyMaps facts={facts} />
      <Fixtures events={events} next={next} seasonLabel="2026" />
      <Manifesto />
      <StatsStrip stats={stats} />
      <People team={team} id="players-title" />
      <Players />
      <RoleDeck />
      <TalksLearning talks={talks} guides={guides.map((g) => ({ slug: g.slug, number: g.number, title: g.title, minutes: g.minutes }))} />
      <PartnersBand partners={partners} />
      <NextTicket next={next} />
    </>
  );
}
