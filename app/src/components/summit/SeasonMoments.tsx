"use client";

/**
 * Season moments: trading cards of real photos and verified results, on a native
 * scroll-snap carousel over a faint ghosted "SEASON". The ghost word drifts a
 * little with scroll on desktop only; it stays still for reduced motion and touch.
 */
import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import type { Photo } from "@/data/types";
import { motion, MQ, SCRUB } from "@/lib/motion";
import { Container, Eyebrow } from "@/components/ui/Primitives";
import { RailButtons } from "./RailButtons";

export type Moment = { no: string; title: string; line: string; tag: string; href: string; photo?: Photo; stats?: { v: string; k: string }[] };

function Card({ m }: { m: Moment }) {
  return (
    <li className="w-[16.5rem] shrink-0 snap-center sm:w-[18.5rem]">
      <Link href={m.href} className="cck-tilt group block rounded-[1.4rem] border border-sand-2 bg-paper-card p-2.5 shadow-[var(--shadow-card)]">
        <div className="relative aspect-[3/4] overflow-hidden rounded-[1rem] bg-night">
          {m.photo?.src ? (
            <Image src={m.photo.src} alt={m.photo.alt} fill sizes="300px" className="object-cover transition-transform duration-700 [transition-timing-function:var(--ease-reveal)] group-hover:scale-105" />
          ) : (
            <div className="absolute inset-0 flex flex-col justify-end gap-4 p-5 text-on-dark">
              <div aria-hidden="true" className="kikoi absolute inset-x-0 top-0 h-3" />
              {m.stats?.map((s) => (
                <p key={s.k} className="flex items-baseline justify-between border-b border-dark-border pb-2">
                  <span className="font-display text-5xl leading-none">{s.v}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-on-dark-muted">{s.k}</span>
                </p>
              ))}
            </div>
          )}
          <span className="absolute left-3 top-3 rounded-full bg-paper-card px-2.5 py-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink">No. {m.no}</span>
        </div>
        <div className="px-2 pb-2 pt-4">
          <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-clay">{m.tag}</p>
          <p className="mt-1.5 font-display text-[1.35rem] leading-tight text-ink">{m.title}</p>
          <p className="mt-1.5 text-[13.5px] text-ink-muted">{m.line}</p>
        </div>
      </Link>
    </li>
  );
}

export function SeasonMoments({ moments }: { moments: Moment[] }) {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const { gsap } = motion();
    const mm = gsap.matchMedia();
    mm.add(MQ.desktop, () => {
      gsap.fromTo("[data-ghost]", { xPercent: 6 }, { xPercent: -10, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: SCRUB.scrub } });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="moments-title" className="relative isolate overflow-hidden bg-paper-alt py-24 sm:py-32">
      <p data-ghost aria-hidden="true" className="pointer-events-none absolute left-0 top-1/2 -z-10 -translate-y-1/2 select-none whitespace-nowrap font-display text-[clamp(160px,30vw,520px)] font-black leading-none tracking-[-0.05em] text-ink/[0.06]">
        SEASON
      </p>
      <Container className="flex flex-wrap items-end justify-between gap-6">
        <div data-reveal>
          <Eyebrow>The season</Eyebrow>
          <h2 id="moments-title" className="mt-4 font-display text-5xl leading-[0.95] tracking-[-0.03em] text-ink sm:text-7xl">Season moments.</h2>
          <p className="mt-4 max-w-md text-ink-soft">Collect them all. Real rooms, real numbers, from the first meetup to the last build day.</p>
        </div>
        <RailButtons target="cck-moments-rail" start="start" />
      </Container>
      <ol id="cck-moments-rail" aria-label="Season moments" tabIndex={0} className="cck-rail mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 pt-2 focus-visible:outline-2 focus-visible:outline-offset-4 sm:px-8 xl:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        {moments.map((m) => (
          <Card key={m.no} m={m} />
        ))}
      </ol>
    </section>
  );
}
