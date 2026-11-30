import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaBand } from "@/components/sections/Shared";
import { Container } from "@/components/ui/Primitives";
import { getGuide, getGuides } from "@/lib/repository";

export async function generateStaticParams() {
  return (await getGuides()).map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/resources/[slug]">): Promise<Metadata> {
  const g = await getGuide((await params).slug);
  return g ? { title: g.title, description: g.summary } : { title: "Guide not found" };
}

export default async function GuidePage({ params }: PageProps<"/resources/[slug]">) {
  const { slug } = await params;
  const [guide, guides] = await Promise.all([getGuide(slug), getGuides()]);
  if (!guide) notFound();
  const idx = guides.findIndex((g) => g.slug === slug);
  const next = guides[idx + 1];
  return (
    <>
      <header className="relative isolate overflow-hidden bg-ink text-on-dark">
        <span aria-hidden="true" className="pointer-events-none absolute -right-6 -top-16 -z-10 font-display text-[18rem] italic leading-none text-clay opacity-25 sm:text-[26rem]">{guide.number}</span>
        <Container className="pb-16 pt-10">
          <nav aria-label="Breadcrumb" className="font-mono text-[11px] uppercase tracking-[0.18em] text-on-dark-muted"><Link href="/resources" className="hover:text-clay-light">Learn</Link> / <span aria-current="page" className="text-on-dark">{guide.title}</span></nav>
          <p className="mt-12 font-mono text-xs uppercase tracking-[0.22em] text-clay-light">Guide {guide.number} · {guide.minutes} min read</p>
          <h1 className="mt-4 text-6xl text-on-dark sm:text-8xl">{guide.title}</h1>
          <p className="mt-5 max-w-2xl text-xl text-on-dark-soft">{guide.summary}</p>
        </Container>
        <div aria-hidden="true" className="kikoi h-2" />
      </header>
      <Container className="grid gap-12 py-16 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-clay">On this page</p>
          <ol className="mt-4 space-y-2 border-l-2 border-sand-2 text-sm">
            {guide.sections.map((s, i) => <li key={s.heading}><a href={`#s-${i}`} className="-ml-0.5 block border-l-2 border-transparent pl-4 text-ink-soft hover:border-clay hover:text-ink">{s.heading}</a></li>)}
          </ol>
        </nav>
        <article className="prose-cck max-w-3xl">
          {guide.sections.map((s, i) => (
            <section key={s.heading} id={`s-${i}`} className="scroll-mt-24">
              <h2>{s.heading}</h2>
              {s.body.map((p, j) => <p key={j}>{p}</p>)}
              {s.code && <pre className="my-6 overflow-x-auto rounded-2xl bg-ink p-5 font-mono text-sm leading-relaxed text-on-dark"><code>{s.code}</code></pre>}
            </section>
          ))}
          {next && (
            <Link href={`/resources/${next.slug}`} className="not-prose mt-14 flex items-center justify-between rounded-[1.5rem] bg-clay p-7 text-paper-card no-underline transition hover:bg-clay-dark">
              <span><span className="block font-mono text-xs uppercase tracking-[0.2em] text-on-band-soft">Next guide</span><span className="mt-1 block font-serif text-3xl">{next.title}</span></span>
              <span aria-hidden="true" className="text-3xl">→</span>
            </Link>
          )}
        </article>
      </Container>
      <CtaBand />
    </>
  );
}
