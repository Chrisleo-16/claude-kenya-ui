import type { TeamMember } from "@/data/types";
import { site } from "@/data/site";
import { Photo } from "@/components/ui/Photo";
import { peterPortrait } from "@/data/media";
import { Chip } from "@/components/ui/Primitives";

/** Many-faces team grid (after the Claude Community Australia ambassador grid), with open-role cards per city. */
export function TeamGrid({ team }: { team: TeamMember[] }) {
  const lead = team.find((t) => !t.placeholder);
  const slots = team.filter((t) => t.placeholder);
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {lead && (
        <article className="relative overflow-hidden rounded-[1.75rem] bg-ink text-on-dark shadow-[var(--shadow-lift)] sm:col-span-2 sm:row-span-2">
          <div className="grid h-full sm:grid-rows-[1fr_auto]">
            <div className="relative min-h-80">
              <Photo photo={peterPortrait} className="absolute inset-0" sizes="(min-width: 1024px) 50vw, 100vw" />
              <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink to-transparent" />
            </div>
            <div className="relative p-7 sm:p-9">
              <Chip tone="clay">{lead.role}</Chip>
              <h3 className="mt-4 text-5xl text-on-dark">{lead.name}</h3>
              <p className="mt-3 max-w-md text-on-dark-soft">{lead.bio}</p>
              <ul className="mt-5 flex gap-4 text-sm">
                {lead.links.map((l) => (
                  <li key={l.label}><a href={l.href} target="_blank" rel="noopener noreferrer" className="font-semibold text-clay-light hover:underline">{l.label}<span className="sr-only"> profile for {lead.name} (opens in a new tab)</span></a></li>
                ))}
              </ul>
            </div>
          </div>
        </article>
      )}
      {slots.map((m) => (
        <article key={m.id} className="group relative flex flex-col overflow-hidden rounded-[1.5rem] border border-dashed border-sand-2 bg-paper-card p-6">
          <div className="flex items-center gap-4">
            <span className="bead-ring grid size-16 shrink-0 place-items-center rounded-full p-[3px]">
              <span className="grid size-full place-items-center rounded-full bg-paper-alt font-serif text-xl text-ink-muted">{m.city[0]}</span>
            </span>
            <div>
              <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-clay">{m.city}</p>
              <h3 className="text-2xl text-ink">{m.role}</h3>
            </div>
          </div>
          <p className="mt-4 flex-1 text-[15px] leading-relaxed text-ink-soft">{m.bio}</p>
          <div className="mt-5 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wide text-ink-muted">Open role</span>
            <a href="/get-involved?role=volunteer" className="text-sm font-semibold text-clay hover:underline">Volunteer →</a>
          </div>
        </article>
      ))}
      <article className="relative overflow-hidden rounded-[1.5rem] bg-clay p-6 text-paper-card sm:col-span-2 lg:col-span-2">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-on-band-soft">Plus</p>
        <p className="mt-3 font-display text-3xl italic leading-tight">the volunteers who set up chairs, answer questions, and keep the rooms warm.</p>
        <a href={site.links.whatsapp} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex h-11 items-center rounded-full bg-paper-card px-5 text-sm font-semibold text-clay-dark">Say hello on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>
      </article>
    </div>
  );
}
