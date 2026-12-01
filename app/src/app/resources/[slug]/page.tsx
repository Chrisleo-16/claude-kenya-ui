import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Breadcrumb, CtaBand, PageHero } from "@/components/sections/Shared";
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
      <div className="bg-paper"><Container className="pt-8"><Breadcrumb items={[{ href: "/resources", label: "Learn" }, { label: guide.title }]} /></Container></div>
      <PageHero eyebrow={`Guide ${guide.number} · ${guide.minutes} min read`} title={guide.title} lead={guide.summary} />
      <Container className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-12 py-16 lg:grid-cols-[220px_minmax(0,1fr)]">
        <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-clay">On this page</p>
          <ol className="mt-4 space-y-2 border-l-2 border-sand-2 text-sm">
            {guide.sections.map((s, i) => <li key={s.heading}><a href={`#s-${i}`} className="-ml-0.5 block border-l-2 border-transparent pl-4 text-ink-soft hover:border-clay hover:text-ink">{s.heading}</a></li>)}
          </ol>
        </nav>
        <article className="prose-cck min-w-0 max-w-3xl">
          {guide.sections.map((s, i) => (
            <section key={s.heading} id={`s-${i}`} className="scroll-mt-24">
              <h2>{s.heading}</h2>
              {s.body.map((p, j) => <p key={j}>{p}</p>)}
              {s.code && <pre className="my-6 overflow-x-auto rounded-[var(--card-radius-media)] bg-night p-5 font-mono text-sm leading-relaxed text-on-dark"><code>{s.code}</code></pre>}
            </section>
          ))}
          {next && (
            <Link href={`/resources/${next.slug}`} className="cck-card cck-card-hover tone-clay not-prose mt-14 flex min-h-[160px] flex-col justify-between no-underline">
              <span className="cck-card-label">Next guide</span>
              <span className="flex items-end justify-between gap-4"><span className="cck-card-title text-[1.9rem]">{next.title}</span><span aria-hidden="true" className="text-3xl">→</span></span>
            </Link>
          )}
        </article>
      </Container>
      <CtaBand />
    </>
  );
}
