import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/sections/Shared";
import { TeamGrid } from "@/components/sections/TeamGrid";
import { Container } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { getTeam } from "@/lib/repository";

export const metadata: Metadata = { title: "Team", description: "The founder, city hosts and volunteers behind Claude Community Kenya." };

export default async function TeamPage() {
  const team = await getTeam();
  return (
    <>
      <PageHero eyebrow="Team" title={<>Many hands, <em className="font-display text-clay">one room.</em></>} lead="Claude Community Kenya is run by volunteers in Nairobi, Mombasa and Kisumu. Here is who does what, and where we need you.">
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/get-involved?role=volunteer" arrow>Volunteer with us</ButtonLink>
          <ButtonLink href="/about" variant="secondary">Read our story</ButtonLink>
        </div>
      </PageHero>
      <section className="pb-24">
        <Container>
          {/* TODO(prisma): placeholder cards come from src/data/team.ts and are flagged placeholder: true */}
          <TeamGrid team={team} />
        </Container>
      </section>
      <CtaBand title="Want your face here?" lead="City hosts and volunteers are the heart of every event. Tell us your city and what you would like to help with." />
    </>
  );
}
