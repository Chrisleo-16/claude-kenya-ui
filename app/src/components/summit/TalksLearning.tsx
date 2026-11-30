/**
 * Talks and learning: past sessions with city tags, the free guides, and an
 * agenda-at-a-glance teaser that is clearly labelled as a sample.
 */
import Link from "next/link";
import { Container, Eyebrow } from "@/components/ui/Primitives";
import { formatDate } from "@/lib/format";
import type { Event } from "@/data/types";

type Guide = { slug: string; number: string; title: string; minutes: number };

const agenda = [
  { t: "18:00", what: "Doors open, teams form" },
  { t: "19:00", what: "Briefing and the three tracks" },
  { t: "Overnight", what: "Build, with mentors on the floor" },
  { t: "05:00", what: "Hand in: repository and a short video" },
  { t: "Dawn", what: "Demos and judging" },
];

export function TalksLearning({ talks, guides }: { talks: (Event & { blurb: string; href: string })[]; guides: Guide[] }) {
  return (
    <section aria-labelledby="talks-title" className="relative border-t border-sand-2 py-24 sm:py-32">
      <Container>
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Talks and learning</Eyebrow>
            <h2 id="talks-title" className="mt-4 font-display text-5xl leading-[0.95] tracking-[-0.03em] text-ink sm:text-7xl">Learn it in the room.</h2>
          </div>
          <Link href="/resources" className="font-semibold text-clay hover:underline">All guides →</Link>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.35fr_1fr]">
          <ul className="grid gap-4 sm:grid-cols-2">
            {talks.map((t) => (
              <li key={t.slug} data-reveal>
                <Link href={t.href} className="cck-tilt group flex h-full flex-col rounded-[1.3rem] border border-sand-2 bg-paper-card p-6">
                  <div className="flex items-center gap-2 font-sans font-semibold text-[13px] text-ink-muted">
                    <span className="rounded-full bg-ink px-2 py-0.5 text-on-dark">{t.city}</span>
                    <span>{t.kind}</span>
                    <span aria-hidden="true">·</span>
                    <span>{formatDate(t.startsAt, { day: "numeric", month: "short" })}</span>
                  </div>
                  <p className="mt-4 font-display text-2xl leading-tight text-ink group-hover:text-clay">{t.title.replace(/^(Nairobi|Mombasa|Kisumu) \| /, "")}</p>
                  <p className="mt-2 text-[14.5px] leading-relaxed text-ink-soft">{t.blurb}</p>
                </Link>
              </li>
            ))}
          </ul>

          <div className="grid gap-5">
            <div data-reveal className="rounded-[1.3rem] bg-ink p-6 text-on-dark">
              <div className="flex items-center justify-between">
                <p className="font-sans font-semibold text-[13px] text-clay-light">Agenda at a glance</p>
                <span className="rounded-full border border-on-dark-faint px-2 py-0.5 font-sans font-semibold text-[12.5px] text-on-dark-muted">Sample</span>
              </div>
              <p className="mt-3 font-display text-2xl leading-tight">How an overnight build day runs</p>
              <ol className="mt-5 divide-y divide-dark-border">
                {agenda.map((a) => (
                  <li key={a.t} className="flex gap-4 py-2.5 text-[14.5px]">
                    <span className="w-20 shrink-0 font-sans font-semibold text-[13px] text-clay-light">{a.t}</span>
                    <span className="text-on-dark-soft">{a.what}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-4 text-[12.5px] text-on-dark-faint">Sample schedule modelled on the Fable 5.1 Build Day. Each event page has its own times.</p>
            </div>
            <ol data-reveal className="rounded-[1.3rem] border border-sand-2 bg-paper-card p-2">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/resources/${g.slug}`} className="flex items-center gap-4 rounded-xl px-4 py-3 transition-colors duration-200 hover:bg-paper-alt">
                    <span className="font-sans font-semibold text-[13px] text-clay">{g.number}</span>
                    <span className="flex-1 font-medium text-ink">{g.title}</span>
                    <span className="font-sans font-semibold text-[13px] text-ink-muted">{g.minutes} min</span>
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
