import type { Metadata } from "next";
import Link from "next/link";
import { getCurrentMember, getMemberHome, getMyCohorts, getMyTeam } from "@/lib/repository";
import { site } from "@/data/site";
import { MOCK_LABEL, type Certificate, type CommunityStats, type Kpi, type MemberBuild } from "@/data/member-home";
import { cn, formatDate } from "@/lib/format";
import { TimeBadge } from "@/components/member/TimeBadge";
import { DashIcon, type DashIconName } from "@/components/member/DashIcons";
import { Badge, btn, Panel, PanelHead, SparkBars } from "@/components/member/home/primitives";
import { EventsAgenda } from "@/components/member/home/EventsAgenda";
import { DemoGate, NewMemberOnly } from "@/components/member/home/DemoGate";
import { CLAWD_BODY, CLAWD_EYES } from "@/components/ui/Clawd";

export const metadata: Metadata = { title: "Dashboard", description: "Your Claude Community Kenya member dashboard." };

const kpiIcon: Record<Kpi["id"], DashIconName> = { events: "events", builds: "builds", lab: "lab", certificates: "certificates" };
const shortDate = (iso: string) => formatDate(iso, { day: "numeric", month: "short", year: "numeric" });

export default async function DashboardPage() {
  const [m, home, cohorts, team] = await Promise.all([getCurrentMember(), getMemberHome(), getMyCohorts(), getMyTeam()]);
  const lab = cohorts[0];

  return (
    <div className="space-y-5">
      {/* Greeting and one status line */}
      <header className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div className="min-w-0">
          <h1 className="dash-title text-[24px] leading-tight text-ink sm:text-[26px]">Hello, {m.firstName}.</h1>
          <p className="mt-1 text-[13.5px] text-ink-muted"><DemoGate empty="Welcome to the community. Four short steps below get you started.">{home.statusLine}</DemoGate></p>
        </div>
        {home.isMock && <Badge tone="outline" className="self-start sm:self-auto"><span aria-hidden="true" className="size-1.5 rounded-full bg-ink-muted" />{MOCK_LABEL}: demo member</Badge>}
      </header>

      {/* Quick actions (Direction 2, kept short) */}
      <nav aria-label="Quick actions" className="-mx-1 overflow-x-auto px-1 pb-0.5">
        <ul className="flex w-max gap-1.5">
          <li><a href={site.links.discord} target="_blank" rel="noopener noreferrer" className={cn(btn.base, btn.quiet)}><DashIcon name="discord" className="size-3.5" />Discord<span className="sr-only"> (opens in a new tab)</span></a></li>
          <li><Link href="/showcase/submit" className={cn(btn.base, btn.quiet)}><DashIcon name="upload" className="size-3.5" />Submit your project</Link></li>
          <li><Link href="/dashboard/impact-lab" className={cn(btn.base, btn.quiet)}><DashIcon name="lab" className="size-3.5" />Open my lab team</Link></li>
          <li><Link href="/profile/edit" className={cn(btn.base, btn.quiet)}><DashIcon name="profile" className="size-3.5" />Edit profile</Link></li>
        </ul>
      </nav>

      <NewMemberOnly><GettingStarted /></NewMemberOnly>

      {/* KPI tiles */}
      <DemoGate empty={<Kpis kpis={home.kpis.map((k) => ({ ...k, value: "0", sublabel: "Nothing yet", spark: [] }))} />}><Kpis kpis={home.kpis} /></DemoGate>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <EventsAgenda events={home.events} />

        {/* Impact Lab, compressed */}
        <Panel aria-labelledby="lab-h">
          <PanelHead id="lab-h" title="Impact Lab">
            <TimeBadge startsAt={lab.startsAt} endsAt={lab.endsAt} compact />
          </PanelHead>
          <div className="p-4">
            <p className="text-[15px] font-medium leading-snug text-ink">{lab.title.replace("Nairobi | ", "")}</p>
            <p className="mt-0.5 text-[12.5px] text-ink-muted">{formatDate(lab.startsAt, { weekday: "short", day: "numeric", month: "short" })} · {lab.venue}</p>
            <dl className="mt-4 divide-y divide-[var(--dash-line)] rounded-[8px] border border-[var(--dash-line)] text-[13px]">
              <Row k="Team" v={team.name} />
              <Row k="Table" v={team.table} />
              <Row k="Track" v={lab.tracks.find((t) => t.id === team.trackId)?.name ?? "Not chosen"} />
              <Row k="Checked in" v={`${team.members.filter((x) => x.checkedIn).length} of ${team.members.length}`} />
            </dl>
            <div className="mt-4">
              <div className="flex items-center justify-between text-[12.5px]"><span className="text-ink-muted">Team fit score</span><span className="font-medium text-ink">{team.score.toFixed(1)} / {team.scoreOutOf}</span></div>
              <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-[var(--dash-hover)]"><div className="h-full rounded-full bg-ink-soft" style={{ width: `${(team.score / team.scoreOutOf) * 100}%` }} /></div>
            </div>
            <div className="mt-4 flex gap-2">
              <Link href="/dashboard/impact-lab" className={cn(btn.base, btn.strong)}>Open my team<DashIcon name="arrow" className="size-3.5" /></Link>
              <Link href="/reports" className={cn(btn.base, btn.ghost)}>Past results</Link>
            </div>
          </div>
        </Panel>
      </div>

      <div className="grid grid-cols-[minmax(0,1fr)] gap-5 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <DemoGate empty={<BuildsEmpty />}><Builds builds={home.builds} /></DemoGate>
        <Community stats={home.community} city={m.city} />
      </div>

      <DemoGate empty={<CertificatesEmpty />}><Certificates certs={home.certificates} /></DemoGate>
    </div>
  );
}

function Kpis({ kpis }: { kpis: Kpi[] }) {
  return (
      <section aria-label="Your numbers" className="grid grid-cols-2 overflow-hidden rounded-[10px] border border-[var(--dash-line)] bg-[var(--dash-surface)] lg:grid-cols-4">
        {kpis.map((k, i) => (
          <Link key={k.id} href={k.href} className={cn("group flex min-h-[108px] flex-col justify-between gap-4 p-4 transition-colors hover:bg-[var(--dash-hover)]", i % 2 === 1 && "border-l border-[var(--dash-line)]", i > 1 && "border-t border-[var(--dash-line)] lg:border-t-0", i === 2 && "lg:border-l")}>
            <span className="flex items-center gap-1.5 text-[12.5px] text-ink-muted"><DashIcon name={kpiIcon[k.id]} className="size-3.5" />{k.label}</span>
            <span className="flex items-end justify-between gap-2">
              <span>
                <span className="block text-[22px] font-medium leading-none text-ink">{k.value}</span>
                <span className="mt-1.5 block text-[12px] text-ink-muted">{k.sublabel}</span>
              </span>
              <SparkBars values={k.spark} className="hidden sm:block" />
            </span>
          </Link>
        ))}
      </section>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return <div className="flex items-center justify-between gap-3 px-3 py-2"><dt className="text-ink-muted">{k}</dt><dd className="truncate text-right text-ink">{v}</dd></div>;
}

function Builds({ builds }: { builds: MemberBuild[] }) {
  return (
    <Panel aria-labelledby="builds-h" id="builds" className="scroll-mt-20 overflow-hidden">
      <PanelHead id="builds-h" title="My builds">
        <Link href="/showcase/submit" className="text-[12.5px] text-ink-muted hover:text-ink">Submit a project</Link>
      </PanelHead>
      <table className="w-full table-fixed text-left text-[13px]">
        <thead className="text-[12px] text-ink-muted">
          <tr className="border-b border-[var(--dash-line)]">
            <th scope="col" className="px-4 py-2 font-normal">Name</th>
            <th scope="col" className="hidden w-[150px] px-2 py-2 font-normal md:table-cell">From</th>
            <th scope="col" className="w-[104px] px-2 py-2 font-normal">Status</th>
            <th scope="col" className="hidden w-[116px] px-4 py-2 text-right font-normal sm:table-cell">Updated</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[var(--dash-line)]">
          {builds.map((b) => (
            <tr key={b.id} className="hover:bg-[var(--dash-hover)]">
              <td className="px-4 py-3">
                <p className="truncate font-medium text-ink">{b.repoUrl ? <a href={b.repoUrl} target="_blank" rel="noopener noreferrer" className="hover:underline">{b.name}<span className="sr-only"> repository (opens in a new tab)</span></a> : b.name}</p>
                <p className="truncate text-[12.5px] text-ink-muted">{b.summary}</p>
              </td>
              <td className="hidden truncate px-2 py-3 text-ink-soft md:table-cell">{b.source ?? "Independent"}</td>
              <td className="px-2 py-3"><Badge tone={b.status === "Shipped" ? "muted" : "outline"}>{b.status === "Shipped" && <span aria-hidden="true" className="size-1.5 rounded-full bg-ink-soft" />}{b.status}</Badge></td>
              <td className="hidden whitespace-nowrap px-4 py-3 text-right text-ink-muted sm:table-cell">{shortDate(b.updatedAt)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Panel>
  );
}

function Certificates({ certs }: { certs: Certificate[] }) {
  return (
    <Panel aria-labelledby="cert-h" id="certificates" className="scroll-mt-20">
      <PanelHead id="cert-h" title="Certificates"><span className="text-[12px] text-ink-muted">{certs.length} earned</span></PanelHead>
      <ul className="grid gap-2 p-3 sm:grid-cols-2 lg:grid-cols-4">
        {certs.map((c) => (
          <li key={c.id} className="flex items-center gap-2.5 rounded-[8px] border border-[var(--dash-line)] p-2.5">
            <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-[8px] bg-[var(--dash-hover)] text-[12px] font-medium text-ink ring-1 ring-[var(--dash-line)]">{c.code}</span>
            <span className="min-w-0">
              <span className="block truncate text-[13px] font-medium text-ink">{c.title}</span>
              <span className="block text-[12px] text-ink-muted">{c.kind} · {shortDate(c.issuedAt)}</span>
            </span>
          </li>
        ))}
        <li className="flex items-center gap-2.5 rounded-[8px] border border-dashed border-[var(--dash-line)] p-2.5 text-ink-muted">
          <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-[8px] border border-dashed border-[var(--dash-line)] text-[12px]">IL</span>
          <span className="min-w-0 text-[12.5px] leading-snug">Health lab certificate arrives when the judges publish results</span>
        </li>
        <li className="flex items-center gap-2.5 rounded-[8px] border border-dashed border-[var(--dash-line)] p-2.5 text-ink-muted">
          <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-[8px] border border-dashed border-[var(--dash-line)] text-[12px]">+</span>
          <span className="min-w-0 text-[12.5px] leading-snug">Finish a workshop or lab to earn the next one</span>
        </li>
      </ul>
    </Panel>
  );
}

function Community({ stats, city }: { stats: CommunityStats; city: string }) {
  const max = Math.max(...stats.joins.map((j) => j.value));
  const last = stats.joins[stats.joins.length - 1];
  return (
    <Panel aria-labelledby="comm-h">
      <PanelHead id="comm-h" title="Community"><Link href="/reports" className="text-[12.5px] text-ink-muted hover:text-ink">Reports</Link></PanelHead>
      <div className="p-4">
        <p className="text-[12.5px] text-ink-muted">New members in {last.month === "Nov" ? "November" : last.month}</p>
        <p className="mt-0.5 text-[22px] font-medium leading-none text-ink">{last.value}</p>
        {/* One highlighted bar: the only clay on this view. */}
        <figure className="mt-4" aria-label={`New members by month: ${stats.joins.map((j) => `${j.month} ${j.value}`).join(", ")}`}>
          <div className="flex h-[88px] items-end gap-2">
            {stats.joins.map((j, i) => (
              <div key={j.month} className="flex flex-1 flex-col items-center gap-1.5">
                <div className={cn("w-full rounded-[4px]", i === stats.joins.length - 1 ? "bg-clay" : "bg-[var(--dash-bar)]")} style={{ height: `${Math.round((j.value / max) * 72)}px` }} />
              </div>
            ))}
          </div>
          <div className="mt-1.5 flex gap-2 text-center text-[11px] text-ink-muted">{stats.joins.map((j) => <span key={j.month} className="flex-1">{j.month}</span>)}</div>
        </figure>
        <dl className="mt-4 divide-y divide-[var(--dash-line)] border-t border-[var(--dash-line)] text-[13px]">
          {stats.facts.map((f) => (
            <div key={f.label} className="flex justify-between py-2"><dt className="text-ink-muted">{f.label.replace("Nairobi", city)}</dt><dd className="font-medium text-ink">{f.value}</dd></div>
          ))}
        </dl>
      </div>
    </Panel>
  );
}

function Mascot({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 15" className={className} aria-hidden="true">
      <path fill="currentColor" fillRule="evenodd" d={CLAWD_BODY} />
      <path fill="var(--dash-surface)" d={CLAWD_EYES} />
    </svg>
  );
}

function BuildsEmpty() {
  return (
    <Panel aria-labelledby="builds-h" id="builds" className="scroll-mt-20">
      <PanelHead id="builds-h" title="My builds" />
      <div className="flex flex-col items-center px-6 py-10 text-center">
        <Mascot className="h-8 w-auto text-ink-faint" />
        <p className="mt-4 text-[14px] font-medium text-ink">Claude has not seen a build from you yet</p>
        <p className="mt-1 max-w-sm text-[13px] text-ink-muted">Ship something small with Claude, then share it. Members see it in the showcase, and it appears here.</p>
        <div className="mt-4 flex gap-2">
          <Link href="/showcase/submit" className={cn(btn.base, btn.strong)}>Submit your project</Link>
          <Link href="/resources" className={cn(btn.base, btn.quiet)}>Read a guide</Link>
        </div>
      </div>
    </Panel>
  );
}

function CertificatesEmpty() {
  return (
    <Panel aria-labelledby="cert-h" id="certificates" className="scroll-mt-20">
      <PanelHead id="cert-h" title="Certificates" />
      <p className="px-4 py-6 text-[13px] text-ink-muted">No certificates yet. You earn one for each Impact Lab and workshop you finish.</p>
    </Panel>
  );
}

function GettingStarted() {
  const steps = [
    { label: "Finish your profile", href: "/profile/edit" },
    { label: "Say hello on Discord", href: site.links.discord },
    { label: "Register for a meetup", href: "/events" },
    { label: "Read the first guide", href: "/resources" },
  ];
  return (
    <Panel aria-labelledby="start-h">
      <PanelHead id="start-h" title="Getting started"><span className="text-[12px] text-ink-muted">0 of {steps.length}</span></PanelHead>
      <ol className="grid gap-px sm:grid-cols-4">
        {steps.map((s, i) => (
          <li key={s.label}><a href={s.href} className="flex h-11 items-center gap-2.5 px-4 text-[13px] text-ink-soft hover:bg-[var(--dash-hover)] hover:text-ink"><span className="grid size-5 place-items-center rounded-full border border-[var(--dash-line)] text-[11px] text-ink-muted">{i + 1}</span>{s.label}</a></li>
        ))}
      </ol>
    </Panel>
  );
}
