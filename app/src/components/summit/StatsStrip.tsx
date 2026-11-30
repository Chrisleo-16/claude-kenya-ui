"use client";

/**
 * Stats strip: verified figures from the live site that count up once when first seen.
 * The server renders the final numbers, so no-JS and reduced-motion readers see them as is.
 */
import { useEffect, useRef } from "react";

export type StatItem = { value: number; suffix?: string; label: string; source: string };

export function StatsStrip({ stats }: { stats: StatItem[] }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const nums = Array.from(el.querySelectorAll<HTMLElement>("[data-count]"));
    nums.forEach((n) => (n.textContent = "0"));
    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const dur = 1200;
        // Reveal ease, cubic-bezier(.16,1,.3,1), approximated with an exponential ease-out.
        const ease = (t: number) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * t));
        const tick = (now: number) => {
          const t = Math.min(1, (now - t0) / dur);
          nums.forEach((n) => (n.textContent = String(Math.round(Number(n.dataset.count) * ease(t)))));
          if (t < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      nums.forEach((n) => (n.textContent = n.dataset.count ?? ""));
    };
  }, []);

  return (
    <section aria-label="The community in numbers" className="border-y border-sand-2 bg-paper-card">
      <div ref={root} className="mx-auto grid max-w-7xl grid-cols-2 divide-sand-2 px-5 sm:px-8 lg:grid-cols-4 lg:divide-x">
        {stats.map((s) => (
          <div key={s.label} className="py-9 lg:px-8 lg:first:pl-0">
            <p className="font-display text-[clamp(48px,6vw,88px)] leading-none tracking-[-0.04em] text-ink tabular-nums">
              <span data-count={s.value}>{s.value}</span>
              {s.suffix && <span className="text-clay">{s.suffix}</span>}
            </p>
            <p className="mt-3 text-[15px] font-medium text-ink-soft">{s.label}</p>
            <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-ink-muted">{s.source}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
