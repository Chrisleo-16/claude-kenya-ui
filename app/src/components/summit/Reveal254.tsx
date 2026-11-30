"use client";

/**
 * The +254 reveal: giant numerals cut out of a paper sheet, with a real photo behind them.
 * On scroll the numerals scale open until the photo fills the screen (cover ease, scrubbed).
 * Reduced motion: no pin and no scrub; the still photo shows with +254 as a caption.
 */
import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { motion, EASE, MQ } from "@/lib/motion";
import { media } from "@/data/media";

export function Reveal254() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const { gsap } = motion();
    const mm = gsap.matchMedia();
    mm.add(MQ.full, () => {
      const tl = gsap.timeline({
        defaults: { ease: EASE.cover },
        scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: 0.6 },
      });
      tl.fromTo("[data-254-type]", { scale: 1 }, { scale: 34, svgOrigin: "600 400", duration: 1 })
        .to("[data-254-sheet]", { opacity: 0, duration: 0.25 }, 0.72)
        .fromTo("[data-254-photo]", { scale: 1.15 }, { scale: 1, duration: 1, ease: EASE.reveal }, 0)
        .fromTo("[data-254-caption]", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.2, ease: EASE.reveal }, 0.8);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} data-ticket-hide aria-labelledby="r254-title" className="relative h-[260vh] bg-paper motion-reduce:h-auto">
      <div className="sticky top-0 h-dvh overflow-hidden motion-reduce:relative motion-reduce:h-[80vh]">
        <div data-254-photo className="absolute inset-0">
          <Image src={media.crowdNairobi.src!} alt={media.crowdNairobi.alt} fill sizes="100vw" className="object-cover" />
        </div>

        <svg data-254-sheet aria-hidden="true" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full motion-reduce:hidden">
          <defs>
            <mask id="cck-254-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1200" height="800">
              <rect width="1200" height="800" fill="#fff" />
              <g data-254-type>
                <text x="600" y="400" textAnchor="middle" dominantBaseline="central" style={{ fontFamily: "var(--font-family-base), system-ui, sans-serif", fontWeight: 500 }} fontSize="430" letterSpacing="-24" fill="#000">254</text>
              </g>
            </mask>
          </defs>
          <rect width="1200" height="800" fill="var(--paper)" mask="url(#cck-254-mask)" />
        </svg>

        <div data-254-caption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-claude-black/80 via-claude-black/35 to-transparent px-5 pb-10 pt-24 text-on-dark sm:px-10 sm:pb-14">
          <div className="mx-auto max-w-7xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-on-dark-soft">
              <span className="font-display text-4xl normal-case tracking-tight text-on-dark sm:text-5xl">+254</span>
              <span className="ml-3 align-middle">{media.crowdNairobi.caption}</span>
            </p>
            <h2 id="r254-title" className="mt-3 max-w-3xl font-display text-4xl leading-[1.02] sm:text-6xl">One country code. Every builder who turns up.</h2>
          </div>
        </div>
      </div>
    </section>
  );
}
