import type { City, TeamMember } from "@/data/types";
import { peterPortrait } from "@/data/media";
import { Photo } from "@/components/ui/Photo";
import { KenyaMap } from "@/components/patterns/Patterns";
import { ButtonLink } from "@/components/ui/Button";

/**
 * Ambassador grid, one portrait per city (after the Australia team grid, but never empty beige boxes):
 * real portraits where we have them, beadwork placeholders where we do not, and a dashed open-role card on a small Kenya map.
 * TODO(r2): host portraits go in R2 under team/<id>.webp.
 */
export function Ambassadors({ team }: { team: TeamMember[] }) {
  const cities: City[] = ["Nairobi", "Mombasa", "Kisumu"];
  const people = cities.map((c) => (c === "Nairobi" ? team.find((t) => !t.placeholder && t.city === c) : undefined) ?? team.find((t) => t.city === c && t.placeholder)!);
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {people.map((m) => (
        <li key={m.id} className="group">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem]">
            {m.placeholder ? <PortraitPlaceholder city={m.city} /> : <Photo photo={peterPortrait} className="absolute inset-0" sizes="(min-width: 1024px) 25vw, 50vw" />}
          </div>
          <p className="mt-4 font-mono text-[11px] uppercase tracking-[0.2em] text-clay">{m.city}</p>
          <h3 className="mt-1 text-2xl text-ink">{m.placeholder ? `${m.city} host` : m.name}</h3>
          <p className="text-sm text-ink-muted">{m.placeholder ? "Portrait coming soon" : m.role}</p>
        </li>
      ))}
      <li className="relative flex flex-col overflow-hidden rounded-[1.5rem] border-2 border-dashed border-clay/50 bg-paper-card p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-clay">Open role</p>
        <h3 className="mt-2 text-2xl leading-tight text-ink">Bring CCK to your town</h3>
        <p className="mt-2 text-sm text-ink-soft">Eldoret, Nakuru, Nyeri, Thika? Five people and a room is enough to start.</p>
        <KenyaMap className="mx-auto my-3 w-full max-w-[150px] flex-1" fill="var(--paper)" label={false} />
        <ButtonLink href="/get-involved?role=volunteer" size="sm" variant="secondary" className="self-start">Become a city host</ButtonLink>
      </li>
    </ul>
  );
}

function PortraitPlaceholder({ city }: { city: City }) {
  const bg = city === "Mombasa" ? "bg-ink" : "bg-clay";
  return (
    <div role="img" aria-label={`Portrait of the ${city} host, coming soon`} className={`absolute inset-0 ${bg}`}>
      <div aria-hidden="true" className="beads-field absolute inset-0 opacity-30" />
      <svg aria-hidden="true" viewBox="0 0 100 125" className="absolute inset-x-0 bottom-0 w-full text-paper-card/25">
        <circle cx="50" cy="52" r="20" fill="currentColor" />
        <path d="M10 125c4-28 20-40 40-40s36 12 40 40z" fill="currentColor" />
      </svg>
      <span className="absolute left-4 top-4 font-display text-4xl italic text-paper-card">{city}</span>
      <div aria-hidden="true" className="kanga-strip absolute inset-x-0 bottom-0 h-2" />
    </div>
  );
}
