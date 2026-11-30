import type { Metadata } from "next";
import { PageHero } from "@/components/sections/Shared";
import { EventsExplorer } from "@/components/events/EventsExplorer";
import { Container } from "@/components/ui/Primitives";
import { ButtonLink } from "@/components/ui/Button";
import { BeadRing } from "@/components/patterns/Patterns";
import { getEvents, getUpcomingEvents } from "@/lib/repository";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Events", description: "Meetups, workshops, hackathons and conversations across Nairobi, Mombasa and Kisumu." };

export default async function EventsPage() {
  const [events, upcoming] = await Promise.all([getEvents(), getUpcomingEvents()]);
  return (
    <>
      <PageHero eyebrow="Events" title={<>Find a room <em className="font-display text-clay">near you.</em></>} lead="Meetups, workshops, build days and conversations in Nairobi, Mombasa and Kisumu. Every one is free.">
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={site.links.lumaNairobi} external arrow>Nairobi calendar on Luma</ButtonLink>
          <ButtonLink href={site.links.lumaMombasa} external variant="secondary">Mombasa calendar</ButtonLink>
        </div>
      </PageHero>

      <section aria-labelledby="upcoming" className="pb-10">
        <Container>
          <div className="relative isolate overflow-hidden rounded-[2rem] bg-ink px-7 py-10 text-on-dark sm:px-12">
            <BeadRing size={420} className="pointer-events-none absolute -right-24 -top-24 -z-10 opacity-20" />
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-clay-light">Upcoming</p>
            {upcoming.length ? (
              <h2 id="upcoming" className="mt-3 text-4xl text-on-dark">{upcoming.length} coming up</h2>
            ) : (
              <>
                <h2 id="upcoming" className="mt-3 font-display text-5xl italic text-on-dark">Tutaonana hivi karibuni.</h2>
                <p className="mt-3 max-w-xl text-on-dark-soft">The next events are being planned. Join the WhatsApp group and you will hear first, or follow the Luma calendar to get the invite.</p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ButtonLink href={site.links.whatsapp} external variant="light">Get a heads-up</ButtonLink>
                  <ButtonLink href={site.links.lumaGlobal} external variant="ghostDark">All Claude community events</ButtonLink>
                </div>
              </>
            )}
          </div>
        </Container>
      </section>

      <section aria-labelledby="past" className="pb-24 pt-10">
        <Container>
          <h2 id="past" className="mb-6 text-4xl text-ink">Past events</h2>
          {/* TODO(luma): merge Luma events here; this list reads from getEvents() */}
          <EventsExplorer events={events} />
        </Container>
      </section>
    </>
  );
}
