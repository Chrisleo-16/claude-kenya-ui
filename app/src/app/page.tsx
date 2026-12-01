/**
 * Home, Summit Season direction (see world-class-references.md). Section order:
 * KE hero (the mark flies into the navbar) → county maps (Kisumu, Nairobi, Mombasa on 3D planes; the skiing Claude sinks into the fixtures) → fixtures → stats → people (organisers) → partners → footer (layout).
 * Round 7 (at Chrisben's request): removed the pinned city photo panels, the "Where we meet" text block, the manifesto and Welcome
 * block, the Build Day podium and the talks and learning section; "Pick your role" is commented out below, not deleted.
 * The people and partners sections share one surface (bg-paper-alt with grain).
 * The Claude splash runs from the root layout, unchanged.
 * Every figure here is verified against the live site; placeholders are labelled on the page.
 */
import { CountyMaps } from "@/components/counties/CountyMaps";
import { NextTicket } from "@/components/summit/NextTicket";
import { KeHero } from "@/components/summit/KeHero";
import { Fixtures } from "@/components/summit/Fixtures";
import { StatsStrip, type StatItem } from "@/components/summit/StatsStrip";
import { People } from "@/components/sections/People";
// Hidden at Chrisben's request, round 7. Uncomment this import and <RoleDeck /> below to bring it back.
// import { RoleDeck } from "@/components/summit/RoleDeck";
import { PartnersBand } from "@/components/summit/PartnersBand";
import { SummitMotion } from "@/components/summit/SummitMotion";
import { getEvents, getTeam } from "@/lib/repository";
import { partners } from "@/data/partners";

export default async function Home() {
  const [events, team] = await Promise.all([getEvents(), getTeam()]);
  const next = events.find((e) => e.status === "upcoming") ?? null;
  const biggest = Math.max(...events.map((e) => e.attendees ?? 0));
  const cities = new Set(events.map((e) => e.city)).size;

  const stats: StatItem[] = [
    { value: events.length, label: "Events so far", source: "Live events list" },
    { value: cities, label: "Cities", source: "Nairobi, Mombasa, Kisumu" },
    { value: biggest, label: "Builders at one Impact Lab", source: "AI Mashinani, July 2026" },
    { value: 19, label: "Projects shipped in one night", source: "Fable 5.1 Build Day" },
  ];

  return (
    <>
      <SummitMotion />
      <KeHero />
      <CountyMaps />
      <Fixtures events={events} next={next} seasonLabel="2026" />
      <StatsStrip stats={stats} />
      <People team={team} id="players-title" surface="cck-grain bg-paper-alt" className="pb-12 sm:pb-16" />
      {/* Hidden at Chrisben's request, round 7: "Your turn. Pick your role." stays in the code but does not render. */}
      {/* <RoleDeck /> */}
      <PartnersBand partners={partners} />
      <NextTicket next={next} />
    </>
  );
}
