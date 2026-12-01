"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { cn } from "@/lib/format";
import { filterLabel, kindLabel, levels, type Resource, type ResourceKind, type ResourceLevel } from "@/data/resources";
import { Mascot } from "./Mascot";

const kinds: ResourceKind[] = ["guide", "official", "community", "tool"];
const norm = (s: string) => s.toLowerCase().normalize("NFKD");

/** Search, filter chips, a featured row, and one grid grouped Start / Build / Ship. */
export function ResourcesLibrary({ items }: { items: Resource[] }) {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState<ResourceKind | "all">("all");
  const [level, setLevel] = useState<ResourceLevel | null>(null);

  const query = norm(q.trim());
  const matches = useMemo(
    () => items.filter((r) => (kind === "all" || r.kind === kind) && (!level || r.level === level) && (!query || norm(`${r.title} ${r.reason} ${kindLabel[r.kind]} ${r.meta}`).includes(query))),
    [items, kind, level, query],
  );
  const filtering = kind !== "all" || level !== null || query !== "";
  const featured = items.filter((r) => r.featured);
  const countOf = (k: ResourceKind | "all") => (k === "all" ? items.length : items.filter((r) => r.kind === k).length);
  // While nothing is filtered, the "Start here" row holds the featured items, so the grid below skips them.
  const grid = filtering ? matches : matches.filter((r) => !r.featured);
  const reset = () => { setQ(""); setKind("all"); setLevel(null); };

  return (
    <div>
      <div role="search" className="flex flex-col gap-3 lg:flex-row lg:items-center">
        <div className="relative lg:w-[360px]">
          <label htmlFor="lib-search" className="sr-only">Search guides, docs, tools and community links</label>
          <svg viewBox="0 0 16 16" aria-hidden="true" className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-muted" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"><path d="M7.2 12.2a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM14 14l-3.2-3.2" /></svg>
          <input
            id="lib-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search guides, docs and tools"
            autoComplete="off"
            className="h-11 w-full rounded-[10px] border border-[var(--lib-edge)] bg-[var(--lib-card)] pl-10 pr-3 text-[15px] text-ink placeholder:text-ink-muted focus:border-ink focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay"
          />
        </div>
        <div role="group" aria-label="Filter by type" className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 lg:pb-0">
          <Chip active={kind === "all"} onClick={() => setKind("all")} count={countOf("all")}>All</Chip>
          {kinds.map((k) => <Chip key={k} active={kind === k} onClick={() => setKind(kind === k ? "all" : k)} count={countOf(k)}>{filterLabel[k]}</Chip>)}
        </div>
      </div>
      <div role="group" aria-label="Filter by level" className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="mr-1 text-[13px] text-ink-muted">Level</span>
        {levels.map((l) => <Chip key={l.id} active={level === l.id} onClick={() => setLevel(level === l.id ? null : l.id)} subtle>{l.label}</Chip>)}
        {filtering && <button type="button" onClick={reset} className="ml-1 rounded-[8px] px-2 py-1 text-[13px] text-ink-muted underline underline-offset-4 hover:text-ink">Clear filters</button>}
      </div>

      <p role="status" aria-live="polite" className="mt-6 text-[13px] text-ink-muted">
        {matches.length === 0 ? "No resources match." : filtering ? `${matches.length} of ${items.length} resources` : `${items.length} resources: ${countOf("guide")} guides and ${items.length - countOf("guide")} curated links`}
      </p>

      {!filtering && (
        <section aria-labelledby="featured-h" className="mt-4">
          <h2 id="featured-h" className="text-[13px] font-medium text-ink-muted">Start here</h2>
          <ul className="mt-3 grid gap-3 md:grid-cols-3">
            {featured.map((r) => <li key={r.id}><Card r={r} large /></li>)}
          </ul>
        </section>
      )}

      {matches.length === 0 ? (
        <div className="mt-6 flex flex-col items-center rounded-[10px] border border-dashed border-[var(--lib-edge)] px-6 py-14 text-center">
          <Mascot className="h-9 w-auto text-ink-muted" />
          <p className="cck-lib-title mt-5 text-[1.35rem] text-ink">Claude could not find that.</p>
          <p className="mt-1.5 max-w-sm text-[15px] text-ink-muted">Nothing matches {query ? <>&ldquo;{q.trim()}&rdquo;</> : "those filters"}. Try a shorter word, or clear the filters.</p>
          <button type="button" onClick={reset} className="mt-5 inline-flex h-10 items-center rounded-[8px] bg-ink px-4 text-[14px] font-medium text-paper hover:opacity-90">Clear search and filters</button>
        </div>
      ) : (
        <div className="mt-8 space-y-10">
          {levels.map((l) => {
            const group = grid.filter((r) => r.level === l.id);
            if (!group.length) return null;
            return (
              <section key={l.id} aria-labelledby={`lvl-${l.id}`}>
                <div className="flex items-baseline justify-between gap-4 border-b border-[var(--lib-edge)]/50 pb-2.5">
                  <h2 id={`lvl-${l.id}`} className="cck-lib-title text-[1.35rem] text-ink">{l.label}<span className="ml-2 text-[13px] font-normal text-ink-muted">{group.length}</span></h2>
                  <p className="hidden text-[13px] text-ink-muted sm:block">{l.blurb}</p>
                </div>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {group.map((r) => <li key={r.id}><Card r={r} /></li>)}
                </ul>
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}

function Chip({ children, active, onClick, count, subtle }: { children: React.ReactNode; active: boolean; onClick: () => void; count?: number; subtle?: boolean }) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[8px] border px-3 text-[13px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay",
        active ? "border-ink bg-ink text-paper" : "border-[var(--lib-edge)] bg-transparent text-ink-soft hover:bg-[var(--lib-hover)] hover:text-ink",
        subtle && "h-7",
      )}
    >
      {children}
      {count !== undefined && <span className={cn("text-[12px] font-normal", active ? "text-paper/70" : "text-ink-muted")}>{count}</span>}
    </button>
  );
}

function Card({ r, large }: { r: Resource; large?: boolean }) {
  const body = (
    <>
      <span className="flex items-center justify-between gap-2 text-[12px]">
        <span className="inline-flex h-6 items-center rounded-[6px] bg-[var(--lib-hover)] px-2 font-medium text-ink-soft">{kindLabel[r.kind]}</span>
        <span className="text-ink-muted">{r.meta}</span>
      </span>
      <span className={cn("cck-lib-title mt-3 flex items-start justify-between gap-2 text-ink", large ? "text-[1.3rem] leading-snug" : "text-[1.1rem] leading-snug")}>
        <span>{r.title}</span>
        <span aria-hidden="true" className="mt-0.5 shrink-0 text-ink-muted transition-transform group-hover:translate-x-0.5">{r.external ? "↗" : "→"}</span>
      </span>
      <span className="mt-1.5 block text-[14px] leading-relaxed text-ink-muted">{r.reason}</span>
      {r.external && <span className="sr-only"> (opens in a new tab)</span>}
    </>
  );
  const cls = cn(
    "group flex h-full flex-col rounded-[10px] border border-[var(--lib-edge)] bg-[var(--lib-card)] p-4 transition-colors hover:bg-[var(--lib-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-clay",
    large && "p-5",
  );
  return r.external ? <a href={r.href} target="_blank" rel="noopener noreferrer" className={cls}>{body}</a> : <Link href={r.href} className={cls}>{body}</Link>;
}
