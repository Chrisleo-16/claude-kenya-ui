/**
 * Podium, in the F1 results touch: a dark field with our own yard-line texture and flat place
 * cards with a colour bar, poster type and a diagonal stripe texture. The organisers moved to
 * the People section (src/components/sections/People.tsx).
 */
import Link from "next/link";
import { Container } from "@/components/ui/Primitives";

const podium = [
  { place: "Champion", name: "Gleam", slug: "gleam", note: "Overall champion and Delight track", mark: "1", bg: "from-claude-orange to-clay-dark", order: "sm:order-2", tall: true },
  { place: "Breakthrough", name: "LoopHole", slug: "loophole", note: "The hard thing the previous model could not do", mark: "BT", bg: "from-clay to-[#5e2a17]", order: "sm:order-1" },
  { place: "Everyday", name: "AgentrixOS", slug: "agentrixos", note: "A tool for a real recurring job", mark: "EV", bg: "from-night to-claude-black", order: "sm:order-3" },
];

export function Players() {
  return (
    <section aria-labelledby="podium-title" className="cck-field cck-grain-dark relative overflow-hidden py-24 text-on-dark sm:py-32">
      <Container>
        {/* F1-style results podium */}
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <div data-reveal>
            <div aria-hidden="true" className="mb-8 h-3 w-full max-w-md bg-claude-orange [clip-path:polygon(0_0,100%_0,calc(100%-12px)_100%,0_100%)]" />
            <p className="text-[12px] font-medium uppercase text-claude-orange">Top shippers</p>
            <h2 id="podium-title" className="cck-poster mt-3 text-[clamp(40px,5.2vw,80px)]">The Fable 5.1<br />Build Day podium.</h2>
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
