import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentMember, getMyCohorts } from "@/lib/repository";
import { site } from "@/data/site";
import { formatDate } from "@/lib/format";
import { BeadRing } from "@/components/patterns/Patterns";
import { TimeBadge } from "@/components/member/TimeBadge";
import { ButtonLink } from "@/components/ui/Button";

export const metadata: Metadata = { title: "Dashboard", description: "Your Claude Community Kenya member dashboard." };

const quick = [
  { label: "Discord", note: "Chat with builders", href: site.links.discord, external: true, icon: "M8 12h.01M16 12h.01M7 17c3 1.5 7 1.5 10 0M6 7c4-2 8-2 12 0l1.5 9.5-3.5 2-1-2M6 7 4.5 16.5l3.5 2 1-2" },
  { label: "Events", note: "What is on next", href: "/events", icon: "M7 3v3M17 3v3M4 9h16M5 5h14v15H5z" },
  { label: "Tools and prompts", note: "From members", href: "/showcase", icon: "M14 4l6 6-10 10H4v-6z" },
  { label: "Resources", note: "Six short guides", href: "/resources", icon: "M4 5a2 2 0 0 1 2-2h12v18H6a2 2 0 0 1-2-2zM8 7h6" },
  { label: "Projects", note: "Open source", href: "/projects", icon: "M8 7l-5 5 5 5M16 7l5 5-5 5" },
  { label: "Submit your project", note: "Get featured", href: "/showcase/submit", icon: "M12 19V5M5 12l7-7 7 7" },
];

export default async function DashboardPage() {
  const [m, cohorts] = await Promise.all([getCurrentMember(), getMyCohorts()]);
  const lab = cohorts[0];
  return (
    <div className="space-y-8">
      <header className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-clay">Dashboard</p>
          <h1 className="mt-3 text-5xl text-ink sm:text-6xl">Hello, <em className="font-display text-clay">{m.firstName}.</em></h1>
          <p className="mt-2 text-lg text-ink-soft">Good to have you here. This is everything in one place.</p>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <section aria-labelledby="profile-h" className="overflow-hidden rounded-[1.75rem] border border-sand-2/80 bg-paper-card shadow-[var(--shadow-card)]">
          <div className="kikoi h-2" aria-hidden="true" />
          <div className="p-7">
            <div className="flex items-center gap-4">
              <span className="bead-ring grid size-20 place-items-center rounded-full p-1"><span className="grid size-full place-items-center rounded-full bg-paper-alt font-serif text-3xl text-ink">{m.firstName[0]}{m.lastName[0]}</span></span>
              <div>
                <h2 id="profile-h" className="text-2xl text-ink">{m.firstName} {m.lastName}</h2>
                <p className="text-sm text-ink-muted">{m.city} · member since {formatDate(m.memberSince, { month: "long", year: "numeric" })}</p>
              </div>
            </div>
            <p className="mt-5 text-ink-soft">{m.headline}</p>
            <dl className="mt-5 space-y-2 border-t border-sand-2 pt-5 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-ink-muted">Email</dt><dd className="truncate font-medium text-ink">{m.email}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-ink-muted">Level</dt><dd className="font-medium text-ink">{m.experience}</dd></div>
            </dl>
            <div className="mt-6 flex gap-3">
              <ButtonLink href="/profile/edit" size="sm">Edit profile</ButtonLink>
              <ButtonLink href="/profile" size="sm" variant="secondary">View profile</ButtonLink>
            </div>
          </div>
        </section>

        <div className="space-y-6">
          <section aria-labelledby="lab-h" className="relative isolate overflow-hidden rounded-[1.75rem] bg-night p-7 text-on-dark sm:p-9">
            <BeadRing size={420} className="pointer-events-none absolute -right-24 -top-28 -z-10 opacity-25" />
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-clay-light">Impact Lab</span>
              <TimeBadge startsAt={lab.startsAt} endsAt={lab.endsAt} />
            </div>
            <h2 id="lab-h" className="mt-4 max-w-xl text-4xl leading-tight text-on-dark">{lab.title}</h2>
            <p className="mt-3 text-on-dark-soft">{formatDate(lab.startsAt, { weekday: "long", day: "numeric", month: "long" })} · {lab.venue}</p>
            <div className="mt-6 flex flex-wrap gap-3">
              <ButtonLink href="/dashboard/impact-lab" arrow>Open my team</ButtonLink>
              <ButtonLink href="/reports" variant="ghostDark">Past results</ButtonLink>
            </div>
          </section>

          <section aria-labelledby="quick-h">
            <h2 id="quick-h" className="sr-only">Quick links</h2>
            <ul className="grid grid-cols-2 gap-3 md:grid-cols-3">
              {quick.map((q, i) => (
                <li key={q.label}>
                  <Link href={q.href} {...(q.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={`group flex h-full flex-col rounded-[1.25rem] border p-5 transition hover:-translate-y-0.5 hover:shadow-[var(--shadow-card)] ${i === 5 ? "border-clay bg-clay text-paper-card" : "border-sand-2/80 bg-paper-card"}`}>
                    <svg aria-hidden="true" viewBox="0 0 24 24" className={`size-6 ${i === 5 ? "text-paper-card" : "text-clay"}`} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d={q.icon} /></svg>
                    <span className={`mt-6 font-semibold ${i === 5 ? "" : "text-ink"}`}>{q.label}{q.external && <span className="sr-only"> (opens in a new tab)</span>}</span>
                    <span className={`text-sm ${i === 5 ? "text-on-band-soft" : "text-ink-muted"}`}>{q.note}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>

      <section aria-labelledby="road-h" className="grid gap-4 rounded-[1.75rem] bg-paper-alt p-7 md:grid-cols-[1fr_auto] md:items-center">
        <div>
          <h2 id="road-h" className="text-2xl text-ink">Coming to your dashboard</h2>
          <ul className="mt-3 flex flex-wrap gap-2 text-sm">
            {["Event tickets in one place", "Your certificates", "Team chat for Impact Labs", "Saved prompts"].map((r) => <li key={r} className="rounded-full border border-sand-2 bg-paper-card px-3 py-1.5 text-ink-soft">{r}</li>)}
          </ul>
        </div>
        <ButtonLink href="/feedback" variant="secondary">Tell us what you need</ButtonLink>
      </section>
    </div>
  );
}
