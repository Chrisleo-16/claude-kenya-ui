"use client";

/**
 * "Pick your role": four cards held as a fanned deck. On desktop the deck spreads into a row
 * as you scroll (scrubbed, editorial ease). On phones it is a native swipe stack.
 * Reduced motion: the row, already spread, with no scrub.
 */
import { useLayoutEffect, useRef } from "react";
import Link from "next/link";
import { motion, EASE, MQ, SCRUB } from "@/lib/motion";
import { Container, Eyebrow } from "@/components/ui/Primitives";
import { ClawdFigure, type Figure } from "./ClawdFigure";

const roles: { n: string; title: string; sw: string; body: string; cta: string; href: string; fig: Figure; tone: string }[] = [
  { n: "01", title: "Member", sw: "Mwanachama", body: "Join the WhatsApp room, come to a meetup and build beside people who have used the tool.", cta: "Join free", href: "/join", fig: "typing", tone: "bg-paper-card text-ink" },
  { n: "02", title: "Speaker", sw: "Mzungumzaji", body: "Show what you built in five minutes. Lightning talks, demos and honest war stories.", cta: "Offer a talk", href: "/get-involved", fig: "presenting", tone: "bg-ink text-on-dark" },
  { n: "03", title: "Host a city", sw: "Mwenyeji", body: "Bring CCK to your campus or town. We help with the format, the invites and the credits.", cta: "Host a city", href: "/get-involved", fig: "flag", tone: "bg-clay text-paper-card" },
  { n: "04", title: "Partner", sw: "Mshirika", body: "Open your venue, fund a build day or mentor a team. Always free for the people who come.", cta: "Partner with us", href: "/get-involved", fig: "pair", tone: "bg-sand text-ink" },
];

export function RoleDeck() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const { gsap } = motion();
    const mm = gsap.matchMedia();
    mm.add(MQ.desktop, () => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-role]", el);
      const mid = (cards.length - 1) / 2;
      gsap.fromTo(
        cards,
        {
          xPercent: (i: number) => (mid - i) * 92,
          yPercent: (i: number) => Math.abs(i - mid) * 6,
          rotation: (i: number) => (i - mid) * 7,
        },
        {
          xPercent: 0,
          yPercent: 0,
          rotation: (i: number) => (i - mid) * 1.2,
          ease: EASE.editorial,
          scrollTrigger: { trigger: el.querySelector("[data-deck]"), start: SCRUB.start, end: "bottom 75%", scrub: SCRUB.scrub },
        },
      );
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="roles-title" className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <Container>
        <div data-reveal className="max-w-2xl">
          <Eyebrow>Get involved</Eyebrow>
          <h2 id="roles-title" className="mt-4 font-display text-5xl leading-[0.95] tracking-[-0.03em] text-ink sm:text-7xl">Pick your role.</h2>
          <p className="mt-4 text-ink-soft">Every role is volunteer and every event is free. <span className="lg:hidden">Swipe through the deck.</span></p>
        </div>
      </Container>
      <ul data-deck className="cck-rail mx-auto mt-14 flex max-w-7xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-6 sm:px-8 lg:grid lg:grid-cols-4 lg:gap-5 lg:overflow-visible">
        {roles.map((r) => (
          <li key={r.n} data-role className="w-[82%] shrink-0 snap-center sm:w-[46%] lg:w-auto">
            <Link href={r.href} className={`group flex h-full min-h-[27rem] flex-col rounded-[1.6rem] p-6 shadow-[var(--shadow-lift)] ring-1 ring-ink/10 ${r.tone}`}>
              <div className="flex items-start justify-between font-sans font-semibold text-[13px]">
                <span>{r.n}</span>
                <span className="opacity-80">{r.sw}</span>
              </div>
              <div className="my-6 grid flex-1 place-items-center rounded-2xl bg-paper-card/90 p-6">
                <ClawdFigure kind={r.fig} className="w-full max-w-[11rem]" />
              </div>
              <p className="font-display text-3xl leading-tight">{r.title}</p>
              <p className="mt-2 text-[14.5px] leading-relaxed">{r.body}</p>
              <span className="mt-5 inline-flex items-center gap-2 font-semibold">{r.cta} <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">→</span></span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
