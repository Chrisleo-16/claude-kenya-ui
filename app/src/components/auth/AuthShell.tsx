import Link from "next/link";
import type { ReactNode } from "react";
import { KeNavMark } from "@/components/layout/Logo";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { CLAWD_BODY, CLAWD_EYES } from "@/components/ui/Clawd";

/**
 * Split auth layout, after the framed login reference: a rounded card on a soft field,
 * the form in the left column, and a brand-colour panel on the right. The Claude mascot
 * (Clawd) sits large and centred on that panel; there is no photo and no product mock.
 * On small screens the panel is hidden and the form stays centred in the card.
 */
export function AuthShell({
  title,
  lead,
  children,
  panelTitle = "Build with Claude in Nairobi, Kisumu and Mombasa.",
  panelLead = "Sign in to see upcoming events, your Impact Lab team and what the community has shipped.",
  switcher,
}: {
  title: ReactNode;
  lead: ReactNode;
  children: ReactNode;
  panelTitle?: string;
  panelLead?: string;
  switcher?: ReactNode;
}) {
  return (
    <section className="flex min-h-dvh items-stretch bg-paper-alt p-3 sm:p-5 lg:p-6">
      <div className="mx-auto flex w-full max-w-[1280px] overflow-hidden rounded-[28px] bg-paper-card shadow-[0_24px_60px_-28px_rgba(35,32,27,0.35)] ring-1 ring-sand-2">
        <div className="relative flex min-h-[calc(100dvh-1.5rem)] w-full flex-col px-6 py-7 sm:min-h-[calc(100dvh-2.5rem)] sm:px-10 sm:py-8 lg:min-h-[calc(100dvh-3rem)] lg:w-1/2 lg:px-14 lg:py-9">
          <div className="flex items-center justify-between gap-4">
            <Link href="/" aria-label="Claude Community Kenya, home" className="inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-clay">
              <KeNavMark className="block h-9 w-auto text-ink sm:h-10" />
            </Link>
            <ThemeToggle />
          </div>

          <div className="mx-auto flex w-full max-w-[400px] flex-1 flex-col justify-center py-10">
            <h1 className="text-center font-[family-name:var(--font-family-poster)] text-[2.05rem] font-medium leading-[1.15] tracking-[-0.03em] text-ink sm:text-[2.45rem]">
              {title}
            </h1>
            <p className="mt-3 text-center text-[15px] leading-relaxed text-ink-muted">{lead}</p>
            <div className="mt-8">{children}</div>
            {switcher && <p className="mt-7 text-center text-sm text-ink-muted">{switcher}</p>}
          </div>

          <div className="flex items-center justify-between gap-4 pt-4 text-[12px] text-ink-muted sm:text-[13px]">
            <p>Copyright © 2026 Claude Community Kenya.</p>
            <Link href="/privacy" className="shrink-0 hover:text-ink hover:underline hover:underline-offset-4">
              Privacy Policy
            </Link>
          </div>
        </div>

        <div className="hidden p-3 pl-0 lg:flex lg:w-1/2">
          <div className="relative isolate flex w-full flex-col overflow-hidden rounded-[22px] bg-clay px-12 pb-12 pt-16 text-[#fbf7f0]">
            <AuthPanelShapes />
            <h2 className="relative max-w-[22ch] font-[family-name:var(--font-family-poster)] text-[2.35rem] font-medium leading-[1.15] tracking-[-0.03em] xl:text-[2.65rem]">
              {panelTitle}
            </h2>
            <p className="relative mt-5 max-w-[36ch] text-[15px] leading-relaxed text-on-band-soft">{panelLead}</p>
            <div className="relative flex flex-1 items-center justify-center py-8">
              <ClaudeMark />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** The Claude mascot, drawn large in cream so it reads on the clay panel in both themes. */
function ClaudeMark() {
  return (
    <svg viewBox="0 0 24 16" className="w-[min(58%,280px)]" aria-hidden="true" focusable="false" shapeRendering="crispEdges">
      <path fillRule="evenodd" clipRule="evenodd" fill="#fbf7f0" d={CLAWD_BODY} />
      <path fill="#23201b" d={CLAWD_EYES} />
    </svg>
  );
}

/** Faint oversized rounded fields behind the mascot, in the spirit of the reference panel. */
function AuthPanelShapes() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <span className="absolute -right-16 -top-24 size-[28rem] rounded-[5rem] bg-[#fbf7f0]/10" />
      <span className="absolute -bottom-28 -left-20 size-[26rem] rounded-[5rem] bg-[#141413]/10" />
      <span className="absolute right-[18%] top-[42%] size-[18rem] rounded-[3.5rem] bg-[#fbf7f0]/8" />
    </div>
  );
}
