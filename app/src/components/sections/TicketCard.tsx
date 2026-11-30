import Link from "next/link";
import type { Event } from "@/data/types";
import { site } from "@/data/site";
import { formatDate } from "@/lib/format";
import { Clawd } from "@/components/ui/Clawd";

/**
 * Ticket-style next-event card (direction from Claude Community India, built from scratch):
 * an ink header band, a perforated tear line with side notches, a beadwork "barcode" stub,
 * and Clawd peeking over the top edge. Falls back gracefully when nothing is scheduled.
 * TODO(luma): `next` comes from getUpcomingEvents(); registration goes to event.lumaUrl.
 */
export function TicketCard({ next, last, serial }: { next: Event | null; last: Event; serial: number }) {
  const time = next ? new Date(next.startsAt).toLocaleTimeString("en-KE", { hour: "numeric", minute: "2-digit", timeZone: "Africa/Nairobi" }) : null;
  const beads = ["bg-clay", "bg-ink", "bg-clay-light", "bg-ink", "bg-clay", "bg-paper-alt", "bg-ink", "bg-clay", "bg-clay-light", "bg-ink", "bg-clay", "bg-ink", "bg-clay-light", "bg-clay", "bg-ink", "bg-paper-alt", "bg-clay", "bg-ink"];
  return (
    <div className="relative pt-11">
      {/* Clawd sits behind the card, so the card edge hides his legs: he peeks over the top. */}
      <Clawd className="absolute right-10 top-0 z-0 w-[78px] drop-shadow-[0_6px_0_rgba(35,32,27,0.12)] transition-transform duration-500 hover:-translate-y-1 sm:right-12 sm:w-[86px]" />
      <article aria-labelledby="ticket-title" className="relative z-10 rounded-[1.25rem] bg-paper-card shadow-[0_30px_60px_-30px_rgba(35,32,27,0.45),0_0_0_1px_rgba(35,32,27,0.06)]">
        <header className="flex items-center justify-between rounded-t-[1.25rem] bg-ink px-5 py-3 font-mono text-[11px] uppercase tracking-[0.22em] text-on-dark">
          <span className="flex items-center gap-2"><span aria-hidden="true" className="ping relative size-2 rounded-full bg-claude-orange" />Next event</span>
          <span className="text-on-dark-muted">Admit one</span>
        </header>
        <div className="px-5 pb-5 pt-5 sm:px-6">
          {next ? (
            <>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-clay">{formatDate(next.startsAt, { weekday: "short", day: "numeric", month: "short" })} · {time}</p>
              <h2 id="ticket-title" className="mt-2 text-[1.8rem] leading-[1.05] text-ink">{next.title}</h2>
              <p className="mt-1.5 text-[15px] text-ink-soft">{next.venue}, {next.city}</p>
            </>
          ) : (
            <>
              <p className="font-mono text-xs uppercase tracking-[0.16em] text-clay">Date coming soon</p>
              <h2 id="ticket-title" className="mt-2 font-display text-[1.9rem] italic leading-[1.02] text-ink">Tutaonana hivi karibuni.</h2>
              <p className="mt-1.5 text-[15px] text-ink-soft">The next meetup is being planned. Get the invite first.</p>
            </>
          )}
        </div>
        {/* Perforation with side notches cut in the page colour */}
        <div aria-hidden="true" className="relative h-5">
          <span className="absolute -left-2.5 top-0 size-5 rounded-full bg-paper shadow-[inset_-1px_0_0_rgba(35,32,27,0.06)]" />
          <span className="absolute -right-2.5 top-0 size-5 rounded-full bg-paper shadow-[inset_1px_0_0_rgba(35,32,27,0.06)]" />
          <span className="absolute inset-x-5 top-1/2 border-t-2 border-dashed border-sand-2" />
        </div>
        <div className="flex items-center gap-4 px-5 pb-5 pt-3 sm:px-6">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-semibold text-ink">Free entry<span className="hidden font-normal text-ink-muted sm:inline"> · beginners welcome</span></p>
            <div aria-hidden="true" className="mt-2 flex h-4 items-end gap-[3px]">
              {beads.map((b, i) => <span key={i} className={`${b} ${i > 11 ? "hidden sm:block" : "block"} w-[5px] rounded-full`} style={{ height: `${55 + ((i * 37) % 45)}%` }} />)}
              <span className="ml-2 whitespace-nowrap font-mono text-[10px] tracking-[0.2em] text-ink-muted">CCK-{String(serial).padStart(3, "0")}</span>
            </div>
          </div>
          <a
            href={next?.lumaUrl ?? site.links.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-clay px-5 text-sm font-semibold text-paper-card shadow-[0_10px_24px_-12px_rgba(168,78,45,0.8)] hover:bg-clay-dark"
          >
            {next ? "Register" : "Get the invite"}
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
        </div>
        <p className="rounded-b-[1.25rem] border-t border-sand-2/70 bg-paper-alt/60 px-5 py-2.5 text-xs text-ink-muted sm:px-6">
          Last stop: <Link href={`/events/${last.slug}`} className="font-semibold text-ink underline-offset-2 hover:underline">{last.title}</Link>, {formatDate(last.startsAt, { day: "numeric", month: "short" })}
        </p>
      </article>
    </div>
  );
}
