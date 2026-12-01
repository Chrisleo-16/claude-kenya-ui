"use client";

import { useState, useSyncExternalStore } from "react";
import type { MemberEvent, RsvpState } from "@/data/member-home";
import { cn } from "@/lib/format";
import { DashIcon } from "../DashIcons";
import { Badge, btn, Panel, PanelHead } from "./primitives";
import { useNewMemberDemo } from "./useDemo";

const TZ = "Africa/Nairobi";
const DAY = 86_400_000;
/** Calendar day key in Africa/Nairobi, for example "2026-12-03". */
const dayKey = (t: number) => new Date(t).toLocaleDateString("en-CA", { timeZone: TZ });
const fmt = (t: number, o: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { timeZone: TZ, ...o }).format(t);
const time = (iso: string) => new Date(iso).toLocaleTimeString("en-KE", { hour: "numeric", minute: "2-digit", timeZone: TZ });

/** Monday 00:00 in Nairobi of the week that contains t. Nairobi has no daylight saving, so +3h is fixed. */
function weekStart(t: number) {
  const local = new Date(t + 3 * 3_600_000);
  const dow = (local.getUTCDay() + 6) % 7;
  const midnight = Date.UTC(local.getUTCFullYear(), local.getUTCMonth(), local.getUTCDate()) - 3 * 3_600_000;
  return midnight - dow * DAY;
}

const subscribe = (cb: () => void) => { const t = setInterval(cb, 60_000); return () => clearInterval(t); };
const today = () => dayKey(Date.now());

const rsvpCopy: Record<RsvpState, { badge: string | null; action: string }> = {
  going: { badge: "Going", action: "View ticket" },
  waitlist: { badge: "Waitlist", action: "View" },
  invited: { badge: "Invited", action: "Register" },
  none: { badge: null, action: "Register" },
};

/** Upcoming Luma events as a week strip plus agenda, after Heyrico's calendar and Omni's meetings card. */
export function EventsAgenda({ events }: { events: MemberEvent[] }) {
  const empty = useNewMemberDemo();
  const todayKey = useSyncExternalStore(subscribe, today, () => null);
  const first = Date.parse(events[0]?.startsAt ?? "2026-12-01T09:00:00+03:00");
  const [start, setStart] = useState(() => weekStart(first));
  const [picked, setPicked] = useState<string | null>(null);

  const days = Array.from({ length: 7 }, (_, i) => start + i * DAY);
  const byDay = new Map<string, MemberEvent[]>();
  for (const e of events) {
    const k = dayKey(Date.parse(e.startsAt));
    byDay.set(k, [...(byDay.get(k) ?? []), e]);
  }
  const list = empty ? [] : picked ? byDay.get(picked) ?? [] : events;
  const range = `${fmt(days[0], { day: "numeric", month: "short" })} to ${fmt(days[6], { day: "numeric", month: "short" })}`;

  return (
    <Panel aria-labelledby="events-h" id="events" className="scroll-mt-20">
      <PanelHead id="events-h" title="Upcoming events">
        <span className="hidden text-[12px] text-ink-muted sm:inline">{range}</span>
        <button type="button" onClick={() => { setStart(start - 7 * DAY); setPicked(null); }} aria-label="Previous week" className="grid size-7 place-items-center rounded-[6px] text-ink-muted hover:bg-[var(--dash-hover)] hover:text-ink"><DashIcon name="back" className="size-3.5" /></button>
        <button type="button" onClick={() => { setStart(start + 7 * DAY); setPicked(null); }} aria-label="Next week" className="grid size-7 place-items-center rounded-[6px] text-ink-muted hover:bg-[var(--dash-hover)] hover:text-ink"><DashIcon name="arrow" className="size-3.5" /></button>
      </PanelHead>

      <div role="group" aria-label={`Week of ${range}`} className="grid grid-cols-7 gap-1 border-b border-[var(--dash-line)] p-2">
        {days.map((d) => {
          const k = dayKey(d);
          const count = empty ? 0 : byDay.get(k)?.length ?? 0;
          const sel = picked === k;
          const isToday = todayKey === k;
          return (
            <button
              key={k}
              type="button"
              aria-pressed={sel}
              aria-label={`${fmt(d, { weekday: "long", day: "numeric", month: "long" })}${count ? `, ${count} event${count > 1 ? "s" : ""}` : ", no events"}${isToday ? ", today" : ""}`}
              onClick={() => setPicked(sel ? null : k)}
              className={cn(
                "flex h-[58px] flex-col items-center justify-center gap-0.5 rounded-[6px] transition-colors",
                sel ? "bg-[var(--dash-hover)] ring-1 ring-ink-faint" : "hover:bg-[var(--dash-hover)]",
              )}
            >
              <span className="text-[11px] text-ink-muted">{fmt(d, { weekday: "short" })}</span>
              <span className={cn("grid size-6 place-items-center rounded-full text-[13px]", isToday ? "bg-ink font-medium text-paper" : count ? "font-medium text-ink" : "text-ink-soft")}>{fmt(d, { day: "numeric" })}</span>
              <span aria-hidden="true" className={cn("h-1 w-1 rounded-full", count ? "bg-ink-soft" : "bg-transparent")} />
            </button>
          );
        })}
      </div>

      {list.length === 0 ? (
        <div className="px-4 py-8 text-center">
          <p className="text-[13px] font-medium text-ink">{empty ? "You have not registered for an event yet" : "Nothing on this day"}</p>
          <p className="mt-1 text-[12.5px] text-ink-muted">{empty ? "Meetups run in Nairobi, Mombasa and Kisumu every month." : "Pick another day, or clear the filter to see everything coming up."}</p>
          <div className="mt-3 flex justify-center gap-2">
            {picked && <button type="button" onClick={() => setPicked(null)} className={cn(btn.base, btn.quiet)}>Show all</button>}
            {empty && <a href="https://luma.com/claudecommunity" target="_blank" rel="noopener noreferrer" className={cn(btn.base, btn.quiet)}>Browse on Luma<span className="sr-only"> (opens in a new tab)</span></a>}
          </div>
        </div>
      ) : (
        <ul className="divide-y divide-[var(--dash-line)]">
          {list.map((e) => {
            const s = Date.parse(e.startsAt);
            const r = rsvpCopy[e.rsvp];
            return (
              <li key={e.id} className="flex items-center gap-3 px-4 py-3">
                <div className="grid w-11 shrink-0 text-center leading-tight">
                  <span className="text-[11px] uppercase text-ink-muted">{fmt(s, { weekday: "short" })}</span>
                  <span className="text-[17px] font-medium text-ink">{fmt(s, { day: "numeric" })}</span>
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13.5px] font-medium text-ink"><a href={e.url} target="_blank" rel="noopener noreferrer" className="hover:underline sm:no-underline">{e.title}<span className="sr-only"> on Luma (opens in a new tab)</span></a></p>
                  <p className="truncate text-[12.5px] text-ink-muted">{e.city} · {e.venue} · {time(e.startsAt)} to {time(e.endsAt)} EAT</p>
                </div>
                <span className="hidden sm:inline-flex"><Badge tone="outline">{e.kind}</Badge></span>
                {r.badge && <Badge tone={e.rsvp === "going" ? "strong" : "muted"}>{e.rsvp === "going" && <span aria-hidden="true" className="size-1.5 rounded-full bg-current" />}{r.badge}</Badge>}
                <span className="hidden sm:contents"><a href={e.url} target="_blank" rel="noopener noreferrer" className={cn(btn.base, btn.quiet)}>{r.action}<span className="sr-only"> for {e.title} on Luma (opens in a new tab)</span></a></span>
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}
