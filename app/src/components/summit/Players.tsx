/**
 * Players: organiser cards (portrait, city, role, stat line) and a "top shippers" podium of the
 * Fable 5.1 Build Day track winners. Mombasa and Kisumu portraits are labelled placeholders.
 */
import Image from "next/image";
import Link from "next/link";
import { Container, Eyebrow } from "@/components/ui/Primitives";
import { peterPortrait } from "@/data/media";
import { ClawdFigure } from "./ClawdFigure";

type Organiser = { name: string; city: string; role: string; stat: string; placeholder?: boolean };

const organisers: Organiser[] = [
  { name: "Peter Kibet", city: "Nairobi", role: "Founder and lead organiser", stat: "Started CCK in January 2026" },
  { name: "Mombasa organiser", city: "Mombasa", role: "City lead", stat: "Placeholder: name and portrait to come", placeholder: true },
  { name: "Kisumu organiser", city: "Kisumu", role: "City lead", stat: "Placeholder: name and portrait to come", placeholder: true },
];

const podium = [
  { place: "Breakthrough", name: "LoopHole", slug: "loophole", note: "The hard thing the previous model could not do", h: "h-28 sm:h-36" },
  { place: "Champion", name: "Gleam", slug: "gleam", note: "Overall champion and Delight track", h: "h-40 sm:h-52", top: true },
  { place: "Everyday", name: "AgentrixOS", slug: "agentrixos", note: "A tool for a real recurring job", h: "h-28 sm:h-36" },
];

export function Players() {
  return (
    <section aria-labelledby="players-title" className="relative py-24 sm:py-32">
      <Container>
        <div data-reveal>
          <Eyebrow>The players</Eyebrow>
          <h2 id="players-title" className="mt-4 cck-poster text-[clamp(52px,8.4vw,136px)] text-ink">Run by people from your city.</h2>
        </div>

        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {organisers.map((o) => (
            <li key={o.city} data-reveal className="cck-tilt group overflow-hidden rounded-[1.4rem] border border-sand-2 bg-paper-card">
              <div className="relative aspect-[4/5] bg-sand">
                {o.placeholder ? (
                  <div role="img" aria-label={`Portrait placeholder for the ${o.city} organiser`} className="placeholder-weave absolute inset-0 grid place-items-center text-ink-soft">
                    <span className="rounded-full bg-paper-card px-3 py-1 font-mono text-[11px] uppercase tracking-[0.18em]">Placeholder portrait</span>
                  </div>
                ) : (
                  <Image src={peterPortrait.src!} alt={peterPortrait.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover grayscale transition-[filter,transform] duration-700 [transition-timing-function:var(--ease-reveal)] group-hover:scale-[1.03] group-hover:grayscale-0" />
                )}
                <span className="absolute left-3 top-3 rounded-full bg-ink px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-on-dark">{o.city}</span>
              </div>
              <div className="p-5">
                <p className="cck-poster text-[34px] text-ink">{o.name}</p>
                <p className="mt-1 text-[14px] font-medium text-ink-soft">{o.role}</p>
                <p className="mt-4 border-t border-dashed border-sand-2 pt-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">{o.stat}</p>
              </div>
            </li>
          ))}
          <li data-reveal>
            <Link href="/get-involved" className="group flex h-full min-h-72 flex-col justify-between rounded-[1.4rem] border-2 border-dashed border-ink/30 p-6 transition-colors duration-200 hover:border-clay hover:bg-paper-card">
              <ClawdFigure kind="flag" className="w-28" />
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-clay">Open role</p>
                <p className="mt-2 font-display text-3xl leading-tight text-ink">Bring CCK to your city.</p>
                <p className="mt-2 text-[14.5px] text-ink-soft">Nakuru, Eldoret, Nyeri? Tell us and we will help you host.</p>
                <span className="mt-5 inline-flex items-center gap-2 font-semibold text-clay">Host a city <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span></span>
              </div>
            </Link>
          </li>
        </ul>

        {/* Top shippers podium */}
        <div className="mt-24 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div data-reveal>
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-clay">Top shippers</p>
            <p className="cck-poster mt-3 text-[clamp(36px,5vw,72px)] text-ink">The Fable 5.1 Build Day podium.</p>
            <p className="mt-4 max-w-md text-ink-soft">Track winners from 19 to 20 September 2026 at Hackhouse Africa: 88+ checked in, 42 teams formed and 19 projects submitted.</p>
            <Link href="/impact-lab/build-day-2026-09" className="mt-6 inline-flex items-center gap-2 font-semibold text-clay hover:underline">Read the build day recap <span aria-hidden="true">→</span></Link>
          </div>
          <ol className="grid grid-cols-3 items-end gap-3 sm:gap-4" aria-label="Build day track winners">
            {podium.map((p) => (
              <li key={p.slug} data-reveal className={p.top ? "order-2" : p.place === "Breakthrough" ? "order-1" : "order-3"}>
                <Link href="/projects" className="group block text-center">
                  <p className="font-display text-xl leading-tight text-ink sm:text-3xl">{p.name}</p>
                  <p className="mx-auto mt-1 hidden max-w-[16ch] text-[12.5px] leading-snug text-ink-muted sm:block">{p.note}</p>
                  <div className={`mt-4 flex flex-col items-center justify-start rounded-t-2xl pt-4 ${p.h} ${p.top ? "bg-ink text-on-dark" : "bg-sand text-ink"}`}>
                    <span className="font-mono text-[11px] uppercase tracking-[0.18em]">{p.place}</span>
                    {p.top && <span aria-hidden="true" className="cck-poster mt-3 text-[80px] text-claude-orange">1</span>}
                  </div>
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
