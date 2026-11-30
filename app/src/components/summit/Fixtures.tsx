/**
 * Fixtures: the season as a rail of date-stub tickets. Past events are greyed and marked
 * "Recap"; the next fixture gets its own block. Native horizontal scroll with snap points.
 */
import Link from "next/link";
import type { Event } from "@/data/types";
import { formatDate } from "@/lib/format";
import { site } from "@/data/site";
import { Container, Eyebrow } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { ContourField } from "./ContourField";
import { RailButtons } from "./RailButtons";

function Stub({ e }: { e: Event }) {
  const past = e.status === "past";
  return (
    <li className="w-[17.5rem] shrink-0 snap-start sm:w-[19rem]">
      <Link
        href={`/events/${e.slug}`}
        className={
          past
            ? "group flex h-full overflow-hidden rounded-2xl border border-sand-2 bg-paper-alt text-ink-muted transition-[transform,background-color] duration-300 [transition-timing-function:var(--ease-ui)] hover:-translate-y-1 hover:bg-paper-card hover:text-ink-soft"
            : "group flex h-full overflow-hidden rounded-2xl border border-ink bg-paper-card text-ink shadow-[var(--shadow-card)]"
        }
      >
        <div className="flex w-[5.25rem] shrink-0 flex-col items-center justify-center border-r-2 border-dashed border-sand-2 bg-paper-card/60 py-5 text-center">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em]">{formatDate(e.startsAt, { month: "short" })}</span>
          <span className="font-display text-[2.6rem] leading-none text-ink">{formatDate(e.startsAt, { day: "numeric" })}</span>
          <span className="mt-1 font-mono text-[12px]">{formatDate(e.startsAt, { year: "numeric" })}</span>
        </div>
        <div aria-hidden="true" className="kikoi w-1.5 shrink-0 opacity-50 grayscale group-hover:opacity-100 group-hover:grayscale-0" />
        <div className="flex min-w-0 flex-1 flex-col p-4">
          <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]">
            <span className="rounded-full border border-current/30 px-2 py-0.5">{e.city}</span>
            {past && <span className="rounded-full bg-sand px-2 py-0.5 text-ink-soft">Recap</span>}
          </div>
          <p className="mt-3 line-clamp-3 font-display text-[1.2rem] leading-tight text-ink-soft group-hover:text-ink">{e.title.replace(/^(Nairobi|Mombasa|Kisumu) \| /, "")}</p>
          <p className="mt-auto pt-3 text-[13px]">{e.kind}</p>
        </div>
      </Link>
    </li>
  );
}

export function Fixtures({ events, next, seasonLabel }: { events: Event[]; next: Event | null; seasonLabel: string }) {
  const rail = [...events].sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  return (
    <section id="fixtures" aria-labelledby="fixtures-title" className="relative scroll-mt-24 py-24 sm:py-32">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div data-reveal>
            <Eyebrow>Fixtures · {seasonLabel}</Eyebrow>
            <h2 id="fixtures-title" className="mt-4 font-display text-5xl leading-[0.95] tracking-[-0.03em] text-ink sm:text-7xl">The season so far.</h2>
          </div>
          <RailButtons target="cck-fixture-rail" />
        </div>

        {/* Next fixture block */}
        <div data-reveal className="relative isolate mt-12 overflow-hidden rounded-[1.75rem] bg-ink p-7 text-on-dark sm:p-10">
          <ContourField className="absolute inset-0 -z-10 h-full w-full" stroke="var(--clay-light)" strokeOpacity={0.18} rings={14} />
          <div className="grid gap-8 lg:grid-cols-[auto_1fr_auto] lg:items-center">
            <div className="flex size-28 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-on-dark-faint text-center">
              {next ? (
                <>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-clay-light">{formatDate(next.startsAt, { month: "short" })}</span>
                  <span className="font-display text-5xl leading-none">{formatDate(next.startsAt, { day: "numeric" })}</span>
                </>
              ) : (
                <span className="px-3 font-mono text-[11px] uppercase tracking-[0.18em] leading-relaxed text-on-dark-soft">Date to be announced</span>
              )}
            </div>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-clay-light">Next fixture</p>
              <p className="mt-2 font-display text-3xl leading-tight sm:text-5xl">{next ? next.title : "The next meetup is being planned."}</p>
              <p className="mt-3 max-w-xl text-on-dark-soft">
                {next ? `${next.venue} · ${formatDate(next.startsAt, { weekday: "long", day: "numeric", month: "long" })}` : "Invites go out on WhatsApp and Luma first. Nairobi, Mombasa and Kisumu, always free."}
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={next?.lumaUrl ?? site.links.whatsapp} external variant="light" arrow>{next?.lumaUrl ? "Register" : "Get the invite"}</ButtonLink>
              <ButtonLink href={site.links.lumaNairobi} external variant="ghostDark">Follow on Luma</ButtonLink>
            </div>
          </div>
        </div>
      </Container>

      <div className="relative mt-10">
        <ol id="cck-fixture-rail" aria-label="All fixtures, oldest first" tabIndex={0} className="cck-rail flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 focus-visible:outline-2 focus-visible:outline-offset-4 sm:scroll-px-8 sm:px-8 xl:px-[max(2rem,calc((100vw-80rem)/2+2rem))] xl:scroll-px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
          {rail.map((e) => (
            <Stub key={e.slug} e={e} />
          ))}
        </ol>
        <div aria-hidden="true" className="mx-5 mt-4 h-px bg-sand-2 sm:mx-8" />
      </div>
    </section>
  );
}
