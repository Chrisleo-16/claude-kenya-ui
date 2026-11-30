"use client";

/**
 * Home hero, rebuilt from scratch after the FIFA World Cup 26 New York New Jersey hero
 * (study notes: notes/fifa-hero-study.md; no code, assets or paths reused).
 *
 * The mark: a Clawd silhouette, a heavy "KE" (Unbounded Black) and "NBO KSM MBA" (Anton) spanning
 * the same width below. One looping Nairobi video plays through every shape: a CSS clip-path that
 * points at an objectBoundingBox SVG clipPath, so the cut-out follows the box at any size.
 *
 * Scroll, as on the reference:
 * 1. One screen of scroll shrinks the mark (power1.out, tied to the scroll position) and flies it
 *    into the navbar logo, then hands over to it (the navbar logo stays hidden until the mark lands).
 * 2. Full-bleed city panels (Nairobi, Mombasa, Kisumu) stick at 20vh with 80vh height. Each one
 *    rises and slides over the last.
 * 3. A 25vh spacer, then the stack lets go and the next section scrolls up.
 * Reduced motion: no fixed mark, no shrink, no sticky panels; the poster shows still and the
 * panels are plain stacked images.
 */
import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import { motion, MQ } from "@/lib/motion";
import { heroPanels, heroVideo } from "@/data/media";
import { CLAWD_BODY } from "@/components/ui/Clawd";
import { KE_MARK, type KeMarkLayout } from "./keMarkGeometry";
import { ClawdEngineer, ClawdFishing, ClawdSkiing } from "@/components/clawd/poses";

/**
 * One Clawd per city panel, standing in the photo away from the label and from faces, with a soft
 * contact shadow and a light tone match (the Kisumu photo is black and white).
 */
const PANEL_CLAWD: Record<string, { Pose: typeof ClawdEngineer; place: string; tone: string; shadow: string }> = {
  NBO: { Pose: ClawdEngineer, place: "right-[7%] w-[clamp(124px,15vw,250px)]", tone: "saturate-[.88] brightness-[1.03]", shadow: "bg-black/35" },
  MBA: { Pose: ClawdSkiing, place: "right-[6%] w-[clamp(150px,18vw,290px)]", tone: "saturate-[.92]", shadow: "bg-black/15" },
  KSM: { Pose: ClawdFishing, place: "left-[36%] w-[clamp(136px,16vw,270px)]", tone: "grayscale-[.55] contrast-[1.05] brightness-[.95]", shadow: "bg-black/40" },
};


/** Wide layout from 640px up; phones get the stacked mark, as on the reference. */
const LAYOUTS: { id: KeMarkLayout; mq: string; cls: string; width: string }[] = [
  { id: "wide", mq: "(min-width: 640px)", cls: "hidden sm:block", width: "min(94vw, calc((100svh - 220px) * R))" },
  { id: "tall", mq: "(max-width: 639.98px)", cls: "sm:hidden", width: "min(86vw, calc((100svh - 230px) * R))" },
];

function ClipShape({ id }: { id: KeMarkLayout }) {
  const g = KE_MARK[id];
  return (
    <clipPath id={`ke-mark-${id}`} clipPathUnits="objectBoundingBox" transform={`scale(${1 / g.width} ${1 / g.height})`}>
      <path clipRule="evenodd" transform={g.clawd} d={CLAWD_BODY} />
      <path d={g.ke} />
      <path d={g.codes} />
    </clipPath>
  );
}

function HeroVideo() {
  return (
    <video
      className="absolute inset-0 h-full w-full object-cover object-[50%_30%] brightness-[1.1] saturate-[1.15]"
      poster={heroVideo.poster}
      muted
      loop
      playsInline
      preload="metadata"
      aria-hidden="true"
      tabIndex={-1}
    >
      <source src={heroVideo.webm} type="video/webm" />
      <source src={heroVideo.mp4} type="video/mp4" />
    </video>
  );
}

export function KeHero() {
  const root = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const el = root.current;
    if (!el) return;
    const layer = el.querySelector<HTMLElement>("[data-ke-layer]");
    if (!layer) return;
    const { gsap } = motion();
    const mm = gsap.matchMedia();

    LAYOUTS.forEach(({ id, mq }) => {
      mm.add(`${MQ.full} and ${mq}`, () => {
        const mark = el.querySelector<HTMLElement>(`[data-ke-mark="${id}"]`);
        if (!mark) return;
        // Only the visible layout's video plays.
        const video = mark.querySelector("video");
        const play = () => video?.play().catch(() => undefined);
        play();

        // Start box: where CSS lays the mark out (offsets ignore our transforms).
        // End box: the navbar logo once the header has stuck to the top of the screen.
        const geo = () => {
          const lr = layer.getBoundingClientRect();
          const left = lr.left + mark.offsetLeft;
          const top = lr.top + mark.offsetTop;
          const logo = document.querySelector<HTMLElement>("[data-site-logo]");
          const head = document.querySelector<HTMLElement>("[data-site-header]");
          if (!logo || !head || !mark.offsetHeight) return { x: 0, y: -top, s: 0.1 };
          const g = logo.getBoundingClientRect();
          const h = head.getBoundingClientRect();
          return { x: g.left - left, y: g.top - h.top - top, s: g.height / mark.offsetHeight };
        };

        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            start: 0,
            end: () => window.innerHeight,
            scrub: true,
            invalidateOnRefresh: true,
            onLeave: () => video?.pause(),
            onEnterBack: play,
          },
        });
        tl.fromTo(
          mark,
          { x: 0, y: 0, scale: 1, transformOrigin: "0 0" },
          { x: () => geo().x, y: () => geo().y, scale: () => geo().s, ease: "power1.out", duration: 1 },
          0,
        ).to(mark, { autoAlpha: 0, duration: 0.14 }, 0.86);
        // As on the reference, the big mark is the logo: the navbar logo stays hidden until it lands.
        const logo = document.querySelector("[data-site-logo]");
        if (logo) tl.fromTo(logo, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.14 }, 0.86);
      });
    });

    // Each panel's Clawd rises and fades in as its panel arrives; scrubbed, so it reverses on the way up.
    mm.add(MQ.full, () => {
      const wrap = el.querySelector<HTMLElement>("[data-ke-panels]");
      if (!wrap) return;
      el.querySelectorAll<HTMLElement>("[data-panel-clawd]").forEach((fig, i) => {
        const panel = fig.closest("figure");
        if (!panel) return;
        // Where this panel pins: its place in the stack (sticky offsets ignored).
        const pinAt = () => {
          let top = 0;
          for (let e: HTMLElement | null = wrap; e; e = e.offsetParent as HTMLElement | null) top += e.offsetTop;
          const gap = parseFloat(getComputedStyle(panel).marginBottom) || 0;
          return top + parseFloat(getComputedStyle(wrap).paddingTop) + i * (panel.offsetHeight + gap) - parseFloat(getComputedStyle(panel).top);
        };
        gsap.fromTo(
          fig,
          { y: 28, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            ease: "power2.out",
            scrollTrigger: { start: () => pinAt() - window.innerHeight * 0.4, end: () => pinAt() - window.innerHeight * 0.05, scrub: true, invalidateOnRefresh: true },
          },
        );
      });
    });

    // Hand-off into the county maps: the last panel steps back (scales down, rounds, dims) as it lets go,
    // so the county section comes up over a receding card rather than a hard edge.
    mm.add(MQ.full, () => {
      const wrap = el.querySelector<HTMLElement>("[data-ke-panels]");
      const figs = wrap?.querySelectorAll<HTMLElement>(":scope > figure");
      const last = figs?.[figs.length - 1];
      if (!wrap || !last) return;
      const wrapEnd = () => wrap.getBoundingClientRect().bottom + window.scrollY;
      const earlier = Array.from(figs!).slice(0, -1);
      const tl = gsap.timeline({
        defaults: { ease: "power1.in" },
        scrollTrigger: { start: () => wrapEnd() - window.innerHeight * 1.14, end: () => wrapEnd() - window.innerHeight * 0.3, scrub: 0.4, invalidateOnRefresh: true },
      });
      // The panels under the last one are fully covered by now; hide them so nothing shows round the shrinking card.
      tl.set(earlier, { autoAlpha: 0 }, 0.001)
        .fromTo(last, { scale: 1, borderRadius: 0, filter: "brightness(1)" }, { scale: 0.9, borderRadius: 28, filter: "brightness(0.45)", transformOrigin: "50% 35%", duration: 1 }, 0);
    });

    mm.add(MQ.reduced, () => {
      el.querySelectorAll("video").forEach((v) => v.pause());
    });

    return () => mm.revert();
  }, []);

  return (
    <section ref={root} data-ke-hero data-ticket-hide aria-labelledby="ke-hero-title" className="relative bg-paper">
      <h1 id="ke-hero-title" className="sr-only">Claude Community Kenya: Claude builders in Nairobi, Kisumu and Mombasa</h1>

      {/* The clip shapes, in mark units, scaled into the 0 to 1 box of whatever they clip. */}
      <svg aria-hidden="true" width="0" height="0" className="absolute">
        <defs>
          {LAYOUTS.map((l) => (
            <ClipShape key={l.id} id={l.id} />
          ))}
        </defs>
      </svg>

      {/* One screen under the header holds the big mark, as on the reference. */}
      <div className="relative h-[calc(100svh-110px)] motion-reduce:h-auto">
        <div
          data-ke-layer
          className="pointer-events-none fixed inset-x-0 bottom-0 top-[110px] z-[60] flex items-center justify-center motion-reduce:relative motion-reduce:inset-auto motion-reduce:z-auto motion-reduce:py-16"
        >
          {LAYOUTS.map((l) => {
            const g = KE_MARK[l.id];
            return (
              <div
                key={l.id}
                data-ke-mark={l.id}
                aria-hidden="true"
                className={`relative will-change-transform ${l.cls}`}
                style={{ aspectRatio: `${g.width} / ${g.height}`, width: l.width.replace("R", (g.width / g.height).toFixed(4)) }}
              >
                <div className="absolute inset-0 bg-ink" style={{ clipPath: `url(#ke-mark-${l.id})`, WebkitClipPath: `url(#ke-mark-${l.id})` }}>
                  <HeroVideo />
                  {/* Lifts the darker city floor a little on the dark theme, so the codes stay readable. */}
                  <div className="absolute inset-0 hidden bg-gradient-to-b from-transparent via-transparent to-[#f0c9a8]/55 mix-blend-screen dark:block" />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* City panels: each sticks at 20svh and slides over the one before it. Each is 12px shorter than the rest of the screen, with a 12px margin after it, so its bottom edge, label and credit stay in view with a little gap below. */}
      <div data-ke-panels className="relative pt-[20svh] after:block after:h-[16vh] after:content-[''] motion-reduce:pt-0 motion-reduce:after:hidden">
        {heroPanels.map((p, i) => (
          <figure key={p.code} className="sticky top-[20svh] mb-3 h-[calc(80svh-12px)] overflow-hidden bg-night motion-reduce:static motion-reduce:mb-0 motion-reduce:h-[60vh]">
            <Image src={p.src} alt={p.alt} fill sizes="100vw" priority={i === 0} className="object-cover" />
            {PANEL_CLAWD[p.code] && (() => {
              const c = PANEL_CLAWD[p.code];
              return (
                <div data-panel-clawd className={`pointer-events-none absolute bottom-[max(15%,104px)] ${c.place}`}>
                  <div aria-hidden="true" className={`absolute -bottom-[6%] left-[4%] right-[10%] h-[16%] rounded-[50%] blur-[5px] ${c.shadow}`} />
                  <c.Pose className={`relative block h-auto w-full drop-shadow-[0_2px_3px_rgba(0,0,0,.25)] ${c.tone}`} />
                </div>
              );
            })()}
            <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 bg-gradient-to-t from-claude-black/70 via-claude-black/25 to-transparent px-5 pb-6 pt-20 text-on-dark sm:px-10 sm:pb-8">
              <span className="flex items-baseline gap-3">
                <span className="cck-poster text-[clamp(40px,6vw,88px)] leading-none">{p.code}</span>
                <span className="text-[13px] font-medium uppercase tracking-[0.14em] text-on-dark-soft">{p.place}</span>
              </span>
              <span className="text-[11px] text-on-dark-soft">
                Photo: {p.credit}, <a href={p.source} className="pointer-events-auto underline underline-offset-2" target="_blank" rel="noreferrer">{p.host ?? "Pexels"}</a>
                {p.licenceShort && <>, <a href="https://creativecommons.org/licenses/by-sa/4.0/" className="pointer-events-auto underline underline-offset-2" target="_blank" rel="noreferrer">{p.licenceShort}</a></>}
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
