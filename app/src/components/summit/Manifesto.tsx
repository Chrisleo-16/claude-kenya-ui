"use client";

/**
 * Manifesto, in the touch of the Lando Norris site: a dark, grainy field with faint contour
 * lines, a small round badge, centred all-caps poster lines whose words light up one by one as
 * you scroll (three of them turn Claude orange), small black and white photos that drift at the
 * edges, and a "Welcome" signature that draws itself. Reduced motion: everything lit, in place.
 */
import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { motion, EASE, DUR, SCRUB, MQ } from "@/lib/motion";
import { media } from "@/data/media";
import { ContourField } from "./ContourField";

const LINES = ["We are not a fan club.", "We are the people in Kenya", "who *build* with Claude,", "*ship* it on a weeknight,", "and *teach* the person beside us."];

const floats = [
  { p: media.micQuestion, cls: "left-[3%] top-[14%] w-[150px] rotate-[-3deg]", speed: -60 },
  { p: media.presenting, cls: "right-[4%] top-[8%] w-[130px] rotate-[2deg]", speed: -110 },
  { p: media.laptops, cls: "left-[6%] bottom-[10%] w-[170px] rotate-[2deg]", speed: -40 },
  { p: media.founderTalk, cls: "right-[3%] bottom-[16%] w-[160px] rotate-[-2deg]", speed: -90 },
];

export function Manifesto() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const { gsap } = motion();
    const mm = gsap.matchMedia();
    mm.add(MQ.full, () => {
      const words = el.querySelectorAll("[data-w]");
      gsap.fromTo(words, { opacity: 0.16 }, {
        opacity: 1, ease: "none", stagger: 0.12,
        scrollTrigger: { trigger: el.querySelector("[data-lines]"), start: "top 75%", end: "bottom 45%", scrub: SCRUB.scrub },
      });
      gsap.fromTo(el.querySelectorAll("[data-hot]"), { color: "#fbf7f0" }, {
        color: "#d97757", ease: "none", stagger: 0.4,
        scrollTrigger: { trigger: el.querySelector("[data-lines]"), start: "top 55%", end: "bottom 45%", scrub: SCRUB.scrub },
      });
      const sig = el.querySelector<SVGTextElement>("[data-sig]");
      if (sig) {
        gsap.fromTo(sig, { strokeDashoffset: 1100, fillOpacity: 0 }, {
          strokeDashoffset: 0, fillOpacity: 1, duration: DUR.cover * 1.6, ease: EASE.editorial,
          scrollTrigger: { trigger: sig, start: "top 88%", once: true },
        });
      }
    });
    mm.add(MQ.desktop, () => {
      el.querySelectorAll<HTMLElement>("[data-float]").forEach((f) => {
        gsap.fromTo(f, { y: 0 }, { y: Number(f.dataset.float), ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: SCRUB.scrub } });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="manifesto-title" className="cck-grain-dark relative isolate overflow-hidden bg-claude-black py-28 text-on-dark sm:py-40">
      <ContourField className="pointer-events-none absolute inset-0 !z-0 h-full w-full" stroke="var(--on-dark)" strokeOpacity={0.07} rings={18} />

      {floats.map(({ p, cls, speed }) => (
        <figure key={p.id} data-float={speed} data-ticket-avoid aria-hidden="true" className={`pointer-events-none absolute !z-0 hidden xl:block ${cls}`}>
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image src={p.src as string} alt="" fill sizes="170px" className="object-cover grayscale contrast-[1.1]" />
          </div>
          <figcaption className="mt-2 text-[10px] font-medium uppercase text-on-dark-faint">{p.caption}</figcaption>
        </figure>
      ))}

      <div className="mx-auto max-w-6xl px-5 text-center sm:px-8">
        <div className="mx-auto grid size-20 place-items-center rounded-full border border-on-dark-faint/60 text-[10px] font-medium uppercase leading-tight text-on-dark-muted">
          <span>Since<br />Jan 2026</span>
        </div>
        <p className="mt-6 text-[11px] font-medium uppercase text-on-dark-muted">Why we exist</p>
        <h2 id="manifesto-title" className="sr-only">Our manifesto</h2>
        <p data-lines className="cck-poster mt-8 text-[clamp(38px,5.4vw,86px)] leading-[0.94]">
          {LINES.map((line) => (
            <span key={line} className="block">
              {line.split(" ").map((w, i) => {
                const hot = w.startsWith("*");
                const word = w.replace(/\*/g, "");
                return (
                  <span key={i}>
                    <span data-w className={hot ? "" : undefined}>{hot ? <span data-hot className="text-claude-orange">{word}</span> : word}</span>{" "}
                  </span>
                );
              })}
            </span>
          ))}
        </p>
        <div className="mt-16 flex flex-col items-center gap-4">
          <svg viewBox="0 0 640 170" className="h-auto w-[min(76vw,380px)] overflow-visible" role="img" aria-label="Welcome, signed by the organisers">
            <text data-sig x="320" y="126" textAnchor="middle" fill="#d97757" stroke="#d97757" strokeWidth="1.4" strokeDasharray="1100"
              style={{ fontFamily: "var(--font-family-base), system-ui, sans-serif", fontWeight: 500, fontSize: 150, letterSpacing: "-4px" }}>
              Welcome
            </text>
          </svg>
          <p className="max-w-sm text-[15px] leading-relaxed text-on-dark-muted">It is the first word you will hear at every meetup, in every city.</p>
        </div>
      </div>
    </section>
  );
}
