/**
 * Partners strip in ink (names as listed under "Supported by" on the live site), then the one
 * Claude orange band on the page: "Tuko pamoja", we are in this together.
 */
import { Container } from "@/components/ui/Primitives";
import { site } from "@/data/site";
import { ContourField } from "./ContourField";

export function PartnersBand({ partners }: { partners: string[] }) {
  return (
    <>
      <section aria-labelledby="partners-title" className="py-20 sm:py-24">
        <Container>
          <h2 id="partners-title" className="text-center font-sans font-semibold text-[13px] text-ink-muted">Supported by</h2>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
            {partners.map((p) => (
              <li key={p} data-reveal className="font-display text-[clamp(22px,2.4vw,34px)] leading-none tracking-[-0.02em] text-ink">{p}</li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-xl text-center text-[13.5px] text-ink-muted">Anthropic supports CCK through the Claude Community Ambassadors program. Venues and partners make the rooms possible.</p>
        </Container>
      </section>

      <section aria-labelledby="pamoja-title" className="relative isolate overflow-hidden bg-claude-orange py-20 text-ink sm:py-28">
        <ContourField className="absolute inset-0 -z-10 h-full w-full" strokeOpacity={0.16} rings={16} />
        <Container className="flex flex-wrap items-end justify-between gap-8">
          <div>
            <p className="font-sans font-semibold text-[13px]">Tuko pamoja · we are in this together</p>
            <h2 id="pamoja-title" className="mt-4 font-display text-[clamp(56px,11vw,190px)] leading-[0.85] tracking-[-0.045em]">Tuko pamoja.</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="inline-flex h-13 items-center rounded-full bg-ink px-7 font-semibold text-paper-card transition-colors duration-200 hover:bg-claude-black">
              Join on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
            </a>
            <a href={site.links.discord} target="_blank" rel="noopener noreferrer" className="inline-flex h-13 items-center rounded-full border-[1.5px] border-ink px-7 font-semibold text-ink transition-colors duration-200 hover:bg-ink hover:text-paper-card">
              Join Discord<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
        </Container>
      </section>
    </>
  );
}
