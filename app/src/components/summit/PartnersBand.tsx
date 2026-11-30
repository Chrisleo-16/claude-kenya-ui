/**
 * Partners, in the touch of the F1 partner wall: a dark grid of equal cells split by hairlines,
 * a small "Our partners" label over a poster headline, and a Claude-orange wash on hover.
 * Names only (the ones listed under "Supported by" on the live site), never logos we do not own.
 */
import { Container } from "@/components/ui/Primitives";

export function PartnersBand({ partners }: { partners: string[] }) {
  return (
    <section aria-labelledby="partners-title" className="cck-grain-dark relative bg-claude-black pb-20 pt-24 text-on-dark sm:pt-28">
      <Container>
        <div aria-hidden="true" className="h-3 w-48 bg-claude-orange [clip-path:polygon(0_0,100%_0,calc(100%-12px)_100%,0_100%)]" />
        <div className="mt-8 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-[12px] font-medium uppercase text-on-dark-muted">Our partners</p>
            <h2 id="partners-title" className="cck-poster mt-3 text-[clamp(48px,6.4vw,104px)]">Supported by</h2>
          </div>
          <p className="max-w-sm text-[14px] leading-relaxed text-on-dark-muted">Anthropic supports CCK through the Claude Community Ambassadors program. Venues and partners make the rooms possible.</p>
        </div>
        <ul className="mt-12 grid grid-cols-2 border-l border-t border-white/12 sm:grid-cols-3 lg:grid-cols-5">
          {partners.map((p) => (
            <li key={p} data-reveal className="group relative grid min-h-32 place-items-center border-b border-r border-white/12 p-6 text-center">
              <span aria-hidden="true" className="absolute inset-0 origin-bottom scale-y-0 bg-claude-orange transition-transform duration-300 [transition-timing-function:var(--ease-ui)] group-hover:scale-y-100" />
              <span className="relative text-[clamp(18px,1.7vw,24px)] font-medium text-on-dark transition-colors duration-300 group-hover:text-claude-black">{p}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
