/** Partners strip in ink: the names listed under "Supported by" on the live site. It flows straight into the footer. */
import { Container } from "@/components/ui/Primitives";

export function PartnersBand({ partners }: { partners: string[] }) {
  return (
      <section aria-labelledby="partners-title" className="border-t border-sand-2 pb-28 pt-20 sm:pb-36 sm:pt-24">
        <Container>
          <h2 id="partners-title" className="text-center font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">Supported by</h2>
          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-5">
            {partners.map((p) => (
              <li key={p} data-reveal className="font-display text-[clamp(22px,2.4vw,34px)] leading-none tracking-[-0.02em] text-ink">{p}</li>
            ))}
          </ul>
          <p className="mx-auto mt-8 max-w-xl text-center text-[13.5px] text-ink-muted">Anthropic supports CCK through the Claude Community Ambassadors program. Venues and partners make the rooms possible.</p>
        </Container>
      </section>

  );
}
