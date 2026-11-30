import type { Event } from "@/data/types";
import { media } from "@/data/media";
import { HeroWords } from "@/components/ui/HeroWords";
import { Contours } from "@/components/patterns/Patterns";
import { Photo } from "@/components/ui/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Primitives";
import { TicketCard } from "./TicketCard";

/**
 * Home hero. Skeleton after Claude Community Australia (big serif headline, two CTAs, a real photo,
 * a next-event card), upgraded with three references:
 *   - a ticket-style next-event card with Clawd peeking over it (Claude Community India), kept in the first mobile screen;
 *   - a real Kenyan community photograph with no dark overlay and a quiet caption (UNILAG, GDG Nairobi);
 *   - the stats bar and partner ticker sit directly underneath (see HeroStats and PartnerTicker).
 */
export function HomeHero({ next, last, serial }: { next: Event | null; last: Event; serial: number }) {
  const hero = media.heroCrowd;
  return (
    <section className="relative isolate overflow-hidden bg-paper">
      <Contours className="pointer-events-none absolute -left-96 -top-[28rem] -z-10 size-[1100px] opacity-70" />
      <div className="mx-auto max-w-7xl px-5 pt-8 sm:px-8 sm:pt-14 lg:pt-20">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end lg:gap-16">
          <div>
            <div data-hero style={{ ["--i" as string]: 0 }}><Eyebrow>Karibu · Claude Community Kenya</Eyebrow></div>
            <h1 className="mt-4 text-[2.65rem] leading-[0.95] tracking-[-0.03em] text-ink sm:mt-6 sm:text-[5rem] lg:text-[6.4rem]">
              <HeroWords text="Where Kenya builds" />{" "}
              <span className="font-display italic text-clay"><HeroWords text="with Claude." start={3} /></span>
            </h1>
            <p data-hero style={{ ["--i" as string]: 2 }} className="mt-4 max-w-xl text-[17px] leading-relaxed text-ink-soft sm:mt-7 sm:text-xl">
              Free meetups, workshops and build days in Nairobi, Mombasa and Kisumu, for anyone learning and building with Claude.
            </p>
            <div data-hero style={{ ["--i" as string]: 3 }} className="mt-5 flex flex-wrap gap-3 sm:mt-8">
              <ButtonLink href="/join" arrow>Join the community</ButtonLink>
              <ButtonLink href="/events" variant="secondary">See events</ButtonLink>
            </div>
          </div>
          <div data-hero style={{ ["--i" as string]: 4 }} className="lg:pb-2">
            <TicketCard next={next} last={last} serial={serial} />
          </div>
        </div>

        {/* Real community photograph: no dark wash, faces stay readable at 390 px. */}
        <figure data-hero style={{ ["--i" as string]: 5 }} className="mt-10 sm:mt-14">
          <div className="relative overflow-hidden rounded-[1.5rem] sm:rounded-[2rem]">
            <Photo photo={hero} priority className="aspect-[4/3] sm:aspect-[21/9]" sizes="(min-width: 1280px) 1216px, 100vw" />
            <div aria-hidden="true" className="kikoi absolute inset-x-0 bottom-0 h-2" />
          </div>
          <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-ink-muted">
            <span className="flex items-center gap-2"><span aria-hidden="true" className="size-1.5 rounded-full bg-clay" />{hero.alt}.</span>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em]">Mombasa · 2026</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

/** Four-number stats bar (direction from Claude Community India). Every figure comes from the data. */
export function HeroStats({ stats }: { stats: { value: string; label: string }[] }) {
  return (
    <section aria-label="Community in numbers" className="bg-paper">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <dl className="mt-10 grid grid-cols-2 border-y border-sand-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <div key={s.label} className={`px-1 py-6 sm:px-6 ${i % 2 ? "border-l border-sand-2 pl-5" : ""} ${i === 2 ? "border-t border-sand-2 lg:border-l lg:border-t-0 lg:pl-6" : ""} ${i === 3 ? "border-t border-sand-2 lg:border-t-0" : ""}`}>
              <dd className="font-serif text-[2.6rem] leading-none text-ink sm:text-6xl">{s.value}</dd>
              <dt className="mt-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

/** Partner and host ticker. Pauses for reduced motion via .marquee-track. TODO(prisma): Partner table with logos in R2. */
export function PartnerTicker({ partners }: { partners: string[] }) {
  const row = [...partners, ...partners];
  return (
    <section aria-label="Hosts and partners" className="relative overflow-hidden bg-paper py-8">
      <p className="mx-auto max-w-7xl px-5 font-mono text-[11px] uppercase tracking-[0.22em] text-clay sm:px-8">Hosted with</p>
      <div className="relative mt-4 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <ul className="marquee-track flex w-max items-center gap-12 whitespace-nowrap" aria-hidden="false">
          {row.map((p, i) => (
            <li key={i} aria-hidden={i >= partners.length || undefined} className="flex items-center gap-12 font-serif text-2xl text-ink-soft sm:text-3xl">
              {p}
              <span aria-hidden="true" className="inline-flex gap-1"><span className="size-1.5 rounded-full bg-clay" /><span className="size-1.5 rounded-full bg-ink" /><span className="size-1.5 rounded-full bg-clay-light" /></span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
