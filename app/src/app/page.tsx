import Link from "next/link";
import { HeroStats, HomeHero, PartnerTicker } from "@/components/sections/HomeHero";
import { Ambassadors } from "@/components/sections/Ambassadors";
import { CtaBand, EventCard, FaqList } from "@/components/sections/Shared";
import { BeadBand, BeadRing, Contours, KangaPlate, KikoiRule } from "@/components/patterns/Patterns";
import { ButtonLink } from "@/components/ui/Button";
import { Chip, Container, Eyebrow, SectionHeader, Stat } from "@/components/ui/Primitives";
import { Photo } from "@/components/ui/Photo";
import { getEvents, getFaqs, getImpactLab, getProjects, getSeason, getTeam } from "@/lib/repository";
import { formatDate } from "@/lib/format";
import { site } from "@/data/site";
import { media, realPhotos } from "@/data/media";

const formats = [
  { n: "01", title: "Meetups", body: "Meet people near you who are building with Claude.", cta: "Find a meetup", href: "/events", pattern: "kikoi" },
  { n: "02", title: "Workshops", body: "Learn by building, with people beside you who have used the tool.", cta: "Find a workshop", href: "/events", pattern: "beads" },
  { n: "03", title: "Impact Labs", body: "Make something real over a set programme and see it published.", cta: "See what was built", href: "/reports", pattern: "kanga" },
  { n: "04", title: "Conversations", body: "Talk through how Claude fits real work, then read what came out of it.", cta: "Read the conversations", href: "/reports", pattern: "contours" },
] as const;

const partners = ["Anthropic", "Hackhouse Africa", "Technical University of Mombasa", "Zone01 Kisumu", "Blockchain Centre", "AI Mashinani", "Afretec"];

export default async function Home() {
  const [events, faqs, lab, season, projects, team] = await Promise.all([getEvents(), getFaqs(), getImpactLab("build-day-2026-09"), getSeason("kenya-ships-2026"), getProjects(), getTeam()]);
  const upcoming = events.find((e) => e.status === "upcoming") ?? null;
  const recent = events.slice(0, 3);
  const winners = projects.filter((p) => ["gleam", "loophole", "agentrixos"].includes(p.slug));
  const faces = realPhotos.slice(1, 8);
  const first = events.at(-1)!;
  const biggest = Math.max(...events.map((e) => e.attendees ?? 0));
  const stats = [
    { value: String(events.length), label: `Events since ${formatDate(first.startsAt, { month: "short", year: "numeric" })}` },
    { value: "3", label: "Cities" },
    { value: `${biggest}`, label: "Builders at one Impact Lab" },
    { value: "KES 0", label: "Free, always" },
  ];

  return (
    <>
      <HomeHero next={upcoming} last={events[0]} serial={events.length + 1} />

      <HeroStats stats={stats} />
      <PartnerTicker partners={partners} />

      {/* Where you can start */}
      <section className="relative isolate overflow-hidden py-24 sm:py-32">
        <Container>
          <SectionHeader eyebrow="What we do" title={<>Where you can <em className="font-display text-clay">start</em></>} lead="Pick whichever fits your week. Every one is free to join and run by volunteers." />
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {formats.map((f) => (
              <Link key={f.n} href={f.href} className="group relative flex min-h-[23rem] flex-col overflow-hidden rounded-[1.5rem] border border-sand-2/80 bg-paper-card shadow-[var(--shadow-card)] transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-[var(--shadow-lift)]">
                <div className="relative h-36 overflow-hidden">
                  {f.pattern === "kikoi" && <div className="kikoi absolute inset-0 opacity-90" />}
                  {f.pattern === "beads" && <div className="absolute inset-0 bg-ink"><BeadRing size={260} className="absolute -right-10 -top-16" /></div>}
                  {f.pattern === "kanga" && <div className="kanga-frame absolute inset-0 bg-clay-light/40" />}
                  {f.pattern === "contours" && <div className="absolute inset-0 bg-clay"><Contours className="absolute -left-20 -top-40 size-[420px]" stroke="rgba(251,247,240,0.5)" /></div>}
                  <span className="absolute bottom-3 left-5 font-serif text-6xl leading-none text-paper-card [text-shadow:0_2px_18px_rgba(35,32,27,0.45)]">{f.n}</span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="text-3xl text-ink">{f.title}</h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-ink-soft">{f.body}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-6 font-semibold text-clay">{f.cta} <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span></span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* Season band */}
      {season && (
        <section className="relative isolate overflow-hidden bg-ink text-on-dark">
          <BeadBand tone="dark" />
          <Contours className="pointer-events-none absolute -right-60 -top-40 -z-10 size-[900px]" stroke="rgba(230,144,111,0.22)" />
          <Container className="grid gap-14 py-24 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <Eyebrow tone="light">Current season</Eyebrow>
              <h2 className="mt-5 text-6xl leading-[0.95] sm:text-8xl">Kenya <em className="font-display text-clay-light">Ships</em> 2026</h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-on-dark-soft">{season.summary}</p>
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={`/season/${season.slug}`} variant="light" arrow>See the season</ButtonLink>
                <ButtonLink href={site.links.whatsapp} external variant="ghost" className="text-clay-light">Hear about the next one</ButtonLink>
              </div>
            </div>
            <ol className="relative space-y-4 before:absolute before:bottom-6 before:left-[27px] before:top-6 before:w-[3px] before:rounded-full before:bg-[repeating-linear-gradient(180deg,var(--clay-light)_0_6px,transparent_6px_12px)]">
              {season.calendar.map((c) => (
                <li key={c.eventSlug} className="relative flex items-center gap-5">
                  <span className="z-10 grid size-14 shrink-0 place-items-center rounded-full border-4 border-ink bg-clay font-serif text-xl text-paper-card">{formatDate(c.date, { day: "numeric" })}</span>
                  <Link href={`/events/${c.eventSlug}`} className="group flex flex-1 items-center justify-between gap-4 rounded-2xl border border-dark-border bg-white/[0.04] px-5 py-4 transition-colors hover:bg-white/[0.08]">
                    <span>
                      <span className="block font-mono text-[11px] uppercase tracking-[0.18em] text-on-dark-muted">{formatDate(c.date, { day: "numeric", month: "long" })} · {c.city}</span>
                      <span className="mt-1 block font-serif text-2xl text-on-dark">{c.title}</span>
                    </span>
                    <span className="rounded-full bg-clay-light/15 px-3 py-1 text-xs font-semibold text-clay-light">{c.status}</span>
                  </Link>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      )}

      {/* Latest report */}
      {lab && (
        <section className="relative isolate overflow-hidden py-24 sm:py-32">
          <Container>
            <div className="grid overflow-hidden rounded-[2rem] border border-sand-2/80 bg-paper-card shadow-[var(--shadow-lift)] lg:grid-cols-[1.05fr_1fr]">
              <div className="relative min-h-80">
                <Photo photo={media.laptops} className="absolute inset-0" sizes="(min-width: 1024px) 50vw, 100vw" />
                <div className="absolute left-6 top-6"><Chip tone="ink">Latest report</Chip></div>
              </div>
              <div className="p-8 sm:p-12">
                <Eyebrow>What happened last time</Eyebrow>
                <h2 className="mt-4 text-4xl leading-tight text-ink sm:text-5xl">{lab.title}</h2>
                <p className="mt-3 text-ink-soft">{lab.dates} · {lab.venue}</p>
                <div className="mt-10 grid grid-cols-3 gap-6 border-y border-sand-2 py-8">
                  {lab.stats.slice(0, 3).map((s) => <Stat key={s.label} value={s.value} label={s.label} />)}
                </div>
                <p className="mt-8 font-display text-2xl italic text-ink">Champion: <span className="text-clay">{lab.champion}</span></p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <ButtonLink href={`/impact-lab/${lab.slug}`} arrow>Read the report</ButtonLink>
                  <ButtonLink href="/reports" variant="secondary">All reports</ButtonLink>
                </div>
              </div>
            </div>
          </Container>
        </section>
      )}

      {/* Built by members */}
      <section className="relative isolate overflow-hidden bg-paper-alt py-24 sm:py-28">
        <div aria-hidden="true" className="beads-field absolute inset-0 -z-10 opacity-60" />
        <Container>
          <SectionHeader eyebrow="Featured work" title="Built by members" lead="The winners from our last build day. If you have built something with Claude, share it and it could be next." action={<div className="flex gap-3"><ButtonLink href="/showcase" variant="secondary">See all work</ButtonLink><ButtonLink href="/showcase/submit" arrow>Share your work</ButtonLink></div>} />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {winners.map((p, i) => (
              <article key={p.id} className="relative overflow-hidden rounded-[1.5rem] border border-sand-2 bg-paper-card p-7 shadow-[var(--shadow-card)]">
                <span aria-hidden="true" className="absolute right-5 top-3 font-display text-7xl italic leading-none text-sand-2">{i + 1}</span>
                <Chip tone={i === 0 ? "clay" : "outline"}>{i === 0 ? "Overall champion" : p.status}</Chip>
                <h3 className="relative mt-6 text-4xl text-ink">{p.name}</h3>
                <p className="relative mt-3 leading-relaxed text-ink-soft">{p.description}</p>
                <div className="relative mt-6 flex flex-wrap gap-2">{p.stack.map((s) => <Chip key={s}>{s}</Chip>)}</div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Ambassadors */}
      <section className="py-24 sm:py-28">
        <Container>
          <SectionHeader eyebrow="Your city hosts" title={<>Run by people <em className="font-display text-clay">from your city.</em></>} lead="One host per city, plus volunteers at every table. Missing your town? That card on the right is for you." action={<ButtonLink href="/team" variant="secondary">Meet the team</ButtonLink>} />
          <div className="mt-12"><Ambassadors team={team} /></div>
        </Container>
      </section>

      {/* Faces of the community */}
      <section className="py-24 sm:py-32">
        <Container>
          <SectionHeader eyebrow="Faces of the community" title={<>The people <em className="font-display text-clay">in the room</em></>} lead="Students, founders, teachers, engineers and the plain curious. Every photo is from a real CCK event." action={<ButtonLink href="/gallery" variant="secondary" arrow>Open the gallery</ButtonLink>} />
          <div className="mt-12 grid auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[190px] sm:grid-cols-4 sm:gap-4">
            {faces.map((p, i) => (
              <Photo key={p.id} photo={p} sizes="(min-width: 640px) 25vw, 50vw" className={`rounded-[1.25rem] ${i === 0 ? "col-span-2 row-span-2" : ""} ${i === 3 ? "row-span-2" : ""}`} />
            ))}
          </div>
        </Container>
      </section>

      {/* Proverb */}
      <section className="relative isolate overflow-hidden bg-paper-alt py-24">
        <Contours className="pointer-events-none absolute left-1/2 top-1/2 -z-10 size-[1100px] -translate-x-1/2 -translate-y-1/2" />
        <Container size="md">
          <KangaPlate proverb="Haba na haba hujaza kibaba." translation="Little by little fills the measure. One prompt, one meetup, one shipped project at a time." />
        </Container>
      </section>

      {/* Recent events */}
      <section className="py-24 sm:py-32">
        <Container>
          <SectionHeader eyebrow="Recent events" title="Where we met lately" action={<ButtonLink href="/events" variant="secondary" arrow>All events</ButtonLink>} />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {recent.map((e) => <EventCard key={e.id} event={e} />)}
          </div>
        </Container>
      </section>

      {/* How to join */}
      <section className="relative isolate overflow-hidden bg-paper-card py-24 sm:py-32">
        <KikoiRule className="absolute inset-x-0 top-0" />
        <Container>
          <SectionHeader align="center" eyebrow="How to join" title="Start by saying hello" lead="Come as you are. Beginners are welcome." />
          <ol className="relative mt-16 grid gap-10 md:grid-cols-3">
            <div aria-hidden="true" className="absolute left-[16%] right-[16%] top-9 hidden h-[3px] bg-[repeating-linear-gradient(90deg,var(--clay)_0_8px,transparent_8px_16px)] md:block" />
            {[["Say hello on WhatsApp", "Read along or ask your first question."], ["Pick an event", "Come to one when it suits you."], ["Bring something to share", "A project, a question or an idea. Whenever you are ready."]].map(([t, b], i) => (
              <li key={t} className="relative text-center">
                <span className="relative mx-auto grid size-[72px] place-items-center rounded-full bg-clay font-serif text-3xl text-paper-card shadow-[0_0_0_8px_var(--paper-card),0_0_0_10px_var(--sand-2)]">{i + 1}</span>
                <h3 className="mt-6 text-2xl text-ink">{t}</h3>
                <p className="mx-auto mt-2 max-w-xs text-ink-soft">{b}</p>
              </li>
            ))}
          </ol>
          <div className="mt-14 flex justify-center gap-3">
            <ButtonLink href={site.links.whatsapp} external size="lg" arrow>Join on WhatsApp</ButtonLink>
            <ButtonLink href="/events" variant="secondary" size="lg">See events</ButtonLink>
          </div>
        </Container>
      </section>

      {/* Quick answers */}
      <section className="py-24 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <SectionHeader eyebrow="Questions" title="Quick answers" lead="Three short answers. The rest are on the FAQ page." action={<ButtonLink href="/faq" variant="secondary" arrow>Read all questions</ButtonLink>} className="md:flex-col md:items-start" />
          <FaqList items={faqs.slice(0, 3)} />
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
