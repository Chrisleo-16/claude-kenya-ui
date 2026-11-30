import type { Event } from "@/data/types";
import { cn, formatDate } from "@/lib/format";

/**
 * Event cover in the style of the live site's clay posters (and Luma tiles): city name in the
 * display face, kind, date, and a beadwork edge. Used until a real event photo is uploaded.
 * TODO(r2): when event.cover.src is set, render <Photo> instead (see EventCard).
 */
export function EventPoster({ event, className, size = "md", showDate = true }: { event: Event; className?: string; size?: "sm" | "md" | "lg"; showDate?: boolean }) {
  const tone = event.city === "Mombasa" ? "ink" : event.city === "Kisumu" ? "sand" : "clay";
  const bg = { clay: "bg-clay text-paper-card", ink: "bg-ink text-on-dark", sand: "bg-clay-light text-ink" }[tone];
  const beads = Array.from({ length: 14 }, (_, i) => i);
  return (
    <div role="img" aria-label={`${event.title} poster`} className={cn("relative isolate flex flex-col justify-between overflow-hidden p-5", bg, className)}>
      <svg aria-hidden="true" viewBox="0 0 200 200" className="absolute -right-14 -top-14 -z-10 size-56 opacity-25">
        {[30, 48, 66, 84].map((r, k) =>
          beads.map((i) => {
            const a = (i / 14) * Math.PI * 2 + k * 0.2;
            return <circle key={`${k}-${i}`} cx={100 + Math.cos(a) * r} cy={100 + Math.sin(a) * r} r={k % 2 ? 4 : 3} fill="currentColor" />;
          }),
        )}
      </svg>
      <p className="font-mono text-[10px] uppercase tracking-[0.22em] opacity-85">Claude Community · {event.kind}</p>
      <div>
        <p className={cn("font-display italic leading-[0.9]", size === "lg" ? "text-7xl" : size === "sm" ? "text-3xl" : "text-5xl")}>{event.city}</p>
        {showDate && <p className="mt-2 text-sm font-medium opacity-90">{formatDate(event.startsAt, { day: "numeric", month: "long", year: "numeric" })}</p>}
      </div>
      <div aria-hidden="true" className="kanga-strip absolute inset-x-0 bottom-0 h-2.5 opacity-90" />
    </div>
  );
}
