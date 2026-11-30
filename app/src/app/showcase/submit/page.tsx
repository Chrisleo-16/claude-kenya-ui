import type { Metadata } from "next";
import { Breadcrumb } from "@/components/sections/Shared";
import { ShowcaseSubmitForm } from "@/components/forms/ShowcaseSubmitForm";
import { Container, Eyebrow } from "@/components/ui/Primitives";
import { KangaPlate } from "@/components/patterns/Patterns";

export const metadata: Metadata = { title: "Share your work", description: "Submit a project, demo, tool or prompt to the Claude Community Kenya showcase." };

export default function ShowcaseSubmitPage() {
  return (
    <section className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="beads-field absolute inset-x-0 top-0 -z-10 h-96 opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <Container className="grid gap-12 pb-24 pt-8 lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <Breadcrumb items={[{ href: "/showcase", label: "Showcase" }, { label: "Share your work" }]} />
          <Eyebrow className="mt-12">Showcase</Eyebrow>
          <h1 className="mt-5 text-6xl leading-[0.98] text-ink sm:text-7xl">Share what you <em className="font-display text-clay">built.</em></h1>
          <p className="mt-5 text-lg text-ink-soft">Half-finished is fine. Weekend hacks are fine. If Claude helped you make it, the community wants to see it.</p>
          <KangaPlate className="mt-10 hidden lg:block" proverb="Little by little fills the measure." translation="A Kenyan proverb about shipping small and often." />
        </div>
        <div className="lg:pt-16"><ShowcaseSubmitForm /></div>
      </Container>
    </section>
  );
}
