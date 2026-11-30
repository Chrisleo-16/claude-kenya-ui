"use client";

import { useSyncExternalStore } from "react";
import { cn } from "@/lib/format";

const subscribe = (cb: () => void) => {
  const t = setInterval(cb, 30_000);
  return () => clearInterval(t);
};
const minuteNow = () => Math.floor(Date.now() / 60_000);

/** Relative, time-aware status ("Starts in 2 days", "Live now", "Ended yesterday") that never goes stale like a hard-coded "Tonight". */
export function useTimeStatus(startsAt: string, endsAt: string) {
  const minute = useSyncExternalStore(subscribe, minuteNow, () => null);
  if (minute === null) return null;
  const now = minute * 60_000;
  const s = Date.parse(startsAt);
  const e = Date.parse(endsAt);
  const day = 86_400_000;
  const fmtTime = (t: number) => new Date(t).toLocaleTimeString("en-KE", { hour: "numeric", minute: "2-digit", timeZone: "Africa/Nairobi" });
  const sameDay = (a: number, b: number) => new Date(a).toLocaleDateString("en-KE", { timeZone: "Africa/Nairobi" }) === new Date(b).toLocaleDateString("en-KE", { timeZone: "Africa/Nairobi" });
  if (now < s) {
    const diff = s - now;
    if (sameDay(now, s)) return { tone: "soon" as const, label: diff < 3_600_000 ? `Starts in ${Math.max(1, Math.round(diff / 60_000))} minutes` : `Today at ${fmtTime(s)}` };
    if (sameDay(now + day, s)) return { tone: "soon" as const, label: `Tomorrow at ${fmtTime(s)}` };
    return { tone: "upcoming" as const, label: `In ${Math.ceil(diff / day)} days` };
  }
  if (now <= e) return { tone: "live" as const, label: "Live now" };
  const ago = Math.floor((now - e) / day);
  return { tone: "ended" as const, label: ago < 1 ? "Ended today" : ago === 1 ? "Ended yesterday" : `Ended ${ago} days ago` };
}

export function TimeBadge({ startsAt, endsAt, className }: { startsAt: string; endsAt: string; className?: string }) {
  const st = useTimeStatus(startsAt, endsAt);
  if (!st) return <span className={cn("inline-block h-7 w-24 rounded-full skeleton", className)} aria-hidden="true" />;
  const cls = { live: "bg-clay text-paper-card", soon: "bg-ink text-paper-card", upcoming: "bg-paper-alt text-ink", ended: "bg-paper-alt text-ink-muted" }[st.tone];
  return (
    <span className={cn("inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-xs font-semibold", cls, className)}>
      {st.tone === "live" && <span className="ping relative size-2 rounded-full bg-paper-card" aria-hidden="true" />}
      {st.label}
    </span>
  );
}
