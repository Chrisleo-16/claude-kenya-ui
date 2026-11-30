import Link from "next/link";
import type { ReactNode } from "react";
import { Photo } from "@/components/ui/Photo";
import { BeadRing } from "@/components/patterns/Patterns";
import type { Photo as PhotoT } from "@/data/types";

/** One light layout for every auth screen: a real community photo on the left, the form card on the right. */
export function AuthShell({ title, lead, children, photo, quote, footer }: { title: ReactNode; lead: ReactNode; children: ReactNode; photo: PhotoT; quote: string; footer?: ReactNode }) {
  return (
    <section className="relative isolate overflow-hidden bg-paper">
      <div className="mx-auto grid min-h-[calc(100vh-9rem)] max-w-[1440px] lg:grid-cols-[1fr_1fr]">
        <div className="relative hidden overflow-hidden lg:block">
          <Photo photo={photo} priority className="absolute inset-0" sizes="50vw" />
          <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/15 to-transparent" />
          <BeadRing size={420} className="pointer-events-none absolute -right-24 -top-24 opacity-30 [&_circle]:fill-paper-card" />
          <div className="absolute inset-x-10 bottom-10 text-paper-card">
            <p className="font-mono text-xs uppercase tracking-[0.26em] text-on-band-soft">Karibu</p>
            <p className="mt-3 max-w-md font-display text-4xl italic leading-tight">{quote}</p>
          </div>
          <div aria-hidden="true" className="kikoi-v absolute inset-y-0 right-0 w-2.5" />
        </div>
        <div className="flex items-center px-5 py-14 sm:px-10">
          <div className="mx-auto w-full max-w-md">
            <h1 className="text-5xl leading-[1] text-ink">{title}</h1>
            <div className="mt-3 text-ink-soft">{lead}</div>
            <div className="mt-8 rounded-[1.5rem] border border-sand-2/80 bg-paper-card p-6 shadow-[var(--shadow-card)] sm:p-8">{children}</div>
            {footer && <div className="mt-6 text-center text-sm text-ink-soft">{footer}</div>}
            <p className="mt-8 text-center text-xs text-ink-muted">By continuing you agree to the <Link href="/code-of-conduct" className="underline underline-offset-2">Code of Conduct</Link> and <Link href="/privacy" className="underline underline-offset-2">Privacy notice</Link>.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
