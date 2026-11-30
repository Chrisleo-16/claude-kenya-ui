import type { Metadata } from "next";
import { getCurrentMember } from "@/lib/repository";
import { ButtonLink } from "@/components/ui/Button";
import { BeadRing } from "@/components/patterns/Patterns";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Profile", description: "Your Claude Community Kenya profile." };

export default async function ProfilePage() {
  const m = await getCurrentMember();
  const links = Object.entries(m.links).filter(([, v]) => v);
  return (
    <div className="grid gap-6 lg:grid-cols-[1fr_340px]">
      <section className="relative isolate overflow-hidden rounded-[1.75rem] border border-sand-2/80 bg-paper-card shadow-[var(--shadow-card)]">
        <div className="relative h-36 overflow-hidden bg-clay">
          <BeadRing size={360} className="absolute -right-16 -top-32 opacity-30 [&_circle]:fill-paper-card" />
          <div aria-hidden="true" className="kanga-strip absolute inset-x-0 bottom-0 h-2.5" />
        </div>
        <div className="px-7 pb-8">
          <span className="bead-ring relative z-10 -mt-14 grid size-28 place-items-center rounded-full p-1.5 shadow-[var(--shadow-lift)]"><span className="grid size-full place-items-center rounded-full bg-paper-card font-serif text-4xl text-ink">{m.firstName[0]}{m.lastName[0]}</span></span>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h1 className="text-5xl text-ink">{m.firstName} {m.lastName}</h1>
              <p className="mt-1 text-ink-muted">{m.city} · member since {formatDate(m.memberSince, { month: "long", year: "numeric" })}</p>
            </div>
            <ButtonLink href="/profile/edit" size="sm">Edit profile</ButtonLink>
          </div>
          <p className="mt-6 font-display text-2xl italic text-ink">{m.headline}</p>
          <p className="mt-3 max-w-2xl text-ink-soft">{m.bio}</p>
          <ul className="mt-6 flex flex-wrap gap-2">{m.skills.map((s) => <li key={s} className="rounded-full bg-paper-alt px-3 py-1.5 text-sm text-ink-soft">{s}</li>)}</ul>
        </div>
      </section>
      <aside className="space-y-6">
        <div className="rounded-[1.75rem] bg-ink p-7 text-on-dark">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-clay-light">Activity</p>
          <dl className="mt-5 grid grid-cols-2 gap-5">
            {[["3", "Events"], ["1", "Impact Lab"], ["1", "Showcase post"], [m.experience, "Level"]].map(([v, l]) => <div key={l}><dd className={`font-serif ${v.length > 4 ? "text-xl" : "text-3xl"}`}>{v}</dd><dt className="text-sm text-on-dark-muted">{l}</dt></div>)}
          </dl>
        </div>
        <div className="rounded-[1.75rem] border border-sand-2/80 bg-paper-card p-7">
          <p className="font-semibold text-ink">Links</p>
          <ul className="mt-3 space-y-2 text-sm">{links.map(([k, v]) => <li key={k}><a href={v} target="_blank" rel="noopener noreferrer" className="font-semibold capitalize text-clay hover:underline">{k}<span className="sr-only"> (opens in a new tab)</span></a></li>)}</ul>
        </div>
      </aside>
    </div>
  );
}
