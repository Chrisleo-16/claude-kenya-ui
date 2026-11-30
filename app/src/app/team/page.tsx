import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/sections/Shared";
import { People } from "@/components/sections/People";
import { ButtonLink } from "@/components/ui/Button";
import { getTeam } from "@/lib/repository";

export const metadata: Metadata = { title: "Team", description: "The organisers behind Claude Community Kenya: Peter Kibet and Billy Mwangi." };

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
      <People team={team} action={{ href: "/get-involved?role=volunteer", label: "Volunteer with us" }} className="pt-4 sm:pt-8" />
      <CtaBand title="Want your face here?" lead="City hosts and volunteers are the heart of every event. Tell us your city and what you would like to help with." />
    </>
  );
}
