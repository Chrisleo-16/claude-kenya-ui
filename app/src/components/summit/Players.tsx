/**
 * Players, in the touch of the jjettas roster: a dark field with our own yard-line texture,
 * organisers as trading cards in a clay gradient frame (photo in black and white, colour on
 * hover, the card lifts and tilts). The podium takes the F1 results touch: flat place cards with
 * a colour bar, poster type and a diagonal stripe texture. Mombasa and Kisumu are placeholders.
 */
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Primitives";
import { peterPortrait } from "@/data/media";
import { ClawdFigure } from "./ClawdFigure";

type Organiser = { name: string; city: string; role: string; stat: string; no: string; placeholder?: boolean };

const organisers: Organiser[] = [
  { name: "Peter Kibet", city: "Nairobi", role: "Founder and lead organiser", stat: "Started CCK in January 2026", no: "01" },
  { name: "Mombasa organiser", city: "Mombasa", role: "City lead", stat: "Placeholder: name and portrait to come", no: "02", placeholder: true },
  { name: "Kisumu organiser", city: "Kisumu", role: "City lead", stat: "Placeholder: name and portrait to come", no: "03", placeholder: true },
];

const podium = [
  { place: "Champion", name: "Gleam", slug: "gleam", note: "Overall champion and Delight track", mark: "1", bg: "from-claude-orange to-clay-dark", order: "sm:order-2", tall: true },
  { place: "Breakthrough", name: "LoopHole", slug: "loophole", note: "The hard thing the previous model could not do", mark: "BT", bg: "from-clay to-[#5e2a17]", order: "sm:order-1" },
  { place: "Everyday", name: "AgentrixOS", slug: "agentrixos", note: "A tool for a real recurring job", mark: "EV", bg: "from-night to-claude-black", order: "sm:order-3" },
];

export function Players() {
  return (
    <section aria-labelledby="players-title" className="cck-field cck-grain-dark relative overflow-hidden py-24 text-on-dark sm:py-32">
      <Container>
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[12px] font-medium uppercase text-claude-orange">The players</p>
            <h2 id="players-title" className="cck-poster mt-4 text-[clamp(52px,8.4vw,136px)]">Run by people<br />from your city.</h2>
          </div>
          <p className="max-w-xs text-[15px] leading-relaxed text-on-dark-muted">One lead per city, and an open seat for the next one.</p>
        </div>
        <div aria-hidden="true" className="cck-field-ticks mt-10 opacity-60" />

        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {organisers.map((o) => (
            <li key={o.city} data-reveal className="group">
              <div className="cck-card-frame transition-transform duration-500 [transition-timing-function:var(--ease-reveal)] group-hover:-translate-y-2 group-hover:rotate-[-1.2deg]">
                <div className="overflow-hidden rounded-[10px] bg-claude-black">
                  <div className="relative aspect-[4/5] bg-night">
                    {o.placeholder ? (
                      <div role="img" aria-label={`Portrait placeholder for the ${o.city} organiser`} className="cck-halftone absolute inset-0 grid place-items-center">
                        <span className="rounded-full border border-on-dark-faint/50 px-3 py-1 text-[11px] font-medium uppercase text-on-dark-muted">Placeholder portrait</span>
                      </div>
                    ) : (
                      <Image src={peterPortrait.src!} alt={peterPortrait.alt} fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover grayscale contrast-[1.08] transition-[filter,transform] duration-700 [transition-timing-function:var(--ease-reveal)] group-hover:scale-[1.04] group-hover:grayscale-0" />
                    )}
                    <span className="cck-poster absolute right-3 top-2 text-[64px] text-on-dark/90 [text-shadow:0_2px_18px_rgba(0,0,0,.4)]">{o.no}</span>
                    <span className="absolute bottom-0 left-0 bg-claude-orange px-3 py-1.5 text-[11px] font-medium uppercase text-claude-black">{o.city}</span>
                  </div>
                  <div className="p-4">
                    <p className="cck-poster text-[32px]">{o.name}</p>
                    <p className="mt-1 text-[13.5px] font-medium text-on-dark-soft">{o.role}</p>
                    <p className="mt-3 border-t border-white/10 pt-3 text-[12px] text-on-dark-faint">{o.stat}</p>
                  </div>
                </div>
              </div>
            </li>
          ))}
          <li data-reveal>
            <Link href="/get-involved" className="group flex h-full min-h-80 flex-col justify-between rounded-[14px] border border-dashed border-on-dark-faint/50 p-6 transition-colors duration-300 hover:border-claude-orange hover:bg-white/[.03]">
              <ClawdFigure kind="flag" className="w-28" />
              <div>
                <p className="text-[11px] font-medium uppercase text-claude-orange">Open role · 04</p>
                <p className="cck-poster mt-3 text-[40px]">Bring CCK to your city.</p>
                <p className="mt-2 text-[14.5px] text-on-dark-muted">Nakuru, Eldoret, Nyeri? Tell us and we will help you host.</p>
                <span className="mt-5 inline-flex h-9 items-center gap-1.5 rounded-full bg-paper-card px-4 text-[13.5px] font-medium text-ink transition-colors group-hover:bg-claude-orange group-hover:text-claude-black">Host a city <span aria-hidden="true" className="cck-arrow">›</span></span>
              </div>
            </Link>
          </li>
        </ul>

        {/* F1-style results podium */}
        <div className="mt-28 grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div data-reveal>
            <div aria-hidden="true" className="mb-8 h-3 w-full max-w-md bg-claude-orange [clip-path:polygon(0_0,100%_0,calc(100%-12px)_100%,0_100%)]" />
            <p className="text-[12px] font-medium uppercase text-claude-orange">Top shippers</p>
            <p className="cck-poster mt-3 text-[clamp(40px,5.2vw,80px)]">The Fable 5.1<br />Build Day podium.</p>
            <p className="mt-4 max-w-md text-[15px] text-on-dark-muted">Track winners from 19 to 20 September 2026 at Hackhouse Africa: 88+ checked in, 42 teams formed and 19 projects submitted.</p>
            <Link href="/impact-lab/build-day-2026-09" className="mt-6 inline-flex h-10 items-center gap-1.5 rounded-full bg-paper-card px-5 text-[14px] font-medium text-ink transition-colors hover:bg-claude-orange">Read the recap <span aria-hidden="true" className="cck-arrow">›</span></Link>
          </div>
          <ol className="grid gap-3 sm:grid-cols-3 sm:items-end" aria-label="Build day track winners">
            {podium.map((p) => (
              <li key={p.slug} data-reveal className={p.order}>
                <Link href="/projects" className={`group relative flex flex-col overflow-hidden rounded-[6px] bg-gradient-to-br text-on-dark transition-transform duration-300 hover:-translate-y-1 ${p.bg} ${p.tall ? "sm:min-h-[22rem]" : "sm:min-h-[17rem]"}`}>
                  <div aria-hidden="true" className="cck-scan absolute inset-0 [mask-image:linear-gradient(to_left,black,transparent_75%)]" />
                  <div className="relative flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between">
                      <span className="text-[11px] font-medium uppercase text-on-dark-soft">{p.place}</span>
                      <span aria-hidden="true" className={`cck-poster text-[64px] ${p.tall ? "text-claude-black" : "text-on-dark/45"}`}>{p.mark}</span>
                    </div>
                    <div className="mt-auto pt-8">
                      <p className="cck-poster break-words text-[clamp(26px,2.3vw,38px)]">{p.name}</p>
                      <p className="mt-2 text-[13px] leading-snug text-on-dark-soft">{p.note}</p>
                    </div>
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
