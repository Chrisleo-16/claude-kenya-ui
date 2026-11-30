import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand, PageHero } from "@/components/sections/Shared";
import { PhotoWall } from "@/components/gallery/Lightbox";
import { EventPoster } from "@/components/ui/EventPoster";
import { Container, SectionHeader } from "@/components/ui/Primitives";
import { getAlbums, getEvents } from "@/lib/repository";
import { formatDate } from "@/lib/format";
import { realPhotos } from "@/data/media";

export const metadata: Metadata = { title: "Gallery", description: "Faces and moments from Claude Community Kenya meetups, workshops and build days." };

export default async function GalleryPage() {
  const [albums, events] = await Promise.all([getAlbums(), getEvents()]);
  const eventAlbums = albums.filter((a) => a.eventSlug);
  return (
    <>
      <PageHero eyebrow="Gallery" title={<>The faces <em className="font-display text-clay">of CCK.</em></>} lead="Every photo here is from a real community event. Select one to see it larger.">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-ink-muted">{realPhotos.length} photos · {eventAlbums.length} event albums</p>
      </PageHero>
      <section className="pb-20">
        <Container>
          {/* TODO(r2): photos come from the R2 bucket; see getAlbums() in src/lib/repository.ts */}
          <PhotoWall photos={realPhotos} />
        </Container>
      </section>
      <section className="bg-paper-alt py-24">
        <Container>
          <SectionHeader eyebrow="Albums" title="By event" lead="Event albums fill up as organisers upload photos after each meetup." />
          <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {eventAlbums.map((a) => {
              const ev = events.find((e) => e.slug === a.eventSlug)!;
              const ready = a.photos.filter((p) => p.src).length;
              return (
                <li key={a.id}>
                  <Link href={`/events/${a.eventSlug}`} className="group block overflow-hidden rounded-[1.5rem] bg-paper-card shadow-[var(--shadow-card)] transition hover:-translate-y-1 hover:shadow-[var(--shadow-lift)]">
                    <EventPoster event={ev} size="sm" showDate={false} className="aspect-[4/3]" />
                    <div className="p-5">
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.18em] text-clay">{formatDate(a.date, { day: "numeric", month: "short", year: "numeric" })}</p>
                      <h3 className="mt-1 text-xl leading-snug text-ink group-hover:text-clay-dark">{a.title}</h3>
                      <p className="mt-2 text-sm text-ink-muted">{ready ? `${ready} photos` : "Photos being uploaded"}</p>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>
      <CtaBand title="Be in the next photo." />
    </>
  );
}
