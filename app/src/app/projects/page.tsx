import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/sections/Shared";
import { Chip, Container } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { getProjects } from "@/lib/repository";
import { cn } from "@/lib/format";

export const metadata: Metadata = { title: "Projects", description: "Open-source projects and build-day winners from the Claude Community Kenya." };

export default async function ProjectsPage() {
  const projects = await getProjects();
  return (
    <>
      <PageHero eyebrow="Projects" title={<>Built here, <em className="font-display text-clay">in the open.</em></>} lead="Community tools and the winners from our build days. Want to contribute? Pick one and say hello.">
        <ButtonLink href="/showcase/submit" arrow>Submit your project</ButtonLink>
      </PageHero>
      <section className="pb-24">
        <Container>
          <ul className="grid gap-5 md:grid-cols-2">
            {projects.map((p, i) => (
              <li key={p.id} className={cn("group relative overflow-hidden rounded-[1.75rem] border p-7 shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)] sm:p-9", i === 0 ? "border-ink bg-ink text-on-dark md:col-span-2 md:grid md:grid-cols-[1fr_auto] md:items-end md:gap-10" : "border-sand-2/80 bg-paper-card")}>
                <div>
                  <div className="flex items-center gap-3">
                    <Chip tone={p.status === "Live" ? "clay" : i === 0 ? "ink" : "outline"}>{p.status}</Chip>
                    <span className={cn("font-sans font-semibold text-[13px]", i === 0 ? "text-on-dark-muted" : "text-ink-muted")}>{p.owner}</span>
                  </div>
                  <h2 className={cn("mt-5 text-4xl", i === 0 ? "text-on-dark sm:text-5xl" : "text-ink")}>{p.name}</h2>
                  <p className={cn("mt-3 max-w-2xl leading-relaxed", i === 0 ? "text-on-dark-soft" : "text-ink-soft")}>{p.description}</p>
                  <ul className="mt-5 flex flex-wrap gap-2">{p.stack.map((s) => <li key={s} className={cn("rounded-full px-3 py-1 font-sans font-semibold text-[13px]", i === 0 ? "bg-white/10 text-on-dark" : "bg-paper-alt text-ink-soft")}>{s}</li>)}</ul>
                </div>
                <div className="mt-6 flex gap-4 text-sm font-semibold">
                  {p.demoUrl && <a href={p.demoUrl} className={i === 0 ? "text-clay-light hover:underline" : "text-clay hover:underline"}>See it live →</a>}
                  {p.codeUrl && <a href={p.codeUrl} className={i === 0 ? "text-on-dark hover:underline" : "text-ink hover:underline"}>Code</a>}
                </div>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      <CtaBand title="Ship something with us." />
    </>
  );
}
