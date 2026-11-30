"use client";

/**
 * The +254 reveal, in the touch of the FIFA New York New Jersey site: "254" and the three city
 * names are cut out of a flat paper sheet in Inter Tight capitals, so a real photo shows
 * through the letters. On scroll the cut-out scales open until the photo fills the screen
 * (cover ease, scrubbed). The sheet is sized with "meet" and bleeds past its box, so the
 * numerals fit the width on phones too, then a centred poster interlude follows on paper.
 * Reduced motion: no pin and no scrub; the still photo shows with the caption, then the interlude.
 */
import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { motion, EASE, MQ } from "@/lib/motion";
import { media } from "@/data/media";

const POSTER = { fontFamily: "var(--font-family-poster), var(--font-family-base), sans-serif", fontWeight: 500 } as const;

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
        scrollTrigger: { trigger: el.querySelector("[data-254-pin]"), start: "top top", end: "bottom bottom", scrub: 0.6 },
      });
      tl.fromTo("[data-254-type]", { scale: 1 }, { scale: 30, svgOrigin: "600 330", duration: 1 })
        .to("[data-254-cities]", { opacity: 0, duration: 0.2 }, 0)
        .to("[data-254-sheet]", { opacity: 0, duration: 0.25 }, 0.72)
        .fromTo("[data-254-photo]", { scale: 1.18 }, { scale: 1, duration: 1, ease: EASE.reveal }, 0)
        .fromTo("[data-254-caption]", { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.2, ease: EASE.reveal }, 0.8);
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} aria-labelledby="r254-title" className="bg-paper">
      <div data-254-pin data-ticket-hide className="relative h-[260vh] motion-reduce:h-auto">
        <div className="sticky top-0 h-dvh overflow-hidden motion-reduce:relative motion-reduce:h-[80vh]">
          <div data-254-photo className="absolute inset-0">
            <Image src={media.crowdNairobi.src!} alt={media.crowdNairobi.alt} fill sizes="100vw" className="object-cover saturate-[1.1]" />
          </div>

          <svg data-254-sheet aria-hidden="true" viewBox="0 0 1200 800" preserveAspectRatio="xMidYMid meet" overflow="visible" className="absolute inset-0 h-full w-full motion-reduce:hidden">
            <defs>
              <mask id="cck-254-mask" maskUnits="userSpaceOnUse" x="-3000" y="-3000" width="7200" height="6800">
                <rect x="-3000" y="-3000" width="7200" height="6800" fill="#fff" />
                <g data-254-type>
                  <text x="600" y="330" textAnchor="middle" dominantBaseline="central" style={POSTER} fontSize="470" letterSpacing="-30" fill="#000">254</text>
                </g>
                <g data-254-cities>
                  <text x="600" y="640" textAnchor="middle" dominantBaseline="central" style={POSTER} fontSize="82" letterSpacing="-3" fill="#000">NAIROBI MOMBASA KISUMU</text>
                </g>
              </mask>
            </defs>
            <rect x="-3000" y="-3000" width="7200" height="6800" fill="var(--paper)" mask="url(#cck-254-mask)" />
            <text x="600" y="92" textAnchor="middle" fontSize="15" fill="var(--ink-soft)" style={{ fontFamily: "var(--font-family-base)", fontWeight: 500, letterSpacing: "0.5px" }}>KENYA · COUNTRY CODE +254</text>
          </svg>

          <div data-254-caption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-claude-black/80 via-claude-black/35 to-transparent px-5 pb-10 pt-24 text-on-dark sm:px-10 sm:pb-14">
            <div className="mx-auto flex max-w-7xl flex-wrap items-end justify-between gap-4">
              <p className="cck-poster text-[clamp(64px,9vw,150px)]">+254</p>
              <p className="text-[12px] font-medium uppercase text-on-dark-soft">{media.crowdNairobi.caption}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Interlude: a centred poster headline on paper, as on the FIFA host-city page. */}
      <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:py-32">
        <h2 id="r254-title" className="cck-poster text-[clamp(44px,6.6vw,104px)] text-ink">Home of Kenya&apos;s<br />Claude builders</h2>
        <p className="mx-auto mt-6 max-w-lg text-[15.5px] leading-relaxed text-ink-soft">One country code and every builder who turns up. From a first meetup of thirty developers in Nairobi to a career talk in Mombasa, the rooms keep growing.</p>
      </div>
    </section>
  );
}
