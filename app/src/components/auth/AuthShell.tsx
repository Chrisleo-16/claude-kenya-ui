import Link from "next/link";
import Image from "next/image";
import type { ReactNode } from "react";
import type { Photo as PhotoT } from "@/data/types";
import { LogoMark } from "@/components/layout/Logo";
import { KenyaFlag } from "@/components/ui/KenyaFlag";

/**
 * One split layout for every auth screen: the form on paper on the left (inside a HeroUI Card,
 * see AuthForms), and a full-bleed real community photo with a Kenyan flag moment on the right.
 * On phones the photo becomes a short band above the form. Auth routes have no site footer
 * (see FooterGate), so the split fills the rest of the screen under the header (about 110px).
 */
export function AuthShell({ title, lead, children, photo, quote, footer }: { title: ReactNode; lead: ReactNode; children: ReactNode; photo: PhotoT; quote: string; footer?: ReactNode }) {
  return (
    <section className="relative isolate bg-paper">
      <div className="mx-auto grid min-h-[calc(100dvh-110px)] max-w-[1440px] lg:grid-cols-[1.05fr_1fr]">
        <div className="relative order-2 flex items-center px-5 py-12 sm:px-10 lg:order-1 lg:py-16">
          <div className="mx-auto w-full max-w-[30rem]">
            <Link href="/" aria-label="Claude Community Kenya, home" className="inline-flex rounded-full"><LogoMark size={44} /></Link>
            <h1 className="cck-poster mt-8 text-[clamp(44px,6vw,84px)] text-ink">{title}</h1>
            <div className="mt-4 text-[16px] leading-relaxed text-ink-soft">{lead}</div>
            <div className="mt-8">{children}</div>
            {footer && <div className="mt-6 text-center text-sm text-ink-soft">{footer}</div>}
            <p className="mt-8 text-center text-xs text-ink-muted">By continuing you agree to the <Link href="/code-of-conduct" className="underline underline-offset-2">Code of Conduct</Link> and <Link href="/privacy" className="underline underline-offset-2">Privacy notice</Link>.</p>
          </div>
        </div>
        <div className="cck-grain relative order-1 h-56 overflow-hidden bg-night sm:h-72 lg:order-2 lg:h-auto">
          <Image src={photo.src as string} alt={photo.alt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
          <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-night/85 to-transparent" />
          <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-6 text-on-dark sm:inset-x-10 sm:bottom-10">
            <p className="cck-poster max-w-md text-[clamp(30px,3.6vw,56px)]">{quote}</p>
            <div className="hidden shrink-0 items-center gap-3 bg-paper-card px-3 py-2 text-ink sm:flex">
              <span className="block w-12"><KenyaFlag /></span>
              <span className="text-[11px] font-medium uppercase leading-tight">Built in<br />Kenya</span>
            </div>
          </div>
          {photo.caption && <p className="absolute left-5 top-5 bg-paper-card/90 px-2 py-1 text-[11px] font-medium uppercase text-ink sm:left-10 sm:top-8">{photo.caption}</p>}
        </div>
      </div>
    </section>
  );
}
