/**
 * Talks and learning. Talk cards take the Figma Config touch: dark cards, a photo or halftone
 * panel, bold uppercase meta, a round arrow button that turns Claude orange on hover. The
 * agenda takes the Stripe Sessions touch: hairline rows, a time column and a quiet "Sample" tag.
 */
import Link from "next/link";
import Image from "next/image";
import { Container } from "@/components/ui/Primitives";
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

function RoundArrow() {
  return (
    <span aria-hidden="true" className="grid size-11 place-items-center rounded-full border border-on-dark-faint/50 text-on-dark transition-[background-color,border-color,color,transform] duration-300 group-hover:rotate-[-45deg] group-hover:border-claude-orange group-hover:bg-claude-orange group-hover:text-claude-black">
      <svg viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h12M11 5l5 5-5 5" /></svg>
    </span>
  );
}

export function TalksLearning({ talks, guides }: { talks: (Event & { blurb: string; href: string })[]; guides: Guide[] }) {
  return (
    <section aria-labelledby="talks-title" className="relative bg-paper py-24 sm:py-32">
      <Container>
        <div className="border-t border-ink/15 pt-6">
          <div data-reveal className="grid gap-6 lg:grid-cols-[12rem_1fr_auto] lg:items-end">
            <p className="self-start text-[12px] font-medium uppercase text-ink-soft">Talks and learning</p>
            <h2 id="talks-title" className="cck-poster text-[clamp(52px,8.4vw,136px)] text-ink">Learn it<br />in the room.</h2>
            <Link href="/resources" className="inline-flex h-10 w-fit items-center gap-1.5 rounded-full bg-ink px-5 text-[14px] font-medium text-paper-card transition-colors hover:bg-claude-black">
              All guides <span aria-hidden="true" className="cck-arrow">›</span>
            </Link>
          </div>
        </div>

        <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {talks.map((t) => (
            <li key={t.slug} data-reveal>
              <Link href={t.href} className="group flex h-full flex-col overflow-hidden rounded-[10px] bg-claude-black text-on-dark">
                <div className="relative aspect-[5/4] overflow-hidden">
                  {t.cover.src ? (
                    <Image src={t.cover.src} alt={t.cover.alt} fill sizes="(min-width:1024px) 25vw, 50vw" className="object-cover grayscale transition-[filter,transform] duration-500 group-hover:scale-[1.05] group-hover:grayscale-0" />
                  ) : (
                    <div className="cck-halftone absolute inset-0 bg-night transition-transform duration-500 group-hover:scale-[1.05]">
                      <span className="cck-poster absolute bottom-3 left-4 text-[72px] text-claude-orange">{({ Nairobi: "NBO", Mombasa: "MBA", Kisumu: "KSM" } as Record<string, string>)[t.city] ?? t.city}</span>
                    </div>
                  )}
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <p className="text-[11px] font-medium uppercase text-claude-orange">{t.city} · {t.kind} · {formatDate(t.startsAt, { day: "numeric", month: "short" })}</p>
                  <p className="mt-3 text-[19px] font-medium leading-snug">{t.title.replace(/^(Nairobi|Mombasa|Kisumu) \| /, "")}</p>
                  <p className="mt-2 line-clamp-3 text-[14px] leading-relaxed text-on-dark-muted">{t.blurb}</p>
                  <div className="mt-auto flex justify-end pt-5"><RoundArrow /></div>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <div className="mt-20 grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div data-reveal>
            <div className="flex items-center justify-between border-b border-ink/15 pb-4">
              <p className="text-[22px] font-medium text-ink">How an overnight build day runs</p>
              <span className="rounded-full border border-ink/20 px-2.5 py-0.5 text-[11px] font-medium uppercase text-ink-soft">Sample</span>
            </div>
            <ol>
              {agenda.map((a) => (
                <li key={a.t} className="grid grid-cols-[7rem_1fr] gap-4 border-b border-ink/10 py-4 text-[15px] transition-colors duration-200 hover:bg-paper-alt">
                  <span className="font-medium text-clay">{a.t}</span>
                  <span className="text-ink">{a.what}</span>
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[13px] text-ink-soft">Sample schedule modelled on the Fable 5.1 Build Day. Each event page has its own times.</p>
          </div>
          <div data-reveal>
            <p className="border-b border-ink/15 pb-4 text-[22px] font-medium text-ink">Free guides</p>
            <ol>
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/resources/${g.slug}`} className="group flex items-center gap-4 border-b border-ink/10 py-4 transition-colors duration-200 hover:bg-paper-alt">
                    <span className="text-[13px] font-medium text-clay">{g.number}</span>
                    <span className="flex-1 font-medium text-ink">{g.title}</span>
                    <span className="text-[13px] text-ink-soft">{g.minutes} min</span>
                    <span aria-hidden="true" className="cck-arrow text-ink-soft">›</span>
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
