/**
 * Summit Season hero: Mount Kenya contours, a mixed-size Fraunces headline, fact chips and a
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
          <h2 className="font-display leading-[0.86] tracking-[-0.035em] text-ink">
            <span className="sr-only">Welcome to Kenya&apos;s Claude builders, in Nairobi, Mombasa and Kisumu.</span>
            <span aria-hidden="true" className="block">
              <span className="block font-sans text-[13px] font-medium uppercase text-ink-soft sm:text-sm">
                <W i={0}>Welcome</W> <W i={1}>to</W>
              </span>
              <span className="cck-poster mt-3 block text-[clamp(64px,10.5vw,184px)]">
                <W i={2}>Kenya&apos;s</W>
              </span>
              <span className="block text-[clamp(64px,10.5vw,184px)] leading-[0.84]">
                <W i={3} className="cck-poster text-clay">Claude</W>{" "}
                <span className="inline-block max-w-[11ch] align-middle font-sans text-[clamp(14px,1.5vw,20px)] font-medium leading-snug tracking-normal text-ink-soft">
                  <W i={4}>builders,</W> <W i={5}>in</W> <W i={6}>Nairobi,</W> <W i={7}>Mombasa</W> <W i={8}>and</W> <W i={9}>Kisumu.</W>
                </span>
              </span>
            </span>
          </h2>

          <ul data-hero style={{ ["--d" as string]: 2 }} className="mt-8 flex flex-wrap gap-2" aria-label="Quick facts">
            {facts.map((f) => (
              <li key={f} className="rounded-full border border-ink/15 bg-paper-card/80 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-soft backdrop-blur-sm">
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
          <Photo photo={media.heroCrowd} priority sizes="(min-width: 1024px) 36vw, 100vw" className="aspect-[4/5] w-full rounded-[var(--card-radius)] shadow-[var(--shadow-lift)] sm:aspect-[16/11] lg:aspect-[4/5]" />
          <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">
            <span>{media.heroCrowd.caption}</span>
            <span>28 Feb 2026</span>
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
