"use client";

/**
 * Fixed "Next meetup" ticket: bottom-left on desktop, a slim bottom bar on phones.
 * It waits until the hero buttons have scrolled away, and hides over the +254 scene and the
 * footer ([data-ticket-hide] and footer) so it never covers a caption or the footer links.
 */
import { useEffect, useRef } from "react";
import type { Event } from "@/data/types";
import { site } from "@/data/site";
import { formatDate } from "@/lib/format";

export function NextTicket({ next }: { next: Event | null }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const covers = Array.from(document.querySelectorAll("footer, [data-ticket-hide]"));
    const over = new Set<Element>();
    const update = () => {
      el.dataset.hidden = over.size > 0 || window.scrollY < window.innerHeight * 0.45 ? "true" : "false";
    };
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => (e.isIntersecting ? over.add(e.target) : over.delete(e.target)));
      update();
    }, { rootMargin: "0px 0px -40px 0px" });
    covers.forEach((c) => io.observe(c));
    window.addEventListener("scroll", update, { passive: true });
    update();
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  const when = next ? formatDate(next.startsAt, { day: "numeric", month: "short" }) : "Date to be announced";
  const where = next ? next.city : "Nairobi · Mombasa · Kisumu";
  const href = next?.lumaUrl ?? site.links.whatsapp;
  const cta = next?.lumaUrl ? "Register" : "Get the invite";

  return (
    <div
      ref={ref}
      data-hidden="true"
      className="fixed inset-x-0 bottom-0 z-40 transition-[transform,opacity] duration-300 [transition-timing-function:var(--ease-ui)] data-[hidden=true]:pointer-events-none data-[hidden=true]:translate-y-[120%] data-[hidden=true]:opacity-0 sm:inset-x-auto sm:bottom-5 sm:left-5"
    >
      <div className="flex items-stretch border-t border-ink/10 bg-paper-card shadow-[0_-10px_30px_-18px_rgba(35,32,27,0.5)] sm:overflow-hidden sm:rounded-2xl sm:border sm:shadow-[var(--shadow-lift)]">
        <div className="hidden w-2 kikoi sm:block" aria-hidden="true" />
        <div className="flex min-w-0 flex-1 items-center gap-3 px-4 py-2.5 sm:gap-4 sm:px-5 sm:py-3.5">
          <div className="min-w-0">
            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-clay">Next meetup</p>
            <p className="truncate text-[14.5px] font-semibold text-ink sm:text-base">{when}</p>
            <p className="hidden truncate text-[13px] text-ink-muted sm:block">{where}</p>
          </div>
          <span aria-hidden="true" className="hidden h-10 border-l-2 border-dashed border-sand-2 sm:block" />
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto inline-flex h-10 shrink-0 items-center rounded-full bg-ink px-4 text-sm font-semibold text-paper-card transition-colors duration-200 hover:bg-claude-black"
          >
            {cta}
            <span className="sr-only"> for the next meetup (opens in a new tab)</span>
          </a>
        </div>
      </div>
    </div>
  );
}
