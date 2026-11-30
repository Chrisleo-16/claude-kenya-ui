/**
 * Summit Season hero: Mount Kenya contours, a poster-scale serif headline (type as on Claude Community Australia; scale and layout do the work), fact chips and a
 * real community photo with no overlay. Words rise in with the splash curtain ([data-hero], .hw).
 */
import { ContourField } from "./ContourField";
import { Photo } from "@/components/ui/Photo";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/ui/Primitives";
import { media } from "@/data/media";
import { site } from "@/data/site";

function W({ i, children, className }: { i: number; children: React.ReactNode; className?: string }) {
  return (
    <span className="hw">
      <span className={className} style={{ ["--w" as string]: i }}>{children}</span>
    </span>
  );
}

export function SummitHero({ facts }: { facts: string[] }) {
  return (
    <section className="relative isolate overflow-hidden pb-16 pt-10 sm:pt-14 lg:pb-24">
      <ContourField className="absolute inset-0 -z-10 h-full w-full" />
      <Container className="grid items-end gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
        <div>
          <p data-hero style={{ ["--d" as string]: 0 }} className="font-sans text-sm font-semibold text-clay">Claude Community Kenya · since January 2026</p>
          <h1 className="mt-5 font-display text-[clamp(56px,9.4vw,168px)] font-light leading-[0.92] tracking-[-0.02em] text-ink">
            <span className="sr-only">Kenya&apos;s Claude builders.</span>
            <span aria-hidden="true">
              <W i={0}>Kenya&apos;s</W>{" "}
              <W i={1} className="text-clay">Claude</W>
              <br />
              <W i={2}>builders.</W>
            </span>
          </h1>
          <p data-hero style={{ ["--d" as string]: 1 }} className="mt-6 max-w-2xl font-display text-[clamp(24px,2.8vw,40px)] font-light leading-[1.1] text-ink-soft">
            Karibu. Meetups, workshops and build days in Nairobi, Mombasa and Kisumu.
          </p>

          <ul data-hero style={{ ["--d" as string]: 2 }} className="mt-8 flex flex-wrap gap-2" aria-label="Quick facts">
            {facts.map((f) => (
              <li key={f} className="rounded-full border border-ink/15 bg-paper-card/80 px-3.5 py-1.5 font-sans font-semibold text-[13px] text-ink-soft backdrop-blur-sm">
                {f}
              </li>
            ))}
          </ul>

          <div data-hero style={{ ["--d" as string]: 3 }} className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={site.links.whatsapp} external size="lg" arrow>Join on WhatsApp</ButtonLink>
            <ButtonLink href="#fixtures" variant="secondary" size="lg">See the season</ButtonLink>
          </div>
        </div>

        <figure data-hero style={{ ["--d" as string]: 2 }} className="relative">
          <Photo photo={media.heroCrowd} priority sizes="(min-width: 1024px) 36vw, 100vw" className="aspect-[4/5] w-full rounded-[2rem] shadow-[var(--shadow-lift)] sm:aspect-[16/11] lg:aspect-[4/5]" />
          <figcaption className="mt-3 flex items-center justify-between font-sans font-semibold text-[13px] text-ink-muted">
            <span>{media.heroCrowd.caption}</span>
            <span>28 Feb 2026</span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
