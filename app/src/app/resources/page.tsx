import type { Metadata } from "next";
import { CtaBand } from "@/components/sections/Shared";
import { Container } from "@/components/ui/Primitives";
import { ResourcesLibrary } from "@/components/resources/ResourcesLibrary";
import { getGuides } from "@/lib/repository";
import { curated, guideLevels, type Resource } from "@/data/resources";

export const metadata: Metadata = { title: "Learn", description: "Six short guides, plus the official Claude docs, courses and tools we use, in one library." };

export default async function ResourcesPage() {
  const guides = await getGuides();
  const guideItems: Resource[] = guides.map((g) => ({
    id: `guide-${g.slug}`,
    kind: "guide",
    level: guideLevels[g.slug] ?? "build",
    title: g.title,
    reason: g.summary,
    href: `/resources/${g.slug}`,
    external: false,
    meta: `${g.minutes} min`,
    featured: g.slug === "getting-started" || g.slug === "claude-code",
  }));
  // Featured order: Getting Started, Claude Code, then the official Claude Academy card.
  const items = [...guideItems, ...curated];
  return (
    <>
      <section className="bg-paper">
        <Container className="pb-16 pt-12 sm:pt-16">
          <h1 className="cck-lib-title max-w-3xl text-[2.6rem] leading-[1.02] tracking-[-0.045em] text-ink sm:text-[3.6rem]">Learn Claude, step by step.</h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-ink-muted">Six short guides, plus the official Claude docs, courses and tools we use, in one place.</p>
          <div className="mt-8"><ResourcesLibrary items={items} /></div>
        </Container>
      </section>
      <CtaBand title="Learn faster in a room." lead="Workshops pair you with people who have done it before. Come to the next one." />
    </>
  );
}
