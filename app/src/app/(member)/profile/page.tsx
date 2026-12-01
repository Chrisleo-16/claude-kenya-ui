import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentMember } from "@/lib/repository";
import { formatDate, cn } from "@/lib/format";
import { btn } from "@/components/member/home/primitives";

export const metadata: Metadata = { title: "Profile", description: "Your Claude Community Kenya profile." };

export default async function ProfilePage() {
  const m = await getCurrentMember();
  const links = Object.entries(m.links).filter(([, v]) => v);
  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
      <section aria-labelledby="pf-h" className="rounded-[10px] border border-[var(--dash-line)] bg-[var(--dash-surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-4">
          <span className="grid size-14 shrink-0 place-items-center rounded-full bg-[var(--dash-bar)] text-[18px] font-medium text-ink ring-1 ring-[var(--dash-line)]">{m.firstName[0]}{m.lastName[0]}</span>
          <div className="min-w-0 flex-1">
            <h1 id="pf-h" className="dash-title text-[24px] leading-tight text-ink">{m.firstName} {m.lastName}</h1>
            <p className="text-[13px] text-ink-muted">{m.city} · member since {formatDate(m.memberSince, { month: "long", year: "numeric" })}</p>
          </div>
          <Link href="/profile/edit" className={cn(btn.base, btn.strong)}>Edit profile</Link>
        </div>
        <div className="mt-6 border-t border-[var(--dash-line)] pt-5">
          <p className="text-[15px] font-medium text-ink">{m.headline}</p>
          <p className="mt-1.5 max-w-2xl text-[13.5px] text-ink-soft">{m.bio}</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">{m.skills.map((s) => <li key={s} className="rounded-[6px] bg-[var(--dash-hover)] px-2 py-1 text-[12px] text-ink-soft">{s}</li>)}</ul>
        </div>
      </section>
      <aside className="space-y-5">
        <section aria-labelledby="act-h" className="rounded-[10px] border border-[var(--dash-line)] bg-[var(--dash-surface)]">
          <h2 id="act-h" className="border-b border-[var(--dash-line)] px-4 py-3 text-[13px] font-medium text-ink">Activity</h2>
          <dl className="grid grid-cols-2">
            {[["3", "Events"], ["1", "Impact Lab"], ["1", "Showcase post"], [m.experience, "Level"]].map(([v, l], i) => (
              <div key={l} className={cn("p-4", i % 2 === 1 && "border-l border-[var(--dash-line)]", i > 1 && "border-t border-[var(--dash-line)]")}>
                <dd className={cn("font-medium leading-none text-ink", v.length > 4 ? "text-[15px]" : "text-[22px]")}>{v}</dd>
                <dt className="mt-1.5 text-[12px] text-ink-muted">{l}</dt>
              </div>
            ))}
          </dl>
        </section>
        <section aria-labelledby="ln-h" className="rounded-[10px] border border-[var(--dash-line)] bg-[var(--dash-surface)] p-4">
          <h2 id="ln-h" className="text-[13px] font-medium text-ink">Links</h2>
          <ul className="mt-2 space-y-1.5 text-[13px]">{links.map(([k, v]) => <li key={k}><a href={v} target="_blank" rel="noopener noreferrer" className="capitalize text-ink-soft underline underline-offset-4 hover:text-ink">{k}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>
        </section>
      </aside>
    </div>
  );
}
