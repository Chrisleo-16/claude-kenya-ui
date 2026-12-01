"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import type { Cohort, TeamMate } from "@/data/session";
import { fetchSubmission, type Submission } from "@/lib/api";
import { useErrorModal } from "@/components/states/ErrorModalProvider";
import { Skeleton } from "@/components/states/Loaders";
import { ClaudeThinking } from "@/components/ui/ClaudeThinking";
import { toast } from "@/components/states/Toast";
import { cn, formatDate } from "@/lib/format";
import { TimeBadge, useTimeStatus } from "./TimeBadge";

type Team = { name: string; table: string; trackId: string; score: number; scoreOutOf: number; mix: string; strengths: string[]; members: TeamMate[] };

const checklist = [
  "Say hello to your team and swap WhatsApp numbers",
  "Agree on one problem from your track",
  "Name the person it helps, in one sentence",
  "Create the public GitHub repository",
  "Split the work: build, data, demo, pitch",
];

/* Checklist state lives in localStorage so it survives a refresh. TODO(prisma): persist per member. */
const listeners = new Set<() => void>();
const readChecks = (key: string) => (typeof window === "undefined" ? "[]" : localStorage.getItem(key) ?? "[]");

export function ImpactLabBoard({ cohorts, team }: { cohorts: Cohort[]; team: Team }) {
  const [cohortId, setCohortId] = useState(cohorts[0].id);
  const cohort = cohorts.find((c) => c.id === cohortId)!;
  const isCurrent = cohortId === cohorts[0].id;

  return (
    <div className="space-y-5">
      <div role="tablist" aria-label="Your cohorts" className="-mx-1 flex gap-2 overflow-x-auto pb-1">
        {cohorts.map((c) => (
          <button key={c.id} role="tab" aria-selected={c.id === cohortId} onClick={() => setCohortId(c.id)} className={cn("shrink-0 rounded-[8px] border px-3 py-2 text-left transition", c.id === cohortId ? "border-ink-faint bg-[var(--dash-surface)]" : "border-[var(--dash-line)] bg-transparent hover:bg-[var(--dash-hover)]")}>
            <span className="block text-[13px] font-medium text-ink">{c.title.replace("Nairobi | ", "")}</span>
            <span className="text-xs text-ink-muted">{formatDate(c.startsAt, { day: "numeric", month: "short", year: "numeric" })}</span>
          </button>
        ))}
      </div>

      <CohortHeader cohort={cohort} />

      <div className="grid gap-5 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-5">
          {isCurrent ? <TeamCard team={team} /> : <PastTeam />}
          <TrackSelector key={cohort.id} cohort={cohort} initial={isCurrent ? team.trackId : cohort.tracks[0].id} />
          <SubmissionPanel key={`s-${cohort.id}`} cohort={cohort} />
        </div>
        <div className="space-y-5">
          {isCurrent && <Checklist storageKey={`cck-checklist-${cohort.id}`} />}
          {isCurrent && <FixTeam />}
          <Scoring cohort={cohort} />
          <Rules cohort={cohort} />
        </div>
      </div>
    </div>
  );
}

function CohortHeader({ cohort }: { cohort: Cohort }) {
  const st = useTimeStatus(cohort.startsAt, cohort.endsAt);
  const t = (iso: string) => new Date(iso).toLocaleTimeString("en-KE", { hour: "numeric", minute: "2-digit", timeZone: "Africa/Nairobi" });
  return (
    <section className="relative isolate overflow-hidden rounded-[10px] border border-[var(--dash-line)] bg-night p-5 text-on-dark sm:p-6">
      <div className="flex flex-wrap items-center gap-3"><span className="text-[12px] text-on-dark-muted">Impact Lab</span><TimeBadge startsAt={cohort.startsAt} endsAt={cohort.endsAt} compact onNight /></div>
      <h1 className="dash-title mt-3 text-[24px] leading-tight text-on-dark sm:text-[26px]">{cohort.title}</h1>
      <dl className="mt-5 grid gap-4 text-[13px] sm:grid-cols-3">
        <div><dt className="text-on-dark-muted">When</dt><dd className="mt-0.5 font-medium">{formatDate(cohort.startsAt, { weekday: "short", day: "numeric", month: "short" })}, {t(cohort.startsAt)} to {formatDate(cohort.endsAt, { weekday: "short" })} {t(cohort.endsAt)} EAT</dd></div>
        <div><dt className="text-on-dark-muted">Venue</dt><dd className="mt-0.5 font-medium">{cohort.venue}</dd></div>
        <div><dt className="text-on-dark-muted">Host</dt><dd className="mt-0.5 font-medium">{cohort.host}</dd></div>
      </dl>
      {st?.tone === "ended" && <p className="mt-5 rounded-[8px] bg-white/5 px-3 py-2.5 text-[13px] text-on-dark-soft">This lab has finished. Results will appear on the reports page once the judges publish them.</p>}
    </section>
  );
}

function TeamCard({ team }: { team: Team }) {
  const pct = team.score / team.scoreOutOf;
  const here = team.members.filter((m) => m.checkedIn).length;
  return (
    <section aria-labelledby="team-h" className="rounded-[10px] border border-[var(--dash-line)] bg-[var(--dash-surface)] p-5">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div>
          <p className="text-[12px] text-ink-muted">Your team · {team.table}</p>
          <h2 id="team-h" className="mt-1 text-[18px] font-medium text-ink">{team.name}</h2>
          <p className="mt-1 text-sm text-ink-muted">{team.mix}</p>
        </div>
        <div className="flex items-center gap-4">
          <svg viewBox="0 0 80 80" className="size-14 -rotate-90" aria-hidden="true">
            <circle cx="40" cy="40" r="34" fill="none" stroke="var(--dash-hover)" strokeWidth="6" />
            <circle cx="40" cy="40" r="34" fill="none" stroke="var(--ink-soft)" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${pct * 213.6} 213.6`} />
          </svg>
          <div><p className="text-[22px] font-medium leading-none text-ink">{team.score.toFixed(1)}</p><p className="text-xs text-ink-muted">Team fit score out of {team.scoreOutOf}</p></div>
        </div>
      </div>
      <p className="mt-5 text-[13px] font-medium text-ink">{here} of {team.members.length} checked in</p>
      <ul className="mt-3 divide-y divide-[var(--dash-line)]">
        {team.members.map((m) => (
          <li key={m.id} className="flex items-center gap-3 py-2.5">
            <span className="relative">
              <span className={cn("grid size-8 place-items-center rounded-full text-[12px] font-medium", m.isYou ? "bg-ink text-paper" : "bg-[var(--dash-hover)] text-ink")}>{m.name.split(" ").map((p) => p[0]).join("").slice(0, 2)}</span>
              <span aria-hidden="true" className={cn("absolute -bottom-0.5 -right-0.5 size-2.5 rounded-full ring-2 ring-[var(--dash-surface)]", m.checkedIn ? "bg-ink-soft" : "bg-[var(--dash-bar)]")} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[13.5px] font-medium text-ink">{m.name}{m.isYou && <span className="ml-2 rounded-[6px] bg-[var(--dash-hover)] px-1.5 py-0.5 text-[11.5px] text-ink-soft">You</span>}</p>
              <p className="text-[12.5px] text-ink-muted">{m.role} · {m.skill}</p>
            </div>
            <span className={cn("inline-flex h-6 items-center rounded-[6px] px-2 text-[12px] font-medium", m.checkedIn ? "bg-[var(--dash-hover)] text-ink" : "border border-[var(--dash-line)] text-ink-muted")}>{m.checkedIn ? "Here" : "Not checked in"}</span>
          </li>
        ))}
      </ul>
      <ul className="mt-4 flex flex-wrap gap-1.5">{team.strengths.map((s) => <li key={s} className="rounded-[6px] bg-[var(--dash-hover)] px-2 py-1 text-[12px] text-ink-soft">{s}</li>)}</ul>
    </section>
  );
}

function PastTeam() {
  return <section className="rounded-[10px] border border-dashed border-[var(--dash-line)] bg-[var(--dash-surface)] p-5"><h2 className="text-[15px] font-medium text-ink">Past cohort</h2><p className="mt-1 text-[13px] text-ink-soft">Your team details for this lab are archived. Your submission is below.</p></section>;
}

function TrackSelector({ cohort, initial }: { cohort: Cohort; initial: string }) {
  const [id, setId] = useState(initial);
  const t = cohort.tracks.find((x) => x.id === id) ?? cohort.tracks[0];
  return (
    <section aria-labelledby="track-h" className="rounded-[10px] border border-[var(--dash-line)] bg-[var(--dash-surface)] p-5">
      <h2 id="track-h" className="text-[15px] font-medium text-ink">Your track</h2>
      <div role="radiogroup" aria-label="Tracks" className="mt-3 grid gap-1.5 sm:grid-cols-3">
        {cohort.tracks.map((x) => (
          <button key={x.id} role="radio" aria-checked={x.id === id} onClick={() => { setId(x.id); toast({ tone: "success", title: "Track updated", text: x.name }); }} className={cn("rounded-[6px] border px-3 py-2 text-left text-[13px] font-medium transition", x.id === id ? "border-ink-faint bg-[var(--dash-hover)] text-ink" : "border-[var(--dash-line)] text-ink-soft hover:bg-[var(--dash-hover)]")}>{x.name}</button>
        ))}
      </div>
      <div className="mt-4 space-y-3 text-[13.5px]">
        <p className="text-ink-soft">{t.problem}</p>
        <p><span className="font-medium text-ink">Who it helps: </span><span className="text-ink-soft">{t.whoItHelps}</span></p>
        <ul className="flex flex-wrap gap-1.5">{t.rules.map((r) => <li key={r} className="rounded-[6px] bg-[var(--dash-hover)] px-2 py-1 text-[12px] text-ink-soft">{r}</li>)}</ul>
        <p className="rounded-[8px] border border-[var(--dash-line)] px-3 py-2.5 text-[13.5px] text-ink">The judges ask: {t.question}</p>
      </div>
    </section>
  );
}

function SubmissionPanel({ cohort }: { cohort: Cohort }) {
  const { showError } = useErrorModal();
  const [state, setState] = useState<{ s: "loading" | "ok" | "error"; data?: Submission }>({ s: "loading" });
  const [attempt, setAttempt] = useState(0);
  const retry = useCallback(() => {
    setState({ s: "loading" });
    setAttempt((n) => n + 1);
  }, []);
  useEffect(() => {
    let live = true;
    // ?demo=submission-failed fails the first attempt only, so Try again recovers.
    const fail = attempt === 0 && new URLSearchParams(window.location.search).get("demo") === "submission-failed";
    fetchSubmission(cohort.id, { fail })
      .then((data) => { if (live) setState({ s: "ok", data }); })
      .catch((err) => {
        if (!live) return;
        setState({ s: "error" });
        showError(err, { onRetry: retry });
      });
    return () => { live = false; };
  }, [attempt, cohort.id, retry, showError]);

  return (
    <section aria-labelledby="sub-h" aria-busy={state.s === "loading"} className="rounded-[10px] border border-[var(--dash-line)] bg-[var(--dash-surface)] p-5">
      <div className="flex items-center justify-between"><h2 id="sub-h" className="text-[15px] font-medium text-ink">Your submission</h2>{state.s === "ok" && <span className={cn("inline-flex h-6 items-center rounded-[6px] px-2 text-[12px] font-medium", state.data?.status === "submitted" ? "bg-ink text-paper" : "bg-[var(--dash-hover)] text-ink-muted")}>{state.data?.status === "submitted" ? "Submitted" : "Not submitted yet"}</span>}</div>
      {state.s === "loading" && (
        <div className="mt-4 space-y-3"><ClaudeThinking label="Loading your submission..." /><Skeleton className="h-9 rounded-[6px]" /><Skeleton className="h-9 rounded-[6px]" /><Skeleton className="h-4 w-40" /></div>
      )}
      {state.s === "error" && (
        <div className="mt-4 rounded-[8px] border border-dashed border-[var(--dash-line)] p-5 text-center">
          <p className="text-[13.5px] font-medium text-ink">Sorry, we could not load your submission.</p>
          <p className="mt-1 text-sm text-ink-soft">Your work is safe. This is only the display.</p>
          <button type="button" onClick={retry} className="mt-3 inline-flex h-8 items-center rounded-[6px] bg-ink px-3 text-[13px] font-medium text-paper hover:opacity-90">Try again</button>
        </div>
      )}
      {state.s === "ok" && state.data && (
        state.data.status === "submitted" ? (
          <dl className="mt-4 space-y-2.5 text-[13px]">
            <div className="flex justify-between gap-4"><dt className="text-ink-muted">Repository</dt><dd><a href={state.data.repoUrl!} className="font-medium text-ink underline underline-offset-4">Open</a></dd></div>
            <div className="flex justify-between gap-4"><dt className="text-ink-muted">Demo video</dt><dd><a href={state.data.videoUrl!} className="font-medium text-ink underline underline-offset-4">Watch</a></dd></div>
            <div className="flex justify-between gap-4"><dt className="text-ink-muted">Handed in</dt><dd className="font-medium text-ink">{formatDate(state.data.submittedAt!, { day: "numeric", month: "short" })}, {new Date(state.data.submittedAt!).toLocaleTimeString("en-KE", { hour: "numeric", minute: "2-digit", timeZone: "Africa/Nairobi" })}</dd></div>
          </dl>
        ) : (
          <form className="mt-4 space-y-2.5" onSubmit={(e) => { e.preventDefault(); toast({ tone: "success", title: "Submission saved", text: "You can edit it until hand-in." }); }}>
            <label className="block text-[13px] font-medium text-ink" htmlFor="repo">GitHub repository</label>
            <input id="repo" type="url" placeholder="https://github.com/your-team/project" className="h-9 w-full rounded-[6px] border border-[var(--dash-line)] bg-[var(--dash-canvas)] px-3 text-[13px] text-ink placeholder:text-ink-faint focus:border-ink-faint focus:outline-none focus:ring-2 focus:ring-[var(--dash-bar)]" />
            <label className="block text-[13px] font-medium text-ink" htmlFor="video">Three-minute screen recording</label>
            <input id="video" type="url" placeholder="https://..." className="h-9 w-full rounded-[6px] border border-[var(--dash-line)] bg-[var(--dash-canvas)] px-3 text-[13px] text-ink placeholder:text-ink-faint focus:border-ink-faint focus:outline-none focus:ring-2 focus:ring-[var(--dash-bar)]" />
            <button type="submit" className="mt-1.5 inline-flex h-9 w-full items-center justify-center rounded-[6px] bg-clay text-[13px] font-medium text-paper-card hover:bg-clay-dark">Save submission</button>
          </form>
        )
      )}
    </section>
  );
}

function Checklist({ storageKey }: { storageKey: string }) {
  const subscribe = (cb: () => void) => { listeners.add(cb); window.addEventListener("storage", cb); return () => { listeners.delete(cb); window.removeEventListener("storage", cb); }; };
  const raw = useSyncExternalStore(subscribe, () => readChecks(storageKey), () => "[]");
  const done: number[] = JSON.parse(raw);
  const toggle = (i: number) => {
    const next = done.includes(i) ? done.filter((x) => x !== i) : [...done, i];
    localStorage.setItem(storageKey, JSON.stringify(next));
    listeners.forEach((l) => l());
  };
  return (
    <section aria-labelledby="chk-h" className="rounded-[10px] border border-[var(--dash-line)] bg-[var(--dash-surface)] p-5">
      <div className="flex items-center justify-between"><h2 id="chk-h" className="text-[15px] font-medium text-ink">First 30 minutes</h2><span className="text-[12px] text-ink-muted">{done.length}/{checklist.length}</span></div>
      <div className="mt-3 h-1 overflow-hidden rounded-full bg-[var(--dash-hover)]"><div className="h-full rounded-full bg-ink-soft transition-[width]" style={{ width: `${(done.length / checklist.length) * 100}%` }} /></div>
      <ul className="mt-4 space-y-2.5">
        {checklist.map((c, i) => (
          <li key={c}><label className="flex cursor-pointer items-start gap-2.5 text-[13.5px] text-ink-soft"><input type="checkbox" className="cck-check mt-0.5" checked={done.includes(i)} onChange={() => toggle(i)} /><span className={cn(done.includes(i) && "text-ink-muted line-through")}>{c}</span></label></li>
        ))}
      </ul>
    </section>
  );
}

function FixTeam() {
  const actions = [
    { label: "A teammate has not arrived", text: "We will ping them and tell an organiser." },
    { label: "We need a designer or developer", text: "An organiser will look for a free builder." },
    { label: "I want to switch teams", text: "Talk to the organiser at the front desk first." },
  ];
  return (
    <section aria-labelledby="fix-h" className="rounded-[10px] border border-[var(--dash-line)] bg-[var(--dash-surface)] p-5">
      <h2 id="fix-h" className="text-[15px] font-medium text-ink">Fix your team</h2>
      <ul className="mt-3 space-y-1.5">
        {actions.map((a) => (
          <li key={a.label}><button type="button" onClick={() => toast({ tone: "info", title: "Organisers notified", text: a.text })} className="group flex w-full items-center justify-between gap-3 rounded-[6px] border border-[var(--dash-line)] px-3 py-2 text-left text-[13px] font-medium text-ink hover:bg-[var(--dash-hover)]">{a.label}<span aria-hidden="true" className="text-ink-muted transition-transform group-hover:translate-x-0.5">→</span></button></li>
        ))}
      </ul>
    </section>
  );
}

function Scoring({ cohort }: { cohort: Cohort }) {
  return (
    <section aria-labelledby="score-h" className="rounded-[10px] border border-[var(--dash-line)] bg-[var(--dash-surface)] p-5">
      <h2 id="score-h" className="text-[15px] font-medium text-ink">How you are scored</h2>
      <ul className="mt-4 space-y-2.5">
        {cohort.scoring.map((s) => (
          <li key={s.label}>
            <div className="flex justify-between text-[13px]"><span className="text-ink-soft">{s.label}</span><span className="font-medium text-ink">{s.points}</span></div>
            <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-[var(--dash-hover)]"><div className="h-full rounded-full bg-ink-soft" style={{ width: `${s.points * 2.5}%` }} /></div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Rules({ cohort }: { cohort: Cohort }) {
  return (
    <section aria-labelledby="rules-h" className="rounded-[10px] border border-[var(--dash-line)] bg-[var(--dash-surface)] p-5">
      <h2 id="rules-h" className="text-[15px] font-medium text-ink">House rules</h2>
      <ol className="mt-3 space-y-2.5">{cohort.rules.map((r, i) => <li key={r} className="flex gap-2.5 text-[13.5px] text-ink-soft"><span className="w-4 shrink-0 text-ink-muted">{i + 1}</span>{r}</li>)}</ol>
    </section>
  );
}
