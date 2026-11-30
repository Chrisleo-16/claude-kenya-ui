import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/sections/Shared";
import { Container, SectionHeader } from "@/components/ui/Primitives";
import { getGuides } from "@/lib/repository";
import { curatedLinks } from "@/data/guides";
import { cn } from "@/lib/format";

export const metadata: Metadata = { title: "Learn", description: "Guides, courses and curated links for learning and building with Claude." };

// Card surfaces. "night" and "claude-black" stay dark in both themes, unlike "ink", which flips to off-white
// in dark mode (that flip is what blanked guides 02 and 06: off-white text on an off-white card).
const tones = ["bg-clay text-paper-card", "bg-night text-on-dark", "bg-paper-card text-ink", "bg-clay-light text-claude-black", "bg-paper-card text-ink", "bg-night text-on-dark"];

export default async function ResourcesPage() {
  const guides = await getGuides();
  return (
    <>
      <PageHero eyebrow="Learn" title={<>Learn Claude, <em className="font-display text-clay">step by step.</em></>} lead="Six short guides written by the community, from your first prompt to shipping in production." />
      <section className="pb-24">
        <Container>
          <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {guides.map((g, i) => (
              <li key={g.slug}>
                <Link href={`/resources/${g.slug}`} className={cn("group relative flex h-full min-h-72 flex-col overflow-hidden rounded-[1.75rem] p-7 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]", tones[i], tones[i].startsWith("bg-paper-card") && "border border-sand-2/80", tones[i].startsWith("bg-night") && "ring-1 ring-on-dark/10")}>
                  <span aria-hidden="true" className="absolute -right-3 -top-8 font-display text-[9rem] leading-none opacity-15">{g.number}</span>
                  <p className="font-mono text-[11px] uppercase tracking-[0.2em]">Guide {g.number} · {g.minutes} min</p>
                  <h2 className="mt-auto pt-16 text-4xl">{g.title}</h2>
                  <p className="mt-3">{g.summary}</p>
                  <span className="mt-6 text-sm font-semibold">Start the guide →</span>
                </Link>
              </li>
            ))}
          </ol>
        </Container>
      </section>
      <section className="bg-paper-alt py-24">
        <Container>
          <SectionHeader eyebrow="Curated" title="Links we actually use" />
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {curatedLinks.map((g) => (
              <div key={g.group} className="rounded-[1.5rem] bg-paper-card p-6">
                <h3 className="text-xl text-ink">{g.group}</h3>
                <ul className="mt-4 space-y-2.5">
                  {g.links.map((l) => (
                    <li key={l.label}><a href={l.href} target="_blank" rel="noopener noreferrer" className="group flex items-start justify-between gap-3 text-[15px] text-ink-soft hover:text-clay-dark"><span>{l.label}</span><span aria-hidden="true" className="text-clay transition-transform group-hover:translate-x-0.5">↗</span><span className="sr-only"> (opens in a new tab)</span></a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <CtaBand title="Learn faster in a room." lead="Workshops pair you with people who have done it before. Come to the next one." />
    </>
  );
}
