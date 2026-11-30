import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/sections/Shared";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { BeadRing, KangaPlate } from "@/components/patterns/Patterns";
import { Photo } from "@/components/ui/Photo";
import { Container, Eyebrow, SectionHeader } from "@/components/ui/Primitives";
import { getEvents, getTeam } from "@/lib/repository";
import { formatDate } from "@/lib/format";
import { media } from "@/data/media";

export const metadata: Metadata = { title: "About", description: "How Claude Community Kenya started, what we stand for, and who you will meet." };

const values = [
  { title: "Free, always", body: "No fees, no gatekeeping. The community stays open to everyone.", sw: "Bure" },
  { title: "Hands-on", body: "We learn by building real things together, not by lecturing.", sw: "Kwa vitendo" },
  { title: "Warm and local", body: "Kenyan at heart, globally connected. Everyone is welcome here.", sw: "Karibu" },
];

const partners = ["Hackhouse Africa", "Blockchain Centre", "Zone01 Kisumu", "Technical University of Mombasa"];

export default async function AboutPage() {
  const [team, events] = await Promise.all([getTeam(), getEvents()]);
  const timeline = [...events].reverse();
  return (
    <>
      <PageHero
        eyebrow="About"
        title={<>We are a free, <em className="font-display text-clay">founder-led</em> community.</>}
        lead="Anyone in Kenya learning and building with Claude, and we mean anyone."
        aside={
          <div className="relative">
            <Photo photo={media.founderTalk} className="aspect-[4/5] rounded-[1.75rem] shadow-[var(--shadow-lift)]" priority sizes="(min-width: 1024px) 30vw, 100vw" />
            <div className="float-card absolute -bottom-6 -left-6 rounded-2xl bg-paper-card px-5 py-4 shadow-[var(--shadow-lift)]" style={{ ["--r" as string]: "-2deg" }}>
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-clay">First meetup</p>
              <p className="font-serif text-2xl text-ink">24 January 2026</p>
            </div>
          </div>
        }
      />

      <section className="py-24">
        <Container className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:items-center">
          <Photo photo={media.firstMeetup} className="aspect-[16/10] rounded-[1.75rem]" sizes="(min-width: 1024px) 45vw, 100vw" />
          <div>
            <Eyebrow>Our story</Eyebrow>
            <h2 className="mt-4 text-5xl leading-tight text-ink">How CCK started</h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
              <p>It began with a handful of people in Nairobi swapping notes on what they were building with Claude. Word spread, the group filled up, and meetups followed in Mombasa and beyond. Today CCK brings together builders across WhatsApp, Discord and socials: students, founders, marketers and engineers at every level.</p>
              <p>We stayed free and volunteer-run on purpose. The point is not to sell anything. It is to make sure that if you are in Kenya and curious about AI, there is a warm, capable room waiting for you.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative isolate overflow-hidden bg-ink py-24 text-on-dark">
        <BeadRing size={700} className="pointer-events-none absolute -left-60 -top-40 -z-10 opacity-[0.08]" />
        <Container>
          <SectionHeader tone="dark" eyebrow="Our values" title="What we stand for" />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {values.map((v, i) => (
              <div key={v.title} className="rounded-[1.5rem] border border-dark-border bg-white/[0.04] p-8">
                <p className="font-display text-6xl italic text-clay-light">{v.sw}</p>
                <h3 className="mt-6 text-3xl text-on-dark">{v.title}</h3>
                <p className="mt-3 text-on-dark-soft">{v.body}</p>
                <span className="mt-6 block font-mono text-xs text-on-dark-faint">0{i + 1}</span>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="team" className="scroll-mt-24 py-24">
        <Container>
          <SectionHeader eyebrow="The people" title={<>Who you will <em className="font-display text-clay">meet</em></>} lead="The founder, the city hosts and the regular volunteers. Open roles are marked, so you can see where you could help." />
          <div className="mt-12"><TeamGrid team={team} /></div>
        </Container>
      </section>

      <section className="bg-paper-alt py-24">
        <Container size="lg">
          <SectionHeader eyebrow="Timeline" title="How we got here" />
          <ol className="relative mt-14 space-y-8 border-l-[3px] border-dotted border-clay/50 pl-8 sm:pl-12">
            {timeline.map((e) => (
              <li key={e.id} className="relative">
                <span aria-hidden="true" className="bead-ring absolute -left-[47px] top-1 size-7 rounded-full p-[3px] sm:-left-[63px]"><span className="block size-full rounded-full bg-paper-alt" /></span>
                <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-clay">{formatDate(e.startsAt, { day: "numeric", month: "short", year: "numeric" })}</p>
                <h3 className="mt-1 text-2xl text-ink"><a href={`/events/${e.slug}`} className="hover:text-clay-dark">{e.title}</a></h3>
                <p className="mt-1 max-w-2xl text-ink-soft">{e.summary}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="py-24">
        <Container className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <Eyebrow>The Anthropic connection</Eyebrow>
            <h2 className="mt-4 text-5xl leading-tight text-ink">Independent, and in service of the community</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">CCK is an independent, volunteer-run community, led by Kenya&apos;s Claude Community Ambassador and supported through Anthropic&apos;s Claude Community Ambassadors program, kept firmly in service of the community and never a sales channel.</p>
            <p className="mt-8 font-mono text-[11px] uppercase tracking-[0.2em] text-ink-muted">Supported by</p>
            <ul className="mt-4 flex flex-wrap gap-3">
              {["Anthropic", ...partners].map((p) => <li key={p} className="rounded-full border border-sand-2 bg-paper-card px-4 py-2 text-sm font-semibold text-ink">{p}</li>)}
            </ul>
            <p className="mt-4 text-sm text-ink-muted">Anthropic, via the Claude Community Ambassadors program, and the venues that open their doors to us.</p>
          </div>
          <KangaPlate proverb="Kidole kimoja hakivunji chawa." translation="One finger cannot crush a louse. We build better together." />
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
