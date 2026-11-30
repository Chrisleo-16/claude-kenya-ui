"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import type { ShowcaseCategory, ShowcasePost } from "@/data/types";
import { fetchShowcase } from "@/lib/api";
import { useErrorModal } from "@/components/states/ErrorModalProvider";
import { SkeletonGrid } from "@/components/states/Loaders";
import { ClaudeThinking } from "@/components/ui/ClaudeThinking";
import { cn, formatDate } from "@/lib/format";

const cats: ("All" | ShowcaseCategory)[] = ["All", "Projects", "Demos", "Tools", "Prompts", "Workflows", "MCP servers"];

/**
 * Client feed: kikoi skeletons while loading, the friendly modal on failure (with Try again),
 * and an inline retry card so the page never sits on a stuck spinner.
 * Demo: add ?demo=load-failed to the URL to see the failure state.
 */
export function ShowcaseFeed() {
  const { showError } = useErrorModal();
  const [posts, setPosts] = useState<ShowcasePost[] | null>(null);
  const [failed, setFailed] = useState(false);
  const [cat, setCat] = useState<(typeof cats)[number]>("All");

  const [attempt, setAttempt] = useState(0);

  const retry = useCallback(() => {
    setFailed(false);
    setPosts(null);
    setAttempt((n) => n + 1);
  }, []);

  useEffect(() => {
    let live = true;
    // Only the very first attempt honours the ?demo=load-failed switch, so Try again recovers.
    const fail = attempt === 0 && new URLSearchParams(window.location.search).get("demo") === "load-failed";
    fetchShowcase({ fail })
      .then((p) => { if (live) setPosts(p); })
      .catch((err) => {
        if (!live) return;
        setFailed(true);
        showError(err, { onRetry: retry });
      });
    return () => { live = false; };
  }, [attempt, retry, showError]);

  const list = useMemo(() => (posts ?? []).filter((p) => cat === "All" || p.category === cat), [posts, cat]);

  return (
    <div>
      <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2">
        {cats.map((c) => (
          <button key={c} type="button" aria-pressed={cat === c} onClick={() => setCat(c)} className={cn("h-10 rounded-full border px-4 text-sm font-semibold transition-colors", cat === c ? "border-ink bg-ink text-paper-card" : "border-sand-2 bg-paper-card text-ink-soft hover:border-ink-faint hover:text-ink")}>{c}</button>
        ))}
      </div>
      <div className="mt-8" aria-live="polite" aria-busy={posts === null && !failed}>
        {failed ? (
          <div className="rounded-[1.5rem] border border-dashed border-sand-2 bg-paper-card p-10 text-center">
            <p className="font-display text-3xl text-ink">Sorry, the feed did not load.</p>
            <p className="mt-2 text-ink-soft">Nothing is wrong with your device. Try again in a moment.</p>
            <button type="button" onClick={retry} className="mt-6 inline-flex h-12 items-center rounded-full bg-clay px-6 font-semibold text-paper-card hover:bg-clay-dark">Try again</button>
          </div>
        ) : posts === null ? (
          <>
            <ClaudeThinking label="Loading projects..." className="mb-6" />
            <SkeletonGrid count={6} media={false} />
          </>
        ) : list.length === 0 ? (
          <p className="rounded-[1.5rem] border border-dashed border-sand-2 p-10 text-center text-ink-soft">Nothing in {cat} yet. Be the first to share one.</p>
        ) : (
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <li key={p.id} className="group flex flex-col rounded-[1.5rem] border border-sand-2/80 bg-paper-card p-6 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-clay/10 px-3 py-1 text-xs font-semibold text-clay-dark">{p.category}</span>
                  <span className="font-mono text-[11px] text-ink-muted">{formatDate(p.createdAt, { day: "numeric", month: "short" })}</span>
                </div>
                <h3 className="mt-5 text-2xl leading-snug text-ink">{p.title}</h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-ink-soft">{p.summary}</p>
                <div className="mt-5 flex flex-wrap gap-1.5">{p.tags.map((t) => <span key={t} className="rounded-full bg-paper-alt px-2.5 py-1 text-xs text-ink-soft">{t}</span>)}</div>
                <div className="mt-5 flex items-center justify-between border-t border-sand-2 pt-4 text-sm text-ink-muted">
                  <span>{p.author.name} · {p.author.city}</span>
                  <span className="flex gap-3"><span aria-label={`${p.reactions} reactions`}>♥ {p.reactions}</span><span aria-label={`${p.comments} comments`}>💬 {p.comments}</span></span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
