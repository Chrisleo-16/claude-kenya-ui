import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/sections/Shared";
import { Container } from "@/components/ui/Primitives";
import { BeadRing } from "@/components/patterns/Patterns";
import { getReports } from "@/lib/repository";
import { formatDate } from "@/lib/format";

export const metadata: Metadata = { title: "Reports", description: "Impact Lab results and Claude Conversations write-ups." };

export default async function ReportsPage() {
  const reports = await getReports();
  return (
    <>
      <PageHero eyebrow="Reports" title={<>What happened, <em className="font-display text-clay">in numbers.</em></>} lead="Impact Lab results, build-day winners and the published write-ups from Claude Conversations." />
      <section className="pb-24">
        <Container>
          <ol className="grid gap-5 md:grid-cols-2">
            {reports.map((r, i) => {
              const inner = (
                <>
                  {i === 0 && <BeadRing size={380} className="pointer-events-none absolute -right-20 -top-20 opacity-25" />}
                  <div className="relative">
                    <p className={`font-mono text-[11px] uppercase tracking-[0.2em] ${i === 0 ? "text-on-band-soft" : "text-clay"}`}>{r.kind} · {formatDate(r.date)}</p>
                    <h2 className={`mt-4 text-3xl leading-tight sm:text-4xl ${i === 0 ? "text-paper-card" : "text-ink"}`}>{r.title}</h2>
                    <p className={`mt-3 ${i === 0 ? "text-paper-card" : "text-ink-soft"}`}>{r.summary}</p>
                    <p className={`mt-6 text-sm font-semibold ${i === 0 ? "text-paper-card" : "text-clay"}`}>{r.external ? "Open the PDF" : "Read the report"} →{r.external && <span className="sr-only"> (opens in a new tab)</span>}</p>
                  </div>
                </>
              );
              const cls = `group relative block h-full overflow-hidden rounded-[1.75rem] p-8 transition hover:-translate-y-1 ${i === 0 ? "bg-clay shadow-[var(--shadow-lift)]" : "border border-sand-2/80 bg-paper-card shadow-[var(--shadow-card)]"}`;
              return (
                <li key={r.id} className={i === 0 ? "md:col-span-2" : ""}>
                  {r.external ? <a href={r.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a> : <Link href={r.href} className={cls}>{inner}</Link>}
                </li>
              );
            })}
          </ol>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
