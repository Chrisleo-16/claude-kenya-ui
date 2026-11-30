"use client";

/**
 * The 2026 season, poster style. A full-width condensed headline in Inter Tight 500, set on our
 * own low-contrast kiondo weave, over an edge-to-edge strip of real community photos: narrow
 * black and white frames around one wide frame in full colour. The strip drifts slowly on
 * scroll on desktop, swipes on phones, and stays still for reduced motion.
 */
import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { media } from "@/data/media";
import { motion, MQ, SCRUB } from "@/lib/motion";
import { LogoMark } from "@/components/layout/Logo";

const strip = [
  { photo: media.presenting, wide: false },
  { photo: media.micQuestion, wide: false },
  { photo: media.laptops, wide: false },
  { photo: media.heroCrowd, wide: true },
  { photo: media.founderTalk, wide: false },
  { photo: media.audience, wide: false },
];

export function SeasonPoster() {
  const root = useRef<HTMLElement>(null);
  const title = useRef<HTMLSpanElement>(null);

  // Fit the headline to the content width exactly, whatever the viewport.
  useLayoutEffect(() => {
    const el = title.current;
    if (!el) return;
    const fit = () => {
      const parent = el.parentElement!;
      const cs = getComputedStyle(parent);
      const box = parent.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      el.style.fontSize = "100px";
      const w = el.scrollWidth;
      if (w) el.style.fontSize = `${Math.floor((100 * box) / w * 0.99)}px`;
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el.parentElement!);
    document.fonts?.ready.then(fit);
    return () => ro.disconnect();
  }, []);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const { gsap } = motion();
    const mm = gsap.matchMedia();
    mm.add(MQ.desktop, () => {
      gsap.fromTo("[data-strip]", { xPercent: 0 }, { xPercent: -6, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: SCRUB.scrub } });
      gsap.fromTo("[data-strip-img]", { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: SCRUB.scrub } });
    });
    return () => mm.revert();
  }, []);

  const openMenu = () => window.dispatchEvent(new CustomEvent("cck:open-menu"));

  return (
    <section ref={root} aria-labelledby="season-title" className="cck-weave cck-grain relative isolate overflow-hidden pb-16 pt-8 sm:pb-24">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-10">
        <Link href="/" aria-label="Claude Community Kenya, home" className="rounded-full"><LogoMark size={40} /></Link>
        <p className="hidden text-[12px] font-medium uppercase text-ink sm:block">The 2026 season</p>
        <button type="button" onClick={openMenu} aria-label="Open the site menu" className="grid size-11 place-items-center rounded-full text-ink transition-colors hover:bg-night/5">
          <svg viewBox="0 0 28 14" className="w-7" aria-hidden="true"><path d="M2 3h24M8 11h18" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" /></svg>
        </button>
      </div>

      <h2 id="season-title" className="mx-auto mt-10 max-w-[1440px] px-5 sm:mt-14 sm:px-10">
        <span ref={title} className="cck-poster inline-block whitespace-nowrap text-[clamp(52px,13.4vw,206px)] text-ink">The 2026 season</span>
      </h2>

      <div className="mt-10 overflow-x-auto max-md:snap-x max-md:snap-mandatory sm:mt-14 md:overflow-hidden cck-rail" tabIndex={0} aria-label="Photos from the season">
        <ul data-strip className="flex gap-1.5 max-md:w-max md:w-[106%]">
          {strip.map(({ photo, wide }) => (
            <li key={photo.id} className={`relative shrink-0 overflow-hidden bg-night max-md:snap-center ${wide ? "h-[clamp(300px,36vw,540px)] max-md:w-[86vw] md:flex-[3.1]" : "h-[clamp(300px,36vw,540px)] max-md:w-[46vw] md:flex-1"}`}>
              <Image data-strip-img src={photo.src as string} alt={photo.alt} fill sizes={wide ? "(min-width: 768px) 40vw, 86vw" : "(min-width: 768px) 14vw, 46vw"} className={`object-cover ${wide ? "" : "grayscale contrast-[1.08]"}`} />
              <span className="absolute bottom-3 left-3 bg-paper-card/90 px-2 py-1 text-[11px] font-medium uppercase text-ink">{photo.caption}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mx-auto mt-10 grid max-w-[1440px] items-end gap-6 px-5 sm:px-10 md:grid-cols-[1fr_auto]">
        <div>
          <p className="text-[15px] font-medium uppercase text-ink">Shipping something that lasts</p>
          <p className="mt-2 max-w-xl text-[15px] leading-relaxed text-ink-soft">Ten months, three cities and a room of builders at every stop.<br className="hidden sm:inline" /> Meetups, Impact Labs and build days, all free and open to beginners.</p>
        </div>
        <Link href="/events" className="inline-flex h-12 w-fit items-center gap-3 rounded-full bg-ink px-7 text-[12.5px] font-medium uppercase text-paper-card transition-[transform,background-color] duration-300 [transition-timing-function:var(--ease-ui)] hover:-translate-y-0.5 hover:bg-clay-dark">
          See the season <span aria-hidden="true">→</span>
        </Link>
      </div>
    </section>
  );
}
