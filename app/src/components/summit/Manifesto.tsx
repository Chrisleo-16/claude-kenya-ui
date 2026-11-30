"use client";

/**
 * Manifesto: serif display lines rise one by one (0.07 s line stagger, reveal ease), three words
 * turn Claude orange as you scroll, and a "Karibu" signature draws itself.
 * Reduced motion: the finished state, in place, with no scrub.
 */
import { useLayoutEffect, useRef } from "react";
import { motion, EASE, DUR, STAGGER, SCRUB, MQ } from "@/lib/motion";
import { Container, Eyebrow } from "@/components/ui/Primitives";

const LINES: { text: string; hot?: string }[] = [
  { text: "We are not a fan club." },
  { text: "We are the people in Kenya", },
  { text: "who build with Claude,", hot: "build" },
  { text: "ship it on a weeknight,", hot: "ship" },
  { text: "and teach the person beside us.", hot: "teach" },
];

function Line({ text, hot }: { text: string; hot?: string }) {
  if (!hot) return <>{text}</>;
  const [a, b] = text.split(hot);
  return (
    <>
      {a}
      <span data-hot className="text-claude-orange">{hot}</span>
      {b}
    </>
  );
}

export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const { gsap } = motion();
    const mm = gsap.matchMedia();
    mm.add(MQ.full, () => {
      gsap.from(el.querySelectorAll("[data-line] > span"), {
        yPercent: 110,
        duration: DUR.reveal,
        ease: EASE.reveal,
        stagger: STAGGER.line,
        scrollTrigger: { trigger: el, start: SCRUB.start, once: true },
      });
      gsap.fromTo(
        el.querySelectorAll("[data-hot]"),
        { color: "#fbf7f0" },
        { color: "#d97757", ease: "none", stagger: 0.5, scrollTrigger: { trigger: el, start: "top 60%", end: "bottom 70%", scrub: SCRUB.scrub } },
      );
      const sig = el.querySelector<SVGTextElement>("[data-sig]");
      if (sig) {
        gsap.fromTo(sig, { strokeDashoffset: 900, fillOpacity: 0 }, {
          strokeDashoffset: 0, fillOpacity: 1, duration: DUR.cover * 1.6, ease: EASE.editorial,
          scrollTrigger: { trigger: sig, start: "top 85%", once: true },
        });
      }
    });
    mm.add(MQ.reduced, () => {
      gsap.set(el.querySelectorAll("[data-hot]"), { color: "#d97757" });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="manifesto-title" className="relative isolate overflow-hidden bg-ink py-28 text-on-dark sm:py-40">
      <Container>
        <Eyebrow tone="light">Why we exist</Eyebrow>
        <h2 id="manifesto-title" className="sr-only">Our manifesto</h2>
        <p className="mt-8 font-display text-[clamp(36px,6.2vw,104px)] leading-[0.98] tracking-[-0.03em]">
          {LINES.map((l) => (
            <span key={l.text} data-line className="block overflow-hidden pb-[0.08em]">
              <span className="block">
                <Line {...l} />
              </span>
            </span>
          ))}
        </p>
        <div className="mt-14 flex flex-wrap items-end justify-between gap-6">
          <svg viewBox="0 0 520 170" className="h-auto w-[min(70vw,420px)]" role="img" aria-label="Karibu, signed by the organisers">
            <text
              data-sig
              x="6"
              y="128"
              fill="#d97757"
              stroke="#d97757"
              strokeWidth="1.4"
              strokeDasharray="900"
              style={{ fontFamily: '"Anthropic Serif Display", Georgia, "Times New Roman", serif', fontWeight: 300, fontSize: 150, letterSpacing: "-4px" }}
            >
              Karibu
            </text>
          </svg>
          <p className="max-w-sm text-[15px] leading-relaxed text-on-dark-muted">Karibu means welcome. It is the first word you will hear at every meetup, in every city.</p>
        </div>
      </Container>
    </section>
  );
}
