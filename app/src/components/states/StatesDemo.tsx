"use client";

import { useState } from "react";
import { useErrorModal } from "./ErrorModalProvider";
import { KikoiProgress, PageSkeleton, SkeletonCard, SkeletonText } from "./Loaders";
import { ErrorScreen } from "./ErrorScreen";
import { toast } from "./Toast";
import { errorCopy, type ErrorKind } from "@/lib/errors";
import { TimeBadge } from "@/components/member/TimeBadge";
import { cn } from "@/lib/format";
import { Button } from "@heroui/button";
import { ClaudeThinking, SkatingClawd } from "@/components/ui/ClaudeThinking";
import { SubmitButton } from "@/components/forms/Fields";

const kinds = Object.keys(errorCopy) as ErrorKind[];
const skeletons = ["grid", "article", "list", "form", "dashboard"] as const;
const iso = (h: number) => new Date(Date.now() + h * 3_600_000).toISOString();

export function StatesDemo() {
  const { show } = useErrorModal();
  const [sk, setSk] = useState<(typeof skeletons)[number]>("grid");
  const [screen, setScreen] = useState<ErrorKind>("not-found");
  const [busy, setBusy] = useState(true);
  return (
    <div className="space-y-16">
      <Block title="Splash intro" lead="Plays once per browser session. Reduced motion gets a short fade.">
        <div className="flex flex-wrap gap-3">
          {/* Full page loads on purpose: the intro decides whether to play before React starts. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/?intro=replay" className="inline-flex h-11 items-center rounded-full bg-clay px-5 font-semibold text-paper-card">Replay the intro</a>
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a href="/?intro=replay&intro-t=1.4" className="inline-flex h-11 items-center rounded-full border-[1.5px] border-ink px-5 font-semibold text-ink">Freeze at 1.4 seconds</a>
        </div>
      </Block>

      <Block title="ClaudeThinking" lead="The one loader used everywhere: route loading screens, form submits, submission panels and HeroUI buttons. Claude skates left and right on a small board. Reduced motion keeps him still on the board while the label pulses.">
        <div data-loader-demo className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="grid min-h-36 place-items-center rounded-[1.25rem] border border-sand-2 bg-paper-card p-6"><ClaudeThinking /></div>
          <div className="grid min-h-36 place-items-center rounded-[1.25rem] border border-sand-2 bg-paper-card p-6"><ClaudeThinking label="Loading the season..." /></div>
          <div className="grid min-h-36 place-items-center rounded-[1.25rem] border border-sand-2 bg-paper-card p-6"><span role="status" aria-label="Loading" className="inline-flex cck-think-muted"><SkatingClawd size="lg" /></span></div>
          <div className="grid min-h-36 place-items-center rounded-[1.25rem] bg-night p-6 text-on-dark-soft"><ClaudeThinking label="Thinking..." tone="inherit" /></div>
        </div>
        <div data-loader-buttons className="mt-4 grid gap-4 rounded-[1.25rem] border border-sand-2 bg-paper-card p-6 md:grid-cols-[1fr_1fr_auto] md:items-center">
          <Button
            isLoading={busy}
            spinner={<ClaudeThinking label="Signing in..." showLabel={false} tone="inherit" />}
            radius="full"
            className="h-12 w-full bg-ink text-[13px] font-medium text-paper-card data-[loading=true]:opacity-100 data-[disabled=true]:opacity-100"
          >
            <span className="grid">
              <span className={cn("col-start-1 row-start-1 uppercase", busy && "invisible")}>Sign in</span>
              <span aria-hidden="true" className={cn("cck-think-label col-start-1 row-start-1 text-[14px] font-normal text-paper-card", !busy && "invisible")}>Signing in...</span>
            </span>
          </Button>
          <form onSubmit={(e) => e.preventDefault()}><SubmitButton pending={busy} pendingLabel="Sending your idea...">Send my talk idea</SubmitButton></form>
          <button type="button" onClick={() => setBusy((b) => !b)} className="h-10 rounded-full border border-ink/25 px-4 text-sm font-medium text-ink hover:bg-paper-alt">{busy ? "Stop loading" : "Start loading"}</button>
        </div>
        <div className="mt-4 rounded-[1.25rem] bg-paper-card p-6"><KikoiProgress className="w-full max-w-md" /></div>
      </Block>

      <Block title="Skeletons" lead="Every route has a loading.tsx built from these.">
        <div className="mb-5 flex flex-wrap gap-2">{skeletons.map((s) => <button key={s} type="button" aria-pressed={sk === s} onClick={() => setSk(s)} className={cn("h-9 rounded-full border px-4 text-sm font-semibold capitalize", sk === s ? "border-ink bg-ink text-paper-card" : "border-sand-2 text-ink-soft")}>{s}</button>)}</div>
        <div data-page-skeleton-demo className="overflow-hidden rounded-[1.5rem] border border-sand-2 bg-paper"><PageSkeleton variant={sk} /></div>
        <div className="mt-6 grid gap-5 md:grid-cols-3"><SkeletonCard /><SkeletonCard media={false} /><div className="rounded-[1.5rem] bg-paper-card p-6"><SkeletonText lines={5} /></div></div>
      </Block>

      <Block title="Error modals" lead="Accessible alert dialog: focus moves to the primary action, Escape closes, focus returns.">
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {kinds.map((k) => (
            <button key={k} type="button" onClick={() => show(k, { details: k === "validation" ? ["Enter an email address like you@example.com.", "Give your project a title."] : undefined, onRetry: () => new Promise((r) => setTimeout(r, 900)) })} className="rounded-2xl border border-sand-2 bg-paper-card p-4 text-left hover:border-clay">
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-clay">{k}</span>
              <span className="mt-1 block font-semibold text-ink">{errorCopy[k].title}</span>
            </button>
          ))}
        </div>
      </Block>

      <Block title="Full-page error screens" lead="Used by error.tsx, not-found.tsx and global-error.tsx.">
        <div className="mb-5 flex flex-wrap gap-2">{(["not-found", "server", "offline"] as ErrorKind[]).map((k) => <button key={k} type="button" aria-pressed={screen === k} onClick={() => setScreen(k)} className={cn("h-9 rounded-full border px-4 text-sm font-semibold", screen === k ? "border-ink bg-ink text-paper-card" : "border-sand-2 text-ink-soft")}>{k}</button>)}</div>
        <div className="overflow-hidden rounded-[1.5rem] border border-sand-2"><ErrorScreen kind={screen} code={screen === "not-found" ? "404" : screen === "server" ? "500" : undefined} onRetry={() => toast({ tone: "info", title: "Retry pressed" })} /></div>
      </Block>

      <Block title="Toasts">
        <div className="flex flex-wrap gap-3">
          <button type="button" onClick={() => toast({ tone: "success", title: "Thank you", text: "Your form was sent." })} className="h-11 rounded-full bg-clay px-5 font-semibold text-paper-card">Success</button>
          <button type="button" onClick={() => toast({ tone: "info", title: "Heads up", text: "The next meetup is being planned." })} className="h-11 rounded-full bg-ink px-5 font-semibold text-paper-card">Info</button>
          <button type="button" onClick={() => toast({ tone: "error", title: "Sorry", text: "That did not send. Try again." })} className="h-11 rounded-full border-[1.5px] border-error px-5 font-semibold text-error">Error</button>
          <button type="button" onClick={() => toast({ tone: "loading", title: "Saving", text: "One moment." })} className="h-11 rounded-full border-[1.5px] border-ink px-5 font-semibold text-ink">Loading</button>
        </div>
      </Block>

      <Block title="Time-aware badges" lead="Replace the stale hard-coded &ldquo;Tonight&rdquo;.">
        <div className="flex flex-wrap gap-3 rounded-[1.5rem] bg-paper-card p-6">
          <TimeBadge startsAt={iso(0.5)} endsAt={iso(10)} />
          <TimeBadge startsAt={iso(5)} endsAt={iso(14)} />
          <TimeBadge startsAt={iso(30)} endsAt={iso(40)} />
          <TimeBadge startsAt={iso(100)} endsAt={iso(110)} />
          <TimeBadge startsAt={iso(-2)} endsAt={iso(3)} />
          <TimeBadge startsAt={iso(-40)} endsAt={iso(-30)} />
        </div>
      </Block>

      <Block title="Demo switches for forms">
        <ul className="list-disc space-y-1 pl-5 text-ink-soft">
          <li>Email ending in <code className="font-mono text-ink">@fail.test</code>: submit failure</li>
          <li>Email ending in <code className="font-mono text-ink">@limit.test</code>: rate limited</li>
          <li>Email ending in <code className="font-mono text-ink">@expired.test</code>: session expired</li>
          <li><a className="text-clay underline" href="/showcase?demo=load-failed">/showcase?demo=load-failed</a>: failed data load</li>
          <li><a className="text-clay underline" href="/dashboard/impact-lab?demo=submission-failed">/dashboard/impact-lab?demo=submission-failed</a>: submission fails to load</li>
          <li>Turn off your network: the offline modal appears</li>
        </ul>
      </Block>
    </div>
  );
}

function Block({ title, lead, children }: { title: string; lead?: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className="text-3xl text-ink">{title}</h2>
      {lead && <p className="mt-1 text-ink-soft">{lead}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}
