import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb, CtaBand } from "@/components/sections/Shared";
import { Container, Eyebrow } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { BeadRing, KangaPlate } from "@/components/patterns/Patterns";
import { Photo } from "@/components/ui/Photo";
import { getImpactLab, getImpactLabs } from "@/lib/repository";
import { media } from "@/data/media";

export async function generateStaticParams() {
  return (await getImpactLabs()).map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps<"/impact-lab/[slug]">): Promise<Metadata> {
  const l = await getImpactLab((await params).slug);
  return l ? { title: `${l.title} report`, description: `Results from ${l.title}, ${l.dates}.` } : { title: "Report not found" };
}

export default async function ImpactLabPage({ params }: PageProps<"/impact-lab/[slug]">) {
  const lab = await getImpactLab((await params).slug);
  if (!lab) notFound();
  return (
    <>
      <section className="relative isolate overflow-hidden bg-paper">
        <div aria-hidden="true" className="beads-field absolute inset-0 -z-10 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent_80%)]" />
        <Container className="pb-14 pt-8">
          <Breadcrumb items={[{ href: "/reports", label: "Reports" }, { label: lab.title }]} />
          <div className="mt-10 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
            <div>
              <Eyebrow>Impact Lab report · {lab.dates}</Eyebrow>
              <h1 className="mt-5 text-[2.8rem] leading-[1] tracking-[-0.02em] text-ink sm:text-7xl">{lab.title}</h1>
              <p className="mt-5 text-lg text-ink-soft">{lab.venue}</p>
            </div>
            <div className="relative overflow-hidden rounded-[1.75rem] bg-clay p-7 text-paper-card shadow-[var(--shadow-lift)]">
              <BeadRing size={300} className="pointer-events-none absolute -right-16 -top-16 opacity-30 [&_circle]:fill-paper-card" />
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-on-band-soft">Champion</p>
              <p className="mt-2 font-display text-6xl italic">{lab.champion}</p>
            </div>
          </div>
        </Container>
      </section>
      <section className="bg-ink py-16 text-on-dark">
        <Container>
          <dl className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:grid-cols-5">
            {lab.stats.map((s) => (
              <div key={s.label} className="border-l-2 border-clay pl-5">
                <dd className="font-serif text-6xl text-on-dark">{s.value}</dd>
                <dt className="mt-2 font-mono text-[11px] uppercase tracking-[0.2em] text-on-dark-muted">{s.label}</dt>
              </div>
            ))}
          </dl>
        </Container>
      </section>
      <section className="py-24">
        <Container>
          <h2 className="text-5xl text-ink">Tracks and winners</h2>
          <ol className="mt-10 grid gap-5 md:grid-cols-3">
            {lab.tracks.map((t, i) => (
              <li key={t.name} className="relative overflow-hidden rounded-[1.75rem] border border-sand-2/80 bg-paper-card p-7">
                <span aria-hidden="true" className="absolute -right-2 -top-6 font-display text-[7rem] italic text-sand">{i + 1}</span>
                <p className="relative font-mono text-[11px] uppercase tracking-[0.2em] text-clay">Track</p>
                <h3 className="relative mt-2 text-3xl text-ink">{t.name}</h3>
                <p className="relative mt-3 text-ink-soft">{t.description}</p>
                <p className="relative mt-6 border-t border-sand-2 pt-4 text-sm text-ink-muted">Winner</p>
                <p className="relative font-serif text-2xl text-clay-dark">{t.winner}</p>
              </li>
            ))}
          </ol>
          <div className="mt-16 grid gap-10 lg:grid-cols-2 lg:items-center">
            <Photo photo={media.laptops} className="aspect-[4/3] rounded-[1.75rem]" sizes="(min-width: 1024px) 45vw, 100vw" />
            <div>
              <KangaPlate proverb="Haraka haraka haina baraka." translation="Hurry has no blessing. Ship, then sleep." />
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href={`/events/${lab.eventSlug}`} arrow>See the event</ButtonLink>
                <ButtonLink href="/projects" variant="secondary">Browse projects</ButtonLink>
              </div>
            </div>
          </div>
          <p className="mt-12 text-sm text-ink-muted"><Link href="/reports" className="font-semibold text-clay hover:underline">← All reports</Link></p>
        </Container>
      </section>
      <CtaBand title="Build at the next Impact Lab." />
    </>
  );
}
